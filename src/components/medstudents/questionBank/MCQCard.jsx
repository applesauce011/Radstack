import React from 'react'
import { getMsqbSubspecialty } from '../../../data/medstudents/questionBank/subspecialties'
import { Icon } from '../../ui/Icon'

function Tag({ children, color, bg }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '4px',
      padding: '3px 10px', fontSize: '11px', fontWeight: '600',
      borderRadius: '999px', background: bg, color,
      border: `1px solid ${color}33`,
    }}>
      {children}
    </span>
  )
}

// Clickable MCQ: locks after a choice is made, then colors the selected
// choice and the correct answer so the student sees both at a glance.
export function MCQCard({ question, selectedIndex, onSelect, isFlagged, onToggleFlag }) {
  const answered = selectedIndex != null

  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-xl)', padding: '28px', position: 'relative',
    }}>
      {onToggleFlag && (
        <button
          type="button"
          onClick={onToggleFlag}
          title={isFlagged ? 'Unflag this question' : 'Flag this question for review'}
          style={{
            position: 'absolute', top: '20px', right: '20px',
            background: isFlagged ? 'var(--accent-amber-dim)' : 'var(--bg-elevated)',
            border: `1px solid ${isFlagged ? 'rgba(245,158,11,0.4)' : 'var(--border-subtle)'}`,
            borderRadius: '999px', padding: '6px 10px', cursor: 'pointer',
            fontSize: '13px', lineHeight: 1,
          }}
        >
          <Icon name="flag" color={isFlagged ? 'var(--accent-rose)' : undefined} />
        </button>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '18px', paddingRight: onToggleFlag ? '36px' : 0 }}>
        {question.subspecialties.map(subId => {
          const sub = getMsqbSubspecialty(subId)
          if (!sub) return null
          return (
            <Tag key={subId} color={sub.color} bg={sub.colorDim}>
              <Icon name={sub.icon} style={{ marginRight: '5px' }} />{sub.label}
            </Tag>
          )
        })}
        {question.modalities?.map(m => (
          <Tag key={m} color="var(--accent-amber)" bg="var(--accent-amber-dim)">{m}</Tag>
        ))}
      </div>

      <p style={{
        fontSize: '16px', lineHeight: '1.65', color: 'var(--text-primary)',
        marginBottom: '16px', fontFamily: 'var(--font-body)',
      }}>
        {question.vignette}
      </p>
      <p style={{
        fontSize: '15px', fontWeight: '700', lineHeight: '1.5',
        color: 'var(--text-primary)', marginBottom: '20px',
      }}>
        {question.lead_in}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {question.options.map((option, i) => {
          const isCorrect = i === question.correctIndex
          const isSelected = i === selectedIndex
          let border = 'var(--border-default)'
          let bg = 'var(--bg-elevated)'
          let color = 'var(--text-primary)'
          if (answered && isCorrect) {
            border = 'var(--accent-emerald)'; bg = 'var(--accent-emerald-dim)'; color = 'var(--accent-emerald)'
          } else if (answered && isSelected && !isCorrect) {
            border = 'var(--accent-rose)'; bg = 'var(--accent-rose-dim)'; color = 'var(--accent-rose)'
          }

          return (
            <button
              key={i}
              onClick={() => !answered && onSelect(i)}
              disabled={answered}
              style={{
                textAlign: 'left', padding: '14px 16px', borderRadius: 'var(--radius-md)',
                border: `2px solid ${border}`, background: bg, color,
                cursor: answered ? 'default' : 'pointer', fontSize: '14px', lineHeight: '1.5',
                fontFamily: 'var(--font-body)', display: 'flex', alignItems: 'flex-start', gap: '10px',
                transition: 'all var(--transition)',
              }}
            >
              <span style={{ fontWeight: '700', flexShrink: 0 }}>{String.fromCharCode(65 + i)}.</span>
              <span style={{ flex: 1 }}>{option}</span>
              {answered && isCorrect && <span>✓</span>}
              {answered && isSelected && !isCorrect && <span>✕</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}
