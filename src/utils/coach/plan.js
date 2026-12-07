// ============================================================
// Study Coach — today's plan
// ============================================================
// Glue between the app's content (flashcards, Sprint questions) and
// the pure scheduling rules in schedule.js. Still pure: callers pass
// in the store data they've already loaded.
// ============================================================

import { getAllAccessibleCards } from '../../data/index'
import { DIFFERENTIAL_SPRINT_QUESTION_BANK } from '../../data/differentialSprint/questionBank'
import {
  partitionItems, suggestedNewPerDay, rotateByGroup, interleave,
  SECONDS_PER_CARD, SECONDS_PER_SPRINT_QUESTION,
} from './schedule'

export const cardGroup = (card) => card.subspecialtyId
export const questionGroup = (q) => q.subspecialties?.[0]

// Flashcards the coach schedules: accessible, and not in a paused subspecialty.
export function coachFlashcards(hasAccess, hasAnatomyAccess, settings) {
  const excluded = new Set(settings?.excludedSubspecialties ?? [])
  return getAllAccessibleCards(hasAccess, hasAnatomyAccess).filter(c => !excluded.has(c.subspecialtyId))
}

// Sprint questions the coach schedules: excluded only when EVERY
// subspecialty the question is tagged with is paused.
export function coachSprintQuestions(settings) {
  const excluded = new Set(settings?.excludedSubspecialties ?? [])
  return DIFFERENTIAL_SPRINT_QUESTION_BANK.filter(
    q => (q.subspecialties ?? []).some(s => !excluded.has(s))
  )
}

/**
 * Today's list for one kind of item.
 * @returns {{ due, unseen, problems, suggested, newRemaining, fresh, queue, minutes }}
 *   due          items due today, riskiest first
 *   unseen       never-rated items, in rotation order
 *   problems     problem items (4+ misses, not yet cleared)
 *   suggested    today's suggested new items (total for the day)
 *   newRemaining suggested new items not yet done today
 *   queue        due + new, interleaved — the order a coach session uses
 *   minutes      rough time for the queue
 */
export function planToday({ items, getRating, getMem, ctx, setting, newToday = 0, kind = 'flashcards', groupOf }) {
  const { due, unseen, problems } = partitionItems(items, { getRating, getMem, ctx })
  const ordered = rotateByGroup(unseen, groupOf)
  // Based on what was unseen at the start of the day, so the suggestion
  // doesn't shrink while you work through it.
  const suggested = suggestedNewPerDay({ setting, unseenCount: unseen.length + newToday, ctx, kind })
  const newRemaining = Math.min(ordered.length, Math.max(0, suggested - newToday))
  const fresh = ordered.slice(0, newRemaining)
  const queue = interleave(due, fresh)
  const perItem = kind === 'sprint' ? SECONDS_PER_SPRINT_QUESTION : SECONDS_PER_CARD
  return {
    due, unseen: ordered, problems, suggested, newRemaining, fresh, queue,
    minutes: Math.max(queue.length ? 1 : 0, Math.round((queue.length * perItem) / 60)),
  }
}

// The next `count` unseen items for "Keep going", skipping any already
// in the current session.
export function moreNewItems(plan, count, excludeIds = new Set()) {
  return plan.unseen.filter(item => !excludeIds.has(item.id)).slice(0, count)
}
