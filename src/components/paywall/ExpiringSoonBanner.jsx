import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useSubscriptionStore } from '../../store/subscriptionStore'
import { Icon } from '../ui/Icon'

// Shown wherever a user might be browsing (not actively mid-flashcard-deck or
// mid-differential-sprint question) within 7 days of their plan lapsing.
// Self-contained — reads the store itself, so callers can just render it
// unconditionally and it renders nothing when not applicable.
export function ExpiringSoonBanner() {
  const navigate = useNavigate()
  const { isExpiringSoon, daysUntilExpiry } = useSubscriptionStore()
  if (!isExpiringSoon) return null

  const days = Math.max(daysUntilExpiry, 0)
  return (
    <div style={{
      padding: '20px 24px',
      background: 'linear-gradient(135deg, rgba(239,68,68,0.10), rgba(251,191,36,0.06))',
      border: '1px solid rgba(239,68,68,0.3)',
      borderRadius: 'var(--radius-lg)', marginBottom: '16px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      flexWrap: 'wrap', gap: '12px',
    }}>
      <div>
        <div style={{ fontSize: '12px', fontWeight: '600', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--accent-rose)', marginBottom: '4px' }}>
          <Icon name="hourglass" style={{ marginRight: '6px' }} />{days === 0 ? 'Expires today' : `Expires in ${days} day${days === 1 ? '' : 's'}`}
        </div>
        <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
          Your access is about to lapse
        </div>
        <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>
          Renew now to keep your progress and continue without a gap — any time left stacks onto the new plan.
        </div>
      </div>
      <button
        onClick={() => navigate('/pricing')}
        style={{
          padding: '10px 20px', borderRadius: 'var(--radius-md)',
          background: 'var(--accent-rose)', border: 'none',
          color: '#fff', fontSize: '14px', fontWeight: '700',
          cursor: 'pointer', fontFamily: 'var(--font-display)', whiteSpace: 'nowrap',
        }}
      >
        Renew now →
      </button>
    </div>
  )
}
