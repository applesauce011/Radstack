// ============================================================
// Study Coach — starting sessions
// ============================================================
// Shared by the Dashboard rows, the problem-card drill and
// "Keep going". Callers navigate afterwards (/study or
// /differential-sprint).
// ============================================================

import { useStudyStore, STUDY_MODE } from '../../store/studyStore'
import { useProgressStore } from '../../store/progressStore'
import { useCoachStore } from '../../store/coachStore'
import { useDifferentialSprintStore } from '../../store/differentialSprintStore'

// Starts a flashcard session over `cards` in the given order (no shuffle).
export function startCoachFlashcards(cards, { mode = STUDY_MODE.COACH, label = 'Study Coach' } = {}) {
  const settings = useCoachStore.getState().settings
  useStudyStore.getState().startSession({
    cards,
    mode,
    shuffle: false,
    source: { type: 'coach', id: 'coach', label },
    repeatMissed: settings.repeatMissed !== false,
  })
  // Same bookkeeping as starting a deck: mark each subspecialty in the
  // list as studied today.
  const record = useProgressStore.getState().recordStudied
  for (const subId of new Set(cards.map(c => c.subspecialtyId).filter(Boolean))) record(subId)
}

// Starts a Differential Sprint over `questions` in the given order.
export function startCoachSprint(questions, { coach = true } = {}) {
  useDifferentialSprintStore.getState().startSprint(questions, { coach })
}
