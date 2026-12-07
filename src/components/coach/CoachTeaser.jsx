import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '../ui/Icon'

// Locked Study Coach card for signed-in users without Premium.
export function CoachTeaser({ style }) {
  const navigate = useNavigate()
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap',
      background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(34,211,238,0.05))',
      border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)',
      padding: '16px 20px', marginBottom: '24px', ...style,
    }}>
      <div style={{
        width: '36px', height: '36px', borderRadius: '10px', background: 'var(--accent-emerald-dim)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--accent-emerald)',
      }}>
        <Icon name="compass" size={19} />
      </div>
      <div style={{ flex: 1, minWidth: '200px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)' }}>
          Study Coach
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '4px',
            fontSize: '10px', fontWeight: '700', color: 'var(--accent-cyan)',
            background: 'rgba(34,211,238,0.08)', border: '1px solid rgba(34,211,238,0.25)',
            borderRadius: '999px', padding: '1px 8px',
          }}>
            <Icon name="lock" size={10} /> Premium
          </span>
        </div>
        <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '3px', lineHeight: 1.5 }}>
          A daily review plan built around your exam date. Cards you miss come back soon; cards you know get spaced out.
        </div>
      </div>
      <button
        onClick={() => navigate('/pricing')}
        style={{
          background: 'var(--accent-cyan)', color: 'var(--bg-primary)', fontSize: '12.5px', fontWeight: '700',
          padding: '9px 16px', borderRadius: '999px', border: 'none', cursor: 'pointer',
          whiteSpace: 'nowrap', fontFamily: 'inherit',
        }}
      >
        Unlock →
      </button>
    </div>
  )
}
