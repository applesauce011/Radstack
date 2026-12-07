import { create } from 'zustand'
import { supabase } from '../lib/supabase'
import { DS_STATUS } from '../data/differentialSprint/types'
import { DIFFERENTIAL_SPRINT_QUESTION_BANK } from '../data/differentialSprint/questionBank'
import { localDateKey } from './progressStore'
import { useCoachStore } from './coachStore'
import { effectiveMemory, rateMemory } from '../utils/coach/schedule'

// questionId → subspecialties[] (a question can span more than one),
// built once from the static question bank. Used to bucket
// dailyActivity without threading an extra argument through every
// setQuestionStatus call site.
const QUESTION_SUBSPECIALTIES = new Map(
  DIFFERENTIAL_SPRINT_QUESTION_BANK.map(q => [q.id, q.subspecialties ?? []])
)

// ─────────────────────────────────────────────────────────────
// Differential Sprint Progress Store
//
// Table: differential_sprint_progress (user_id, question_id, status,
//        + Study Coach memory columns)
// One row per question the user has self-rated. No row = unseen.
// The FSRS memory columns (stability/difficulty/reps/lapses/streak/
// last_review_at — see utils/coach/fsrs.js) are updated on every rating.
//
// This is an isolated sibling of store/progressStore.js (which
// tracks flashcard got_it/partial/missed state) — same write strategy,
// separate table, separate id space, own write queue. Kept fully
// separate so Differential Sprint can never disturb flashcard
// progress.
//
// Write strategy (identical to progressStore.js):
//   • Optimistic update applied synchronously.
//   • DB writes go through a per-user serial queue.
//   • On write failure, only the affected question is reverted.
// ─────────────────────────────────────────────────────────────

// ── Per-user serial write queue ───────────────────────────────
let _queue       = Promise.resolve()
let _queueUserId = null

function enqueue(userId, task) {
  if (_queueUserId !== userId) {
    _queue       = Promise.resolve()
    _queueUserId = userId
  }
  _queue = _queue
    .then(task)
    .catch(err => console.error('[ds-progress] write threw:', err?.message ?? err))
}

// DB row ↔ memory record. Rows saved before the Study Coach existed have
// no FSRS columns yet → null (the coach re-seeds them from the rating).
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

// ─────────────────────────────────────────────────────────────

export const useDifferentialSprintProgressStore = create((set, get) => ({
  userId:   null,
  progress: {},     // { [questionId]: 'got_it' | 'partial' | 'missed' }
  memory: {},       // { [questionId]: raw FSRS memory record } — read via getMemory()
  updatedAt: {},    // { [questionId]: timestamp (ms) } — used by the Stats page trend chart
  // dailyActivity: { [date]: { total, new, bySubspecialty } } — own column
  // (user_meta.sprint_daily_activity), deliberately never sharing the
  // flashcard side's column. See migration_dashboard_redesign.sql.
  meta: { dailyActivity: {} },
  isSynced: false,

  // ── loadForUser ─────────────────────────────────────────────
  // Called lazily when the Differential Sprint page mounts
  // (not from the shared App.jsx auth listener — keeps this
  // feature's data loading fully isolated from the flashcard
  // progress/subscription loading critical path).
  loadForUser: async (userId) => {
    if (!userId) {
      _queue       = Promise.resolve()
      _queueUserId = null
      set({ userId: null, progress: {}, memory: {}, updatedAt: {}, meta: { dailyActivity: {} }, isSynced: false })
      return
    }

    if (_queueUserId !== userId) {
      _queue       = Promise.resolve()
      _queueUserId = userId
    }

    const isNewUser = get().userId !== userId
    if (isNewUser) {
      set({ userId, progress: {}, memory: {}, updatedAt: {}, meta: { dailyActivity: {} }, isSynced: false })
    } else {
      set({ isSynced: false })
    }

    const [progressRes, metaRes] = await Promise.all([
      // select('*'): reads the Study Coach columns when they exist, and
      // still loads normally on a database without the coach migration.
      supabase
        .from('differential_sprint_progress')
        .select('*')
        .eq('user_id', userId),
      supabase
        .from('user_meta')
        .select('sprint_daily_activity')
        .eq('user_id', userId)
        .maybeSingle(),
    ])

    if (get().userId !== userId) return

    if (progressRes.error) console.error('[ds-progress] load error:', progressRes.error.message)
    if (metaRes.error)     console.error('[ds-progress] meta error:', metaRes.error.message)

    const synced = !progressRes.error && !metaRes.error

    const progress = {}
    const updatedAt = {}
    const memory = {}
    for (const row of progressRes.data ?? []) {
      const { question_id, status, updated_at } = row
      progress[question_id] = status
      updatedAt[question_id] = updated_at ? new Date(updated_at).getTime() : Date.now()
      const mem = rowToMemory(row)
      if (mem) memory[question_id] = mem
    }
    const dailyActivity = metaRes.data?.sprint_daily_activity ?? {}

    set({ progress, memory, updatedAt, meta: { dailyActivity }, isSynced: synced })
  },

  // ── setQuestionStatus ────────────────────────────────────────
  // opts.base — re-rating the same question within one sprint passes the
  // snapshot returned by the first rating, so the new rating replaces it
  // instead of counting as a second review. Returns the pre-call snapshot.
  setQuestionStatus: (questionId, status, opts = {}) => {
    const { userId } = get()
    const snapshot = {
      state:     get().progress[questionId] ?? DS_STATUS.UNSEEN,
      raw:       get().memory[questionId] ?? null,
      updatedAt: get().updatedAt[questionId] ?? null,
    }
    if (!userId) {
      console.warn('[ds-progress] no active user — write skipped')
      return snapshot
    }

    const prev = snapshot.state
    const prevAt = snapshot.updatedAt
    const prevRaw = snapshot.raw
    const today = localDateKey()
    const subIds = QUESTION_SUBSPECIALTIES.get(questionId) ?? []
    const base = opts.base ?? snapshot
    const isNew = !opts.base && prev === DS_STATUS.UNSEEN
    const now = Date.now()

    let nextMem = null
    if (status !== DS_STATUS.UNSEEN) {
      const resetAt = useCoachStore.getState().settings.scheduleResetAt
      const baseState = base.state === DS_STATUS.UNSEEN ? null : base.state
      const baseMem = effectiveMemory(base.raw, baseState, base.updatedAt, resetAt)
      nextMem = rateMemory(baseMem, status, now)
    }

    set(s => {
      const next = { ...s.progress }
      const nextAt = { ...s.updatedAt }
      const nextMemory = { ...s.memory }
      if (status === DS_STATUS.UNSEEN) { delete next[questionId]; delete nextAt[questionId]; delete nextMemory[questionId] }
      else { next[questionId] = status; nextAt[questionId] = now; nextMemory[questionId] = nextMem }
      return { progress: next, updatedAt: nextAt, memory: nextMemory }
    })

    // Daily activity: any rating (got_it/partial/missed) counts, repeats
    // included — mirrors the flashcard side's "always reaffirm, always
    // count" behavior. A question tagged with more than one subspecialty
    // bumps each of them. Changing your mind on a question in the same
    // sprint (opts.base) is a correction, not another question.
    const countsToday = status !== DS_STATUS.UNSEEN && !opts.base
    if (countsToday) {
      set(s => {
        const day = s.meta.dailyActivity[today] ?? { total: 0, new: 0, bySubspecialty: {} }
        const bySubspecialty = { ...day.bySubspecialty }
        for (const subId of subIds) bySubspecialty[subId] = (bySubspecialty[subId] ?? 0) + 1
        return {
          meta: {
            ...s.meta,
            dailyActivity: {
              ...s.meta.dailyActivity,
              [today]: { total: day.total + 1, new: (day.new ?? 0) + (isNew ? 1 : 0), bySubspecialty },
            },
          },
        }
      })
      get().persistMeta(userId)
    }

    const revert = () => {
      set(s => {
        const next = { ...s.progress }
        const nextAt = { ...s.updatedAt }
        const nextMemory = { ...s.memory }
        if (prev === DS_STATUS.UNSEEN) { delete next[questionId]; delete nextAt[questionId] }
        else { next[questionId] = prev; if (prevAt) nextAt[questionId] = prevAt; else delete nextAt[questionId] }
        if (prevRaw) nextMemory[questionId] = prevRaw
        else delete nextMemory[questionId]
        return { progress: next, updatedAt: nextAt, memory: nextMemory }
      })

      if (countsToday) {
        set(s => {
          const day = s.meta.dailyActivity[today]
          if (!day) return {}
          const bySubspecialty = { ...day.bySubspecialty }
          for (const subId of subIds) {
            if (bySubspecialty[subId]) {
              bySubspecialty[subId] = Math.max(0, bySubspecialty[subId] - 1)
              if (bySubspecialty[subId] === 0) delete bySubspecialty[subId]
            }
          }
          return {
            meta: {
              ...s.meta,
              dailyActivity: {
                ...s.meta.dailyActivity,
                [today]: { total: Math.max(0, day.total - 1), new: Math.max(0, (day.new ?? 0) - (isNew ? 1 : 0)), bySubspecialty },
              },
            },
          }
        })
        get().persistMeta(userId)
      }
    }

    enqueue(userId, async () => {
      if (get().userId !== userId) return

      if (status === DS_STATUS.UNSEEN) {
        const { error } = await supabase
          .from('differential_sprint_progress')
          .delete()
          .eq('user_id', userId)
          .eq('question_id', questionId)
        if (error) { console.error('[ds-progress] delete error:', error.message); revert() }
        return
      }

      const { error } = await supabase
        .from('differential_sprint_progress')
        .upsert(
          { user_id: userId, question_id: questionId, status, ...memoryToColumns(nextMem) },
          { onConflict: 'user_id,question_id' }
        )
      if (error) { console.error('[ds-progress] upsert error:', error.message); revert() }
    })

    return snapshot
  },

  // ── persistMeta ───────────────────────────────────────────────
  // Persists dailyActivity to its own user_meta column. Routed through
  // the same per-user serial queue as question writes so rapid rating
  // (each of which bumps dailyActivity) never races itself out of order.
  // Writes ONLY sprint_daily_activity — never last_studied/daily_activity,
  // which belong exclusively to progressStore.js. Two stores doing a
  // read-modify-write upsert on the same column would race and silently
  // drop whichever wrote second; separate columns have no such risk.
  persistMeta: (userId) => {
    enqueue(userId, async () => {
      if (get().userId !== userId) return
      const { dailyActivity } = get().meta
      const { error } = await supabase
        .from('user_meta')
        .upsert({ user_id: userId, sprint_daily_activity: dailyActivity }, { onConflict: 'user_id' })
      if (error) console.error('[ds-progress] persistMeta error:', error.message)
    })
  },

  // ── Synchronous getters ───────────────────────────────────────
  getQuestionStatus: (questionId) => get().progress[questionId] ?? DS_STATUS.UNSEEN,

  // The FSRS memory record the Study Coach should use, or null if unrated.
  getMemory: (questionId) => {
    const rating = get().progress[questionId]
    if (!rating) return null
    const resetAt = useCoachStore.getState().settings.scheduleResetAt
    return effectiveMemory(get().memory[questionId] ?? null, rating, get().updatedAt[questionId], resetAt)
  },

  getDailyActivity: (dateKey) => get().meta.dailyActivity[dateKey] ?? { total: 0, bySubspecialty: {} },

  getStatsForQuestions: (questions) => {
    const { progress } = get()
    let unseen = 0, gotIt = 0, partial = 0, missed = 0
    for (const { id } of questions) {
      const s = progress[id] ?? DS_STATUS.UNSEEN
      if      (s === DS_STATUS.GOT_IT)  gotIt++
      else if (s === DS_STATUS.PARTIAL) partial++
      else if (s === DS_STATUS.MISSED)  missed++
      else                               unseen++
    }
    return { unseen, gotIt, partial, missed, total: questions.length }
  },
}))
