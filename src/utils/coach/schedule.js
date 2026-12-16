// ============================================================
// Study Coach — scheduling rules
// ============================================================
// Everything here is a pure function of (ratings, memory records,
// coach settings, today's date). No network, no AI, no randomness:
// wherever Anki would use a random number, a hash of the item id is
// used instead, so the same history always gives the same schedule.
//
// Shared by flashcards and Differential Sprint questions: an "item"
// is anything with an `id`. Callers pass accessor functions for the
// item's last rating and its memory record (see fsrs.js).
// ============================================================

import { applyGrade, GRADE, retrievability, intervalDays } from './fsrs'

export const RATING = {
  GOT_IT:  'got_it',
  PARTIAL: 'partial',
  MISSED:  'missed',
}

const DAY_MS = 86400000

// Time estimates: about 30 seconds a card on average. New cards take
// longer (reading the answer and explanation), reviews less.
export const SECONDS_PER_CARD = 30
export const SECONDS_PER_SPRINT_QUESTION = 60

export const PROBLEM_LAPSES = 4
export const PROBLEM_CLEAR_STREAK = 3

// In-session retries: a missed card comes back once, 15 to 25 cards
// later (the gap is picked by a hash of the card id and the day, so
// cards missed together don't come back in the same order). A second
// miss in the same session sends it to tomorrow. One correct recall per
// session is enough; the next day's review does the heavy lifting.
export const MAX_SESSION_MISSES = 2
export const RETRY_GAP = { min: 15, max: 25 }
// At most this many retries wait at once; past that, a miss goes
// straight to tomorrow so a bad stretch can't snowball.
export const MAX_PENDING_RETRIES = 6

// Ratings made before the coach was switched on (or before a schedule
// reset) have no memory data, so most would all be due on day one.
// Instead they're brought back over the first few days: Missed ones
// over 3 days, Partial / Got it over 10.
export const BACKLOG_DAYS = { missed: 3, other: 10 }

// ── Settings ─────────────────────────────────────────────────

export const DEFAULT_COACH_SETTINGS = {
  flashcards: false,          // coach on for flashcards
  sprint: false,              // coach on for Differential Sprint
  examDate: null,             // 'YYYY-MM-DD' or null
  newPerDay: 'auto',          // 'auto' or a number
  sprintNewPerDay: 'auto',    // 'auto' or a number
  dailyLimit: 100,            // flashcards the coach plans a day (doing more is always allowed)
  sprintDailyLimit: 20,       // Sprint questions the coach plans a day
  intensity: 'auto',          // 'auto' | 'light' | 'balanced' | 'intensive'
  repeatMissed: true,         // repeat missed flashcards later in the same session
  excludedSubspecialties: [], // subspecialty ids paused in the coach
  maintenance: false,         // after the exam: Light, no new-card suggestions
  welcomeDone: false,         // Dashboard welcome panel answered (Start or Skip)
  secondAskDone: false,       // the one follow-up ask has been shown
  examPassedHandled: null,    // exam date whose "it has passed" prompt was answered
  scheduleResetAt: null,      // ms; ratings at/before this are re-seeded
  startedAt: null,            // ms; when the coach was first switched on
  headsUpDay: null,           // 'YYYY-MM-DD' the extra-new-cards note was last shown
}

export const INTENSITY_RETENTION = { light: 0.85, balanced: 0.9, intensive: 0.95 }
export const INTENSITY_LABELS = {
  auto: 'Auto',
  light: 'Light',
  balanced: 'Balanced',
  intensive: 'Intensive',
}

export const NEW_PER_DAY = {
  flashcards: { noExamDefault: 15, min: 1, cap: 50 },
  sprint:     { noExamDefault: 5,  min: 2, cap: 20 },
}

// Daily limit: how many items (reviews + new) the coach plans a day.
// Past it, "Keep going" offers extra batches: overdue reviews first
// (catchUpBatch), or new items (newBatch).
export const DAILY_LIMIT = {
  flashcards: { default: 100, choices: [50, 75, 100, 150, 200], catchUpBatch: 20, newBatch: 10 },
  sprint:     { default: 20,  choices: [10, 15, 20, 30, 40],    catchUpBatch: 5,  newBatch: 5 },
}

// When reviews alone would fill the limit, new items still get this
// share of it, so you keep moving through the deck while catching up.
export const NEW_SHARE_WHEN_BEHIND = 0.2
// When the limit can't fit every due item, items missed last time take
// at most this share of the slots, so a day isn't all yesterday's misses.
export const RELEARN_SHARE = 1 / 3

export function resolveDailyLimit(settings, kind = 'flashcards') {
  const v = kind === 'sprint' ? settings?.sprintDailyLimit : settings?.dailyLimit
  return Number.isFinite(v) && v > 0 ? Math.round(v) : DAILY_LIMIT[kind].default
}

// "35 min", "1 h 5 min": rounded to 5 minutes (it's a rough guide).
export function formatMinutes(minutes) {
  const m = Math.max(5, Math.round(minutes / 5) * 5)
  if (m < 60) return `${m} min`
  const h = Math.floor(m / 60)
  const rest = m % 60
  return rest ? `${h} h ${rest} min` : `${h} h`
}

// ── Dates (local calendar days as 'YYYY-MM-DD') ──────────────

export function dateKey(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

// Noon avoids daylight-saving edges shifting a date across midnight.
export function keyToDate(key) {
  return new Date(key + 'T12:00:00')
}

export function addDays(key, n) {
  const d = keyToDate(key)
  d.setDate(d.getDate() + n)
  return dateKey(d)
}

export function daysBetween(fromKey, toKey) {
  return Math.round((keyToDate(toKey) - keyToDate(fromKey)) / DAY_MS)
}

export function formatDateKey(key, opts = { month: 'short', day: 'numeric' }) {
  return keyToDate(key).toLocaleDateString('en-US', opts)
}

// ── Deterministic hashing (stands in for Anki's random "fuzz") ─

export function hash32(str) {
  let h = 0x811c9dc5
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

export function hashUnit(str) {
  return hash32(str) / 4294967296
}

// ── Ratings ↔ grades ─────────────────────────────────────────

export function normalizeRating(state) {
  if (state === 'flagged') return RATING.MISSED // legacy "Flag" = Missed
  return state
}

export function gradeFor(rating) {
  if (rating === RATING.MISSED) return GRADE.MISSED
  if (rating === RATING.PARTIAL) return GRADE.PARTIAL
  return GRADE.GOT_IT
}

// Applies a rating to a memory record at `nowMs`, working out whether
// the previous rating was earlier the same local day.
export function rateMemory(mem, rating, nowMs) {
  const hasLast = !!mem && mem.last != null
  const sameDay = hasLast && dateKey(new Date(mem.last)) === dateKey(new Date(nowMs))
  const elapsedDays = hasLast ? (nowMs - mem.last) / DAY_MS : 0
  return applyGrade(mem, gradeFor(rating), nowMs, { sameDay, elapsedDays })
}

// Rated before the coach existed (or before a schedule reset): treat
// the last rating as the item's first-ever rating, on the day it was made.
export function seedMemory(rating, atMs) {
  return applyGrade(null, gradeFor(rating), atMs)
}

/**
 * The memory record the coach should use for an item.
 * @param {object|null} raw   FSRS columns from the DB ({ s, d, reps, lapses, streak, last })
 * @param {string|null} rating Last rating ('got_it' | 'partial' | 'missed'), null = unseen
 * @param {number|null} updatedAtMs Row's updated_at (fallback date for legacy rows)
 * @param {number|null} resetAt Coach "reset schedule" time (ms), if any
 */
export function effectiveMemory(raw, rating, updatedAtMs, resetAt) {
  if (!rating) return null
  if (raw && raw.s != null && raw.last != null && (!resetAt || raw.last > resetAt)) return raw
  const at = raw?.last ?? updatedAtMs ?? Date.now()
  // `seeded` marks it as a pre-coach rating (see BACKLOG_DAYS); the
  // flag is never saved and disappears with the next rating.
  return { ...seedMemory(rating, at), seeded: true }
}

// ── Intensity, exam date and context ─────────────────────────

export function daysToExam(settings, todayKey) {
  if (!settings?.examDate || settings.maintenance) return null
  return daysBetween(todayKey, settings.examDate)
}

// Auto: Light more than 3 months out, then Balanced. Auto never picks
// Intensive: at 95% the gaps roughly halve and reviews about double,
// more than a daily limit can absorb. Intensive is opt-in.
export function resolveIntensity(settings, todayKey) {
  if (settings?.maintenance) return 'light'
  if (settings?.intensity && settings.intensity !== 'auto') return settings.intensity
  const left = daysToExam(settings, todayKey)
  if (left == null || left < 0) return 'balanced'
  if (left > 90) return 'light'
  return 'balanced'
}

/**
 * Everything the scheduler needs to know about "today" under the
 * user's settings. Build once per render and pass around.
 */
export function coachContext(settings, now = new Date()) {
  const todayKey = dateKey(now)
  const left = daysToExam(settings, todayKey)
  const intensity = resolveIntensity(settings, todayKey)
  // Pre-coach ratings are spread out from the day the coach was switched
  // on, or from the last schedule reset if that's later.
  const backlogFrom = Math.max(settings?.startedAt ?? 0, settings?.scheduleResetAt ?? 0)
  const dayStart = new Date(now)
  dayStart.setHours(0, 0, 0, 0)
  return {
    todayKey,
    nowMs: now.getTime(),
    dayStartMs: dayStart.getTime(),
    intensity,
    retention: INTENSITY_RETENTION[intensity],
    daysLeft: left,
    backlogStartKey: backlogFrom ? dateKey(new Date(backlogFrom)) : null,
    backlogFromMs: backlogFrom || null,
    // Exam rules only apply while the exam is still ahead.
    examDate: left != null && left >= 0 ? settings.examDate : null,
    maintenance: !!settings?.maintenance,
  }
}

// ── Due dates ─────────────────────────────────────────────────

/**
 * The day an item is next due.
 *   • Missed → the day after it was missed (until it's rated again).
 *   • Otherwise → when predicted recall falls to the target retention,
 *     nudged ±5% by a hash of the item id so cards learned together
 *     don't all land on the same day.
 *   • Pre-coach ratings (rated before the coach was switched on or the
 *     schedule was reset): no earlier than a fixed day in the first 3
 *     (Missed) or 10 (Partial / Got it) days after that, picked by a hash
 *     of the item id — see BACKLOG_DAYS.
 *   • Exam rule: a review that would land in the final week (or after
 *     the exam) is pulled into the window 3 weeks → 1 week before the
 *     exam, spread by the item id, so every item gets a final pass.
 *     Items already reviewed inside that window are left alone.
 */
export function dueKeyFor(id, mem, rating, ctx) {
  const lastKey = dateKey(new Date(mem.last))
  if (rating === RATING.MISSED) return backlogDue(id, mem, rating, ctx, addDays(lastKey, 1))

  let days = Math.max(1, Math.round(intervalDays(mem.s, ctx.retention)))
  if (days >= 3) {
    const u = hashUnit(`${id}:${mem.reps}`)
    days = Math.max(1, days + Math.round(days * 0.05 * (u * 2 - 1)))
  }
  let due = addDays(lastKey, days)

  if (ctx.examDate) {
    const lastSafe = addDays(ctx.examDate, -7)
    const windowStart = addDays(ctx.examDate, -21)
    if (due > lastSafe && lastKey < windowStart) {
      const span = daysBetween(windowStart, lastSafe) + 1
      due = addDays(windowStart, hash32(`${id}:exam`) % span)
    }
  }
  return backlogDue(id, mem, rating, ctx, due)
}

// Every rating saves a memory record, even with the coach off, so cards
// studied before the coach was switched on aren't only the `seeded`
// legacy rows: anything last rated before then is spread out too.
// Otherwise a few hundred self-studied cards would all be due on day one.
function backlogDue(id, mem, rating, ctx, due) {
  if (!ctx.backlogStartKey) return due
  const preCoach = mem.seeded || (ctx.backlogFromMs != null && mem.last < ctx.backlogFromMs)
  if (!preCoach) return due
  const span = rating === RATING.MISSED ? BACKLOG_DAYS.missed : BACKLOG_DAYS.other
  const earliest = addDays(ctx.backlogStartKey, hash32(`${id}:backlog`) % span)
  return due > earliest ? due : earliest
}

export function recallAt(mem, atMs) {
  if (!mem) return 0
  return retrievability((atMs - mem.last) / DAY_MS, mem.s)
}

export function isProblem(mem) {
  return !!mem && mem.lapses >= PROBLEM_LAPSES && mem.streak < PROBLEM_CLEAR_STREAK
}

export function itemStatus(id, mem, rating, ctx) {
  if (!mem) return { isNew: true }
  const dueKey = dueKeyFor(id, mem, rating, ctx)
  return {
    isNew: false,
    dueKey,
    isDue: dueKey <= ctx.todayKey,
    recall: recallAt(mem, ctx.nowMs),
    relearning: rating === RATING.MISSED,
    isProblem: isProblem(mem),
  }
}

// ── New items per day ─────────────────────────────────────────

/**
 * How many new items the coach suggests today.
 *   Auto with an exam date: unseen ÷ (days left − 30), so everything has
 *   been seen a month before the exam (or ÷ (days left − 7) once inside
 *   that month). No exam date: a steady default. Last 7 days before the
 *   exam, or maintenance mode: none.
 */
export function suggestedNewPerDay({ setting, unseenCount, ctx, kind = 'flashcards' }) {
  const cfg = NEW_PER_DAY[kind]
  if (ctx.maintenance || unseenCount <= 0) return 0
  if (ctx.daysLeft != null && ctx.daysLeft >= 0 && ctx.daysLeft <= 7) return 0
  if (typeof setting === 'number') return Math.min(setting, unseenCount)
  if (ctx.daysLeft == null || ctx.daysLeft < 0) return Math.min(cfg.noExamDefault, unseenCount)
  const runway = ctx.daysLeft > 30 ? ctx.daysLeft - 30 : ctx.daysLeft - 7
  const perDay = Math.ceil(unseenCount / Math.max(1, runway))
  return Math.min(cfg.cap, Math.max(cfg.min, perDay), unseenCount)
}

// ── Building today's list ────────────────────────────────────

/**
 * Splits items into due (riskiest first), unseen and problem items, and
 * counts the items already rated today (`doneToday`, from any source).
 * Riskiest first: relearning items (missed last time), then lowest
 * predicted recall; ties broken by a hash of the id. `dueEntries` is the
 * same list as `due`, as { item, st } pairs.
 */
export function partitionItems(items, { getRating, getMem, ctx }) {
  const dueEntries = []
  const unseen = []
  const problems = []
  let doneToday = 0
  for (const item of items) {
    const mem = getMem(item.id)
    if (!mem) { unseen.push(item); continue }
    if (ctx.dayStartMs != null && mem.last >= ctx.dayStartMs) doneToday++
    const st = itemStatus(item.id, mem, getRating(item.id), ctx)
    if (st.isDue) dueEntries.push({ item, st })
    if (st.isProblem) problems.push(item)
  }
  dueEntries.sort((a, b) =>
    (Number(b.st.relearning) - Number(a.st.relearning)) ||
    (a.st.recall - b.st.recall) ||
    (hash32(a.item.id) - hash32(b.item.id))
  )
  return { due: dueEntries.map(x => x.item), dueEntries, unseen, problems, doneToday }
}

/**
 * New items to aim for today under the daily limit. When reviews leave
 * room: up to the suggested number. When they don't: still
 * NEW_SHARE_WHEN_BEHIND of the limit, so the deck keeps moving while you
 * catch up. Never more than suggested (0 in the last week / maintenance).
 * `dayDue` is everything due today, including reviews already done.
 */
export function newTargetToday({ suggested, limit, dayDue }) {
  if (suggested <= 0) return 0
  const room = Math.max(0, limit - dayDue)
  const floor = Math.round(limit * NEW_SHARE_WHEN_BEHIND)
  return Math.min(suggested, Math.max(floor, room))
}

/**
 * Picks `slots` of the due entries (sorted riskiest first). While other
 * due items are waiting, relearning items take at most RELEARN_SHARE of
 * the slots. Returns { picked, rest }, both still riskiest first.
 */
export function selectDue(entries, slots, isRelearning) {
  if (slots >= entries.length) return { picked: entries, rest: [] }
  if (slots <= 0) return { picked: [], rest: entries }
  let relearnCount = 0
  for (const e of entries) if (isRelearning(e)) relearnCount++
  const otherCount = entries.length - relearnCount
  const relearnSlots = Math.min(relearnCount, Math.max(Math.ceil(slots * RELEARN_SHARE), slots - otherCount))
  let relearnLeft = relearnSlots
  let otherLeft = slots - relearnSlots
  const picked = []
  const rest = []
  for (const e of entries) {
    if (isRelearning(e) ? relearnLeft-- > 0 : otherLeft-- > 0) picked.push(e)
    else rest.push(e)
  }
  return { picked, rest }
}

// Puts `extras` evenly through `base` (e.g. 10 extras in 30 base items:
// about one every 4th place), keeping each list's own order.
export function spreadEvenly(base, extras) {
  if (!extras.length) return base
  if (!base.length) return extras
  const total = base.length + extras.length
  const gap = total / extras.length
  const out = []
  let b = 0, e = 0
  for (let i = 0; i < total; i++) {
    if (e < extras.length && i === Math.floor((e + 0.5) * gap)) out.push(extras[e++])
    else out.push(base[b++])
  }
  return out
}

/**
 * The order to study today's due items in (not the order they're picked
 * in): shuffled by a hash of the id and the date, so it changes from day
 * to day but stays put within a day; mixed across subspecialties; and
 * relearning items spread through the session instead of all up front.
 */
export function orderDue(entries, { groupOf, todayKey, isRelearning }) {
  const dayHash = e => hash32(`${e.item.id}:${todayKey}`)
  const mix = list => rotateByGroup(
    [...list].sort((a, b) => dayHash(a) - dayHash(b)).map(e => e.item),
    groupOf,
  )
  return spreadEvenly(
    mix(entries.filter(e => !isRelearning(e))),
    mix(entries.filter(isRelearning)),
  )
}

// Round-robin across subspecialties (in order of first appearance),
// keeping each subspecialty's own deck order.
export function rotateByGroup(items, groupOf) {
  const groups = new Map()
  for (const item of items) {
    const g = groupOf(item) ?? '_'
    if (!groups.has(g)) groups.set(g, [])
    groups.get(g).push(item)
  }
  const lists = [...groups.values()]
  const out = []
  let i = 0
  while (out.length < items.length) {
    for (const list of lists) if (i < list.length) out.push(list[i])
    i++
  }
  return out
}

// One new item after every 3 due items ("about 1 in 4").
export function interleave(due, fresh, every = 4) {
  const out = []
  let d = 0, f = 0
  while (d < due.length || f < fresh.length) {
    for (let k = 0; k < every - 1 && d < due.length; k++) out.push(due[d++])
    if (f < fresh.length) out.push(fresh[f++])
    if (d >= due.length) while (f < fresh.length) out.push(fresh[f++])
  }
  return out
}

// ── Button previews ("Got it · 11 days") ─────────────────────

export function previewDays(id, mem, ctx) {
  const out = {}
  for (const rating of [RATING.MISSED, RATING.PARTIAL, RATING.GOT_IT]) {
    const next = rateMemory(mem, rating, ctx.nowMs)
    out[rating] = daysBetween(ctx.todayKey, dueKeyFor(id, next, rating, ctx))
  }
  return out
}

export function formatInterval(days) {
  if (days <= 0) return 'today'
  if (days === 1) return 'tomorrow'
  if (days < 60) return `${days} days`
  if (days < 365) return `${Math.round(days / 30)} mo`
  return `${(days / 365).toFixed(1).replace(/\.0$/, '')} yr`
}

// ── Recall summaries (Stats) ─────────────────────────────────

// Average predicted recall right now across items; unseen items count as 0.
export function averageRecall(items, getMem, atMs) {
  if (items.length === 0) return 0
  let sum = 0
  for (const item of items) sum += recallAt(getMem(item.id), atMs)
  return sum / items.length
}

// ── Workload projection (Settings preview, extra-cards note) ──

/**
 * Deterministic simulation of the next `days` days if the user follows
 * the coach up to the daily limit: each day the riskiest due items that
 * fit are reviewed (selectDue) plus the day's new items (newTargetToday);
 * due items that don't fit wait for the next day. Whether a review is
 * remembered is decided by a hash compared against FSRS's predicted
 * recall — no randomness.
 *
 * `todayDone` / `todayNew`: items (and new items) already rated today,
 * which count toward today's limit.
 *
 * Returns:
 *   perDay       average items shown a day (a missed flashcard counts
 *                twice, for its in-session retry)
 *   itemsPerDay  average items rated a day, retries not counted (what
 *                the daily limit counts)
 *   newPerDay    average new items a day
 *   allSeenBy    day the last unseen item is introduced (extrapolated past
 *                the simulated range; null if no new items are being added)
 *   unseen       unseen items today
 *   unseenAtExam items still unseen when new items stop, a week before
 *                the exam (null without an exam date)
 *   caughtUpBy   first day everything due fits in the limit (today if it
 *                already does; null if not within the simulated range)
 *   behindAtEnd  due items that don't fit on the last simulated day
 */
export function simulateWorkload({
  items, getRating, getMem, settings, kind, groupOf, days = 28, now = new Date(), todayDone = 0, todayNew = 0,
}) {
  const startKey = dateKey(now)
  const repeatInSession = kind === 'flashcards' && settings.repeatMissed !== false
  const newSetting = kind === 'sprint' ? settings.sprintNewPerDay : settings.newPerDay
  const limit = resolveDailyLimit(settings, kind)
  const examDate = coachContext(settings, now).examDate
  // New items stop for the final 7 days (suggestedNewPerDay).
  const lastNewKey = examDate ? addDays(examDate, -8) : null

  const seen = []
  const unseenItems = []
  for (const item of items) {
    const mem = getMem(item.id)
    if (mem) seen.push({ id: item.id, mem, rating: getRating(item.id), due: null })
    else unseenItems.push(item)
  }
  const queue = rotateByGroup(unseenItems, groupOf)
  let nextNew = 0
  let shown = 0
  let allSeenBy = queue.length === 0 ? startKey : null
  let lastNewPerDay = 0
  let totalNew = 0
  let caughtUpBy = null
  let behindAtEnd = 0
  let unseenAtExam = lastNewKey && lastNewKey < startKey ? queue.length : null

  let rated = 0
  const review = (entry, dayMs, outcome) => {
    entry.mem = rateMemory(entry.mem, outcome, dayMs)
    entry.rating = outcome
    shown++
    rated++
    if (outcome === RATING.MISSED && repeatInSession) {
      entry.mem = rateMemory(entry.mem, RATING.GOT_IT, dayMs + 600000)
      entry.rating = RATING.GOT_IT
      shown++
    }
    entry.due = null
  }

  for (let day = 0; day < days; day++) {
    const dayKey = addDays(startKey, day)
    const dayDate = keyToDate(dayKey)
    const dayMs = dayDate.getTime()
    const ctx = coachContext(settings, dayDate)
    const doneBefore = day === 0 ? todayDone : 0
    const newBefore = day === 0 ? todayNew : 0
    const capacity = Math.max(0, limit - doneBefore)

    const dueNow = []
    for (const entry of seen) {
      if (entry.due == null) entry.due = dueKeyFor(entry.id, entry.mem, entry.rating, ctx)
      if (entry.due > dayKey) continue
      dueNow.push({ entry, relearning: entry.rating === RATING.MISSED, recall: recallAt(entry.mem, dayMs) })
    }
    dueNow.sort((a, b) => (Number(b.relearning) - Number(a.relearning)) || (a.recall - b.recall))

    const remaining = queue.length - nextNew
    const suggested = suggestedNewPerDay({ setting: newSetting, unseenCount: remaining + newBefore, ctx, kind })
    const target = newTargetToday({ suggested, limit, dayDue: dueNow.length + Math.max(0, doneBefore - newBefore) })
    const n = Math.min(remaining, capacity, Math.max(0, target - newBefore))

    const { picked, rest } = selectDue(dueNow, capacity - n, x => x.relearning)
    for (const { entry, recall } of picked) {
      const outcome = hashUnit(`${entry.id}:${entry.mem.reps}:sim`) < recall ? RATING.GOT_IT : RATING.MISSED
      review(entry, dayMs, outcome)
    }
    if (caughtUpBy == null && rest.length === 0) caughtUpBy = dayKey
    if (day === days - 1) behindAtEnd = rest.length

    for (let k = 0; k < n; k++) {
      const item = queue[nextNew++]
      const entry = { id: item.id, mem: null, rating: null, due: null }
      const outcome = hashUnit(`${item.id}:first`) < 0.55 ? RATING.GOT_IT : RATING.MISSED
      review(entry, dayMs, outcome)
      seen.push(entry)
    }
    totalNew += n
    lastNewPerDay = n
    if (allSeenBy == null && nextNew >= queue.length) allSeenBy = dayKey
    if (lastNewKey && dayKey === lastNewKey) unseenAtExam = queue.length - nextNew
  }

  const lastKey = addDays(startKey, days - 1)
  const stillUnseen = queue.length - nextNew
  if (allSeenBy == null && lastNewPerDay > 0) {
    allSeenBy = addDays(lastKey, Math.ceil(stillUnseen / lastNewPerDay))
  }
  if (lastNewKey && unseenAtExam == null) {
    // The exam is past the simulated range: extrapolate at the last day's pace.
    unseenAtExam = Math.max(0, stillUnseen - lastNewPerDay * daysBetween(lastKey, lastNewKey))
  }

  return {
    perDay: Math.round(shown / days),
    itemsPerDay: Math.round(rated / days),
    newPerDay: Math.round(totalNew / days),
    allSeenBy,
    unseen: queue.length,
    unseenAtExam,
    caughtUpBy,
    behindAtEnd,
  }
}

/**
 * Roughly how many reviews one extra new card adds over the next week,
 * averaged over a card you knew and one you missed (relearned in-session),
 * assuming Got it from then on. Used for the "extra cards" heads-up note.
 */
export function reviewsPerNewCardThisWeek(settings, now = new Date()) {
  const ctx0 = coachContext(settings, now)
  let total = 0
  for (const first of [RATING.GOT_IT, RATING.MISSED]) {
    let mem = rateMemory(null, first, ctx0.nowMs)
    let rating = first
    if (first === RATING.MISSED) { mem = rateMemory(mem, RATING.GOT_IT, ctx0.nowMs + 600000); rating = RATING.GOT_IT }
    let due = dueKeyFor('x', mem, rating, ctx0)
    const endKey = addDays(ctx0.todayKey, 7)
    while (due <= endKey) {
      total++
      const dayDate = keyToDate(due)
      mem = rateMemory(mem, RATING.GOT_IT, dayDate.getTime())
      rating = RATING.GOT_IT
      due = dueKeyFor('x', mem, rating, coachContext(settings, dayDate))
    }
  }
  return total / 2
}
