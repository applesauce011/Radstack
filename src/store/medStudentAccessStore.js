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

export const useMedStudentAccessStore = create((set, get) => ({
  access: null,        // raw row from DB, or null
  isLoaded: false,
  hasQbAccess: false,

  loadAccess: async (userId) => {
    if (!userId) {
      set({ access: null, isLoaded: true, hasQbAccess: false })
      return
    }

    const { data, error } = await supabase
      .from('medstudent_qb_access')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle()

    if (error) {
      console.error('[msqb-access] load error:', error.message)
      set({ access: null, isLoaded: true, hasQbAccess: false })
      return
    }

    set({ access: data, isLoaded: true, hasQbAccess: isAccessActive(data) })
  },

  refresh: async () => {
    const { data: { session } } = await supabase.auth.getSession()
    const userId = session?.user?.id
    if (!userId) return
    await get().loadAccess(userId)
  },

  clear: () => set({ access: null, isLoaded: false, hasQbAccess: false }),

  // ── Dev-only testing helper (never used in production) ──────────────
  // Overrides local state only — never writes to Supabase — so the site
  // owner can preview the unlocked question bank experience without a
  // real Stripe payment. Mirrors subscriptionStore.simulateExpired()'s
  // approach. The button that calls this is itself gated on
  // import.meta.env.DEV (see MedStudentQuestionBankPage.jsx), so this can
  // never be reached on the live production build.
  simulated: false,
  simulatePremium: () => set({ hasQbAccess: true, simulated: true }),
  restoreReal: async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (session?.user?.id) await get().loadAccess(session.user.id)
    else set({ access: null, hasQbAccess: false })
    set({ simulated: false })
  },
}))
