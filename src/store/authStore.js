import { create } from 'zustand'
import { supabase } from '../lib/supabase'
import { trackCompleteRegistration } from '../utils/metaPixel'

// ─────────────────────────────────────────────────────────────
// Auth Store
//
// State machine:
//   isLoading:true  → app opened, waiting for INITIAL_SESSION
//   isLoading:false + isAuthenticated:false → no active session
//   isLoading:false + isAuthenticated:true  → session active
//
// All auth state changes are driven exclusively by the
// onAuthStateChange listener in App.jsx. The store only holds
// state and exposes actions — it never subscribes to Supabase
// events itself, preventing double-subscription bugs.
// ─────────────────────────────────────────────────────────────

function parseUser(supabaseUser) {
  if (!supabaseUser) return null
  return {
    id:    supabaseUser.id,
    email: supabaseUser.email,
    name:  supabaseUser.user_metadata?.name
           ?? supabaseUser.email?.split('@')[0]
           ?? 'User',
  }
}

export const useAuthStore = create((set) => ({
  user:            null,
  isAuthenticated: false,
  isLoading:       true,   // true until INITIAL_SESSION resolves

  // ── Internal — called only from App.jsx ──────────────────────

  // Mark a user as authenticated and force isLoading:true so
  // RequireAuth shows AppLoader while progress is being fetched.
  // Always call _resolveLoading() after this.
  _setUserPending: (supabaseUser) => {
    set({
      user:            parseUser(supabaseUser),
      isAuthenticated: true,
      isLoading:       true,   // explicit — holds the loading screen open
    })
  },

  // Resolve the loading gate. Atomically updates the full auth
  // state and clears isLoading. Safe to call multiple times.
  _resolveLoading: (supabaseUser = null) => {
    set({
      user:            parseUser(supabaseUser),
      isAuthenticated: !!supabaseUser,
      isLoading:       false,
    })
  },

  // ── Public actions ────────────────────────────────────────────

  login: async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return { success: false, error: error.message }
    // The SIGNED_IN event fires automatically and App.jsx handles
    // the rest — no extra work needed here.
    return { success: true }
  },

  register: async (name, email, password, accountType) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      // name + account_type land in auth.users.raw_user_meta_data.
      // account_type is the user's own "I'm a Resident" / "I'm a Med
      // Student" pick from the signup form — self-identification, not
      // derived from any purchase.
      options: { data: { name, account_type: accountType === 'medstudent' ? 'medstudent' : 'resident' } },
    })
    if (error) return { success: false, error: error.message }
    // Meta Pixel: Supabase has confirmed the account was created. With email
    // confirmation on, signing up with an already-registered email returns
    // no error but a placeholder user with an empty `identities` list, so
    // only count it when a real identity was created.
    if (data.user?.identities?.length > 0) trackCompleteRegistration()
    // Email confirmation required → data.session is null until verified.
    if (data.user && !data.session) return { success: true, needsConfirmation: true }
    // Confirmation disabled → session is live immediately.
    return { success: true }
  },

  logout: async () => {
    try {
      await supabase.auth.signOut()
      // SIGNED_OUT event in App.jsx will call _resolveLoading(null),
      // clearing the user and setting isAuthenticated:false.
    } catch (err) {
      console.warn('[auth] signOut error:', err?.message)
      // Server-side call failed — force a local-scope signout so the
      // Supabase session is removed from localStorage. Without this,
      // a page refresh would re-authenticate the user from the cached session.
      try { await supabase.auth.signOut({ scope: 'local' }) } catch {}
      set({ user: null, isAuthenticated: false, isLoading: false })
    }
  },
}))
