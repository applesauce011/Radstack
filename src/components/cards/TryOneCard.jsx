import React, { useState } from 'react'

// ============================================================
// TryOneCard
//
// One real question near the top of a public page, for signed-out
// visitors: tap to see the answer, tap again to flip back. Shows what the
// questions are like faster than a paragraph would. Used on the flashcard
// pages (one free card) and on /differentials (the worked examples).
//
// The answer stays in the page's HTML while hidden, like a closed
// <details>, so search engines can read it. Only pass free content.
// ============================================================

const labelStyle = {
  fontSize: '10.5px', fontWeight: '600', letterSpacing: '0.08em',
  textTransform: 'uppercase', color: 'var(--text-muted)',
}

export function TryOneCard({
  question,
  counter,
  answerLabel = 'Answer',
  frontHint = 'Tap to see the answer',
  style,
  children,
}) {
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
      aria-label={flipped ? `${answerLabel} shown. Tap to flip back.` : frontHint}
      onClick={toggle}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped(f => !f) }
      }}
      style={{
        margin: '6px 0 14px', padding: '18px', maxWidth: '640px',
        borderRadius: '16px', background: 'var(--bg-elevated)',
        border: '1px solid var(--border-default)', boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
        cursor: 'pointer', textAlign: 'left', userSelect: 'none', WebkitUserSelect: 'none',
        ...style,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', ...labelStyle }}>
        <span>{flipped ? answerLabel : 'Try one'}</span>
        {counter && <span>{counter}</span>}
      </div>

      <p style={flipped
        ? { fontSize: '13px', lineHeight: '1.45', color: 'var(--text-muted)', margin: '8px 0 12px' }
        : { fontSize: '17px', fontWeight: '600', lineHeight: '1.45', color: 'var(--text-primary)', margin: '10px 0 18px' }}
      >
        {question}
      </p>

      <div style={{ display: flipped ? 'flex' : 'none', flexDirection: 'column', gap: '12px', cursor: 'auto' }}>
        {children}
      </div>

      <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: flipped ? '14px' : 0 }}>
        ↻ {flipped ? 'Tap to flip back' : frontHint}
      </div>
    </div>
  )
}
