// Runs once a day via Vercel Cron (see vercel.json). Sends the two
// no-purchase nudges (day 3 and day 12, both include the 20%
// welcome-back discount), the three expiring-soon reminders, the
// post-expiry win-back, and an inactivity re-engagement for paying
// users who've gone quiet — one email per user per type, ever (the
// inactivity one can fire again, but only after user_meta.last_seen_at
// shows they actually came back in between — see its candidate loop
// below), enforced by email_log. Resident subscriptions only for now;
// the same pattern extends to medstudent_qb_access later if wanted.
//
// Gated by the lifecycle_emails_enabled row in app_settings (toggle in
// /admin) — ships OFF so a deploy never silently starts emailing real
// users before you're ready. This switch does NOT cover the welcome
// email (welcomeHandler.js, fires on real signups and is useful to
// keep working while testing) or the admin broadcast (already has its
// own confirm dialog per send).
//
// Auth: Vercel automatically sends `Authorization: Bearer <CRON_SECRET>`
// on requests it makes for a configured Cron Job, as long as the
// CRON_SECRET env var is set — see Vercel's Cron Jobs docs. X-Admin-Secret
// is also accepted so this can be triggered manually to test.
//
// Kept to a small cap per email type per run (MAX_PER_TYPE_PER_RUN) so
// the first few days after this ships don't blast the whole existing
// backlog of never-purchased signups at once — a sudden volume spike
// from a brand-new sending domain is exactly what hurts deliverability.
// Raise the cap gradually once the domain has a few weeks of clean
// sending history.

import { createClient } from '@supabase/supabase-js'
import { sendEmail } from './resend.js'
import { noPurchaseNudgeEmail, noPurchaseNudgeEmail2, expiringSoonEmail, winBackEmail, inactivityNudgeEmail } from './emailTemplates.js'
import { buildUnsubscribeUrl } from './unsubscribe.js'
import { listAllUsers } from './subscriptionStatus.js'
import { isLifecycleEmailsEnabled, recordLastRun } from './emailSettings.js'
import { getAllAccessibleCards } from '../../src/data/index.js'

const supabaseAdmin = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } }
)

const MAX_PER_TYPE_PER_RUN = 15
const DAY_MS = 24 * 60 * 60 * 1000
const INACTIVITY_DAYS = 14

function checkAuthorized(req) {
  const auth = req.headers['authorization']
  if (process.env.CRON_SECRET && auth === `Bearer ${process.env.CRON_SECRET}`) return true
  if (process.env.ADMIN_SECRET && req.headers['x-admin-secret'] === process.env.ADMIN_SECRET) return true
  return false
}

// Runs `fn` over `items`, at most `limit` in flight at once.
async function mapWithConcurrency(items, limit, fn) {
  const results = []
  for (let i = 0; i < items.length; i += limit) {
    const batch = items.slice(i, i + limit)
    results.push(...await Promise.allSettled(batch.map(fn)))
  }
  return results
}

export async function cronHandler(req, res) {
  const trigger = (req.headers['user-agent'] || '').startsWith('vercel-cron') ? 'cron' : 'manual'

  if (!checkAuthorized(req)) {
    // Record rejected Vercel Cron calls (not random unauthenticated
    // hits) so /admin shows it when the daily job is being turned away,
    // almost always because CRON_SECRET isn't set in Vercel.
    if (trigger === 'cron') {
      const detail = process.env.CRON_SECRET
        ? 'Vercel Cron called but its Authorization header did not match CRON_SECRET.'
        : 'Vercel Cron called but CRON_SECRET is not set in Vercel env vars, so the request was rejected.'
      console.error('[cronHandler] unauthorized:', detail)
      await recordLastRun(supabaseAdmin, { trigger, result: 'unauthorized', detail })
    }
    return res.status(401).json({ error: 'Unauthorized' })
  }

  try {
    if (!(await isLifecycleEmailsEnabled(supabaseAdmin))) {
      await recordLastRun(supabaseAdmin, { trigger, result: 'disabled', detail: 'Kill switch is OFF, nothing sent.' })
      return res.status(200).json({ ok: true, skipped: 'lifecycle_emails_enabled is off' })
    }
    const [users, subsResult, metaResult, logResult] = await Promise.all([
      listAllUsers(supabaseAdmin),
      supabaseAdmin.from('subscriptions').select('*'),
      supabaseAdmin.from('user_meta').select('user_id, email_opt_out, last_seen_at'),
      supabaseAdmin.from('email_log').select('user_id, email_type, sent_at'),
    ])
    if (subsResult.error) throw subsResult.error
    if (metaResult.error) throw metaResult.error
    if (logResult.error) throw logResult.error

    const subByUser = new Map(subsResult.data.map(r => [r.user_id, r]))
    const optedOut = new Set(metaResult.data.filter(r => r.email_opt_out).map(r => r.user_id))
    const lastSeenByUser = new Map(metaResult.data.map(r => [r.user_id, r.last_seen_at]))
    const alreadySent = new Set(logResult.data.map(r => `${r.user_id}:${r.email_type}`))
    const sentThisRun = new Set() // user_id:type sent earlier in *this* run, so a batch cap never double-counts

    // Most recent sent_at per user+type, for the inactivity email only —
    // that's the one type allowed to fire more than once ever, so it
    // needs an actual timestamp to compare against, not just a boolean.
    const lastSentAtByUserType = new Map()
    for (const r of logResult.data) {
      const key = `${r.user_id}:${r.email_type}`
      const prev = lastSentAtByUserType.get(key)
      if (!prev || new Date(r.sent_at) > new Date(prev)) lastSentAtByUserType.set(key, r.sent_at)
    }

    const pricingUrl = `${process.env.VITE_APP_URL}/pricing`
    const nudgePricingUrl = `${pricingUrl}?welcome20=1`
    const dashboardUrl = `${process.env.VITE_APP_URL}/dashboard`
    const now = Date.now()

    const wasSent = (userId, type) => alreadySent.has(`${userId}:${type}`) || sentThisRun.has(`${userId}:${type}`)
    const markSent = (userId, type) => sentThisRun.add(`${userId}:${type}`)

    // A paying user with real, non-expiring-soon access who's gone quiet
    // for INACTIVITY_DAYS. Allowed to fire more than once ever (unlike
    // every other type here): re-eligible once last_seen_at shows they
    // actually came back after the previous nudge and have since gone
    // quiet again. If they never come back at all, last_seen_at never
    // moves past the previous send, so this naturally stops re-sending —
    // no extra cooldown logic needed.
    function isInactivityCandidate(user) {
      const lastSeenAt = lastSeenByUser.get(user.id)
      const referenceTime = lastSeenAt ? new Date(lastSeenAt).getTime() : new Date(user.created_at).getTime()
      if (now - referenceTime < INACTIVITY_DAYS * DAY_MS) return false
      const lastNudgeSentAt = lastSentAtByUserType.get(`${user.id}:inactivity_nudge`)
      if (lastNudgeSentAt && (!lastSeenAt || new Date(lastSeenAt).getTime() <= new Date(lastNudgeSentAt).getTime())) return false
      return true
    }

    // ── Build each type's candidate list ───────────────────────
    const noPurchaseCandidates1 = []
    const noPurchaseCandidates2 = []
    const expiring14d = []
    const expiring3d = []
    const expiringToday = []
    const winbackCandidates = []
    const inactivityCandidates = []

    for (const u of users) {
      if (optedOut.has(u.id)) continue
      const sub = subByUser.get(u.id) ?? null

      // No purchase ever: day 3 and day 12, both include the 20%
      // discount. Touch 2 only fires once touch 1 has actually gone
      // out, so the sequence lands in order even if the cron missed a
      // day somewhere.
      if (!sub) {
        const ageMs = now - new Date(u.created_at).getTime()
        if (ageMs >= 3 * DAY_MS && !wasSent(u.id, 'no_purchase_nudge')) {
          noPurchaseCandidates1.push(u)
        } else if (ageMs >= 12 * DAY_MS && wasSent(u.id, 'no_purchase_nudge') && !wasSent(u.id, 'no_purchase_nudge_2')) {
          noPurchaseCandidates2.push(u)
        }
        continue
      }

      // 'lifetime' never expires, so it only ever competes for the
      // inactivity nudge, never expiring/win-back.
      if (sub.status === 'lifetime') {
        if (isInactivityCandidate(u)) inactivityCandidates.push({ user: u, sub })
        continue
      }

      // 'none' means no real purchase to speak of (shouldn't normally
      // coexist with a current_period_end, but guard anyway).
      // 'active'/'canceled'/'past_due' all still carry a real
      // current_period_end, which is what the date math below uses — the
      // status label doesn't change when the access actually lapses.
      if (sub.status === 'none' || !sub.current_period_end) continue

      const daysRemaining = Math.ceil((new Date(sub.current_period_end).getTime() - now) / DAY_MS)
      const ctx = { user: u, sub, daysRemaining }

      if (daysRemaining <= 14 && daysRemaining >= 8 && !wasSent(u.id, 'expiring_14d')) expiring14d.push(ctx)
      else if (daysRemaining <= 5 && daysRemaining >= 1 && !wasSent(u.id, 'expiring_3d')) expiring3d.push(ctx)
      else if (daysRemaining === 0 && !wasSent(u.id, 'expiring_today')) expiringToday.push(ctx)
      else if (daysRemaining <= -3 && daysRemaining >= -60 && !wasSent(u.id, 'winback')) winbackCandidates.push(ctx)
      else if (daysRemaining > 14 && isInactivityCandidate(u)) inactivityCandidates.push(ctx)
    }

    // ── Cards-remaining personalization, batched in one query ──
    // (expiring*, winback doesn't use it, and inactivity reuses it too)
    const cardsPersonalizationUserIds = [...expiring14d, ...expiring3d, ...expiringToday, ...inactivityCandidates].map(c => c.user.id)
    const gotItByUser = new Map()
    if (cardsPersonalizationUserIds.length > 0) {
      const { data: progressRows, error: progressError } = await supabaseAdmin
        .from('card_progress')
        .select('user_id')
        .eq('state', 'got_it')
        .in('user_id', cardsPersonalizationUserIds)
      if (progressError) throw progressError
      for (const row of progressRows) {
        gotItByUser.set(row.user_id, (gotItByUser.get(row.user_id) || 0) + 1)
      }
    }
    const totalCardsWithAnatomy = getAllAccessibleCards(true, true).length
    const totalCardsWithoutAnatomy = getAllAccessibleCards(true, false).length

    function firstNameOf(user) {
      return (user.user_metadata?.name || '').split(' ')[0] || 'there'
    }

    const summary = {}

    async function sendBatch(label, items, buildEmail) {
      const capped = items.slice(0, MAX_PER_TYPE_PER_RUN)
      // 2 at a time keeps well under Resend's per-second API rate
      // limit (a 429 there used to fail silently, never reaching
      // email_log, so it looked like nothing was attempted).
      const outcomes = await mapWithConcurrency(capped, 2, async item => {
        const user = item.user ?? item
        const { subject, html, text } = buildEmail(item)
        await sendEmail({ to: user.email, subject, html, text })
        markSent(user.id, label)
        const { error: logError } = await supabaseAdmin.from('email_log').insert({ user_id: user.id, email_type: label })
        if (logError) console.error(`[cronHandler] email_log insert failed (${label}, ${user.id}):`, logError.message)
      })
      const failed = outcomes.filter(o => o.status === 'rejected').map(o => o.reason?.message)
      if (failed.length) console.error(`[cronHandler] ${label}: ${failed.length} send(s) failed:`, failed)
      summary[label] = {
        candidates: items.length,
        attempted: capped.length,
        sent: outcomes.filter(o => o.status === 'fulfilled').length,
        failed,
      }
    }

    await sendBatch('no_purchase_nudge', noPurchaseCandidates1, u =>
      noPurchaseNudgeEmail({ firstName: firstNameOf(u), pricingUrl: nudgePricingUrl, unsubscribeUrl: buildUnsubscribeUrl(u.id) })
    )
    await sendBatch('no_purchase_nudge_2', noPurchaseCandidates2, u =>
      noPurchaseNudgeEmail2({ firstName: firstNameOf(u), pricingUrl: nudgePricingUrl, unsubscribeUrl: buildUnsubscribeUrl(u.id) })
    )

    function buildExpiringEmail(ctx) {
      const total = ctx.sub.has_anatomy_access ? totalCardsWithAnatomy : totalCardsWithoutAnatomy
      const cardsRemaining = Math.max(0, total - (gotItByUser.get(ctx.user.id) || 0))
      return expiringSoonEmail({
        firstName: firstNameOf(ctx.user),
        daysRemaining: ctx.daysRemaining,
        expiryDateLabel: new Date(ctx.sub.current_period_end).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        cardsRemaining,
        pricingUrl,
        unsubscribeUrl: buildUnsubscribeUrl(ctx.user.id),
      })
    }

    await sendBatch('expiring_14d', expiring14d, buildExpiringEmail)
    await sendBatch('expiring_3d', expiring3d, buildExpiringEmail)
    await sendBatch('expiring_today', expiringToday, buildExpiringEmail)

    await sendBatch('winback', winbackCandidates, ctx =>
      winBackEmail({ firstName: firstNameOf(ctx.user), pricingUrl, unsubscribeUrl: buildUnsubscribeUrl(ctx.user.id) })
    )

    await sendBatch('inactivity_nudge', inactivityCandidates, ctx => {
      const total = ctx.sub.has_anatomy_access ? totalCardsWithAnatomy : totalCardsWithoutAnatomy
      const cardsRemaining = Math.max(0, total - (gotItByUser.get(ctx.user.id) || 0))
      return inactivityNudgeEmail({
        firstName: firstNameOf(ctx.user),
        cardsRemaining,
        dashboardUrl,
        unsubscribeUrl: buildUnsubscribeUrl(ctx.user.id),
      })
    })

    const anyFailed = Object.values(summary).some(s => s.failed.length > 0)
    await recordLastRun(supabaseAdmin, { trigger, result: anyFailed ? 'partial' : 'ok', summary })
    return res.status(200).json({ ok: true, summary })
  } catch (err) {
    console.error('[cronHandler] error:', err.message)
    await recordLastRun(supabaseAdmin, { trigger, result: 'error', detail: err.message })
    return res.status(500).json({ error: err.message })
  }
}
