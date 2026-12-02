// ============================================================
// Admin: Overview Dashboard Data
// GET /api/admin-overview
//
// Returns everything the admin dashboard's Overview, Expiring Soon,
// and Users Directory sections need in one call: every signed-up user
// joined against `subscriptions` (resident) and `medstudent_qb_access`
// (med-student question bank), plus pre-aggregated counts so the client
// doesn't need to re-derive windowed stats from a huge user list.
//
// Protected by ADMIN_SECRET env var (same as the other admin-*.js files).
// Set X-Admin-Secret header to the value of ADMIN_SECRET.
//
// No new tables/migrations — reads only from auth.users, subscriptions,
// and medstudent_qb_access, all of which already exist.
// ============================================================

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

export default async function handler(req, res) {
  if (!checkAdmin(req)) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const [authUsers, subsResult, msResult] = await Promise.all([
      listAllUsers(),
      supabaseAdmin.from('subscriptions').select('*'),
      supabaseAdmin.from('medstudent_qb_access').select('*'),
    ])

    if (subsResult.error) throw subsResult.error
    if (msResult.error) throw msResult.error

    const subsByUser = new Map(subsResult.data.map(row => [row.user_id, row]))
    const msByUser = new Map(msResult.data.map(row => [row.user_id, row]))

    // ── Join into one row per user ──────────────────────────────
    const users = authUsers.map(u => {
      const sub = subsByUser.get(u.id) ?? null
      const ms = msByUser.get(u.id) ?? null
      return {
        id: u.id,
        email: u.email ?? '(no email)',
        signedUpAt: u.created_at,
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
    console.error('[admin-overview] error:', err.message)
    return res.status(500).json({ error: err.message })
  }
}
