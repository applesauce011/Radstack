import React from 'react'
import { IconText } from '../../ui/Icon'

export function CheatSheetCard({ card }) {
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)', padding: '18px 20px',
    }}>
      <div style={{
        fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)',
        fontFamily: 'var(--font-display)', marginBottom: '10px',
      }}>
        <IconText text={card.title} iconColor="var(--accent-amber)" />
      </div>
      <ul style={{ margin: 0, padding: '0 0 0 18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {card.facts.map((fact, i) => (
          <li key={i} style={{ fontSize: '13px', lineHeight: '1.55', color: 'var(--text-secondary)' }}>
            {fact}
          </li>
        ))}
      </ul>
    </div>
  )
}
