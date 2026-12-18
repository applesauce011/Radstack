import React, { useEffect } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { useProgressStore, localDateKey } from '../store/progressStore'
import { useDifferentialSprintProgressStore } from '../store/differentialSprintProgressStore'
import { useCheatSheetViewStore } from '../store/cheatSheetViewStore'
import { useSubscriptionStore } from '../store/subscriptionStore'
import { useCoachStore } from '../store/coachStore'
import { getAllAccessibleCards } from '../data/index'
import { FLASHCARDS_PATH, CHEAT_SHEETS_PATH, DIFFERENTIALS_PATH } from '../data/routes'
import { ExpiringSoonBanner } from '../components/paywall/ExpiringSoonBanner'
import { Navbar } from '../components/layout/Navbar'
import { usePageMeta } from '../hooks/usePageMeta'
import {
  computeSubspecialtyInsights, pickNarrative,
  buildFlashcardsAction, buildSprintAction, buildCheatSheetAction,
  buildDailyTimeline,
} from '../utils/recommendation'
import { Icon } from '../components/ui/Icon'
import { useCoachStatus, useFlashcardPlan, useSprintPlan, useCatchUpEstimate } from '../hooks/useCoach'
import { CoachWelcome, ExamPassedPrompt, CoachStatusLine, CoachOffLine } from '../components/coach/CoachDashboard'
import { keepGoingOptions } from '../utils/coach/plan'
import { DAILY_LIMIT, formatMinutes } from '../utils/coach/schedule'
import { startCoachFlashcards, startCoachSprint } from '../utils/coach/sessions'
import { STUDY_MODE } from '../store/studyStore'

// Ratings (distinct cards + questions) after which a user who skipped
// the coach welcome is asked once more.
const SECOND_ASK_AFTER = 100

const plural = (n, noun) => `${n} ${noun}${n === 1 ? '' : 's'}`

// "tomorrow", "Friday" or "Dec 29": the day you'll be caught up.
function catchUpDay(caughtUpBy) {
  const days = Math.round((new Date(caughtUpBy + 'T12:00:00') - new Date(localDateKey() + 'T12:00:00')) / 86400000)
  if (days <= 1) return 'tomorrow'
  return new Date(caughtUpBy + 'T12:00:00').toLocaleDateString('en-US',
    days < 7 ? { weekday: 'long' } : { month: 'short', day: 'numeric' })
}

// "410 more reviews are overdue; at this pace you'll catch up by Dec 31."
// Shown on the row's second line. The date comes from the coach's
// simulation of the coming weeks at the daily limit (useCatchUpEstimate);
// left out until it's ready.
function behindSentence(plan, estimate) {
  const base = plan.behind === 1 ? '1 more review is overdue' : `${plan.behind} more reviews are overdue`
  if (!estimate) return `${base}.`
  if (!estimate.caughtUpBy) return `${base}; at ${plan.limit} a day that takes more than 4 weeks.`
  return `${base}; at this pace you'll catch up by ${catchUpDay(estimate.caughtUpBy)}.`
}

// Placeholder row while the coach settings or the progress behind
// today's list are still loading.
function loadingAction(kind) {
  const label = kind === 'sprint' ? 'Differential Sprint' : 'flashcards'
  return { title: `Today's ${label}`, subtitle: 'Loading your progress…', cta: 'Start →', onClick: () => {} }
}

// Today's Plan row for one half of the Study Coach. Past the daily
// limit (or with nothing due) it offers "Keep going" batches:
// overdue reviews and/or new items (see keepGoingOptions).
function coachAction({ plan, synced, kind, estimate, onStart, onCatchUp, onLearnNew }) {
  const isSprint = kind === 'sprint'
  const noun = isSprint ? 'question' : 'card'
  const label = isSprint ? 'Differential Sprint' : 'flashcards'
  const Label = isSprint ? 'Differential Sprint' : 'Flashcards'
  if (!synced) return loadingAction(kind)
  if (plan.queue.length > 0) {
    // One count for the day: what's left out of today's total. The total
    // is the daily limit unless there isn't that much to do.
    const left = plan.queue.length
    const dayTotal = Math.min(plan.limit, plan.doneToday + left)
    const time = `about ${formatMinutes(plan.minutes)}`
    const subtitle = plan.doneToday > 0
      ? `${left}/${dayTotal} left, ${time}.`
      : `${plural(left, noun)} today, ${time}.`
    return {
      title: `Today's ${label}`, subtitle,
      detail: plan.behind > 0 ? behindSentence(plan, estimate) : null,
      cta: plan.doneToday > 0 ? 'Continue →' : 'Start →', onClick: onStart,
    }
  }

  const { catchUp, fresh, primary } = keepGoingOptions(plan, DAILY_LIMIT[kind])
  const catchUpBtn = catchUp.length > 0 && { cta: `Catch up: ${catchUp.length} →`, onClick: () => onCatchUp(catchUp) }
  const freshBtn = fresh.length > 0 && { cta: `${fresh.length} new →`, onClick: () => onLearnNew(fresh) }
  const [main, second] = primary === 'catchUp' ? [catchUpBtn, freshBtn] : [freshBtn, catchUpBtn]

  if (plan.limitReached && main) {
    return {
      title: `${Label}: done for today`,
      subtitle: plan.behind > 0
        ? `You've done today's ${plan.limit}.`
        : `You've done today's ${plan.limit}. Want more? Learn some new ${noun}s.`,
      detail: plan.behind > 0 ? behindSentence(plan, estimate) : null,
      ...main,
      secondary: second || null,
    }
  }
  if (main) {
    return {
      title: `${Label}: all caught up`,
      subtitle: plan.behind > 0
        ? "Today's list is done."
        : `Nothing due today. Keep going with ${plural(fresh.length, `new ${noun}`)} if you like.`,
      detail: plan.behind > 0 ? behindSentence(plan, estimate) : null,
      ...main,
      secondary: second || null,
    }
  }
  return {
    title: `${Label}: all caught up`,
    subtitle: `Nothing due today and you've seen every ${noun}.`,
    cta: isSprint ? 'Open Sprint' : 'Browse Flashcards',
    href: isSprint ? DIFFERENTIALS_PATH : FLASHCARDS_PATH,
  }
}

// ── Compact stat strip: streak / cards today / to review / 7-day heat ──
function Stat({ icon, value, label, color }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <Icon name={icon} size={16} color={color} />
      <b style={{ fontFamily: 'var(--font-display)', fontSize: '16px', color }}>{value}</b>
      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{label}</span>
    </div>
  )
}

function StatStrip({ streak, cardsToday, toReview, timeline, onFullStats }) {
  const todayKey = localDateKey()
  return (
    <div style={{
      display: 'flex', gap: '22px', alignItems: 'center', flexWrap: 'wrap',
      background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)', padding: '14px 22px', marginBottom: '20px',
    }}>
      <Stat icon="flame" value={streak} label="day streak" color={streak > 0 ? 'var(--accent-amber)' : 'var(--text-muted)'} />
      <div style={{ width: '1px', height: '18px', background: 'var(--border-default)' }} />
      <Stat icon="calendar" value={cardsToday} label="cards today" color="var(--accent-cyan)" />
      <div style={{ width: '1px', height: '18px', background: 'var(--border-default)' }} />
      <Stat icon="repeat" value={toReview} label="to review" color={toReview > 0 ? 'var(--accent-amber)' : 'var(--text-muted)'} />
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ display: 'flex', gap: '3px' }} title="Last 7 days">
          {timeline.map(day => (
            <div
              key={day.date}
              title={`${day.date}: ${day.total} action${day.total !== 1 ? 's' : ''}`}
              style={{
                width: '10px', height: '10px', borderRadius: '3px',
                background: day.total === 0
                  ? 'var(--bg-elevated)'
                  : day.date === todayKey ? 'var(--accent-cyan)' : 'var(--accent-emerald)',
                border: day.total === 0 ? '1px solid var(--border-subtle)' : 'none',
              }}
            />
          ))}
        </div>
        <button
          onClick={onFullStats}
          style={{
            background: 'none', border: 'none', color: 'var(--accent-cyan)',
            fontSize: '12.5px', fontWeight: '700', cursor: 'pointer', fontFamily: 'inherit',
            whiteSpace: 'nowrap',
          }}
        >
          Full Stats →
        </button>
      </div>
    </div>
  )
}

// ── Today's Plan: narrative + 3 action rows ──────────────────────
function ActionRow({ icon, iconBg, action, ctaBg, ctaColor }) {
  const navigate = useNavigate()
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '14px', flexWrap: action.secondary ? 'wrap' : 'nowrap',
      background: 'var(--bg-elevated)', border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-md)', padding: '14px 18px',
    }}>
      <div style={{
        width: '32px', height: '32px', borderRadius: '9px', background: iconBg,
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: ctaBg,
      }}>
        <Icon name={icon} size={17} />
      </div>
      <div style={{ flex: action.secondary ? '1 1 150px' : 1, minWidth: 0 }}>
        <div style={{ fontSize: '13.5px', fontWeight: '700', color: 'var(--text-primary)' }}>{action.title}</div>
        <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '1px' }}>{action.subtitle}</div>
        {action.detail && (
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>{action.detail}</div>
        )}
      </div>
      {/* Two buttons ("Keep going"): they move under the text on narrow screens. */}
      <div style={{ display: 'flex', gap: '8px', flexShrink: 0, marginLeft: 'auto' }}>
        {action.secondary && (
          <button
            onClick={action.secondary.onClick}
            style={{
              background: 'none', color: ctaBg, fontSize: '12.5px', fontWeight: '700',
              padding: '8px 14px', borderRadius: '999px', border: `1px solid ${ctaBg}`, cursor: 'pointer',
              whiteSpace: 'nowrap', fontFamily: 'inherit',
            }}
          >
            {action.secondary.cta}
          </button>
        )}
        <button
          onClick={() => (action.onClick ? action.onClick() : navigate(action.href))}
          style={{
            background: ctaBg, color: ctaColor, fontSize: '12.5px', fontWeight: '700',
            padding: '9px 16px', borderRadius: '999px', border: 'none', cursor: 'pointer',
            whiteSpace: 'nowrap', fontFamily: 'inherit',
          }}
        >
          {action.cta}
        </button>
      </div>
    </div>
  )
}

// ── This Week: unified Flashcards + Differential Sprint timeline ──
function timelineSummary(day, insightsById) {
  if (day.total === 0) return 'No activity'
  const parts = []
  if (day.flashcards > 0 && day.sprint > 0) {
    parts.push(`${day.total} actions (${day.flashcards} flashcards + ${day.sprint} sprint)`)
  } else if (day.flashcards > 0) {
    parts.push(`${day.flashcards} flashcard${day.flashcards !== 1 ? 's' : ''}`)
  } else {
    parts.push(`${day.sprint} sprint question${day.sprint !== 1 ? 's' : ''}`)
  }
  if (day.topSubspecialty) {
    const label = insightsById.get(day.topSubspecialty)?.label ?? day.topSubspecialty
    parts.push(day.subspecialtyCount === 1 ? `all ${label}` : `mostly ${label}`)
  }
  return parts.join(' · ')
}

function WeekTimeline({ timeline, insightsById }) {
  const todayKey = localDateKey()
  const yesterdayKey = localDateKey(new Date(Date.now() - 86400000))
  const entries = [...timeline].reverse() // newest first

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
      <div style={{
        fontSize: '11px', fontWeight: '700', letterSpacing: '0.06em',
        textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '10px',
      }}>
        This Week
      </div>
      <div style={{
        display: 'flex', flexDirection: 'column',
        borderLeft: '2px solid var(--border-default)', marginLeft: '6px', paddingLeft: '20px',
      }}>
        {entries.map(day => {
          const label = day.date === todayKey ? 'Today'
            : day.date === yesterdayKey ? 'Yesterday'
            : `${Math.round((Date.now() - new Date(day.date + 'T12:00:00').getTime()) / 86400000)} days ago`
          const dotColor = day.total === 0
            ? 'var(--border-strong)'
            : day.date === todayKey ? 'var(--accent-cyan)' : 'var(--accent-emerald)'
          return (
            <div key={day.date} style={{ position: 'relative', padding: '9px 0' }}>
              <div style={{
                position: 'absolute', left: '-26px', top: '14px',
                width: '8px', height: '8px', borderRadius: '50%', background: dotColor,
              }} />
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '12.5px', fontWeight: '700', color: 'var(--text-primary)' }}>{label}</span>
                <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{timelineSummary(day, insightsById)}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function TodaysPlanCard({ narrative, flashcardsAction, sprintAction, cheatSheetAction, timeline, insightsById, coachLine }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(34,211,238,0.05))',
      border: '1px solid var(--border-default)', borderRadius: 'var(--radius-xl)',
      padding: '30px 34px', display: 'flex', flexDirection: 'column', gap: '22px', marginBottom: '20px',
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
        <div style={{
          width: '44px', height: '44px', borderRadius: '14px', background: 'var(--accent-emerald-dim)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--accent-emerald)',
        }}>
          <Icon name="compass" size={22} />
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: '800', color: 'var(--text-primary)' }}>
            Today's Plan
          </div>
          <div style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.5 }}>
            {narrative}
          </div>
        </div>
      </div>

      <div className="dashboard-split">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {coachLine}
          <ActionRow icon="cards" iconBg="var(--accent-cyan-dim)" action={flashcardsAction} ctaBg="var(--accent-cyan)" ctaColor="var(--bg-primary)" />
          <ActionRow icon="bolt" iconBg="rgba(139,92,246,0.15)" action={sprintAction} ctaBg="#8B5CF6" ctaColor="#fff" />
          <ActionRow icon="clipboard" iconBg="var(--accent-amber-dim)" action={cheatSheetAction} ctaBg="var(--accent-amber)" ctaColor="var(--bg-primary)" />
        </div>
        <WeekTimeline timeline={timeline} insightsById={insightsById} />
      </div>
    </div>
  )
}

// ── Quick links ───────────────────────────────────────────────────
function QuickLinks() {
  const navigate = useNavigate()
  const links = [
    { icon: 'folders', label: 'Browse Flashcards', href: FLASHCARDS_PATH },
    { icon: 'bolt', label: 'Differential Sprint', href: DIFFERENTIALS_PATH },
    { icon: 'clipboard', label: 'Cheat Sheets', href: CHEAT_SHEETS_PATH },
    { icon: 'chart-up', label: 'Full Stats', href: '/stats' },
  ]
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
      {links.map(link => (
        <button
          key={link.href}
          onClick={() => navigate(link.href)}
          style={{
            background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)', padding: '16px', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center',
            textAlign: 'center', transition: 'border-color var(--transition)', fontFamily: 'inherit',
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-default)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
        >
          <Icon name={link.icon} size={19} color="var(--accent-cyan)" />
          <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)' }}>{link.label}</span>
        </button>
      ))}
    </div>
  )
}

export function DashboardPage() {
  usePageMeta({ title: 'Dashboard — RadiologyStack', noindex: true })
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const { hasAccess, hasAnatomyAccess, subscription, isLoaded } = useSubscriptionStore()

  const { getStreak, getTodayActivity, getStatsForCards, updatedAt: cardUpdatedAt, meta: progressMeta } = useProgressStore()
  const {
    loadForUser: loadDsProgress,
    getStatsForQuestions: getDsStatsForQuestions,
    updatedAt: dsUpdatedAt,
    meta: dsMeta,
  } = useDifferentialSprintProgressStore()
  const { loadForUser: loadCheatSheetViews, getLastViewed } = useCheatSheetViewStore()
  const loadCoach = useCoachStore(s => s.loadForUser)

  // Study Coach (Premium). Hooks stay above the early returns below.
  const coach = useCoachStatus()
  const flashcardPlan = useFlashcardPlan()
  const sprintPlan = useSprintPlan()
  const flashcardCatchUp = useCatchUpEstimate(flashcardPlan, coach.flashcardsOn)
  const sprintCatchUp = useCatchUpEstimate(sprintPlan, coach.sprintOn)
  const cardsSynced = useProgressStore(s => s.isSynced)
  const cardsRated = useProgressStore(s => Object.keys(s.progress).length)
  const dsSynced = useDifferentialSprintProgressStore(s => s.isSynced)
  const questionsRated = useDifferentialSprintProgressStore(s => Object.keys(s.progress).length)

  // Loaded lazily here (not from the shared auth listener) — same
  // isolation approach used by the Differential Sprint page and Stats page.
  useEffect(() => {
    if (user?.id) {
      loadDsProgress(user.id)
      loadCheatSheetViews(user.id)
      // App.jsx's auth listener normally loads the coach already; this is
      // a safety net so today's plan can never wait on it forever.
      if (useCoachStore.getState().userId !== user.id) loadCoach(user.id)
    }
  }, [user?.id])

  // Wait for subscription state before deciding to redirect
  if (!isLoaded) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
        <Navbar />
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '80px' }}>
          <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Loading…</div>
        </div>
      </div>
    )
  }

  // Never subscribed — redirect to pricing. (An expired user with a lapsed
  // subscription never reaches this page at all — RedirectIfExpired in
  // App.jsx sends them straight to /pricing before Dashboard mounts.)
  if (!hasAccess && !subscription) {
    return <Navigate to="/pricing" replace />
  }

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const firstName = user?.name?.split(' ')[0] || 'there'

  const insights = computeSubspecialtyInsights({
    hasAccess, hasAnatomyAccess,
    getStatsForCards, cardUpdatedAt,
    getStatsForQuestions: getDsStatsForQuestions, dsUpdatedAt,
    flashcardDaily: progressMeta.dailyActivity,
    sprintDaily: dsMeta.dailyActivity,
    getCheatSheetLastViewed: getLastViewed,
  })
  const insightsById = new Map(insights.map(i => [i.id, i]))
  const narrative = pickNarrative(insights)
  const flashcardsAction = buildFlashcardsAction(insights)
  const sprintAction = buildSprintAction(insights)
  const cheatSheetAction = buildCheatSheetAction(insights, getLastViewed)
  const timeline = buildDailyTimeline({
    flashcardDaily: progressMeta.dailyActivity,
    sprintDaily: dsMeta.dailyActivity,
  })

  const streak = getStreak()
  const todayActivity = getTodayActivity()
  const allCards = getAllAccessibleCards(hasAccess, hasAnatomyAccess)
  const toReview = getStatsForCards(allCards).toReview

  // ── Study Coach ──
  const { settings: coachSettings, flashcardsOn, sprintOn, ctx: coachCtx } = coach
  const coachReady = coach.hasAccess && coach.isLoaded && !coach.loadError
  // Premium user whose coach settings haven't arrived yet: we can't tell
  // yet whether today's rows are the coach's list or the generic ones.
  const coachPending = coach.hasAccess && !coach.isLoaded
  const coachOff = !coachSettings.flashcards && !coachSettings.sprint
  const showWelcome = coachReady && coachOff && !coachSettings.welcomeDone
  const showSecondAsk = coachReady && coachOff && coachSettings.welcomeDone && !coachSettings.secondAskDone
    && cardsRated + questionsRated >= SECOND_ASK_AFTER
  const examPassed = coachReady && !coachOff && !coachSettings.maintenance && coachSettings.examDate
    && coachSettings.examDate < coachCtx.todayKey && coachSettings.examPassedHandled !== coachSettings.examDate

  const goFlashcards = (cards, opts) => { startCoachFlashcards(cards, opts); navigate('/study') }
  const goSprint = (questions, opts) => { startCoachSprint(questions, opts); navigate(DIFFERENTIALS_PATH) }

  const planFlashcardsAction = coachPending ? loadingAction('flashcards') : flashcardsOn
    ? coachAction({
      plan: flashcardPlan, synced: cardsSynced, kind: 'flashcards', estimate: flashcardCatchUp,
      onStart: () => goFlashcards(flashcardPlan.queue),
      onCatchUp: (cards) => goFlashcards(cards, { label: 'Study Coach: catch up' }),
      onLearnNew: (cards) => goFlashcards(cards, { label: 'Study Coach: new cards' }),
    })
    : flashcardsAction
  const planSprintAction = coachPending ? loadingAction('sprint') : sprintOn
    ? coachAction({
      plan: sprintPlan, synced: dsSynced, kind: 'sprint', estimate: sprintCatchUp,
      onStart: () => goSprint(sprintPlan.queue),
      onCatchUp: (questions) => goSprint(questions),
      onLearnNew: (questions) => goSprint(questions),
    })
    : sprintAction

  let coachLine = null
  if (coachReady && (flashcardsOn || sprintOn)) {
    coachLine = (
      <CoachStatusLine
        ctx={coachCtx}
        settings={coachSettings}
        flashcardProblems={flashcardsOn ? flashcardPlan.problems.length : 0}
        sprintProblems={sprintOn ? sprintPlan.problems.length : 0}
        onProblemCards={() => goFlashcards(flashcardPlan.problems, { mode: STUDY_MODE.PROBLEM, label: 'Problem cards' })}
        onProblemQuestions={() => goSprint(sprintPlan.problems, { coach: false })}
      />
    )
  } else if (coachReady && coachOff && coachSettings.welcomeDone && !showSecondAsk) {
    coachLine = <CoachOffLine />
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Navbar />
      <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '40px 24px 80px' }}>
        <div style={{ marginBottom: '20px' }}>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 4vw, 30px)',
            fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em',
          }}>
            {greeting}, {firstName} <Icon name="wave" size="0.9em" color="var(--accent-amber)" />
          </h1>
        </div>

        <ExpiringSoonBanner />

        {showWelcome && <CoachWelcome variant="welcome" />}
        {showSecondAsk && <CoachWelcome variant="second" />}
        {examPassed && <ExamPassedPrompt examDate={coachSettings.examDate} />}

        <StatStrip
          streak={streak}
          cardsToday={todayActivity.total}
          toReview={toReview}
          timeline={timeline}
          onFullStats={() => navigate('/stats')}
        />

        <TodaysPlanCard
          narrative={narrative}
          flashcardsAction={planFlashcardsAction}
          sprintAction={planSprintAction}
          cheatSheetAction={cheatSheetAction}
          timeline={timeline}
          insightsById={insightsById}
          coachLine={coachLine}
        />

        <QuickLinks />
      </div>
    </div>
  )
}
