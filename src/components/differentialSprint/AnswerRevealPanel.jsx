import React from 'react'
import { Icon } from '../ui/Icon'

function BulletSection({ title, items, color = 'var(--accent-cyan)' }) {
  if (!items || items.length === 0) return null
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{
        fontSize: '11px', fontWeight: '600', letterSpacing: '0.08em',
        textTransform: 'uppercase', color, marginBottom: '8px',
      }}>
        {title}
      </div>
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {items.map((item, i) => (
          <li key={i} style={{
            display: 'flex', gap: '8px', fontSize: '14px',
            lineHeight: '1.5', color: 'var(--text-primary)',
          }}>
            <span style={{ color, flexShrink: 0 }}>•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Answer body without the card around it, shared with the public samples.
export function AnswerContent({ question }) {
  return (
    <>
      <BulletSection title="Expected Differential" items={question.expectedAnswers} color="var(--accent-cyan)" />
      <BulletSection title="Must-Not-Miss" items={question.mustNotMiss} color="var(--accent-rose)" />
      <BulletSection title="Key Discriminators" items={question.keyDiscriminators} color="var(--text-secondary)" />

      {question.boardPearl && (
        <div style={{
          background: 'linear-gradient(135deg, rgba(34,211,238,0.08), rgba(59,130,246,0.08))',
          border: '1px solid var(--accent-cyan-dim)',
          borderRadius: 'var(--radius-md)', padding: '14px 16px',
          marginBottom: '18px', display: 'flex', gap: '10px', alignItems: 'flex-start',
        }}>
          <Icon name="bulb" size={17} color="var(--accent-amber)" style={{ marginTop: '1px' }} />
          <p style={{ fontSize: '14px', lineHeight: '1.55', color: 'var(--text-primary)', fontWeight: '500' }}>
            {question.boardPearl}
          </p>
        </div>
      )}

      <BulletSection title="Common Traps" items={question.commonTraps} color="var(--accent-amber)" />
    </>
  )
}

export function AnswerRevealPanel({ question }) {
  return (
    <div className="sprint-card" style={{
      background: 'var(--bg-card)', border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-xl)', padding: '28px', marginTop: '16px',
      animation: 'fadeIn 0.3s ease',
    }}>
      <AnswerContent question={question} />
    </div>
  )
}
