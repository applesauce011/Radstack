import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCoachStore } from '../../store/coachStore'
import {
  dateKey, addDays, formatDateKey, formatMinutes, resolveDailyLimit,
  INTENSITY_LABELS, DAILY_LIMIT, SECONDS_PER_CARD, SECONDS_PER_SPRINT_QUESTION,
} from '../../utils/coach/schedule'
import { Icon } from '../ui/Icon'

// Study Coach pieces for the Dashboard: the welcome panel (and its one
// follow-up ask), the "exam date has passed" prompt, the status line
// inside Today's Plan, and the "coach is off" line.

const panelStyle = {
  background: 'linear-gradient(135deg, rgba(16,185,129,0.10), rgba(34,211,238,0.06))',
  border: '1px solid rgba(16,185,129,0.35)', borderRadius: 'var(--radius-xl)',
  padding: '24px 28px', marginBottom: '20px',
}

const inputStyle = {
  padding: '9px 12px', background: 'var(--bg-elevated)', border: '1px solid var(--border-default)',
  borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', fontSize: '14px',
  fontFamily: 'var(--font-body)', colorScheme: 'dark',
}

const primaryBtn = (enabled = true) => ({
  background: 'var(--accent-emerald)', color: 'var(--bg-primary)', fontSize: '13.5px', fontWeight: '700',
  padding: '10px 20px', borderRadius: '999px', border: 'none', fontFamily: 'inherit',
  cursor: enabled ? 'pointer' : 'not-allowed', opacity: enabled ? 1 : 0.5,
})

const linkBtn = {
  background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '13px', fontWeight: '600',
  cursor: 'pointer', fontFamily: 'inherit', padding: '8px 4px',
}

function PanelHeader({ icon = 'compass', title, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '18px' }}>
      <div style={{
        width: '40px', height: '40px', borderRadius: '12px', background: 'var(--accent-emerald-dim)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--accent-emerald)',
      }}>
        <Icon name={icon} size={20} />
      </div>
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: '800', color: 'var(--text-primary)' }}>
          {title}
        </div>
        <div style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.55, maxWidth: '640px' }}>
          {children}
        </div>
      </div>
    </div>
  )
}

// "100 cards (~50 min)". Shared by the welcome panel and Settings.
// A saved value that isn't one of the choices still shows.
export function DailyLimitSelect({ id, value, onChange, kind = 'flashcards', style }) {
  const cfg = DAILY_LIMIT[kind]
  const noun = kind === 'sprint' ? 'questions' : 'cards'
  const secondsEach = kind === 'sprint' ? SECONDS_PER_SPRINT_QUESTION : SECONDS_PER_CARD
  const choices = cfg.choices.includes(value) ? cfg.choices : [...cfg.choices, value].sort((a, b) => a - b)
  return (
    <select
      id={id}
      value={String(value)}
      onChange={e => onChange(Number(e.target.value))}
      style={{ ...inputStyle, minWidth: '170px', ...style }}
    >
      {choices.map(n => (
        <option key={n} value={n}>{n} {noun} (~{formatMinutes((n * secondsEach) / 60)})</option>
      ))}
    </select>
  )
}

function Check({ checked, onChange, children }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', color: 'var(--text-primary)', cursor: 'pointer' }}>
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} style={{ accentColor: 'var(--accent-emerald)', width: '16px', height: '16px' }} />
      {children}
    </label>
  )
}

// Shown once to Premium users (variant 'welcome'), and once more after
// ~100 ratings if they skipped (variant 'second').
export function CoachWelcome({ variant = 'welcome' }) {
  const updateSettings = useCoachStore(s => s.updateSettings)
  const [examDate, setExamDate] = useState('')
  const [noDate, setNoDate] = useState(false)
  const [flashcards, setFlashcards] = useState(true)
  const [sprint, setSprint] = useState(true)
  const [dailyLimit, setDailyLimit] = useState(DAILY_LIMIT.flashcards.default)

  const tomorrow = addDays(dateKey(), 1)
  const dateOk = noDate || (!!examDate && examDate >= tomorrow)
  const canStart = dateOk && (flashcards || sprint)

  const start = () => {
    if (!canStart) return
    updateSettings({
      examDate: noDate ? null : examDate,
      flashcards, sprint,
      dailyLimit,
      maintenance: false,
      welcomeDone: true,
      secondAskDone: true,
    })
  }
  const skip = () => updateSettings(variant === 'second' ? { secondAskDone: true } : { welcomeDone: true })

  return (
    <div style={panelStyle}>
      <PanelHeader title={variant === 'second' ? 'Want a daily plan?' : 'Set up your Study Coach'}>
        {variant === 'second'
          ? "You've rated over 100 cards and questions. Turn on the Study Coach and it will tell you what to review each day, timed to your exam date."
          : 'When is your exam? The coach builds a daily review plan around it: cards you miss come back soon, cards you know get spaced out, and everything gets a final pass before exam day.'}
      </PanelHeader>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingLeft: '54px' }} className="coach-welcome-body">
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)' }} htmlFor="coach-exam-date">
            Exam date
          </label>
          <input
            id="coach-exam-date"
            type="date"
            value={examDate}
            min={tomorrow}
            disabled={noDate}
            onChange={e => setExamDate(e.target.value)}
            style={{ ...inputStyle, opacity: noDate ? 0.5 : 1 }}
          />
          <Check checked={noDate} onChange={setNoDate}>I don't have a date yet</Check>
        </div>

        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <Check checked={flashcards} onChange={setFlashcards}>Coach my flashcards</Check>
          <Check checked={sprint} onChange={setSprint}>Coach my Differential Sprint</Check>
        </div>

        {flashcards && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)' }} htmlFor="coach-daily-limit">
              Cards a day
            </label>
            <DailyLimitSelect id="coach-daily-limit" value={dailyLimit} onChange={setDailyLimit} />
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Reviews and new cards together. You can always do more.</span>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <button onClick={start} disabled={!canStart} style={primaryBtn(canStart)}>Start</button>
          <button onClick={skip} style={linkBtn}>Skip for now</button>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>You can change this any time in Settings.</span>
        </div>
      </div>
    </div>
  )
}

// The exam date has gone by: set the next one, switch to maintenance
// (light reviews, no new cards) or turn the coach off.
export function ExamPassedPrompt({ examDate }) {
  const updateSettings = useCoachStore(s => s.updateSettings)
  const [nextDate, setNextDate] = useState('')
  const tomorrow = addDays(dateKey(), 1)
  const nextOk = !!nextDate && nextDate >= tomorrow
  const handled = { examPassedHandled: examDate }

  return (
    <div style={panelStyle}>
      <PanelHeader icon="calendar" title="Your exam date has passed">
        Your exam was set for {formatDateKey(examDate, { month: 'long', day: 'numeric', year: 'numeric' })}. Hope it went well! What should the coach do now?
      </PanelHeader>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingLeft: '54px' }} className="coach-welcome-body">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <input
            type="date" value={nextDate} min={tomorrow}
            onChange={e => setNextDate(e.target.value)}
            style={inputStyle}
            aria-label="Next exam date"
          />
          <button
            onClick={() => nextOk && updateSettings({ examDate: nextDate, maintenance: false, ...handled })}
            disabled={!nextOk}
            style={primaryBtn(nextOk)}
          >
            Set next exam date
          </button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <button
            onClick={() => updateSettings({ maintenance: true, ...handled })}
            style={{ ...primaryBtn(), background: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border-default)' }}
          >
            Maintenance mode
          </button>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Light reviews of what you've learned, no new cards.</span>
        </div>
        <div>
          <button onClick={() => updateSettings({ flashcards: false, sprint: false, ...handled })} style={linkBtn}>
            Turn the coach off
          </button>
        </div>
      </div>
    </div>
  )
}

// One line inside Today's Plan: countdown, intensity, problem cards, settings.
export function CoachStatusLine({ ctx, settings, flashcardProblems = 0, sprintProblems = 0, onProblemCards, onProblemQuestions }) {
  const navigate = useNavigate()
  const parts = []

  if (ctx.maintenance) {
    parts.push(<span key="m">Maintenance mode: light reviews, no new cards</span>)
  } else if (ctx.daysLeft != null && ctx.daysLeft >= 0) {
    const when = formatDateKey(settings.examDate, { month: 'short', day: 'numeric' })
    parts.push(
      <span key="exam" style={{ color: 'var(--text-primary)', fontWeight: '700' }}>
        {ctx.daysLeft === 0 ? 'Exam today. Good luck!' : `Exam in ${ctx.daysLeft} day${ctx.daysLeft === 1 ? '' : 's'} (${when})`}
      </span>
    )
    if (ctx.daysLeft > 0 && ctx.daysLeft <= 7) parts.push(<span key="w">Last week: reviews only</span>)
    else if (ctx.daysLeft > 7 && ctx.daysLeft <= 21) parts.push(<span key="w">Final pass on every card</span>)
  } else {
    parts.push(
      <button key="nodate" onClick={() => navigate('/settings#study-coach')} style={{ ...inlineLink, color: 'var(--text-secondary)' }}>
        No exam date set
      </button>
    )
  }

  parts.push(
    <span key="i">
      {INTENSITY_LABELS[ctx.intensity]} ({Math.round(ctx.retention * 100)}%{settings.intensity === 'auto' && !ctx.maintenance ? ', auto' : ''})
    </span>
  )
  if (settings.flashcards) {
    parts.push(<span key="l">{resolveDailyLimit(settings, 'flashcards')} cards a day</span>)
  }

  if (flashcardProblems > 0) {
    parts.push(
      <button key="pc" onClick={onProblemCards} style={{ ...inlineLink, color: 'var(--accent-rose)' }}>
        <Icon name="warning" size={13} /> Problem cards ({flashcardProblems})
      </button>
    )
  }
  if (sprintProblems > 0) {
    parts.push(
      <button key="pq" onClick={onProblemQuestions} style={{ ...inlineLink, color: 'var(--accent-rose)' }}>
        <Icon name="warning" size={13} /> Problem questions ({sprintProblems})
      </button>
    )
  }

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '8px 14px', flexWrap: 'wrap',
      fontSize: '12.5px', color: 'var(--text-muted)',
      padding: '10px 14px', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-subtle)',
    }}>
      <Icon name="compass" size={14} color="var(--accent-emerald)" />
      {parts.flatMap((p, i) => i === 0 ? [p] : [<span key={`d${i}`} aria-hidden="true">·</span>, p])}
      <button
        onClick={() => navigate('/settings#study-coach')}
        style={{ ...inlineLink, marginLeft: 'auto', color: 'var(--accent-cyan)' }}
        title="Study Coach settings"
      >
        <Icon name="wrench" size={13} /> Coach settings
      </button>
    </div>
  )
}

const inlineLink = {
  background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontFamily: 'inherit',
  fontSize: '12.5px', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '4px',
}

// Premium user who skipped the welcome panel: a quiet way back in.
export function CoachOffLine() {
  const navigate = useNavigate()
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap',
      fontSize: '12.5px', color: 'var(--text-muted)',
      padding: '10px 14px', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-subtle)',
    }}>
      <Icon name="compass" size={14} color="var(--accent-emerald)" />
      <span>Get a daily review plan built around your exam date.</span>
      <button onClick={() => navigate('/settings#study-coach')} style={{ ...inlineLink, color: 'var(--accent-emerald)' }}>
        Turn on Study Coach →
      </button>
    </div>
  )
}
