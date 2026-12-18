import React, { useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStudyStore } from '../store/studyStore'
import { CARD_STATE } from '../store/progressStore'
import { useAuthStore } from '../store/authStore'
import { Flashcard } from '../components/cards/Flashcard'
import { StudyControls } from '../components/cards/StudyControls'
import { SessionComplete } from '../components/cards/SessionComplete'
import { usePageMeta } from '../hooks/usePageMeta'
import { FLASHCARDS_PATH, flashcardsPath } from '../data/routes'

export function StudyPage() {
  usePageMeta({ title: 'Study — RadiologyStack', noindex: true })
  const navigate = useNavigate()
  const {
    cards, currentIndex, isComplete, isFlipped, sessionSource, notice,
    flip, next, prev, reset, rate, clearNotice, getCurrentCard,
  } = useStudyStore()

  const exitUrl = sessionSource?.type === 'coach'
    ? '/dashboard'
    : sessionSource
      ? flashcardsPath(sessionSource.subspecialtyId || sessionSource.id)
      : FLASHCARDS_PATH
  const { isAuthenticated } = useAuthStore()

  // "We'll come back to this one tomorrow." — shown briefly.
  useEffect(() => {
    if (!notice) return
    const t = setTimeout(clearNotice, 3500)
    return () => clearTimeout(t)
  }, [notice, clearNotice])

  // Redirect if no session active
  useEffect(() => {
    if (cards.length === 0 && !isComplete) {
      navigate(FLASHCARDS_PATH)
    }
  }, [cards, navigate, isComplete])

  // Keyboard navigation
  const handleKeyDown = useCallback((e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return

    const card = useStudyStore.getState().getCurrentCard()
    const flipped = useStudyStore.getState().isFlipped

    // Space / Enter: flip the card
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      flip()
      return
    }

    // Arrow keys: navigate
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      next()
      return
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      prev()
      return
    }

    // A / S / D = Missed / Partial / Got it (card must be flipped; advances).
    // Matched on the physical key (e.code), so the three keys sit side by
    // side on any keyboard layout. Ignored with Ctrl/Cmd/Alt held.
    if (flipped && card && isAuthenticated && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const rating = { KeyA: CARD_STATE.MISSED, KeyS: CARD_STATE.PARTIAL, KeyD: CARD_STATE.GOT_IT }[e.code]
      if (rating) {
        e.preventDefault()
        rate(rating)
        return
      }
    }
  }, [flip, next, prev, rate, isAuthenticated])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  const currentCard = getCurrentCard()

  const noticeBox = notice && (
    <div role="status" style={{
      marginTop: '14px', padding: '10px 14px', borderRadius: 'var(--radius-md)',
      background: 'var(--accent-rose-dim)', border: '1px solid rgba(244,63,94,0.25)',
      color: 'var(--accent-rose)', fontSize: '13px', fontWeight: '600', textAlign: 'center',
    }}>
      {notice}
    </div>
  )

  if (isComplete) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto', padding: '24px' }}>
          {noticeBox}
          <SessionComplete
            onRestart={() => reset()}
            onExit={() => navigate(exitUrl)}
            sectionId={sessionSource?.id}
          />
        </div>
      </div>
    )
  }

  if (!currentCard) return null

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', padding: '0 0 40px' }}>
      <div className="study-wrap" style={{ maxWidth: '680px', margin: '0 auto', padding: '24px' }}>
        <StudyControls onExit={() => navigate(exitUrl)} />

        <div className="study-card-slot" style={{ marginTop: '20px' }}>
          <Flashcard card={currentCard} />
        </div>

        {noticeBox}

        {/* Dot navigator (for decks up to 30 cards) */}
        {cards.length <= 30 && (
          <div style={{
            display: 'flex', justifyContent: 'center', gap: '5px',
            marginTop: '20px', flexWrap: 'wrap', padding: '0 8px',
          }}>
            {cards.map((_, i) => (
              <button
                key={i}
                onClick={() => useStudyStore.getState().goTo(i)}
                style={{
                  width: i === currentIndex ? '20px' : '8px',
                  height: '8px', borderRadius: '999px', border: 'none',
                  background: i === currentIndex
                    ? 'var(--accent-cyan)'
                    : i < currentIndex
                      ? 'var(--border-strong)'
                      : 'var(--border-subtle)',
                  cursor: 'pointer', padding: 0,
                  transition: 'all 0.25s ease',
                }}
              />
            ))}
          </div>
        )}

        {/* Keyboard shortcut hint */}
        <div className="kbd-hint" style={{
          textAlign: 'center', marginTop: '16px',
          fontSize: '12px', color: 'var(--text-muted)',
          display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap',
        }}>
          <span>Space — flip</span>
          <span>← → — navigate</span>
          {isAuthenticated && <span style={{ color: 'var(--accent-rose)' }}>A — missed</span>}
          {isAuthenticated && <span style={{ color: 'var(--accent-amber)' }}>S — partial</span>}
          {isAuthenticated && <span style={{ color: 'var(--accent-emerald)' }}>D — got it</span>}
        </div>
      </div>
    </div>
  )
}
