// ============================================================
// Med-Student Question Bank — Type Definitions
// ============================================================
// Plain JS (this project has no TypeScript build) — JSDoc typedefs for
// editor intellisense only, not runtime code. Separate namespace from
// src/data/differentialSprint/types.js (resident board-level, free-response)
// and src/data/decks/*.js (resident flashcards) — neither is touched by
// this feature.
//
// Format is clinical-vignette single-best-answer MCQ, matching shelf exams
// and USMLE Step 2 CK, NOT differentialSprint's free-response style.
// ============================================================

/**
 * @typedef {Object} MedStudentQBQuestion
 * @property {string} id                 Stable id, e.g. 'msqb_im_001' — never regenerate, progress is keyed on it.
 * @property {string} vignette           Full clinical vignette stem.
 * @property {string} lead_in            The actual question asked ("What is the most likely diagnosis?").
 * @property {string[]} options          Exactly 4-5 answer choices.
 * @property {number} correctIndex       Index into options (0-based).
 * @property {string} explanation        Why the correct answer is right.
 * @property {string[]} [whyNotOthers]   Per-distractor rationale, parallel array to options (optional but high-value for retention).
 * @property {string[]} subspecialties   Clerkship-framed tags from subspecialties.js, e.g. ['internal-medicine'].
 * @property {string[]} [modalities]     e.g. ['CXR', 'CT']
 * @property {string} [imageSrc]         Optional labeled finding image, served from /medstudents/questionBank/images/.
 * @property {string} [highYieldPearl]   One concise high-yield takeaway.
 * @property {'pending_review'|'reviewed'} reviewStatus  Every question starts 'pending_review' — set by Claude when drafted, flipped to 'reviewed' only by the user/a clinician after checking medical accuracy. The UI never distinguishes on this field; it's a content-ops marker, not a display flag.
 */

// ── Persistent per-question status ──────────────────────────────
// Mirrors CARD_STATE in store/progressStore.js and DS_STATUS in
// differentialSprint/types.js. No row in medstudent_qb_progress = 'unseen'.
export const MSQB_STATE = {
  UNSEEN:    'unseen',
  CORRECT:   'correct',
  INCORRECT: 'incorrect',
}

// ── Question pool filters (setup screen) ─────────────────────────
export const MSQB_POOL = {
  ALL:       'all',
  UNSEEN:    'unseen',
  INCORRECT: 'incorrect',
  FLAGGED:   'flagged',
}

export const MSQB_POOL_LABELS = {
  [MSQB_POOL.ALL]:       'All questions',
  [MSQB_POOL.UNSEEN]:    'Unseen questions',
  [MSQB_POOL.INCORRECT]: 'Missed questions',
  [MSQB_POOL.FLAGGED]:   'Flagged questions',
}
