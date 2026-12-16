import { create } from 'zustand'
import { useProgressStore, CARD_STATE } from './progressStore'
import { useAuthStore } from './authStore'
import {
  hash32, dateKey, MAX_SESSION_MISSES, RETRY_GAP, MAX_PENDING_RETRIES,
} from '../utils/coach/schedule'

// Retries spawned after `index` that haven't been reached yet.
function pendingRetries(cards, index) {
  let n = 0
  for (let i = index + 1; i < cards.length; i++) if (cards[i]._repeat) n++
  return n
}

// ============================================================
// Study Session Store
// Manages the current active flashcard study session.
// Not persisted — resets each visit to that deck.
//
// Session entries are copies of the card objects with a unique `_uid`,
// because the Study Coach can repeat a missed card later in the same
// session — so one card can appear more than once in `cards`.
// ============================================================

export const STUDY_MODE = {
  ALL:            'all',
  UNSEEN:         'unseen',
  MISSED:         'missed',
  PARTIAL:        'partial',
  MISSED_PARTIAL: 'missed_partial',
  DUE:            'due',      // Study Coach: due cards in one deck
  COACH:          'coach',    // Study Coach: today's list across all decks
  PROBLEM:        'problem',  // Study Coach: problem cards
}

let _uid = 0
const toEntry = (card) => ({ ...card, _uid: ++_uid })

function shuffleArray(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export const useStudyStore = create((set, get) => ({
  // Session config
  cards: [],            // ordered session entries (card + _uid)
  currentIndex: 0,
  isFlipped: false,
  mode: STUDY_MODE.ALL,
  isShuffled: false,
  sessionSource: null,  // { type: 'subspecialty'|'subsection'|'coach', id, label }
  isComplete: false,

  // Study Coach in-session repeats
  repeatMissed: false,  // repeat missed cards later in this session
  ratings: {},          // { [uid]: { state, base, spawnedUid } } — this session only
  missCounts: {},       // { [cardId]: misses this session }
  notice: null,         // short-lived message, e.g. "We'll come back to this one tomorrow."

  // Start a new study session
  startSession: ({ cards, mode, shuffle, source, repeatMissed = false }) => {
    let sessionCards = cards.map(toEntry)
    if (shuffle) sessionCards = shuffleArray(sessionCards)
    set({
      cards: sessionCards,
      currentIndex: 0,
      isFlipped: false,
      mode,
      isShuffled: shuffle,
      sessionSource: source,
      isComplete: false,
      repeatMissed,
      ratings: {},
      missCounts: {},
      notice: null,
    })
  },

  // Adds more cards to the end of the session and jumps to the first of
  // them (Study Coach "Keep going").
  appendCards: (cards) => {
    const existing = get().cards
    set({
      cards: [...existing, ...cards.map(toEntry)],
      currentIndex: existing.length,
      isFlipped: false,
      isComplete: false,
      notice: null,
    })
  },

  // Rates the current card (got_it | partial | missed), saves it, handles
  // the in-session repeat of missed cards, then moves to the next card.
  // Shared by the rating buttons and the A/S/D keys.
  rate: (state) => {
    const { cards, currentIndex, ratings, missCounts, repeatMissed } = get()
    const card = cards[currentIndex]
    if (!card) return
    if (!useAuthStore.getState().isAuthenticated) { get().next(); return }

    const prior = ratings[card._uid]
    let nextCards = cards
    const nextMiss = { ...missCounts }

    // Re-rating this same entry (← back, then rate again): undo the
    // previous rating's in-session effects first.
    if (prior?.state === CARD_STATE.MISSED) {
      nextMiss[card.id] = Math.max(0, (nextMiss[card.id] ?? 1) - 1)
      if (prior.spawnedUid) {
        const idx = nextCards.findIndex(c => c._uid === prior.spawnedUid)
        if (idx > currentIndex && !ratings[prior.spawnedUid]) {
          nextCards = nextCards.filter((_, i) => i !== idx)
        }
      }
    }

    const snapshot = useProgressStore.getState().setCardState(
      card.id, state, prior ? { base: prior.base } : undefined
    )

    let spawnedUid = null
    let notice = null
    if (state === CARD_STATE.MISSED && repeatMissed) {
      const misses = (nextMiss[card.id] ?? 0) + 1
      nextMiss[card.id] = misses
      if (misses >= MAX_SESSION_MISSES) {
        notice = "We'll come back to this one tomorrow."
      } else if (pendingRetries(nextCards, currentIndex) >= MAX_PENDING_RETRIES) {
        notice = 'Plenty of retries lined up already, so this one comes back tomorrow.'
      } else {
        // Comes back once, 15 to 25 cards later. The gap comes from a hash
        // of the card id and the day (not random), so cards missed in a row
        // come back in a different order. Near the end of the list it goes last.
        const span = RETRY_GAP.max - RETRY_GAP.min + 1
        const offset = RETRY_GAP.min + (hash32(`${card.id}:${misses}:${dateKey()}`) % span)
        const insertAt = Math.min(nextCards.length, currentIndex + offset)
        const copy = { ...card, _uid: ++_uid, _repeat: true }
        nextCards = [...nextCards.slice(0, insertAt), copy, ...nextCards.slice(insertAt)]
        spawnedUid = copy._uid
      }
    }

    set({
      cards: nextCards,
      missCounts: nextMiss,
      ratings: { ...ratings, [card._uid]: { state, base: prior ? prior.base : snapshot, spawnedUid } },
      notice,
    })
    get().next()
  },

  clearNotice: () => set({ notice: null }),

  flip: () => set(state => ({ isFlipped: !state.isFlipped })),

  next: () => {
    const { currentIndex, cards } = get()
    if (currentIndex < cards.length - 1) {
      set({ currentIndex: currentIndex + 1, isFlipped: false })
    } else {
      set({ isComplete: true })
    }
  },

  prev: () => {
    const { currentIndex } = get()
    if (currentIndex > 0) {
      set({ currentIndex: currentIndex - 1, isFlipped: false })
    }
  },

  goTo: (index) => {
    const { cards } = get()
    if (index >= 0 && index < cards.length) {
      set({ currentIndex: index, isFlipped: false })
    }
  },

  // Restart: the original cards only (repeats dropped), fresh session state.
  reset: () => {
    const { cards, isShuffled } = get()
    let resetCards = cards.filter(c => !c._repeat)
    if (isShuffled) resetCards = shuffleArray(resetCards)
    set({
      cards: resetCards, currentIndex: 0, isFlipped: false, isComplete: false,
      ratings: {}, missCounts: {}, notice: null,
    })
  },

  toggleShuffle: () => {
    const { cards, isShuffled } = get()
    const newShuffled = !isShuffled
    set({
      cards: newShuffled ? shuffleArray(cards) : cards,
      isShuffled: newShuffled,
      currentIndex: 0,
      isFlipped: false,
    })
  },

  getCurrentCard: () => {
    const { cards, currentIndex } = get()
    return cards[currentIndex] || null
  },

  // Would a Missed rating on this card bring it back later this session?
  // (Shown under the Missed button.)
  willRetry: (cardId) => {
    const { repeatMissed, missCounts, cards, currentIndex } = get()
    return repeatMissed
      && (missCounts[cardId] ?? 0) + 1 < MAX_SESSION_MISSES
      && pendingRetries(cards, currentIndex) < MAX_PENDING_RETRIES
  },

  // Progress through the session's own cards: retries don't add to the
  // total, so missing a card never makes the end look further away.
  //   current  this card's place among the session's cards (a retry
  //            shows the place of the last card reached before it)
  //   total    cards in the session, retries not counted
  //   retries  retries added so far
  //   done     session cards already passed (for the progress bar)
  getProgress: () => {
    const { currentIndex, cards } = get()
    let total = 0, before = 0, retries = 0
    cards.forEach((c, i) => {
      if (c._repeat) { retries++; return }
      total++
      if (i < currentIndex) before++
    })
    const isRetry = !!cards[currentIndex]?._repeat
    return {
      current: isRetry ? before : before + 1,
      total,
      retries,
      done: before,
      isRetry,
      percent: total ? Math.round((before / total) * 100) : 0,
    }
  },
}))
