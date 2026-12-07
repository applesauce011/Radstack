import { create } from 'zustand'
import { supabase } from '../lib/supabase'
import { DEFAULT_COACH_SETTINGS } from '../utils/coach/schedule'

// ─────────────────────────────────────────────────────────────
// Study Coach settings store
//
// Column: user_meta.coach_settings (JSONB) — written ONLY by this store,
// through its own serial queue. Same reasoning as the Differential Sprint
// activity column: two stores doing a full-column upsert on one column
// would race; separate columns never do.
//
// The coach is Premium-only: callers combine these settings with
// subscriptionStore.hasAccess via isCoachOn().
// ─────────────────────────────────────────────────────────────

let _queue       = Promise.resolve()
let _queueUserId = null

function enqueue(userId, task) {
  if (_queueUserId !== userId) {
    _queue       = Promise.resolve()
    _queueUserId = userId
  }
  _queue = _queue
    .then(task)
    .catch(err => console.error('[coach] write threw:', err?.message ?? err))
}

export const useCoachStore = create((set, get) => ({
  userId:    null,
  settings:  { ...DEFAULT_COACH_SETTINGS },
  isLoaded:  false,
  loadError: false,   // true if the coach column couldn't be read (e.g. migration not run)

  // Called from App.jsx's auth listener alongside the progress load.
  loadForUser: async (userId) => {
    if (!userId) {
      _queue       = Promise.resolve()
      _queueUserId = null
      set({ userId: null, settings: { ...DEFAULT_COACH_SETTINGS }, isLoaded: false, loadError: false })
      return
    }
    if (_queueUserId !== userId) {
      _queue       = Promise.resolve()
      _queueUserId = userId
    }
    if (get().userId !== userId) {
      set({ userId, settings: { ...DEFAULT_COACH_SETTINGS }, isLoaded: false, loadError: false })
    }

    const { data, error } = await supabase
      .from('user_meta')
      .select('coach_settings')
      .eq('user_id', userId)
      .maybeSingle()

    if (get().userId !== userId) return
    if (error) {
      console.error('[coach] load error:', error.message)
      set({ isLoaded: true, loadError: true })
      return
    }
    set({
      settings: { ...DEFAULT_COACH_SETTINGS, ...(data?.coach_settings ?? {}) },
      isLoaded: true,
      loadError: false,
    })
  },

  // Merges `patch` into the settings, optimistically, then persists the
  // whole settings object to user_meta.coach_settings.
  updateSettings: (patch) => {
    const { userId } = get()
    const prev = get().settings
    const next = { ...prev, ...patch }
    // Remember when the coach was first switched on (spreads out cards
    // rated before then — see BACKLOG_DAYS in schedule.js).
    if (!next.startedAt && (next.flashcards || next.sprint)) next.startedAt = Date.now()
    set({ settings: next })
    if (!userId) return

    enqueue(userId, async () => {
      if (get().userId !== userId) return
      const { error } = await supabase
        .from('user_meta')
        .upsert({ user_id: userId, coach_settings: get().settings }, { onConflict: 'user_id' })
      if (error) {
        console.error('[coach] save error:', error.message)
        // Only roll back if nothing newer has been applied since.
        if (get().settings === next) set({ settings: prev })
      }
    })
  },
}))

// Is the coach switched on for 'flashcards' or 'sprint'? Premium only.
export function isCoachOn(settings, hasAccess, kind) {
  return !!hasAccess && !!settings?.[kind]
}
