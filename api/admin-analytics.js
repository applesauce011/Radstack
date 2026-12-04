// GET  /api/admin-analytics                 → aggregated analytics_events funnel data
// GET  /api/admin-analytics?view=overview    → admin dashboard overview data
//   (signups/purchases by window, 30-day trend, expiring-soon, users directory,
//   each user's last sign-in/visit/activity and resident-vs-med-student label)
// POST /api/admin-analytics  { action: 'set_account_type', user_id, account_type }
//   → override one user's resident/med-student self-ID label
//
// All three are served from this one file, rather than separate api/*.js
// files, to stay under Vercel's per-deployment serverless function count —
// see the overview-view comment block below for why.
// Protected by X-Admin-Secret header.

import { createClient } from '@supabase/supabase-js'

const supabaseAdmin = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } }
)

function checkAdmin(req) {
  const secret = req.headers['x-admin-secret']
  if (!process.env.ADMIN_SECRET) return false
  return secret === process.env.ADMIN_SECRET
}

async function handleFunnelAnalytics(req, res) {
  const since = new Date()
  since.setDate(since.getDate() - 30)
  const sinceIso = since.toISOString()

  // Total counts by event name (last 30 days)
  const { data: rows, error } = await supabaseAdmin
    .from('analytics_events')
    .select('event_name, created_at')
    .gte('created_at', sinceIso)
    .order('created_at', { ascending: false })

  if (error) {
    return res.status(500).json({ error: error.message })
  }

  // Aggregate counts per event name
  const counts = {}
  const daily = {}

  for (const row of rows ?? []) {
    counts[row.event_name] = (counts[row.event_name] || 0) + 1

    const day = row.created_at.slice(0, 10)
    if (!daily[day]) daily[day] = {}
    daily[day][row.event_name] = (daily[day][row.event_name] || 0) + 1
  }

  // Build last-14-days array
  const days = []
  for (let i = 13; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const key = d.toISOString().slice(0, 10)
    days.push({ date: key, events: daily[key] || {} })
  }

  const FUNNEL = [
    { key: 'pricing_page_viewed', label: 'Viewed Pricing' },
    { key: 'pricing_plan_clicked', label: 'Clicked a Plan' },
    { key: 'checkout_started', label: 'Started Checkout' },
  ]

  const funnel = FUNNEL.map(step => ({
    ...step,
    count: counts[step.key] || 0,
  }))

  return res.status(200).json({ counts, days, funnel, total: rows?.length ?? 0 })
}

// ── Overview dashboard data (?view=overview) ────────────────────
// Returns everything the admin dashboard's Overview, Expiring Soon, and
// Users Directory sections need in one call: every signed-up user joined
// against `subscriptions` (resident), `medstudent_qb_access` (med-student
// question bank), `user_meta` (last site visit) and the `user_last_activity`
// view (last flashcard/sprint/question-bank activity), plus pre-aggregated
// counts so the client doesn't need to re-derive windowed stats from a huge
// user list.
//
// Run supabase/migration_user_tracking.sql before user_meta.last_seen_at and
// user_last_activity exist — everything else here already existed.

// Mirrors src/store/subscriptionStore.js's isAccessActive/isExpiredAccess
// exactly, so "active" here means the same thing it means on the live site.
function isResidentActive(sub) {
  if (!sub) return false
  if (sub.status === 'lifetime') return true
  if ((sub.status === 'active' || sub.status === 'canceled') && sub.current_period_end) {
    return new Date(sub.current_period_end) > new Date()
  }
  return false
}

// Mirrors src/store/medStudentAccessStore.js's isAccessActive exactly.
function isMedStudentActive(row) {
  if (!row || !row.expires_at) return false
  return new Date(row.expires_at) > new Date()
}

// Every account made before self-reported account_type existed (and anyone
// who signs up without it reaching user_metadata for any reason) is treated
// as a resident, except this one account, which is actually a med student.
// Once accounts carry their own account_type — from the signup track picker,
// or an admin override via POST below — this hardcoded exception stops
// mattering for them, but stays here as the default for everyone else.
const DEFAULT_MEDSTUDENT_USER_IDS = new Set(['2264c112-a7b4-402d-a703-833d32cc844b'])

// Resident vs. med student is self-identification, not derived from any
// purchase — stored in auth.users.user_metadata.account_type (set at signup
// via the track picker, or overridden here by an admin). Deliberately NOT
// the same thing as the Resident/Med Student *purchase* columns elsewhere
// in this dashboard, which reflect what a user bought, not who they are.
function resolveAccountType(u) {
  const explicit = u.user_metadata?.account_type
  if (explicit === 'resident' || explicit === 'medstudent') return explicit
  return DEFAULT_MEDSTUDENT_USER_IDS.has(u.id) ? 'medstudent' : 'resident'
}

async function listAllUsers() {
  const all = []
  let page = 1
  while (true) {
    const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage: 1000 })
    if (error) throw error
    const users = data?.users ?? []
    all.push(...users)
    if (users.length < 1000) break
    page++
  }
  return all
}

function startOfWindow(hoursAgo) {
  return new Date(Date.now() - hoursAgo * 60 * 60 * 1000)
}

async function handleOverview(req, res) {
  try {
    const [authUsers, subsResult, msResult, metaResult, activityResult] = await Promise.all([
      listAllUsers(),
      supabaseAdmin.from('subscriptions').select('*'),
      supabaseAdmin.from('medstudent_qb_access').select('*'),
      supabaseAdmin.from('user_meta').select('user_id, last_seen_at'),
      supabaseAdmin.from('user_last_activity').select('*'),
    ])

    if (subsResult.error) throw subsResult.error
    if (msResult.error) throw msResult.error
    if (metaResult.error) throw metaResult.error
    if (activityResult.error) throw activityResult.error

    const subsByUser = new Map(subsResult.data.map(row => [row.user_id, row]))
    const msByUser = new Map(msResult.data.map(row => [row.user_id, row]))
    const metaByUser = new Map(metaResult.data.map(row => [row.user_id, row]))
    const activityByUser = new Map(activityResult.data.map(row => [row.user_id, row]))

    // ── Join into one row per user ──────────────────────────────
    const users = authUsers.map(u => {
      const sub = subsByUser.get(u.id) ?? null
      const ms = msByUser.get(u.id) ?? null
      const meta = metaByUser.get(u.id) ?? null
      const activity = activityByUser.get(u.id) ?? null
      return {
        id: u.id,
        email: u.email ?? '(no email)',
        signedUpAt: u.created_at,
        accountType: resolveAccountType(u),
        lastSignInAt: u.last_sign_in_at ?? null,
        lastSeenAt: meta?.last_seen_at ?? null,
        lastActiveAt: activity?.last_active_at ?? null,
        resident: sub ? {
          status: sub.status,
          planType: sub.plan_type,
          expiresAt: sub.current_period_end,
          createdAt: sub.created_at,
          active: isResidentActive(sub),
        } : null,
        medStudent: ms ? {
          purchasedAt: ms.purchased_at,
          expiresAt: ms.expires_at,
          active: isMedStudentActive(ms),
        } : null,
        hasAnatomyAccess: sub?.has_anatomy_access === true,
      }
    })

    // ── Windowed signup counts + 30-day daily trend ─────────────
    const windows = { last24h: 24, last7d: 24 * 7, last30d: 24 * 30, last90d: 24 * 90 }
    const signupCounts = {}
    for (const [key, hours] of Object.entries(windows)) {
      const since = startOfWindow(hours)
      signupCounts[key] = users.filter(u => new Date(u.signedUpAt) >= since).length
    }

    const signupsByDay = []
    for (let i = 29; i >= 0; i--) {
      const dayStart = new Date()
      dayStart.setHours(0, 0, 0, 0)
      dayStart.setDate(dayStart.getDate() - i)
      const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000)
      const count = users.filter(u => {
        const t = new Date(u.signedUpAt)
        return t >= dayStart && t < dayEnd
      }).length
      signupsByDay.push({ date: dayStart.toISOString().slice(0, 10), count })
    }

    // ── Windowed purchase counts ─────────────────────────────────
    // Resident: subscriptions.created_at only moves on first insert (the
    // webhook's upsert never includes created_at), so this counts
    // first-time resident purchases, not renewals.
    // Med-student: medstudent_qb_access.purchased_at IS overwritten on
    // every purchase including renewals, so this includes renewals.
    const PLAN_TYPES = ['3month', '12month', '4year', 'lifetime']
    const residentCounts = {}
    const medStudentCounts = {}
    for (const [key, hours] of Object.entries(windows)) {
      const since = startOfWindow(hours)
      const byPlan = Object.fromEntries(PLAN_TYPES.map(p => [p, 0]))
      let total = 0
      for (const row of subsResult.data) {
        if (new Date(row.created_at) >= since) {
          total++
          if (byPlan[row.plan_type] !== undefined) byPlan[row.plan_type]++
        }
      }
      residentCounts[key] = { total, byPlan }

      let msTotal = 0
      for (const row of msResult.data) {
        if (row.purchased_at && new Date(row.purchased_at) >= since) msTotal++
      }
      medStudentCounts[key] = { total: msTotal }
    }

    // ── Currently-active snapshot (not time-windowed) ────────────
    const activeResident = users.filter(u => u.resident?.active).length
    const activeMedStudent = users.filter(u => u.medStudent?.active).length
    const activeEither = users.filter(u => u.resident?.active || u.medStudent?.active).length

    // ── Expiring soon: -7d (recently lapsed) .. +30d (coming due) ─
    const now = Date.now()
    const dayMs = 24 * 60 * 60 * 1000
    const expiringSoon = []
    for (const u of users) {
      if (u.resident?.expiresAt && u.resident.status !== 'lifetime') {
        const daysRemaining = Math.ceil((new Date(u.resident.expiresAt).getTime() - now) / dayMs)
        if (daysRemaining >= -7 && daysRemaining <= 30) {
          expiringSoon.push({
            userId: u.id, email: u.email, type: 'resident',
            label: u.resident.planType ?? 'resident', expiresAt: u.resident.expiresAt, daysRemaining,
          })
        }
      }
      if (u.medStudent?.expiresAt) {
        const daysRemaining = Math.ceil((new Date(u.medStudent.expiresAt).getTime() - now) / dayMs)
        if (daysRemaining >= -7 && daysRemaining <= 30) {
          expiringSoon.push({
            userId: u.id, email: u.email, type: 'medstudent',
            label: 'question bank', expiresAt: u.medStudent.expiresAt, daysRemaining,
          })
        }
      }
    }
    expiringSoon.sort((a, b) => a.daysRemaining - b.daysRemaining)

    return res.status(200).json({
      users,
      signupCounts,
      signupsByDay,
      residentCounts,
      medStudentCounts,
      activeSnapshot: { activeResident, activeMedStudent, activeEither, totalUsers: users.length },
      expiringSoon,
    })
  } catch (err) {
    console.error('[admin-analytics][overview] error:', err.message)
    return res.status(500).json({ error: err.message })
  }
}

// ── Admin override: resident/med-student self-ID label ──────────
// The signup track picker is the normal way this gets set; this exists so
// an admin can fix a wrong one (including the hardcoded default above, once
// a real preference is known) without the user re-registering.
async function handleSetAccountType(req, res) {
  const { user_id, account_type } = req.body || {}
  if (!user_id || typeof user_id !== 'string') {
    return res.status(400).json({ error: 'user_id is required.' })
  }
  if (account_type !== 'resident' && account_type !== 'medstudent') {
    return res.status(400).json({ error: "account_type must be 'resident' or 'medstudent'." })
  }

  const { data: existing, error: fetchError } = await supabaseAdmin.auth.admin.getUserById(user_id)
  if (fetchError || !existing?.user) {
    return res.status(404).json({ error: 'No account found for that user_id.' })
  }

  const { error } = await supabaseAdmin.auth.admin.updateUserById(user_id, {
    user_metadata: { ...existing.user.user_metadata, account_type },
  })
  if (error) return res.status(500).json({ error: error.message })

  console.log(`[admin-analytics] set account_type=${account_type} for ${user_id}`)
  return res.status(200).json({ success: true, user_id, account_type })
}

export default async function handler(req, res) {
  if (!checkAdmin(req)) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  if (req.method === 'POST' && req.body?.action === 'set_account_type') {
    return handleSetAccountType(req, res)
  }
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  if (req.query.view === 'overview') {
    return handleOverview(req, res)
  }
  return handleFunnelAnalytics(req, res)
}
