import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import { useStudyStore, STUDY_MODE } from '../../store/studyStore'
import { useProgressStore, CARD_STATE } from '../../store/progressStore'
import { TriProgressBar } from '../ui/ProgressBar'
import { useAuthStore } from '../../store/authStore'
import { useCoachStatus } from '../../hooks/useCoach'
import { partitionItems } from '../../utils/coach/schedule'
import { Icon } from '../ui/Icon'

export function StartStudyModal({ isOpen, onClose, cards, source }) {
  const navigate = useNavigate()
  const { startSession } = useStudyStore()
  const { getStatsForCards, recordStudied, getMemory } = useProgressStore()
  const progress = useProgressStore(s => s.progress)
  const { isAuthenticated } = useAuthStore()
  const { flashcardsOn, settings, ctx } = useCoachStatus()
  const [mode, setMode] = useState(STUDY_MODE.ALL)
  const [shuffle, setShuffle] = useState(true)

  const stats = getStatsForCards(cards)

  // Study Coach: cards due in this deck, riskiest first.
  const dueCards = flashcardsOn
    ? partitionItems(cards, { getRating: id => progress[id] ?? null, getMem: getMemory, ctx }).due
    : []

  const cardsForMode = (m) => {
    switch (m) {
      case STUDY_MODE.UNSEEN:         return cards.filter(c => !progress[c.id])
      case STUDY_MODE.MISSED:         return cards.filter(c => progress[c.id] === CARD_STATE.MISSED)
      case STUDY_MODE.PARTIAL:        return cards.filter(c => progress[c.id] === CARD_STATE.PARTIAL)
      case STUDY_MODE.MISSED_PARTIAL: return cards.filter(c => progress[c.id] === CARD_STATE.MISSED || progress[c.id] === CARD_STATE.PARTIAL)
      case STUDY_MODE.DUE:            return dueCards
      default:                        return cards
    }
  }

  const modeCount = (m) => {
    switch (m) {
      case STUDY_MODE.UNSEEN:         return stats.unseen
      case STUDY_MODE.MISSED:         return stats.missed
      case STUDY_MODE.PARTIAL:        return stats.partial
      case STUDY_MODE.MISSED_PARTIAL: return stats.missed + stats.partial
      case STUDY_MODE.DUE:            return dueCards.length
      default:                        return stats.total
    }
  }
  const filteredCount = () => modeCount(mode)

  const maxCount = filteredCount()
  const [cardCount, setCardCount] = useState(() => Math.min(20, stats.total || 20))

  useEffect(() => {
    setCardCount(prev => {
      const max = filteredCount()
      if (max === 0) return prev
      const target = prev === 0 ? 20 : prev
      return Math.min(Math.max(1, target), max)
    })
  }, [mode, stats.total, stats.missed, stats.partial, stats.unseen, dueCards.length])

  const selectMode = (m) => {
    setMode(m)
    // Due cards come riskiest first — keep that order unless the user
    // turns shuffle back on.
    if (m === STUDY_MODE.DUE) setShuffle(false)
  }

  const handleStart = () => {
    let sessionCards = cardsForMode(mode)
    if (sessionCards.length === 0) {
      return
    }

    if (shuffle) {
      const arr = [...sessionCards]
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]]
      }
      sessionCards = arr
    }
    sessionCards = sessionCards.slice(0, cardCount)

    startSession({
      cards: sessionCards, mode, shuffle: false, source,
      repeatMissed: flashcardsOn && settings.repeatMissed !== false,
    })
    // Record this subspecialty as last studied (for Continue Studying logic)
    if (isAuthenticated && source?.type === 'subspecialty') {
      recordStudied(source.id)
    } else if (isAuthenticated && source?.id) {
      // For subsections, record the parent subspecialty too
      recordStudied(source.subspecialtyId || source.id)
    }
    onClose()
    navigate('/study')
  }

  const modeOptions = [
    ...(flashcardsOn ? [{ value: STUDY_MODE.DUE, label: 'Due in this deck', desc: 'Study Coach: cards due today, riskiest first' }] : []),
    { value: STUDY_MODE.ALL, label: 'All cards', desc: 'Study the full deck' },
    { value: STUDY_MODE.UNSEEN, label: 'Unseen only', desc: 'Cards not yet seen' },
    { value: STUDY_MODE.MISSED, label: 'Missed', desc: 'Cards you last rated Missed' },
    { value: STUDY_MODE.PARTIAL, label: 'Partial', desc: 'Cards you last rated Partial' },
    { value: STUDY_MODE.MISSED_PARTIAL, label: 'Missed + Partial', desc: 'Everything that needs another look' },
  ].map(opt => ({ ...opt, count: modeCount(opt.value) }))

  const count = filteredCount()

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Study: ${source?.label || 'Deck'}`}>
      {/* Stats row */}
      <div className="study-stats" style={{ marginBottom: '24px' }}>
        <TriProgressBar gotIt={stats.gotIt} partial={stats.partial} missed={stats.missed} total={stats.total} />
        <div style={{
          display: 'flex', justifyContent: 'space-between', marginTop: '8px',
          fontSize: '12px',
        }}>
          <span style={{ color: 'var(--text-muted)' }}>{stats.total} cards total</span>
          <div style={{ display: 'flex', gap: '12px' }}>
            <span title="Got it" style={{ color: 'var(--accent-emerald)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Icon name="check" />{stats.gotIt}</span>
            <span title="Partial" style={{ color: 'var(--accent-amber)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Icon name="half-circle" />{stats.partial}</span>
            <span title="Missed" style={{ color: 'var(--accent-rose)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Icon name="x" />{stats.missed}</span>
            <span style={{ color: 'var(--text-muted)' }}>● {stats.unseen}</span>
          </div>
        </div>
      </div>

      {/* Study mode */}
      <div className="study-section" style={{ marginBottom: '20px' }}>
        <label className="study-section-label" style={{
          display: 'block', fontSize: '12px', fontWeight: '600',
          letterSpacing: '0.06em', textTransform: 'uppercase',
          color: 'var(--text-muted)', marginBottom: '10px',
        }}>Study Mode</label>
        <div className="study-modes" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {modeOptions.map(opt => (
            <button
              key={opt.value}
              onClick={() => selectMode(opt.value)}
              disabled={opt.count === 0}
              className="study-mode-btn"
              style={{
                padding: '12px 16px', borderRadius: 'var(--radius-md)',
                border: `2px solid ${mode === opt.value ? 'var(--accent-cyan)' : 'var(--border-default)'}`,
                background: mode === opt.value ? 'var(--accent-cyan-dim)' : 'var(--bg-elevated)',
                cursor: opt.count === 0 ? 'not-allowed' : 'pointer',
                opacity: opt.count === 0 ? 0.4 : 1,
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                fontFamily: 'var(--font-body)', transition: 'all var(--transition)',
                textAlign: 'left',
              }}
            >
              <div>
                <div className="study-mode-label" style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>
                  {opt.label}
                </div>
                <div className="study-mode-desc" style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {opt.desc}
                </div>
              </div>
              <span style={{
                fontSize: '13px', fontWeight: '700',
                color: mode === opt.value ? 'var(--accent-cyan)' : 'var(--text-muted)',
              }}>
                {opt.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Card count */}
      <div className="study-section" style={{ marginBottom: '20px' }}>
        <label className="study-section-label" style={{
          display: 'block', fontSize: '12px', fontWeight: '600',
          letterSpacing: '0.06em', textTransform: 'uppercase',
          color: 'var(--text-muted)', marginBottom: '10px',
        }}>Number of Cards</label>
        <div className="study-count-box" style={{
          padding: '12px 16px', borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-default)', background: 'var(--bg-elevated)',
          display: 'flex', alignItems: 'center', gap: '12px',
        }}>
          <input
            type="range"
            min={1}
            max={maxCount || 1}
            value={Math.min(cardCount, maxCount || 1)}
            onChange={e => setCardCount(Number(e.target.value))}
            disabled={maxCount === 0}
            style={{ flex: 1, accentColor: 'var(--accent-cyan)', cursor: maxCount === 0 ? 'not-allowed' : 'pointer' }}
          />
          <input
            type="number"
            min={1}
            max={maxCount || 1}
            value={Math.min(cardCount, maxCount || 1)}
            onChange={e => {
              const v = Math.max(1, Math.min(Number(e.target.value), maxCount))
              setCardCount(v)
            }}
            disabled={maxCount === 0}
            style={{
              width: '56px', padding: '4px 8px', borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-default)', background: 'var(--bg-primary)',
              color: 'var(--text-primary)', fontSize: '14px', fontWeight: '600',
              fontFamily: 'var(--font-body)', textAlign: 'center',
            }}
          />
          <span style={{ fontSize: '12px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
            of {maxCount}
          </span>
        </div>
      </div>

      {/* Shuffle toggle */}
      <button
        onClick={() => setShuffle(!shuffle)}
        className="study-shuffle"
        style={{
          width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-md)',
          border: `2px solid ${shuffle ? 'var(--accent-cyan)' : 'var(--border-default)'}`,
          background: shuffle ? 'var(--accent-cyan-dim)' : 'var(--bg-elevated)',
          cursor: 'pointer', display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', fontFamily: 'var(--font-body)', marginBottom: '24px',
          transition: 'all var(--transition)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Icon name="shuffle" size={18} color="var(--accent-cyan)" />
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>Shuffle</div>
            <div className="study-shuffle-desc" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Randomize card order</div>
          </div>
        </div>
        <div style={{
          width: '36px', height: '20px', borderRadius: '999px',
          background: shuffle ? 'var(--accent-cyan)' : 'var(--border-default)',
          position: 'relative', transition: 'background 0.2s',
        }}>
          <div style={{
            position: 'absolute', top: '2px',
            left: shuffle ? '18px' : '2px',
            width: '16px', height: '16px', borderRadius: '50%',
            background: '#fff', transition: 'left 0.2s',
          }} />
        </div>
      </button>

      <div style={{ display: 'flex', gap: '10px' }}>
        <Button variant="secondary" onClick={onClose} fullWidth>Cancel</Button>
        <Button
          variant="primary"
          onClick={handleStart}
          fullWidth
          disabled={count === 0}
        >
          Start {Math.min(cardCount, count)} Card{Math.min(cardCount, count) !== 1 ? 's' : ''}
        </Button>
      </div>
    </Modal>
  )
}
