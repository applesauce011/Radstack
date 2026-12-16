import { create } from 'zustand'
import { supabase } from '../lib/supabase'
import { getAllCards } from '../data/index'
import { normalizeRating, effectiveMemory, rateMemory } from '../utils/coach/schedule'
import { useCoachStore } from './coachStore'

// cardId → subspecialtyId, built once from the static deck data.
// Used to bucket dailyActivity by subspecialty without threading an
// extra argument through every setCardState call site.
const CARD_SUBSPECIALTY = new Map(getAllCards().map(c => [c.id, c.subspecialtyId]))

// Builds a YYYY-MM-DD key from the LOCAL calendar day (not UTC) so
// "today" lines up with the day the user actually experiences —
// new Date().toISOString() is UTC and rolls over at the wrong time
// for anyone outside that timezone.
export function localDateKey(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

// ─────────────────────────────────────────────────────────────
// Progress Store
//
// Tables:
//   card_progress  (user_id, card_id, state, + Study Coach memory columns)
//                  — one row per rated card. state is the LAST rating:
//                  got_it | partial | missed ('flagged' = legacy Missed).
//                  stability/difficulty/reps/lapses/streak/last_review_at
//                  are the FSRS memory record (utils/coach/fsrs.js), updated
//                  on EVERY rating — coach on or off, free or premium — so
//                  the coach always has real history to work from.
//   user_meta      (user_id, last_studied)    — one row per user
//
// Write strategy:
//   • Optimistic update applied synchronously for instant UI feedback.
//   • All DB writes go through a per-user serial queue so rapid card
//     swiping never fires concurrent requests.
//   • Queue resets on every user change (login/logout) to prevent
//     stale writes from a prior session from bleeding through.
//   • UPSERT (INSERT … ON CONFLICT UPDATE) is used for all writes —
//     atomic, no split insert/update logic, works perfectly with RLS.
//   • On write failure the affected card is reverted individually
//     without disturbing any other concurrent optimistic updates.
//
// Load strategy:
//   • DB is always the source of truth — no merging with stale memory.
//   • For a user reload (TOKEN_REFRESHED), existing progress is kept
//     visible while the fetch runs so the UI never flashes empty.
//   • loadForUser(null) clears all state immediately.
// ─────────────────────────────────────────────────────────────

export const CARD_STATE = {
  UNSEEN:  'unseen',
  GOT_IT:  'got_it',
  PARTIAL: 'partial',
  MISSED:  'missed',
}

const EMPTY_META = () => ({ lastStudied: {}, studyDates: [], dailyActivity: {} })

// DB row → memory record ({ s, d, reps, lapses, streak, last }), or null
// for rows saved before the Study Coach existed (no FSRS columns yet).
function rowToMemory(row) {
  if (row.stability == null || row.last_review_at == null) return null
  return {
    s: row.stability,
    d: row.difficulty,
    reps: row.reps ?? 0,
    lapses: row.lapses ?? 0,
    streak: row.streak ?? 0,
    last: new Date(row.last_review_at).getTime(),
  }
}

function memoryToColumns(mem) {
  return {
    stability: mem.s,
    difficulty: mem.d,
    reps: mem.reps,
    lapses: mem.lapses,
    streak: mem.streak,
    last_review_at: new Date(mem.last).toISOString(),
  }
}

// ── Per-user serial write queue ───────────────────────────────
// Resets automatically whenever the active user changes.
let _queue       = Promise.resolve()
let _queueUserId = null

function enqueue(userId, task) {
  if (_queueUserId !== userId) {
    // New or different user — discard any queued writes from the old session.
    _queue       = Promise.resolve()
    _queueUserId = userId
  }
  _queue = _queue
    .then(task)
    .catch(err => console.error('[progress] write threw:', err?.message ?? err))
}

// ─────────────────────────────────────────────────────────────

export const useProgressStore = create((set, get) => ({
  userId:   null,
  progress: {},              // { [cardId]: 'got_it' | 'partial' | 'missed' }
  // { [cardId]: memory record } — raw FSRS columns from the DB. Read through
  // getMemory(), which also re-seeds legacy rows and honors a coach reset.
  memory: {},
  // { [cardId]: timestamp (ms) } — last state-change time. Additive, used only
  // by the Stats page mastery-over-time chart; never read by the core study flow.
  updatedAt: {},
  // studyDates: sorted ISO date strings. dailyActivity: { [date]: { total, new, bySubspecialty } } —
  // total counts every rating that day (repeats included), new counts
  // only actions on cards that were previously unseen, bySubspecialty breaks total down
  // per subspecialty id (used by the Dashboard's "This Week" timeline and recommendations).
  meta:     { lastStudied: {}, studyDates: [], dailyActivity: {} },
  isSynced: false,           // true once the initial DB load has completed

  // ── loadForUser ───────────────────────────────────────────────
  // Called from App.jsx on INITIAL_SESSION, SIGNED_IN, and
  // TOKEN_REFRESHED (when isSynced is false after a race condition).
  //
  // Passing null clears all state (used on logout).
  // Passing the same userId that's already loaded does a silent
  // background refresh without clearing the visible progress.
  loadForUser: async (userId) => {
    if (!userId) {
      // Discard any queued writes — the session is gone.
      _queue       = Promise.resolve()
      _queueUserId = null
      set({ userId: null, progress: {}, memory: {}, updatedAt: {}, meta: EMPTY_META(), isSynced: false })
      return
    }

    // Reset the write queue ONLY when the user changes.
    // For same-user reloads (e.g. TOKEN_REFRESHED background sync),
    // keep the existing queue so any in-flight card-state writes
    // from the current session aren't orphaned and lost.
    if (_queueUserId !== userId) {
      _queue       = Promise.resolve()
      _queueUserId = userId
    }

    const isNewUser = get().userId !== userId
    if (isNewUser) {
      // Different user — clear immediately to avoid showing someone
      // else's data while the fetch runs.
      set({ userId, progress: {}, memory: {}, updatedAt: {}, meta: EMPTY_META(), isSynced: false })
    } else {
      // Same user (e.g. TOKEN_REFRESHED reload) — keep existing progress
      // visible while we re-fetch so the UI doesn't flash empty.
      set({ isSynced: false })
    }

    const [progressRes, metaRes] = await Promise.all([
      // select('*') rather than a column list: the Study Coach columns are
      // read when present, and a database that hasn't had the coach
      // migration yet still loads everyone's progress normally.
      supabase
        .from('card_progress')
        .select('*')
        .eq('user_id', userId),
      supabase
        .from('user_meta')
        .select('last_studied')
        .eq('user_id', userId)
        .maybeSingle(),
    ])

    // Guard: bail if the user changed while we were fetching.
    if (get().userId !== userId) return

    if (progressRes.error) console.error('[progress] load error:', progressRes.error.message)
    if (metaRes.error)     console.error('[progress] meta error:', metaRes.error.message)

    // Only mark as synced when both fetches succeeded.
    // If either failed (e.g. RLS blocked due to a stale token),
    // isSynced stays false so TOKEN_REFRESHED can retry.
    const synced = !progressRes.error && !metaRes.error

    const progress = {}
    const updatedAt = {}
    const memory = {}
    for (const row of progressRes.data ?? []) {
      const { card_id, state, updated_at } = row
      progress[card_id] = normalizeRating(state)
      updatedAt[card_id] = updated_at ? new Date(updated_at).getTime() : Date.now()
      const mem = rowToMemory(row)
      if (mem) memory[card_id] = mem
    }

    // Extract studyDates/dailyActivity from their keys stored inside last_studied JSONB.
    // Strip them out so lastStudied only contains subspecialty timestamps.
    const rawMeta = metaRes.data?.last_studied ?? {}
    const studyDates = Array.isArray(rawMeta._study_dates) ? rawMeta._study_dates : []
    const dailyActivity = (rawMeta._daily_activity && typeof rawMeta._daily_activity === 'object')
      ? rawMeta._daily_activity
      : {}
    const lastStudied = { ...rawMeta }
    delete lastStudied._study_dates
    delete lastStudied._daily_activity

    set({
      progress,
      memory,
      updatedAt,
      meta:     { lastStudied, studyDates, dailyActivity },
      isSynced: synced,
    })
  },

  // ── setCardState ──────────────────────────────────────────────
  // Records a rating (got_it | partial | missed) for one card, or clears it
  // (unseen). Applies optimistically, updates the card's FSRS memory record,
  // then queues the DB write. Reverts only this card on failure.
  //
  // opts.base — re-rating the same card instance within a study session
  // (← back, then rate again) passes the snapshot returned by the FIRST
  // rating, so the new rating replaces it instead of stacking a second
  // review on top.
  //
  // Returns a snapshot of the card's state before this call.
  setCardState: (cardId, state, opts = {}) => {
    const { userId } = get()
    const snapshot = {
      state:     get().progress[cardId] ?? CARD_STATE.UNSEEN,
      raw:       get().memory[cardId] ?? null,
      updatedAt: get().updatedAt[cardId] ?? null,
    }
    if (!userId) {
      console.warn('[progress] no active user — write skipped')
      return snapshot
    }

    const prev = snapshot.state
    const prevAt = snapshot.updatedAt
    const prevRaw = snapshot.raw
    const today = localDateKey()
    const base = opts.base ?? snapshot
    const isNew = !opts.base && prev === CARD_STATE.UNSEEN
    const subspecialtyId = CARD_SUBSPECIALTY.get(cardId)
    const now = Date.now()

    let nextMem = null
    if (state !== CARD_STATE.UNSEEN) {
      const resetAt = useCoachStore.getState().settings.scheduleResetAt
      const baseState = base.state === CARD_STATE.UNSEEN ? null : base.state
      const baseMem = effectiveMemory(base.raw, baseState, base.updatedAt, resetAt)
      nextMem = rateMemory(baseMem, state, now)
    }

    // Optimistic update
    set(s => {
      const next = { ...s.progress }
      const nextAt = { ...s.updatedAt }
      const nextMemory = { ...s.memory }
      if (state === CARD_STATE.UNSEEN) { delete next[cardId]; delete nextAt[cardId]; delete nextMemory[cardId] }
      else { next[cardId] = state; nextAt[cardId] = now; nextMemory[cardId] = nextMem }
      return { progress: next, updatedAt: nextAt, memory: nextMemory }
    })

    // Daily activity: every rating counts as "done today", even a repeat of
    // a card that was already rated. Only cards that were previously unseen
    // count toward "new" for the day. Changing the rating of the same card
    // in the same session (opts.base) is a correction, not another card.
    const countsToday = state !== CARD_STATE.UNSEEN && !opts.base
    if (countsToday) {
      set(s => {
        const day = s.meta.dailyActivity[today] ?? { total: 0, new: 0, bySubspecialty: {} }
        const bySubspecialty = { ...day.bySubspecialty }
        if (subspecialtyId) bySubspecialty[subspecialtyId] = (bySubspecialty[subspecialtyId] ?? 0) + 1
        return {
          meta: {
            ...s.meta,
            dailyActivity: {
              ...s.meta.dailyActivity,
              [today]: { total: day.total + 1, new: day.new + (isNew ? 1 : 0), bySubspecialty },
            },
          },
        }
      })
      if (userId) get().persistMeta(userId)
    }

    const revert = () => {
      set(s => {
        const next = { ...s.progress }
        const nextAt = { ...s.updatedAt }
        const nextMemory = { ...s.memory }
        if (prev === CARD_STATE.UNSEEN) { delete next[cardId]; delete nextAt[cardId] }
        else { next[cardId] = prev; if (prevAt) nextAt[cardId] = prevAt; else delete nextAt[cardId] }
        if (prevRaw) nextMemory[cardId] = prevRaw
        else delete nextMemory[cardId]
        return { progress: next, updatedAt: nextAt, memory: nextMemory }
      })

      // Undo the dailyActivity bump made above, if any — otherwise a failed
      // write would still count toward "Cards Done Today".
      if (countsToday) {
        set(s => {
          const day = s.meta.dailyActivity[today]
          if (!day) return {}
          const bySubspecialty = { ...day.bySubspecialty }
          if (subspecialtyId && bySubspecialty[subspecialtyId]) {
            bySubspecialty[subspecialtyId] = Math.max(0, bySubspecialty[subspecialtyId] - 1)
            if (bySubspecialty[subspecialtyId] === 0) delete bySubspecialty[subspecialtyId]
          }
          return {
            meta: {
              ...s.meta,
              dailyActivity: {
                ...s.meta.dailyActivity,
                [today]: {
                  total: Math.max(0, day.total - 1),
                  new: Math.max(0, day.new - (isNew ? 1 : 0)),
                  bySubspecialty,
                },
              },
            },
          }
        })
        if (userId) get().persistMeta(userId)
      }
    }

    enqueue(userId, async () => {
      // If the user changed while this write was queued, discard it.
      if (get().userId !== userId) return

      if (state === CARD_STATE.UNSEEN) {
        const { error } = await supabase
          .from('card_progress')
          .delete()
          .eq('user_id', userId)
          .eq('card_id', cardId)
        if (error) { console.error('[progress] delete error:', error.message); revert() }
        return
      }

      // UPSERT — atomically inserts or updates the row.
      // The onConflict target matches the composite PRIMARY KEY (user_id, card_id).
      const { error } = await supabase
        .from('card_progress')
        .upsert(
          { user_id: userId, card_id: cardId, state, ...memoryToColumns(nextMem) },
          { onConflict: 'user_id,card_id' }
        )
      if (error) { console.error('[progress] upsert error:', error.message); revert() }
    })

    return snapshot
  },

  // ── recordStudied ─────────────────────────────────────────────
  // Records the current timestamp as the last time this subspecialty
  // was studied, and adds today to the studyDates streak array.
  // Fire-and-forget — progress is never reverted here.
  recordStudied: (subspecialtyId) => {
    const { userId } = get()
    const now = Date.now()
    const today = localDateKey()

    set(s => {
      const prevDates = s.meta.studyDates ?? []
      const studyDates = prevDates.includes(today)
        ? prevDates
        : [...prevDates, today].sort().slice(-90)
      return {
        meta: {
          ...s.meta,
          lastStudied: { ...s.meta.lastStudied, [subspecialtyId]: now },
          studyDates,
        },
      }
    })

    if (!userId) return
    get().persistMeta(userId)
  },

  // ── persistMeta ───────────────────────────────────────────────
  // Persists lastStudied + studyDates + dailyActivity together under the
  // existing last_studied JSONB column. Routed through the same per-user
  // serial queue as card writes so rapid card actions (each of which bumps
  // dailyActivity) never race each other and clobber the row out of order.
  persistMeta: (userId) => {
    enqueue(userId, async () => {
      if (get().userId !== userId) return
      const { lastStudied, studyDates, dailyActivity } = get().meta
      const { error } = await supabase
        .from('user_meta')
        .upsert(
          { user_id: userId, last_studied: { ...lastStudied, _study_dates: studyDates, _daily_activity: dailyActivity } },
          { onConflict: 'user_id' }
        )
      if (error) console.error('[progress] persistMeta error:', error.message)
    })
  },

  // ── resetDeck ─────────────────────────────────────────────────
  resetDeck: async (cardIds) => {
    const { userId } = get()

    set(s => {
      const next = { ...s.progress }
      const nextMemory = { ...s.memory }
      const nextAt = { ...s.updatedAt }
      cardIds.forEach(id => { delete next[id]; delete nextMemory[id]; delete nextAt[id] })
      return { progress: next, memory: nextMemory, updatedAt: nextAt }
    })

    if (!userId) return

    const { error } = await supabase
      .from('card_progress')
      .delete()
      .eq('user_id', userId)
      .in('card_id', cardIds)
    if (error) console.error('[progress] resetDeck error:', error.message)
  },

  // ── Synchronous getters ───────────────────────────────────────
  getCardState: (cardId) => get().progress[cardId] ?? CARD_STATE.UNSEEN,

  // The FSRS memory record the Study Coach should use for this card, or
  // null if it has never been rated.
  getMemory: (cardId) => {
    const rating = get().progress[cardId]
    if (!rating) return null
    const resetAt = useCoachStore.getState().settings.scheduleResetAt
    return effectiveMemory(get().memory[cardId] ?? null, rating, get().updatedAt[cardId], resetAt)
  },

  getStudyDates: () => get().meta.studyDates ?? [],

  getStreak: () => {
    const dates = get().meta.studyDates ?? []
    if (dates.length === 0) return 0
    const dateSet = new Set(dates)
    let streak = 0
    const d = new Date()
    // Today still counts as open: if you haven't studied yet today, the
    // streak runs up to yesterday. It only breaks once a whole day passes
    // with no studying.
    if (!dateSet.has(localDateKey(d))) d.setDate(d.getDate() - 1)
    // Walk backwards; stop at the first missing day
    while (true) {
      const key = localDateKey(d)
      if (dateSet.has(key)) {
        streak++
        d.setDate(d.getDate() - 1)
      } else {
        break
      }
    }
    return streak
  },

  getStatsForCards: (cards) => {
    const { progress } = get()
    let unseen = 0, gotIt = 0, partial = 0, missed = 0
    const seenIds = new Set()
    for (const { id } of cards) {
      if (seenIds.has(id)) continue // a study session can hold repeats of one card
      seenIds.add(id)
      const s = progress[id] ?? CARD_STATE.UNSEEN
      if      (s === CARD_STATE.GOT_IT)  gotIt++
      else if (s === CARD_STATE.PARTIAL) partial++
      else if (s === CARD_STATE.MISSED)  missed++
      else                               unseen++
    }
    return { unseen, gotIt, partial, missed, toReview: partial + missed, total: seenIds.size }
  },

  getLastStudiedTimestamp: (subspecialtyId) => get().meta.lastStudied[subspecialtyId] ?? 0,

  getTodayActivity: () => {
    const today = localDateKey()
    return get().meta.dailyActivity[today] ?? { total: 0, new: 0, bySubspecialty: {} }
  },

  // Raw per-day activity for an arbitrary local-date key (YYYY-MM-DD) —
  // used by the Dashboard's "This Week" timeline and recommendation engine.
  getDailyActivity: (dateKey) => get().meta.dailyActivity[dateKey] ?? { total: 0, new: 0, bySubspecialty: {} },
}))
