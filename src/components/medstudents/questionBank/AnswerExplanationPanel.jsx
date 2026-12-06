import React from 'react'
import { Icon } from '../../ui/Icon'

export function AnswerExplanationPanel({ question, selectedIndex }) {
  const isCorrect = selectedIndex === question.correctIndex

  return (
    <div style={{
      marginTop: '16px', padding: '20px', borderRadius: 'var(--radius-lg)',
      background: isCorrect ? 'var(--accent-emerald-dim)' : 'var(--accent-rose-dim)',
      border: `1px solid ${isCorrect ? 'rgba(16,185,129,0.3)' : 'rgba(244,63,94,0.3)'}`,
    }}>
      <div style={{
        fontSize: '13px', fontWeight: '700', marginBottom: '10px',
        color: isCorrect ? 'var(--accent-emerald)' : 'var(--accent-rose)',
      }}>
        {isCorrect ? '✓ Correct:' : '✕ Incorrect. Correct answer:'} {String.fromCharCode(65 + question.correctIndex)}. {question.options[question.correctIndex]}
      </div>

      <p style={{ fontSize: '14px', lineHeight: '1.65', color: 'var(--text-primary)', marginBottom: question.whyNotOthers ? '14px' : 0 }}>
        {question.explanation}
      </p>

      {question.whyNotOthers && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: question.highYieldPearl ? '14px' : 0 }}>
          {question.options.map((option, i) => {
            if (i === question.correctIndex || !question.whyNotOthers[i]) return null
            return (
              <div key={i} style={{ fontSize: '13px', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>{String.fromCharCode(65 + i)}:</strong> {question.whyNotOthers[i]}
              </div>
            )
          })}
        </div>
      )}

      {question.highYieldPearl && (
        <div style={{
          display: 'flex', gap: '8px', padding: '10px 14px', borderRadius: 'var(--radius-md)',
          background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
        }}>
          <Icon name="star" size={16} color="var(--accent-amber)" style={{ marginTop: '2px' }} />
          <span style={{ fontSize: '13px', lineHeight: '1.6', color: 'var(--text-primary)', fontWeight: '600' }}>
            {question.highYieldPearl}
          </span>
        </div>
      )}
    </div>
  )
}
