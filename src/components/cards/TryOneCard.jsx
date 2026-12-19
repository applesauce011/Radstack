import React, { useState } from 'react'
import { CardAnswer } from './SampleCards'

// ============================================================
// TryOneCard
//
// One real card from the free section at the top of a public flashcard
// page, for signed-out visitors: tap to see the answer, tap again to flip
// back. Shows what the cards are like faster than a paragraph would.
// Pass a free-section card only (it's public).
// ============================================================

const labelStyle = {
  fontSize: '10.5px', fontWeight: '600', letterSpacing: '0.08em',
  textTransform: 'uppercase', color: 'var(--text-muted)',
}

export function TryOneCard({ card, freeCount }) {
  const [flipped, setFlipped] = useState(false)
  const toggle = (e) => {
    if (e.target.closest('a')) return // links inside the answer still work
    setFlipped(f => !f)
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={flipped ? 'Answer shown. Tap to flip back.' : 'Tap to see the answer'}
      onClick={toggle}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped(f => !f) }
      }}
      style={{
        margin: '6px 0 14px', padding: '18px', maxWidth: '640px',
        borderRadius: '16px', background: 'var(--bg-elevated)',
        border: '1px solid var(--border-default)', boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
        cursor: 'pointer', textAlign: 'left', userSelect: 'none', WebkitUserSelect: 'none',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', ...labelStyle }}>
        <span>{flipped ? 'Answer' : 'Try one'}</span>
        <span>1 / {freeCount} free</span>
      </div>

      {flipped ? (
        <>
          <p style={{ fontSize: '13px', lineHeight: '1.45', color: 'var(--text-muted)', margin: '8px 0 12px' }}>
            {card.front.question}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', cursor: 'auto' }}>
            <CardAnswer card={card} />
          </div>
        </>
      ) : (
        <p style={{ fontSize: '17px', fontWeight: '600', lineHeight: '1.45', color: 'var(--text-primary)', margin: '10px 0 18px' }}>
          {card.front.question}
        </p>
      )}

      <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: flipped ? '14px' : 0 }}>
        ↻ {flipped ? 'Tap to flip back' : 'Tap to see the answer'}
      </div>
    </div>
  )
}
