// ============================================================
// Med-Student Question Bank — Merge Point
// ============================================================
// Mirrors the explicit-per-file-import convention used by
// src/data/index.js for resident decks and src/data/library/index.js
// for the Library — one bank file per clerkship, merged here.
// ============================================================

import { internalMedicineQuestions } from './bank/internal-medicine'
import { surgeryQuestions } from './bank/surgery'
import { pediatricsQuestions } from './bank/pediatrics'
import { obgynQuestions } from './bank/obgyn'
import { neuroQuestions } from './bank/neuro'
import { emergencyMskQuestions } from './bank/emergency-msk'

export const MSQB_QUESTIONS = [
  ...internalMedicineQuestions,
  ...surgeryQuestions,
  ...pediatricsQuestions,
  ...obgynQuestions,
  ...neuroQuestions,
  ...emergencyMskQuestions,
]

export function getMsqbQuestionCount() {
  return MSQB_QUESTIONS.length
}
