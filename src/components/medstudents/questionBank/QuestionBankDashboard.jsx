import React from 'react'
import { MSQB_SUBSPECIALTIES } from '../../../data/medstudents/questionBank/subspecialties'
import { Icon } from '../../ui/Icon'

function StatTile({ label, value, color, sub }) {
  return (
    <div style={{
      padding: '16px 20px', background: 'var(--bg-card)',
      border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)',
    }}>
      <div style={{ fontSize: '26px', fontWeight: '800', color, fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
        {value}
      </div>
      <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', marginTop: '4px' }}>
        {label}
      </div>
      {sub && <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{sub}</div>}
    </div>
  )
}

function ClerkshipBar({ sub, stats }) {
  const pct = stats.total ? Math.round((stats.correct / stats.total) * 100) : 0
  const correctPct = stats.total ? (stats.correct / stats.total) * 100 : 0
  const incorrectPct = stats.total ? (stats.incorrect / stats.total) * 100 : 0

  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-md)', padding: '14px 16px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)' }}>
          <Icon name={sub.icon} color={sub.color} style={{ marginRight: '6px' }} />{sub.label}
        </span>
        <span style={{ fontSize: '12px', fontWeight: '700', color: sub.color, background: sub.colorDim, padding: '2px 8px', borderRadius: '999px' }}>
          {pct}%
        </span>
      </div>
      <div style={{ width: '100%', height: 6, background: 'var(--bg-elevated)', borderRadius: 6, overflow: 'hidden', display: 'flex' }}>
        <div style={{ width: `${correctPct}%`, height: '100%', background: 'var(--accent-emerald)' }} />
        <div style={{ width: `${incorrectPct}%`, height: '100%', background: 'var(--accent-rose)' }} />
      </div>
      <div style={{ display: 'flex', gap: '10px', fontSize: '11px', marginTop: '6px' }}>
        <span style={{ color: 'var(--accent-emerald)' }}>✓ {stats.correct}</span>
        <span style={{ color: 'var(--accent-rose)' }}>✕ {stats.incorrect}</span>
        <span style={{ color: 'var(--text-muted)' }}>● {stats.unseen} left</span>
      </div>
    </div>
  )
}

// The "fun" progress dashboard shown above the quiz setup screen —
// streak, overall accuracy, and a per-clerkship breakdown, mirroring
// the resident DashboardPage's StreakStrip/OverallStats/SubspecialtyCard
// pattern so the question bank feels consistent with the rest of the app.
export function QuestionBankDashboard({ allQuestions, getStatsForQuestions, streak }) {
  const overall = getStatsForQuestions(allQuestions)
  const accuracy = (overall.correct + overall.incorrect) > 0
    ? Math.round((overall.correct / (overall.correct + overall.incorrect)) * 100)
    : null

  return (
    <div style={{ marginBottom: '28px' }}>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
        <StatTile label="Study Streak" value={streak > 0 ? <>{streak} <Icon name="flame" size="0.8em" color="#F97316" /></> : '—'} color="var(--accent-amber)" />
        <StatTile label="Accuracy" value={accuracy != null ? `${accuracy}%` : '—'} color="var(--accent-emerald)" sub={accuracy != null ? `${overall.correct + overall.incorrect} answered` : 'Answer a question to start'} />
        <StatTile label="Unseen" value={overall.unseen} color="var(--text-muted)" sub={`of ${overall.total} total`} />
      </div>

      <div style={{
        fontSize: '12px', fontWeight: '600', letterSpacing: '0.06em', textTransform: 'uppercase',
        color: 'var(--text-muted)', marginBottom: '10px',
      }}>
        By Clerkship
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '10px' }}>
        {MSQB_SUBSPECIALTIES.map(sub => {
          const subQuestions = allQuestions.filter(q => q.subspecialties.includes(sub.id))
          if (subQuestions.length === 0) return null
          return <ClerkshipBar key={sub.id} sub={sub} stats={getStatsForQuestions(subQuestions)} />
        })}
      </div>
    </div>
  )
}
