import React, { useEffect } from 'react'
import { MSQB_SUBSPECIALTIES } from '../../../data/medstudents/questionBank/subspecialties'
import { MSQB_POOL, MSQB_POOL_LABELS } from '../../../data/medstudents/questionBank/types'
import { selectMsqbQuestions } from '../../../data/medstudents/questionBank/selectQuestions'
import { Icon } from '../../ui/Icon'

function LockBadge() {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '3px',
      fontSize: '10px', fontWeight: '700', color: 'var(--accent-amber)',
      background: 'var(--accent-amber-dim)', border: '1px solid rgba(245,158,11,0.3)',
      borderRadius: '999px', padding: '1px 8px', marginLeft: '8px',
      textTransform: 'none', letterSpacing: 'normal',
    }}>
      <Icon name="lock" style={{ marginRight: '4px' }} />Unlock
    </span>
  )
}

export function QuestionBankSetupControls({
  allQuestions,
  progress,
  flagged = {},
  selectedSubspecialties,
  onToggleSubspecialty,
  onSelectAllSubspecialties,
  pool,
  onSetPool,
  count,
  onSetCount,
  countCap = null,
  locked = false,
}) {
  const isAllSelected = selectedSubspecialties.length === 0

  const poolCount = (poolValue) => selectMsqbQuestions({
    allQuestions, progress, flagged, subspecialtyIds: selectedSubspecialties,
    pool: poolValue, count: Infinity, randomOrder: false,
  }).length

  const maxCount = poolCount(pool)
  const sliderMax = countCap != null ? Math.min(maxCount, countCap) : maxCount

  useEffect(() => {
    if (sliderMax === 0) return
    const clamped = Math.min(Math.max(1, count), sliderMax)
    if (clamped !== count) onSetCount(clamped)
  }, [pool, selectedSubspecialties, sliderMax])

  return (
    <div>
      {/* Clerkships */}
      <div style={{ marginBottom: '24px', opacity: locked ? 0.5 : 1 }}>
        <label style={{
          display: 'flex', alignItems: 'center', fontSize: '12px', fontWeight: '600',
          letterSpacing: '0.06em', textTransform: 'uppercase',
          color: 'var(--text-muted)', marginBottom: '10px',
        }}>Clerkships {locked && <LockBadge />}</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <button
            onClick={onSelectAllSubspecialties}
            disabled={locked}
            style={{
              padding: '8px 14px', borderRadius: '999px',
              border: `2px solid ${isAllSelected ? 'var(--accent-amber)' : 'var(--border-default)'}`,
              background: isAllSelected ? 'var(--accent-amber-dim)' : 'var(--bg-elevated)',
              color: isAllSelected ? 'var(--accent-amber)' : 'var(--text-secondary)',
              cursor: locked ? 'not-allowed' : 'pointer', fontSize: '13px', fontWeight: '600',
              fontFamily: 'var(--font-body)', transition: 'all var(--transition)',
            }}
          >
            All clerkships
          </button>
          {MSQB_SUBSPECIALTIES.map(sub => {
            const active = selectedSubspecialties.includes(sub.id)
            return (
              <button
                key={sub.id}
                onClick={() => onToggleSubspecialty(sub.id)}
                disabled={locked}
                style={{
                  padding: '8px 14px', borderRadius: '999px',
                  border: `2px solid ${active ? sub.color : 'var(--border-default)'}`,
                  background: active ? sub.colorDim : 'var(--bg-elevated)',
                  color: active ? sub.color : 'var(--text-secondary)',
                  cursor: locked ? 'not-allowed' : 'pointer', fontSize: '13px', fontWeight: '600',
                  fontFamily: 'var(--font-body)', transition: 'all var(--transition)',
                }}
              >
                <Icon name={sub.icon} style={{ marginRight: '5px' }} />{sub.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Question pool */}
      <div style={{ marginBottom: '24px', opacity: locked ? 0.5 : 1 }}>
        <label style={{
          display: 'flex', alignItems: 'center', fontSize: '12px', fontWeight: '600',
          letterSpacing: '0.06em', textTransform: 'uppercase',
          color: 'var(--text-muted)', marginBottom: '10px',
        }}>Question Pool {locked && <LockBadge />}</label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {Object.values(MSQB_POOL).map(poolValue => {
            const c = poolCount(poolValue)
            const isDisabled = locked || c === 0
            return (
              <button
                key={poolValue}
                onClick={() => onSetPool(poolValue)}
                disabled={isDisabled}
                style={{
                  padding: '12px 16px', borderRadius: 'var(--radius-md)',
                  border: `2px solid ${pool === poolValue ? 'var(--accent-amber)' : 'var(--border-default)'}`,
                  background: pool === poolValue ? 'var(--accent-amber-dim)' : 'var(--bg-elevated)',
                  cursor: isDisabled ? 'not-allowed' : 'pointer',
                  opacity: c === 0 ? 0.4 : 1,
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  fontFamily: 'var(--font-body)', transition: 'all var(--transition)',
                  textAlign: 'left',
                }}
              >
                <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>
                  {MSQB_POOL_LABELS[poolValue]}
                </span>
                <span style={{
                  fontSize: '13px', fontWeight: '700',
                  color: pool === poolValue ? 'var(--accent-amber)' : 'var(--text-muted)',
                }}>
                  {c}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Number of questions */}
      <div style={{ opacity: locked ? 0.5 : 1 }}>
        <label style={{
          display: 'flex', alignItems: 'center', fontSize: '12px', fontWeight: '600',
          letterSpacing: '0.06em', textTransform: 'uppercase',
          color: 'var(--text-muted)', marginBottom: '10px',
        }}>Number of Questions {locked && <LockBadge />}</label>
        <div style={{
          padding: '12px 16px', borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-default)', background: 'var(--bg-elevated)',
          display: 'flex', alignItems: 'center', gap: '12px',
        }}>
          <input
            type="range"
            min={1}
            max={sliderMax || 1}
            value={Math.min(count, sliderMax || 1)}
            onChange={e => onSetCount(Number(e.target.value))}
            disabled={locked || sliderMax === 0}
            style={{ flex: 1, accentColor: 'var(--accent-amber)', cursor: (locked || sliderMax === 0) ? 'not-allowed' : 'pointer' }}
          />
          <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
            {Math.min(count, sliderMax || 1)} of {sliderMax}
          </span>
        </div>
        {!locked && countCap != null && maxCount > countCap && (
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '6px' }}>
            Free preview is capped at {countCap} questions. Unlock for unlimited access.
          </div>
        )}
      </div>
    </div>
  )
}
