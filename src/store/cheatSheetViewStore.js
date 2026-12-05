import { create } from 'zustand'
import { supabase } from '../lib/supabase'

// ─────────────────────────────────────────────────────────────
// Cheat Sheet View Store
//
// Table: cheat_sheet_views (user_id, sheet_id, last_viewed_at)
// One row per sheet the user has dwelt on for a full minute. No row
// = never meaningfully reviewed — see CheatSheetsPage.jsx's 60s gate,
// which decides WHEN to call recordView; this store doesn't gate
// anything itself, it just records what it's told.
//
// Isolated sibling of store/progressStore.js and
// store/differentialSprintProgressStore.js — same write strategy,
// separate table, own write queue.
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
    .catch(err => console.error('[cheat-sheet-views] write threw:', err?.message ?? err))
}

export const useCheatSheetViewStore = create((set, get) => ({
  userId: null,
  views: {},      // { [sheetId]: timestamp (ms) }
  isSynced: false,

  loadForUser: async (userId) => {
    if (!userId) {
      _queue       = Promise.resolve()
      _queueUserId = null
      set({ userId: null, views: {}, isSynced: false })
      return
    }

    if (_queueUserId !== userId) {
      _queue       = Promise.resolve()
      _queueUserId = userId
    }

    const isNewUser = get().userId !== userId
    if (isNewUser) {
      set({ userId, views: {}, isSynced: false })
    } else {
      set({ isSynced: false })
    }

    const { data, error } = await supabase
      .from('cheat_sheet_views')
      .select('sheet_id, last_viewed_at')
      .eq('user_id', userId)

    if (get().userId !== userId) return

    if (error) {
      console.error('[cheat-sheet-views] load error:', error.message)
      set({ isSynced: false })
      return
    }

    const views = {}
    for (const { sheet_id, last_viewed_at } of data ?? []) {
      views[sheet_id] = new Date(last_viewed_at).getTime()
    }
    set({ views, isSynced: true })
  },

  // Called once a sheet has been open and rendered for a full minute
  // (see CheatSheetsPage.jsx) — never on a quick open-and-bounce.
  recordView: (sheetId) => {
    const { userId } = get()
    if (!userId) return

    const now = Date.now()
    set(s => ({ views: { ...s.views, [sheetId]: now } }))

    enqueue(userId, async () => {
      if (get().userId !== userId) return
      const { error } = await supabase
        .from('cheat_sheet_views')
        .upsert(
          { user_id: userId, sheet_id: sheetId, last_viewed_at: new Date(now).toISOString() },
          { onConflict: 'user_id,sheet_id' }
        )
      if (error) console.error('[cheat-sheet-views] upsert error:', error.message)
    })
  },

  // ── Synchronous getters ───────────────────────────────────────
  getLastViewed: (sheetId) => get().views[sheetId] ?? 0,
}))
