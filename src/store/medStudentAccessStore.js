import { create } from 'zustand'
import { supabase } from '../lib/supabase'

// ─────────────────────────────────────────────────────────────
// Med-Student Question Bank — Access Store
//
// Mirrors subscriptionStore.js's pattern (state driven externally from
// App.jsx's onAuthStateChange handler) but reads a completely separate
// table (medstudent_qb_access) and has no concept of plan_type/lifetime —
// just a single time-limited unlock. Never touches subscriptionStore or
// the resident `subscriptions` table.
//
// To tell what kind of account a user has: check useSubscriptionStore
// for resident access, and this store for med-student question-bank
// access, independently — a user can have either, both, or neither.
// ─────────────────────────────────────────────────────────────

function isAccessActive(row) {
  if (!row || !row.expires_at) return false
  return new Date(row.expires_at) > new Date()
}

const DAY_MS = 24 * 60 * 60 * 1000

// Whole days remaining until expires_at, or null if there's no active,
// time-limited row to count down.
function getDaysUntilExpiry(row) {
  if (!isAccessActive(row)) return null
  return Math.ceil((new Date(row.expires_at).getTime() - Date.now()) / DAY_MS)
}

// True when access is still active but will lapse within `thresholdDays` —
// mirrors subscriptionStore's isExpiringSoon so the same banner/reminder
// pattern can be reused for the med-student question bank.
function computeExpiringSoon(row, thresholdDays = 7) {
  const days = getDaysUntilExpiry(row)
  return days !== null && days >= 0 && days <= thresholdDays
}

export const useMedStudentAccessStore = create((set, get) => ({
  access: null,        // raw row from DB, or null
  isLoaded: false,
  hasQbAccess: false,
  daysUntilExpiry: null,
  isExpiringSoon: false,

  loadAccess: async (userId) => {
    if (!userId) {
      set({ access: null, isLoaded: true, hasQbAccess: false, daysUntilExpiry: null, isExpiringSoon: false })
      return
    }

    const { data, error } = await supabase
      .from('medstudent_qb_access')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle()

    if (error) {
      console.error('[msqb-access] load error:', error.message)
      set({ access: null, isLoaded: true, hasQbAccess: false, daysUntilExpiry: null, isExpiringSoon: false })
      return
    }

    set({
      access: data, isLoaded: true, hasQbAccess: isAccessActive(data),
      daysUntilExpiry: getDaysUntilExpiry(data),
      isExpiringSoon: computeExpiringSoon(data),
    })
  },

  refresh: async () => {
    const { data: { session } } = await supabase.auth.getSession()
    const userId = session?.user?.id
    if (!userId) return
    await get().loadAccess(userId)
  },

  clear: () => set({ access: null, isLoaded: false, hasQbAccess: false, daysUntilExpiry: null, isExpiringSoon: false }),

  // ── Dev-only testing helpers (never used in production) ─────────────
  // Override local state only — never write to Supabase — so the site
  // owner can preview the unlocked / expiring-soon / expired question-bank
  // states without a real Stripe payment or waiting for a real one to
  // lapse. Mirrors subscriptionStore.js's simulate* helpers. Every button
  // that calls these is itself gated on import.meta.env.DEV, so none of
  // this can be reached on the live production build.
  simulated: false,
  simulatePremium: () => set({ hasQbAccess: true, simulated: true, daysUntilExpiry: null, isExpiringSoon: false }),
  simulateExpiringSoon: (daysLeft = 2) => {
    const fakeAccess = { user_id: null, expires_at: new Date(Date.now() + daysLeft * DAY_MS).toISOString() }
    set({
      access: fakeAccess, hasQbAccess: true,
      daysUntilExpiry: getDaysUntilExpiry(fakeAccess),
      isExpiringSoon: computeExpiringSoon(fakeAccess),
      simulated: true,
    })
  },
  simulateExpired: () => {
    const fakeAccess = { user_id: null, expires_at: new Date(Date.now() - DAY_MS).toISOString() }
    set({ access: fakeAccess, hasQbAccess: false, daysUntilExpiry: null, isExpiringSoon: false, simulated: true })
  },
  restoreReal: async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (session?.user?.id) await get().loadAccess(session.user.id)
    else set({ access: null, hasQbAccess: false, daysUntilExpiry: null, isExpiringSoon: false })
    set({ simulated: false })
  },
}))
