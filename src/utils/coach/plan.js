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
  newTargetToday, selectDue, orderDue,
  SECONDS_PER_CARD, SECONDS_PER_SPRINT_QUESTION,
} from './schedule'

const isRelearning = e => e.st.relearning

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
 * Today's list for one kind of item, capped at the daily limit.
 * @returns {object}
 *   due          every item due today, riskiest first
 *   dueToday     the due items in today's list, in study order
 *   behind       due items that didn't fit today's limit (count of behindEntries)
 *   unseen       never-rated items, in rotation order
 *   problems     problem items (4+ misses, not yet cleared)
 *   suggested    the new-per-day setting's value today (Auto or fixed)
 *   newTarget    new items to aim for today under the limit
 *   newRemaining new items in today's list (not yet done today)
 *   fresh        those new items
 *   queue        due + new, interleaved: the order a coach session uses
 *   limit        the daily limit
 *   doneToday    items already rated today, from any source
 *   newToday     of those, items that were new today
 *   limitReached doneToday has reached the limit
 *   minutes      rough time for the queue
 */
export function planToday({ items, getRating, getMem, ctx, setting, limit = Infinity, newToday = 0, kind = 'flashcards', groupOf }) {
  const { due, dueEntries, unseen, problems, doneToday } = partitionItems(items, { getRating, getMem, ctx })
  const ordered = rotateByGroup(unseen, groupOf)
  // Based on what was unseen at the start of the day, so the suggestion
  // doesn't shrink while you work through it.
  const suggested = suggestedNewPerDay({ setting, unseenCount: unseen.length + newToday, ctx, kind })
  // Everything due today, counting reviews already done, so the new-item
  // share doesn't jump around while you work through the list.
  const dayDue = due.length + Math.max(0, doneToday - newToday)
  const newTarget = newTargetToday({ suggested, limit, dayDue })
  const remaining = Math.max(0, limit - doneToday)
  const newRemaining = Math.min(ordered.length, remaining, Math.max(0, newTarget - newToday))
  const { picked, rest } = selectDue(dueEntries, remaining - newRemaining, isRelearning)
  const dueToday = orderDue(picked, { groupOf, todayKey: ctx.todayKey, isRelearning })
  const fresh = ordered.slice(0, newRemaining)
  const queue = interleave(dueToday, fresh)
  const perItem = kind === 'sprint' ? SECONDS_PER_SPRINT_QUESTION : SECONDS_PER_CARD
  return {
    due, dueToday, behind: rest.length, behindEntries: rest,
    unseen: ordered, problems, suggested, newTarget, newRemaining, fresh, queue,
    limit, doneToday, newToday, limitReached: doneToday >= limit,
    todayKey: ctx.todayKey, groupOf,
    minutes: Math.max(queue.length ? 1 : 0, Math.round((queue.length * perItem) / 60)),
  }
}

// What "Auto" new-per-day comes to today under the daily limit (for the
// Settings label), whatever the new-per-day setting currently is.
export function autoNewToday(plan, ctx, kind) {
  const suggested = suggestedNewPerDay({ setting: 'auto', unseenCount: plan.unseen.length + plan.newToday, ctx, kind })
  const dayDue = plan.due.length + Math.max(0, plan.doneToday - plan.newToday)
  return newTargetToday({ suggested, limit: plan.limit, dayDue })
}

// "Keep going" past the limit: the next `count` overdue items (riskiest
// first, same mix rules as today's list), skipping any in `excludeIds`.
export function moreDueItems(plan, count, excludeIds = new Set()) {
  const pool = plan.behindEntries.filter(e => !excludeIds.has(e.item.id))
  const { picked } = selectDue(pool, count, isRelearning)
  return orderDue(picked, { groupOf: plan.groupOf, todayKey: plan.todayKey, isRelearning })
}

// "Keep going": the next `count` unseen items, skipping any already in
// the current session.
export function moreNewItems(plan, count, excludeIds = new Set()) {
  return plan.unseen.filter(item => !excludeIds.has(item.id)).slice(0, count)
}

/**
 * What to offer once today's list is done (Dashboard row, end of a
 * session): an overdue batch ("Catch up") and/or a new batch, with the
 * one to suggest first. Catch up comes first when you're behind, since
 * what you've already learned is fading; new items otherwise.
 * `batch` comes from DAILY_LIMIT[kind].
 */
export function keepGoingOptions(plan, batch, excludeIds = new Set()) {
  const catchUp = moreDueItems(plan, batch.catchUpBatch, excludeIds)
  const fresh = moreNewItems(plan, batch.newBatch, excludeIds)
  return { catchUp, fresh, primary: catchUp.length ? 'catchUp' : fresh.length ? 'fresh' : null }
}
