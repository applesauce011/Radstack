import React, { useEffect, useState } from 'react'
import { useProgressStore, CARD_STATE, localDateKey } from '../store/progressStore'
import { useSubscriptionStore } from '../store/subscriptionStore'
import { useAuthStore } from '../store/authStore'
import { useDifferentialSprintProgressStore } from '../store/differentialSprintProgressStore'
import { DS_STATUS } from '../data/differentialSprint/types'
import { DIFFERENTIAL_SPRINT_QUESTION_BANK } from '../data/differentialSprint/questionBank'
import { getAllAccessibleCards } from '../data/index'
import { Navbar } from '../components/layout/Navbar'
import { DonutChart } from '../components/stats/DonutChart'
import { TrendLineChart } from '../components/stats/TrendLineChart'
import { usePageMeta } from '../hooks/usePageMeta'
import { computeSubspecialtyInsights } from '../utils/recommendation'
import { Icon } from '../components/ui/Icon'
import { CoachStatsPanel } from '../components/coach/CoachStatsPanel'
import { useCoachStatus, useFlashcardPlan, useSprintPlan } from '../hooks/useCoach'

// Returns the last N calendar days as YYYY-MM-DD strings, oldest first
function getLastNDays(n) {
  const days = []
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    days.push(localDateKey(d))
  }
  return days
}

// Cumulative count of timestamps at N weekly checkpoints, oldest first.
// Used to approximate "mastery over time" from card_progress.updated_at —
// this is the last time a card's status changed, not literally the first
// time it was marked got_it, but for a monotonic-ish trend it's a fair proxy.
function buildWeeklyTrend(timestamps, weeksBack = 8) {
  const now = new Date()
  const points = []
  for (let w = weeksBack - 1; w >= 0; w--) {
    const weekEnd = new Date(now)
    weekEnd.setDate(weekEnd.getDate() - w * 7)
    weekEnd.setHours(23, 59, 59, 999)
    const count = timestamps.filter(t => t <= weekEnd.getTime()).length
    const label = weekEnd.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    points.push({ label, value: count })
  }
  return points
}

function formatLastTouched(days) {
  if (days === Infinity) return 'Never'
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  return `${days}d ago`
}

function HeroTile({ icon, label, value, sub, color }) {
  return (
    <div style={{
      padding: '20px 24px', background: 'var(--bg-card)',
      border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)',
      flex: 1, minWidth: '140px',
    }}>
      <div style={{ marginBottom: '8px', color }}><Icon name={icon} size={24} /></div>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: '32px',
        fontWeight: '800', color: color || 'var(--text-primary)',
        letterSpacing: '-0.02em', lineHeight: 1,
      }}>{value}</div>
      <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', marginTop: '6px' }}>{label}</div>
      {sub && <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{sub}</div>}
    </div>
  )
}

function ChartCard({ title, children }) {
  return (
    <div style={{
      flex: 1, minWidth: '280px', background: 'var(--bg-card)',
      border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)',
      padding: '20px 24px',
    }}>
      <div style={{
        fontSize: '12px', fontWeight: '600', letterSpacing: '0.06em',
        textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '16px',
      }}>
        {title}
      </div>
      {children}
    </div>
  )
}

// Merged mastery-bar + counts + recent activity + recency — replaces the
// old separate "Mastery by Subspecialty" bar chart and plain row list,
// which showed the same per-subspecialty % twice in two different forms.
function SubspecialtyTable({ rows, mode }) {
  if (rows.length === 0) {
    return <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No activity in any subspecialty yet.</p>
  }
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)', padding: '8px', display: 'flex', flexDirection: 'column', gap: '2px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px 8px' }}>
        <span style={{ width: '170px', flexShrink: 0, fontSize: '10.5px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
          Subspecialty
        </span>
        <span style={{ flex: 1, fontSize: '10.5px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
          {mode === 'sprint' ? 'Accuracy' : 'Mastery'}
        </span>
        <span style={{ width: '44px', textAlign: 'right', fontSize: '10.5px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
          7d
        </span>
        <span style={{ width: '80px', textAlign: 'right', fontSize: '10.5px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>
          Last touched
        </span>
      </div>
      {rows.map(row => (
        <div key={row.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '9px 14px', borderRadius: '10px' }}>
          <span style={{
            width: '170px', flexShrink: 0, fontSize: '12.5px', fontWeight: '600',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            display: 'flex', alignItems: 'center', gap: '6px',
          }}>
            <Icon name={row.icon} size={15} color={row.color} />{row.label}
          </span>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ flex: 1, height: '7px', background: 'var(--bg-elevated)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ height: '100%', borderRadius: '4px', background: row.color, width: `${row.pct}%`, transition: 'width 0.4s ease' }} />
            </div>
            <span style={{ width: '32px', textAlign: 'right', fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)' }}>{row.pct}%</span>
          </div>
          <span style={{ width: '44px', textAlign: 'right', fontSize: '12px', fontWeight: '700', color: row.recent > 0 ? 'var(--accent-cyan)' : 'var(--text-muted)' }}>
            {row.recent}
          </span>
          <span style={{ width: '80px', textAlign: 'right', fontSize: '11.5px', color: 'var(--text-muted)' }}>{row.lastTouched}</span>
        </div>
      ))}
    </div>
  )
}

function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '8px 18px', borderRadius: '9px', border: 'none', cursor: 'pointer',
        fontSize: '13px', fontWeight: '700', fontFamily: 'inherit',
        background: active ? 'var(--bg-elevated)' : 'transparent',
        color: active ? 'var(--accent-cyan)' : 'var(--text-muted)',
      }}
    >
      {children}
    </button>
  )
}

export function StatsPage() {
  const [tab, setTab] = useState('flashcards')
  const { getStatsForCards, getStreak, getStudyDates, getTodayActivity, progress, updatedAt, meta } = useProgressStore()
  const { hasAccess, hasAnatomyAccess } = useSubscriptionStore()
  const { user } = useAuthStore()
  const {
    loadForUser: loadDsProgress,
    getStatsForQuestions: getDsStatsForQuestions,
    progress: dsProgress,
    updatedAt: dsUpdatedAt,
    meta: dsMeta,
  } = useDifferentialSprintProgressStore()

  usePageMeta({
    title: 'My Stats — RadiologyStack',
    description: 'Your personal study stats and progress across all radiology subspecialties.',
  })

  // Loaded lazily here (not from the shared auth listener) — same isolation
  // approach used by the Differential Sprint page itself.
  useEffect(() => {
    if (user?.id) loadDsProgress(user.id)
  }, [user?.id])

  const { flashcardsOn, sprintOn, ctx } = useCoachStatus()
  const flashcardPlan = useFlashcardPlan()
  const sprintPlan = useSprintPlan()
  const getCardMemory = useProgressStore(s => s.getMemory)
  const getQuestionMemory = useDifferentialSprintProgressStore(s => s.getMemory)

  const allCards = getAllAccessibleCards(hasAccess, hasAnatomyAccess)
  const overall = getStatsForCards(allCards)
  const overallPct = overall.total ? Math.round((overall.gotIt / overall.total) * 100) : 0

  const streak = getStreak()
  const studyDates = new Set(getStudyDates())
  const todayActivity = getTodayActivity()
  const last14 = getLastNDays(14)

  const insights = computeSubspecialtyInsights({
    hasAccess, hasAnatomyAccess,
    getStatsForCards, cardUpdatedAt: updatedAt,
    getStatsForQuestions: getDsStatsForQuestions, dsUpdatedAt,
    flashcardDaily: meta.dailyActivity,
    sprintDaily: dsMeta.dailyActivity,
  })

  const flashcardRows = insights
    .filter(i => i.cardStats.total > 0)
    .map(i => ({
      id: i.id, label: i.label, icon: i.icon, color: i.color, pct: i.pct,
      recent: i.recentFlashcards, lastTouched: formatLastTouched(i.daysSinceCardTouch),
    }))

  const sprintRows = insights
    .filter(i => i.dsStats.total > 0)
    .map(i => ({
      id: i.id, label: i.label, icon: i.icon, color: i.color, pct: i.dsPct,
      recent: i.recentSprint, lastTouched: formatLastTouched(i.daysSinceDsTouch),
    }))

  // Cards mastered over time, from card_progress.updated_at
  const masteredTimestamps = allCards
    .filter(c => progress[c.id] === CARD_STATE.GOT_IT)
    .map(c => updatedAt[c.id])
    .filter(Boolean)
  const masteryTrend = buildWeeklyTrend(masteredTimestamps, 8)

  const dsStats = getDsStatsForQuestions(DIFFERENTIAL_SPRINT_QUESTION_BANK)
  const dsRatedTrend = buildWeeklyTrend(Object.values(dsUpdatedAt), 8)
  const dsGotItTimestamps = DIFFERENTIAL_SPRINT_QUESTION_BANK
    .filter(q => dsProgress[q.id] === DS_STATUS.GOT_IT)
    .map(q => dsUpdatedAt[q.id])
    .filter(Boolean)
  const dsGotItTrend = buildWeeklyTrend(dsGotItTimestamps, 8)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Navbar />
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '40px 24px 80px' }}>

        {/* Header + tabs */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 4vw, 32px)',
            fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em',
          }}>
            My Stats
          </h1>
          <div style={{ display: 'flex', background: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '12px', padding: '4px', gap: '4px' }}>
            <TabButton active={tab === 'flashcards'} onClick={() => setTab('flashcards')}>Flashcards</TabButton>
            <TabButton active={tab === 'sprint'} onClick={() => setTab('sprint')}>Differential Sprint</TabButton>
          </div>
        </div>

        {/* 14-day activity grid */}
        <div style={{
          background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)', padding: '20px 24px', marginBottom: '32px',
        }}>
          <div style={{
            fontSize: '12px', fontWeight: '600', letterSpacing: '0.06em',
            textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '14px',
          }}>
            Last 14 Days
          </div>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {last14.map(day => {
              const studied = studyDates.has(day)
              const label = new Date(day + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
              return (
                <div
                  key={day}
                  title={`${label}${studied ? ' — studied' : ''}`}
                  style={{
                    width: '36px', height: '36px', borderRadius: 'var(--radius-sm)',
                    background: studied ? 'var(--accent-cyan)' : 'var(--bg-elevated)',
                    border: `1px solid ${studied ? 'var(--accent-cyan)' : 'var(--border-subtle)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '10px', color: studied ? 'var(--bg-primary)' : 'var(--text-muted)',
                    fontWeight: '600', transition: 'all var(--transition)',
                  }}
                >
                  {new Date(day + 'T12:00:00').getDate()}
                </div>
              )
            })}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '10px' }}>
            Cyan = studied · Grey = no activity
          </div>
        </div>

        {tab === 'flashcards' ? (
          <>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
              <HeroTile
                icon="flame" label="Day Streak" value={streak}
                sub={streak === 0 ? 'Study today to start one!' : streak === 1 ? 'Keep it going' : 'Consistent!'}
                color={streak > 0 ? 'var(--accent-amber)' : 'var(--text-muted)'}
              />
              <HeroTile icon="check" label="Cards Mastered" value={overall.gotIt} sub={`${overallPct}% of accessible cards`} color="var(--accent-emerald)" />
              <HeroTile
                icon="repeat" label="Needs Review" value={overall.toReview}
                sub={`${overall.partial} partial · ${overall.missed} missed`}
                color={overall.toReview > 0 ? 'var(--accent-amber)' : 'var(--text-muted)'}
              />
              <HeroTile icon="calendar" label="Cards Done Today" value={todayActivity.total} sub={`${todayActivity.new} new`} color="var(--accent-cyan)" />
            </div>

            {flashcardsOn && (
              <CoachStatsPanel plan={flashcardPlan} getMemory={getCardMemory} nowMs={ctx.nowMs} noun="cards" />
            )}

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
              <ChartCard title="Overall Mastery">
                <DonutChart
                  centerValue={`${overallPct}%`}
                  centerLabel="mastered"
                  segments={[
                    { label: 'Got It', value: overall.gotIt, color: 'var(--accent-emerald)' },
                    { label: 'Partial', value: overall.partial, color: 'var(--accent-amber)' },
                    { label: 'Missed', value: overall.missed, color: 'var(--accent-rose)' },
                    { label: 'Unseen', value: overall.unseen, color: 'var(--text-muted)' },
                  ]}
                />
              </ChartCard>
              <ChartCard title="Mastered Over Time (8 Weeks)">
                <TrendLineChart points={masteryTrend} color="var(--accent-emerald)" />
              </ChartCard>
            </div>

            <SubspecialtyTable rows={flashcardRows} mode="flashcards" />
          </>
        ) : (
          <>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
              <HeroTile icon="check" label="Got It" value={dsStats.gotIt} color="var(--accent-emerald)" />
              <HeroTile icon="half-circle" label="Partial" value={dsStats.partial} color="var(--accent-amber)" />
              <HeroTile icon="x" label="Missed" value={dsStats.missed} color="var(--accent-rose)" />
              <HeroTile icon="bolt" label="Unseen" value={dsStats.unseen} sub={`${dsStats.total} total questions`} color="var(--text-muted)" />
            </div>

            {sprintOn && (
              <CoachStatsPanel plan={sprintPlan} getMemory={getQuestionMemory} nowMs={ctx.nowMs} noun="questions" />
            )}

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
              <ChartCard title="Overall Accuracy">
                <DonutChart
                  centerValue={dsStats.total ? `${Math.round((dsStats.gotIt / dsStats.total) * 100)}%` : '—'}
                  centerLabel="got it"
                  segments={[
                    { label: 'Got It', value: dsStats.gotIt, color: 'var(--accent-emerald)' },
                    { label: 'Partial', value: dsStats.partial, color: 'var(--accent-amber)' },
                    { label: 'Missed', value: dsStats.missed, color: 'var(--accent-rose)' },
                    { label: 'Unseen', value: dsStats.unseen, color: 'var(--text-muted)' },
                  ]}
                />
              </ChartCard>
              <ChartCard title="Questions Over Time (8 Weeks)">
                <TrendLineChart
                  series={[
                    { label: 'Done', color: 'var(--accent-cyan)', points: dsRatedTrend },
                    { label: 'Got It', color: 'var(--accent-emerald)', points: dsGotItTrend },
                  ]}
                />
              </ChartCard>
            </div>

            <SubspecialtyTable rows={sprintRows} mode="sprint" />
          </>
        )}
      </div>
    </div>
  )
}
