// ============================================================
// Med-Student Question Bank — Question Selection
// ============================================================
// Pure selection logic, mirroring differentialSprint/selectQuestions.js.
// Deliberately separate from content and from persistent progress storage —
// only consumes a progress map, never reads/writes Supabase itself.
// ============================================================

import { MSQB_POOL, MSQB_STATE } from './types'

function shuffleArray(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function matchesPool(state, isFlagged, pool) {
  switch (pool) {
    case MSQB_POOL.UNSEEN:    return !state || state === MSQB_STATE.UNSEEN
    case MSQB_POOL.INCORRECT: return state === MSQB_STATE.INCORRECT
    case MSQB_POOL.FLAGGED:   return !!isFlagged
    case MSQB_POOL.ALL:
    default:                  return true
  }
}

/**
 * Selects a quiz's worth of questions from the bank.
 *
 * @param {Object} args
 * @param {import('./types').MedStudentQBQuestion[]} args.allQuestions
 * @param {Object.<string, string>} args.progress   { [questionId]: 'correct'|'incorrect' }
 * @param {Object.<string, boolean>} [args.flagged]  { [questionId]: true } — only present keys are flagged
 * @param {string[]} args.subspecialtyIds             Empty array = all clerkships
 * @param {string} args.pool                           One of MSQB_POOL
 * @param {number} args.count
 * @param {boolean} args.randomOrder
 * @returns {import('./types').MedStudentQBQuestion[]}
 */
export function selectMsqbQuestions({
  allQuestions,
  progress = {},
  flagged = {},
  subspecialtyIds = [],
  pool = MSQB_POOL.ALL,
  count = 10,
  randomOrder = true,
}) {
  let pooled = subspecialtyIds.length === 0
    ? allQuestions
    : allQuestions.filter(q => q.subspecialties.some(s => subspecialtyIds.includes(s)))

  pooled = pooled.filter(q => matchesPool(progress[q.id], flagged[q.id], pool))

  if (randomOrder) pooled = shuffleArray(pooled)

  return pooled.slice(0, count)
}
