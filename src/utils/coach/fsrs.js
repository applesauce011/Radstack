// ============================================================
// Study Coach — FSRS engine
// ============================================================
// The FSRS-5 spaced-repetition formulas with the published default
// parameters. Pure math: no AI, no network, no randomness. The same
// rating history always produces the same memory state, for every user.
//
// Ratings map onto FSRS's grades like this:
//   Missed  → 1 (Again)
//   Partial → 2 (Hard)
//   Got it  → 3 (Good)
// FSRS's 4th grade (Easy) is never used.
//
// A "memory" record is:
//   { s, d, reps, lapses, streak, last }
//     s       stability, in days: how long until recall drops to 90%
//     d       difficulty, 1 (easy) to 10 (hard)
//     reps    total ratings
//     lapses  Missed ratings, counted at most once per day
//     streak  Got it ratings in a row, counted at most once per day
//     last    timestamp (ms) of the most recent rating
// ============================================================

export const GRADE = { MISSED: 1, PARTIAL: 2, GOT_IT: 3 }

// FSRS-5 default parameters.
export const W = [
  0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575,
  0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621,
]

const DECAY = -0.5
const FACTOR = 19 / 81 // makes recall exactly 90% when elapsed days === stability
const S_MIN = 0.01
const S_MAX = 36500

const clampD = d => Math.min(10, Math.max(1, d))
const clampS = s => Math.min(S_MAX, Math.max(S_MIN, s))

// Probability (0–1) of recalling an item `elapsedDays` after its last review.
export function retrievability(elapsedDays, s) {
  if (!s || s <= 0) return 0
  return Math.pow(1 + FACTOR * Math.max(0, elapsedDays) / s, DECAY)
}

// Days until recall falls to `retention` (e.g. 0.9). Fractional; callers round.
export function intervalDays(s, retention) {
  return (s / FACTOR) * (Math.pow(retention, 1 / DECAY) - 1)
}

function initDifficulty(g) {
  return clampD(W[4] - Math.exp(W[5] * (g - 1)) + 1)
}

function nextDifficulty(d, g) {
  const damped = d + (-W[6] * (g - 3)) * (10 - d) / 9
  // Mean reversion toward the "Easy" starting difficulty.
  return clampD(W[7] * initDifficulty(4) + (1 - W[7]) * damped)
}

function recallStability(d, s, r, g) {
  const hardPenalty = g === GRADE.PARTIAL ? W[15] : 1
  return s * (
    Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * hardPenalty + 1
  )
}

function forgetStability(d, s, r) {
  const sf = W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r))
  return Math.min(sf, s)
}

// Same-day reviews (e.g. a missed card repeated later in the session).
function shortTermStability(s, g) {
  return s * Math.exp(W[17] * (g - 3 + W[18]))
}

/**
 * Applies one rating to a memory record and returns the new record.
 *
 * @param {object|null} mem         Current memory, or null for a never-rated item
 * @param {number} grade            GRADE.MISSED | GRADE.PARTIAL | GRADE.GOT_IT
 * @param {number} nowMs            Time of this rating
 * @param {object} opts
 * @param {boolean} opts.sameDay    True if the last rating was earlier the same local day
 * @param {number}  opts.elapsedDays Days since the last rating (fractional)
 */
export function applyGrade(mem, grade, nowMs, { sameDay = false, elapsedDays = 0 } = {}) {
  let s, d
  const isNew = !mem || mem.s == null

  if (isNew) {
    s = W[grade - 1]
    d = initDifficulty(grade)
  } else if (sameDay) {
    s = shortTermStability(mem.s, grade)
    d = nextDifficulty(mem.d, grade)
  } else {
    const r = retrievability(elapsedDays, mem.s)
    s = grade === GRADE.MISSED
      ? forgetStability(mem.d, mem.s, r)
      : recallStability(mem.d, mem.s, r, grade)
    d = nextDifficulty(mem.d, grade)
  }

  // Lapses and the Got-it streak only count the first rating of each day,
  // so repeating a card within one session can't inflate either of them.
  const firstOfDay = isNew || !sameDay
  const prevLapses = mem?.lapses ?? 0
  const prevStreak = mem?.streak ?? 0

  return {
    s: clampS(s),
    d: clampD(d),
    reps: (mem?.reps ?? 0) + 1,
    lapses: grade === GRADE.MISSED && firstOfDay ? prevLapses + 1 : prevLapses,
    streak: grade === GRADE.GOT_IT ? prevStreak + (firstOfDay ? 1 : 0) : 0,
    last: nowMs,
  }
}
