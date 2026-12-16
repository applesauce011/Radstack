import { useMemo } from 'react'
import { useCoachStore, isCoachOn } from '../store/coachStore'
import { useSubscriptionStore } from '../store/subscriptionStore'
import { useProgressStore } from '../store/progressStore'
import { useDifferentialSprintProgressStore } from '../store/differentialSprintProgressStore'
import { coachContext, resolveDailyLimit, simulateWorkload } from '../utils/coach/schedule'
import {
  planToday, coachFlashcards, coachSprintQuestions, cardGroup, questionGroup,
} from '../utils/coach/plan'

// Coach settings + whether each half of the coach is on for this user.
export function useCoachStatus() {
  const settings = useCoachStore(s => s.settings)
  const isLoaded = useCoachStore(s => s.isLoaded)
  const loadError = useCoachStore(s => s.loadError)
  const hasAccess = useSubscriptionStore(s => s.hasAccess)
  const ctx = coachContext(settings)
  return {
    settings,
    isLoaded,
    loadError,
    hasAccess,
    ctx,
    flashcardsOn: isCoachOn(settings, hasAccess, 'flashcards'),
    sprintOn: isCoachOn(settings, hasAccess, 'sprint'),
  }
}

// Today's flashcard list (computed whether or not the coach is on).
export function useFlashcardPlan() {
  const settings = useCoachStore(s => s.settings)
  const hasAccess = useSubscriptionStore(s => s.hasAccess)
  const hasAnatomyAccess = useSubscriptionStore(s => s.hasAnatomyAccess)
  const progress = useProgressStore(s => s.progress)
  const memory = useProgressStore(s => s.memory)
  const updatedAt = useProgressStore(s => s.updatedAt)
  const dailyActivity = useProgressStore(s => s.meta.dailyActivity)
  const getMemory = useProgressStore(s => s.getMemory)
  const todayKey = coachContext(settings).todayKey

  return useMemo(() => {
    const ctx = coachContext(settings)
    const items = coachFlashcards(hasAccess, hasAnatomyAccess, settings)
    const getRating = id => progress[id] ?? null
    return {
      items,
      getRating,
      getMem: getMemory,
      kind: 'flashcards',
      ...planToday({
        items,
        getRating,
        getMem: getMemory,
        ctx,
        setting: settings.newPerDay,
        limit: resolveDailyLimit(settings, 'flashcards'),
        newToday: dailyActivity[ctx.todayKey]?.new ?? 0,
        kind: 'flashcards',
        groupOf: cardGroup,
      }),
    }
  }, [settings, hasAccess, hasAnatomyAccess, progress, memory, updatedAt, dailyActivity, getMemory, todayKey])
}

// Today's Differential Sprint list. The Sprint progress store loads
// lazily — callers on pages other than the Sprint page must trigger
// its loadForUser themselves (Dashboard/Stats/Settings already do).
export function useSprintPlan() {
  const settings = useCoachStore(s => s.settings)
  const progress = useDifferentialSprintProgressStore(s => s.progress)
  const memory = useDifferentialSprintProgressStore(s => s.memory)
  const updatedAt = useDifferentialSprintProgressStore(s => s.updatedAt)
  const dailyActivity = useDifferentialSprintProgressStore(s => s.meta.dailyActivity)
  const getMemory = useDifferentialSprintProgressStore(s => s.getMemory)
  const todayKey = coachContext(settings).todayKey

  return useMemo(() => {
    const ctx = coachContext(settings)
    const items = coachSprintQuestions(settings)
    const getRating = id => progress[id] ?? null
    return {
      items,
      getRating,
      getMem: getMemory,
      kind: 'sprint',
      ...planToday({
        items,
        getRating,
        getMem: getMemory,
        ctx,
        setting: settings.sprintNewPerDay,
        limit: resolveDailyLimit(settings, 'sprint'),
        newToday: dailyActivity[ctx.todayKey]?.new ?? 0,
        kind: 'sprint',
        groupOf: questionGroup,
      }),
    }
  }, [settings, progress, memory, updatedAt, dailyActivity, getMemory, todayKey])
}

// When you're behind (due items past today's limit): the day you'd be
// caught up if you follow the plan, from the coach's own simulation.
// { caughtUpBy: 'YYYY-MM-DD' | null } — null means not within 4 weeks.
// Only runs the simulation when `enabled` and there's a backlog.
export function useCatchUpEstimate(plan, enabled = true) {
  const settings = useCoachStore(s => s.settings)
  return useMemo(() => {
    if (!enabled || !plan.behind) return null
    const result = simulateWorkload({
      items: plan.items, getRating: plan.getRating, getMem: plan.getMem,
      settings, kind: plan.kind, groupOf: plan.groupOf,
      todayDone: plan.doneToday, todayNew: plan.newToday,
    })
    return { caughtUpBy: result.caughtUpBy }
  }, [plan, settings, enabled])
}
