import React from 'react'

// One click-to-open question in a public "sample" section (deck pages,
// Differential Sprint). The answer is in the page's HTML even while closed,
// so search engines can read it. Only pass content that is free.
export function SampleDetails({ question, color, defaultOpen = false, children }) {
  return (
    <details
      open={defaultOpen}
      style={{
        background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-md)', padding: '16px 20px',
      }}
    >
      <summary style={{ cursor: 'pointer', color }}>
        <h3 style={{
          display: 'inline', fontSize: '15px', fontWeight: '600', lineHeight: '1.5',
          color: 'var(--text-primary)', fontFamily: 'var(--font-body)',
        }}>
          {question}
        </h3>
      </summary>
      <div style={{ marginTop: '16px' }}>{children}</div>
    </details>
  )
}
