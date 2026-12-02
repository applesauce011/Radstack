import React from 'react'

// ─────────────────────────────────────────────────────────────
// Hand-rolled chart primitives for the admin dashboard — plain SVG/CSS,
// no charting library. Matches this codebase's existing convention of
// zero chart dependencies (AdminPage.jsx's funnel/event lists are already
// plain divs with inline styles).
// ─────────────────────────────────────────────────────────────

export function KPITile({ label, value, sublabel, color = 'var(--accent-cyan)' }) {
  return (
    <div style={{
      flex: '1 1 140px', minWidth: '140px',
      background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)', padding: '18px 20px',
    }}>
      <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '8px', whiteSpace: 'nowrap' }}>
        {label}
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '30px', fontWeight: '800', color, lineHeight: 1 }}>
        {value.toLocaleString()}
      </div>
      {sublabel && (
        <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px' }}>{sublabel}</div>
      )}
    </div>
  )
}

// data: [{ date: 'YYYY-MM-DD', count: number }]
export function DailyBarChart({ data, color = 'var(--accent-cyan)', height = 120 }) {
  const max = Math.max(1, ...data.map(d => d.count))
  const barWidth = 100 / data.length

  return (
    <div>
      <svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" style={{ width: '100%', height: `${height}px`, display: 'block' }}>
        {data.map((d, i) => {
          const barHeight = (d.count / max) * (height - 4)
          return (
            <rect
              key={d.date}
              x={i * barWidth + barWidth * 0.12}
              y={height - barHeight}
              width={barWidth * 0.76}
              height={Math.max(barHeight, d.count > 0 ? 2 : 0)}
              fill={color}
              opacity={0.85}
            >
              <title>{`${d.date}: ${d.count}`}</title>
            </rect>
          )
        })}
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-muted)', marginTop: '6px' }}>
        <span>{data[0]?.date}</span>
        <span>{data[data.length - 1]?.date}</span>
      </div>
    </div>
  )
}

// segments: [{ label, count, color }]
export function BreakdownBars({ segments }) {
  const max = Math.max(1, ...segments.map(s => s.count))
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {segments.map(s => (
        <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '110px', flexShrink: 0, fontSize: '13px', color: 'var(--text-secondary)' }}>
            {s.label}
          </div>
          <div style={{ flex: 1, background: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm)', height: '14px', overflow: 'hidden' }}>
            <div style={{
              height: '100%', borderRadius: 'var(--radius-sm)',
              width: `${(s.count / max) * 100}%`,
              background: s.color, transition: 'width 0.3s ease',
              minWidth: s.count > 0 ? '3px' : 0,
            }} />
          </div>
          <div style={{
            width: '36px', flexShrink: 0, textAlign: 'right',
            fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: '700',
            color: 'var(--text-primary)',
          }}>
            {s.count}
          </div>
        </div>
      ))}
    </div>
  )
}
