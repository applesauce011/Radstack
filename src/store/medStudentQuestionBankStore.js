import { create } from 'zustand'
import { supabase } from '../lib/supabase'
import { MSQB_STATE } from '../data/medstudents/questionBank/types'

// ─────────────────────────────────────────────────────────────
// Med-Student Question Bank — Progress Store
//
// Mirrors store/progressStore.js's pattern (optimistic update, per-user
// serial write queue, UPSERT writes, DB-is-source-of-truth loads) but is a
// fully separate store and table — zero overlap with resident card_progress
// or differentialSprint progress. No row for a question = 'unseen'.
//
// Table: medstudent_qb_progress (user_id, question_id, state, updated_at)
// Also tracks a lightweight local-only streak via localStorage (per-viewer
// convenience, not synced) so anonymous/free-preview users still see
// momentum before creating an account.
// ─────────────────────────────────────────────────────────────

let _queue = Promise.resolve()
let _queueUserId = null

function enqueue(userId, task) {
  if (_queueUserId !== userId) {
    _queue = Promise.resolve()
    _queueUserId = userId
  }
  _queue = _queue
    .then(task)
    .catch(err => console.error('[msqb-progress] write threw:', err?.message ?? err))
}

function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

function readLocalStreakDates() {
  try {
    const raw = localStorage.getItem('msqb_streak_dates')
    const arr = raw ? JSON.parse(raw) : []
    return Array.isArray(arr) ? arr : []
  } catch {
    return []
  }
}

function writeLocalStreakDates(dates) {
  try {
    localStorage.setItem('msqb_streak_dates', JSON.stringify(dates))
  } catch {
    // ignore — streak is a convenience, never load-bearing
  }
}

export const useMedStudentQuestionBankStore = create((set, get) => ({
  userId: null,
  progress: {},     // { [questionId]: 'correct' | 'incorrect' }
  flagged: {},      // { [questionId]: true } — only present keys are flagged
  isSynced: false,

  loadForUser: async (userId) => {
    if (!userId) {
      _queue = Promise.resolve()
      _queueUserId = null
      set({ userId: null, progress: {}, flagged: {}, isSynced: false })
      return
    }

    if (_queueUserId !== userId) {
      _queue = Promise.resolve()
      _queueUserId = userId
    }

    const isNewUser = get().userId !== userId
    if (isNewUser) {
      set({ userId, progress: {}, flagged: {}, isSynced: false })
    } else {
      set({ isSynced: false })
    }

    const { data, error } = await supabase
      .from('medstudent_qb_progress')
      .select('question_id, state, flagged')
      .eq('user_id', userId)

    if (get().userId !== userId) return // user changed while fetching

    if (error) {
      console.error('[msqb-progress] load error:', error.message)
      set({ isSynced: false })
      return
    }

    const progress = {}
    const flagged = {}
    for (const row of data ?? []) {
      if (row.state) progress[row.question_id] = row.state
      if (row.flagged) flagged[row.question_id] = true
    }
    set({ progress, flagged, isSynced: true })
  },

  // Records an answer: optimistic update, then queued UPSERT. Reverts only
  // this question on failure (same pattern as progressStore.setCardState).
  recordAnswer: (questionId, isCorrect) => {
    const { userId } = get()
    const state = isCorrect ? MSQB_STATE.CORRECT : MSQB_STATE.INCORRECT
    const prev = get().progress[questionId]

    set(s => ({ progress: { ...s.progress, [questionId]: state } }))
    get().bumpLocalStreak()

    if (!userId) return // anonymous free-preview — local-only, no DB write

    const revert = () => set(s => {
      const next = { ...s.progress }
      if (prev) next[questionId] = prev
      else delete next[questionId]
      return { progress: next }
    })

    enqueue(userId, async () => {
      if (get().userId !== userId) return
      const { error } = await supabase
        .from('medstudent_qb_progress')
        .upsert({ user_id: userId, question_id: questionId, state }, { onConflict: 'user_id,question_id' })
      if (error) { console.error('[msqb-progress] upsert error:', error.message); revert() }
    })
  },

  // Flagging is independent of answer state (a question can be flagged
  // before it's ever answered) — the upsert only ever includes the
  // `flagged` column, so it never clobbers an existing `state` value, and
  // recordAnswer's upsert never includes `flagged`, so the reverse holds too.
  toggleFlag: (questionId) => {
    const { userId } = get()
    const wasFlagged = !!get().flagged[questionId]
    const nextFlagged = !wasFlagged

    set(s => {
      const next = { ...s.flagged }
      if (nextFlagged) next[questionId] = true
      else delete next[questionId]
      return { flagged: next }
    })

    if (!userId) return // anonymous free-preview — local-only, no DB write

    const revert = () => set(s => {
      const next = { ...s.flagged }
      if (wasFlagged) next[questionId] = true
      else delete next[questionId]
      return { flagged: next }
    })

    enqueue(userId, async () => {
      if (get().userId !== userId) return
      const { error } = await supabase
        .from('medstudent_qb_progress')
        .upsert({ user_id: userId, question_id: questionId, flagged: nextFlagged }, { onConflict: 'user_id,question_id' })
      if (error) { console.error('[msqb-progress] flag upsert error:', error.message); revert() }
    })
  },

  isFlagged: (questionId) => !!get().flagged[questionId],

  resetProgress: async (questionIds) => {
    const { userId } = get()
    set(s => {
      const next = { ...s.progress }
      questionIds.forEach(id => delete next[id])
      return { progress: next }
    })
    if (!userId) return
    const { error } = await supabase
      .from('medstudent_qb_progress')
      .delete()
      .eq('user_id', userId)
      .in('question_id', questionIds)
    if (error) console.error('[msqb-progress] resetProgress error:', error.message)
  },

  getStatsForQuestions: (questions) => {
    const { progress } = get()
    let unseen = 0, correct = 0, incorrect = 0
    for (const { id } of questions) {
      const s = progress[id]
      if (s === MSQB_STATE.CORRECT) correct++
      else if (s === MSQB_STATE.INCORRECT) incorrect++
      else unseen++
    }
    return { unseen, correct, incorrect, total: questions.length }
  },

  // ── Local-only streak (localStorage, per-viewer, never synced) ─────
  bumpLocalStreak: () => {
    const today = todayKey()
    const dates = readLocalStreakDates()
    if (!dates.includes(today)) {
      const next = [...dates, today].sort().slice(-90)
      writeLocalStreakDates(next)
    }
  },

  getLocalStreak: () => {
    const dates = readLocalStreakDates()
    if (dates.length === 0) return 0
    const dateSet = new Set(dates)
    let streak = 0
    const d = new Date()
    while (true) {
      const key = d.toISOString().slice(0, 10)
      if (dateSet.has(key)) { streak++; d.setDate(d.getDate() - 1) }
      else break
    }
    return streak
  },
}))
