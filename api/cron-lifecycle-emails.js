// GET /api/cron-lifecycle-emails
// Runs once a day via Vercel Cron (see vercel.json). Sends the two
// no-purchase nudges (day 3 and day 12, both include the 20%
// welcome-back discount), the three expiring-soon reminders, and the
// post-expiry win-back — one email per user per type, ever, enforced
// by email_log. Resident subscriptions only for now; the same pattern
// extends to medstudent_qb_access later if wanted.
//
// Gated by the lifecycle_emails_enabled row in app_settings (toggle in
// /admin) — ships OFF so a deploy never silently starts emailing real
// users before you're ready. This switch does NOT cover the welcome
// email (api/send-welcome-email.js, fires on real signups and is useful
// to keep working while testing) or the admin broadcast (already has
// its own confirm dialog per send).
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
import { sendEmail } from './_lib/resend.js'
import { noPurchaseNudgeEmail, noPurchaseNudgeEmail2, expiringSoonEmail, winBackEmail } from './_lib/emailTemplates.js'
import { buildUnsubscribeUrl } from './_lib/unsubscribe.js'
import { listAllUsers } from './_lib/subscriptionStatus.js'
import { isLifecycleEmailsEnabled } from './_lib/emailSettings.js'
import { getAllAccessibleCards } from '../src/data/index.js'

const supabaseAdmin = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } }
)

const MAX_PER_TYPE_PER_RUN = 15
const DAY_MS = 24 * 60 * 60 * 1000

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

export default async function handler(req, res) {
  if (!checkAuthorized(req)) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  try {
    if (!(await isLifecycleEmailsEnabled(supabaseAdmin))) {
      return res.status(200).json({ ok: true, skipped: 'lifecycle_emails_enabled is off' })
    }
    const [users, subsResult, metaResult, logResult] = await Promise.all([
      listAllUsers(supabaseAdmin),
      supabaseAdmin.from('subscriptions').select('*'),
      supabaseAdmin.from('user_meta').select('user_id, email_opt_out'),
      supabaseAdmin.from('email_log').select('user_id, email_type'),
    ])
    if (subsResult.error) throw subsResult.error
    if (metaResult.error) throw metaResult.error
    if (logResult.error) throw logResult.error

    const subByUser = new Map(subsResult.data.map(r => [r.user_id, r]))
    const optedOut = new Set(metaResult.data.filter(r => r.email_opt_out).map(r => r.user_id))
    const alreadySent = new Set(logResult.data.map(r => `${r.user_id}:${r.email_type}`))
    const sentThisRun = new Set() // user_id:type sent earlier in *this* run, so a batch cap never double-counts

    const pricingUrl = `${process.env.VITE_APP_URL}/pricing`
    const now = Date.now()

    const wasSent = (userId, type) => alreadySent.has(`${userId}:${type}`) || sentThisRun.has(`${userId}:${type}`)
    const markSent = (userId, type) => sentThisRun.add(`${userId}:${type}`)

    // ── Build each type's candidate list ───────────────────────
    const noPurchaseCandidates1 = []
    const noPurchaseCandidates2 = []
    const expiring14d = []
    const expiring3d = []
    const expiringToday = []
    const winbackCandidates = []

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

      // 'lifetime' never expires; 'none' means no real purchase to speak
      // of (shouldn't normally coexist with a current_period_end, but
      // guard anyway). 'active'/'canceled'/'past_due' all still carry a
      // real current_period_end, which is what the date math below uses
      // — the status label doesn't change when the access actually lapses.
      if (sub.status === 'lifetime' || sub.status === 'none' || !sub.current_period_end) continue

      const daysRemaining = Math.ceil((new Date(sub.current_period_end).getTime() - now) / DAY_MS)
      const ctx = { user: u, sub, daysRemaining }

      if (daysRemaining <= 14 && daysRemaining >= 8 && !wasSent(u.id, 'expiring_14d')) expiring14d.push(ctx)
      else if (daysRemaining <= 5 && daysRemaining >= 1 && !wasSent(u.id, 'expiring_3d')) expiring3d.push(ctx)
      else if (daysRemaining === 0 && !wasSent(u.id, 'expiring_today')) expiringToday.push(ctx)
      else if (daysRemaining <= -3 && daysRemaining >= -60 && !wasSent(u.id, 'winback')) winbackCandidates.push(ctx)
    }

    // ── Cards-remaining personalization, batched in one query ──
    const expiringUserIds = [...expiring14d, ...expiring3d, ...expiringToday].map(c => c.user.id)
    const gotItByUser = new Map()
    if (expiringUserIds.length > 0) {
      const { data: progressRows, error: progressError } = await supabaseAdmin
        .from('card_progress')
        .select('user_id')
        .eq('state', 'got_it')
        .in('user_id', expiringUserIds)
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
      const outcomes = await mapWithConcurrency(capped, 5, async item => {
        const user = item.user ?? item
        const { subject, html, text } = buildEmail(item)
        await sendEmail({ to: user.email, subject, html, text })
        await supabaseAdmin.from('email_log').insert({ user_id: user.id, email_type: label })
        markSent(user.id, label)
      })
      summary[label] = {
        candidates: items.length,
        attempted: capped.length,
        sent: outcomes.filter(o => o.status === 'fulfilled').length,
        failed: outcomes.filter(o => o.status === 'rejected').map(o => o.reason?.message),
      }
    }

    await sendBatch('no_purchase_nudge', noPurchaseCandidates1, u =>
      noPurchaseNudgeEmail({ firstName: firstNameOf(u), pricingUrl, unsubscribeUrl: buildUnsubscribeUrl(u.id) })
    )
    await sendBatch('no_purchase_nudge_2', noPurchaseCandidates2, u =>
      noPurchaseNudgeEmail2({ firstName: firstNameOf(u), pricingUrl, unsubscribeUrl: buildUnsubscribeUrl(u.id) })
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

    return res.status(200).json({ ok: true, summary })
  } catch (err) {
    console.error('[cron-lifecycle-emails] error:', err.message)
    return res.status(500).json({ error: err.message })
  }
}
