import React from 'react'
import { averageRecall } from '../../utils/coach/schedule'
import { Icon } from '../ui/Icon'

function Figure({ value, label, sub, color }) {
  return (
    <div style={{ flex: 1, minWidth: '120px' }}>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: '800',
        color: color || 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1,
      }}>
        {value}
      </div>
      <div style={{ fontSize: '12.5px', fontWeight: '600', color: 'var(--text-secondary)', marginTop: '6px' }}>{label}</div>
      {sub && <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{sub}</div>}
    </div>
  )
}

// Study Coach figures for the Stats page: predicted recall of what
// you've studied, what's due today, and problem cards.
// `plan` comes from useFlashcardPlan() / useSprintPlan().
export function CoachStatsPanel({ plan, getMemory, nowMs, noun = 'cards' }) {
  const seen = plan.items.filter(item => getMemory(item.id))
  const recall = seen.length ? Math.round(averageRecall(seen, getMemory, nowMs) * 100) : null
  const singular = noun.replace(/s$/, '')

  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)', padding: '18px 24px', marginBottom: '20px',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px',
        fontSize: '12px', fontWeight: '600', letterSpacing: '0.06em',
        textTransform: 'uppercase', color: 'var(--text-muted)',
      }}>
        <Icon name="compass" size={15} color="var(--accent-emerald)" /> Study Coach
      </div>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <Figure
          value={recall == null ? '—' : `${recall}%`}
          label="Predicted recall today"
          sub={seen.length ? `across the ${seen.length} ${seen.length === 1 ? singular : noun} you've studied` : `rate some ${noun} first`}
          color="var(--accent-emerald)"
        />
        <Figure
          value={plan.due.length}
          label="Due today"
          sub={plan.behind > 0
            ? `${plan.behind} past today's limit of ${plan.limit}`
            : plan.newRemaining > 0 ? `+ ${plan.newRemaining} new suggested` : 'no new suggested'}
          color="var(--accent-cyan)"
        />
        <Figure
          value={plan.problems.length}
          label={`Problem ${noun}`}
          sub="missed 4+ times"
          color={plan.problems.length > 0 ? 'var(--accent-rose)' : 'var(--text-muted)'}
        />
      </div>
    </div>
  )
}
