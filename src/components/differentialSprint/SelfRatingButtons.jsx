import React from 'react'
import { DS_STATUS } from '../../data/differentialSprint/types'
import { Icon } from '../ui/Icon'

// Left to right = A / S / D, worst to best — same order and keys as the
// flashcard rating buttons.
const OPTIONS = [
  { status: DS_STATUS.MISSED,  label: 'Missed',  key: 'A', icon: 'x',           color: 'var(--accent-rose)',    bg: 'var(--accent-rose-dim)' },
  { status: DS_STATUS.PARTIAL, label: 'Partial', key: 'S', icon: 'half-circle', color: 'var(--accent-amber)',   bg: 'var(--accent-amber-dim)' },
  { status: DS_STATUS.GOT_IT,  label: 'Got it',  key: 'D', icon: 'check',       color: 'var(--accent-emerald)', bg: 'var(--accent-emerald-dim)' },
]

// previews (optional, Study Coach): { [status]: 'tomorrow' | '11 days' | … }
export function SelfRatingButtons({ value, onRate, previews = null }) {
  return (
    <div className="rating-row" style={{ display: 'flex', gap: '8px' }}>
      {OPTIONS.map(opt => {
        const active = value === opt.status
        return (
          <button
            key={opt.status}
            onClick={() => onRate(opt.status)}
            className="rating-btn"
            style={{
              flex: 1, minWidth: 0, padding: previews ? '9px 8px' : '12px 8px', borderRadius: 'var(--radius-md)',
              border: `2px solid ${active ? opt.color : 'var(--border-default)'}`,
              background: active ? opt.bg : 'var(--bg-elevated)',
              color: active ? opt.color : 'var(--text-secondary)',
              cursor: 'pointer', fontSize: '14px', fontWeight: '600',
              fontFamily: 'var(--font-body)', transition: 'all var(--transition)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2px',
            }}
          >
            <span className="rating-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <Icon name={opt.icon} size={16} /> {opt.label}
              <span className="rating-key" style={{ fontSize: '11px', opacity: 0.6 }}>({opt.key})</span>
            </span>
            {previews && (
              <span style={{ fontSize: '11px', fontWeight: '500', color: 'var(--text-muted)' }}>
                {previews[opt.status]}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
