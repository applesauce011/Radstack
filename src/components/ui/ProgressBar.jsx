import React from 'react'

export function ProgressBar({ value, max, color = 'var(--accent-cyan)', height = 4, showLabel = false }) {
  const pct = max ? Math.round((value / max) * 100) : 0

  return (
    <div style={{ width: '100%' }}>
      {showLabel && (
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          marginBottom: '6px', fontSize: '12px', color: 'var(--text-muted)'
        }}>
          <span>{value} / {max}</span>
          <span>{pct}%</span>
        </div>
      )}
      <div style={{
        width: '100%', height, background: 'var(--bg-elevated)',
        borderRadius: height, overflow: 'hidden',
      }}>
        <div style={{
          width: `${pct}%`, height: '100%', background: color,
          borderRadius: height, transition: 'width 0.4s ease',
        }} />
      </div>
    </div>
  )
}

// Got it (green) · Partial (amber) · Missed (red) share of `total`.
export function TriProgressBar({ gotIt, partial = 0, missed = 0, total }) {
  const pct = (n) => (total ? (n / total) * 100 : 0)
  const segments = [
    { value: gotIt, color: 'var(--accent-emerald)' },
    { value: partial, color: 'var(--accent-amber)' },
    { value: missed, color: 'var(--accent-rose)' },
  ]

  return (
    <div style={{
      width: '100%', height: 6, background: 'var(--bg-elevated)',
      borderRadius: 6, overflow: 'hidden', display: 'flex',
    }}>
      {segments.map((seg, i) => (
        <div key={i} style={{
          width: `${pct(seg.value)}%`, height: '100%',
          background: seg.color, transition: 'width 0.4s ease',
        }} />
      ))}
    </div>
  )
}
