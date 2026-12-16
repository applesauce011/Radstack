import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCoachStore } from '../../store/coachStore'
import { useCoachStatus, useFlashcardPlan, useSprintPlan } from '../../hooks/useCoach'
import { SUBSPECIALTY_CONFIG } from '../../data/config'
import {
  simulateWorkload, dateKey, addDays, formatDateKey, formatMinutes, resolveDailyLimit, INTENSITY_RETENTION,
  SECONDS_PER_CARD, SECONDS_PER_SPRINT_QUESTION, NEW_PER_DAY,
} from '../../utils/coach/schedule'
import { DailyLimitSelect } from './CoachDashboard'
import { autoNewToday } from '../../utils/coach/plan'
import { Icon } from '../ui/Icon'

// The "Study Coach" section of the Settings page. Every change saves
// straight away (coachStore.updateSettings); the preview underneath
// re-runs the coach's own schedule for the next four weeks.

const label = { fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }
const hint = { fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px', lineHeight: 1.5 }
const block = { marginBottom: '22px' }
const inputStyle = {
  padding: '9px 12px', background: 'var(--bg-elevated)', border: '1px solid var(--border-default)',
  borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', fontSize: '14px',
  fontFamily: 'var(--font-body)', colorScheme: 'dark',
}
const smallBtn = {
  padding: '8px 14px', borderRadius: 'var(--radius-md)', background: 'var(--bg-elevated)',
  border: '1px solid var(--border-default)', color: 'var(--text-primary)', fontSize: '13px',
  fontWeight: '600', cursor: 'pointer', fontFamily: 'var(--font-body)',
}

function Toggle({ on, onChange, title, desc }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!on)}
      aria-pressed={on}
      style={{
        width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-md)', marginBottom: '8px',
        border: `2px solid ${on ? 'var(--accent-emerald)' : 'var(--border-default)'}`,
        background: on ? 'var(--accent-emerald-dim)' : 'var(--bg-elevated)',
        cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        gap: '12px', fontFamily: 'var(--font-body)', textAlign: 'left',
      }}
    >
      <div>
        <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>{title}</div>
        {desc && <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>{desc}</div>}
      </div>
      <div style={{
        width: '36px', height: '20px', borderRadius: '999px', flexShrink: 0,
        background: on ? 'var(--accent-emerald)' : 'var(--border-default)', position: 'relative',
      }}>
        <div style={{
          position: 'absolute', top: '2px', left: on ? '18px' : '2px',
          width: '16px', height: '16px', borderRadius: '50%', background: '#fff', transition: 'left 0.2s',
        }} />
      </div>
    </button>
  )
}

function Segmented({ value, options, onChange }) {
  return (
    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
      {options.map(opt => {
        const active = value === opt.value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            style={{
              padding: '8px 12px', borderRadius: 'var(--radius-md)', cursor: 'pointer',
              border: `2px solid ${active ? 'var(--accent-emerald)' : 'var(--border-default)'}`,
              background: active ? 'var(--accent-emerald-dim)' : 'var(--bg-elevated)',
              color: active ? 'var(--accent-emerald)' : 'var(--text-secondary)',
              fontSize: '13px', fontWeight: '600', fontFamily: 'var(--font-body)',
            }}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}

// "Auto (11)" or a fixed number, as a select.
function NewPerDaySelect({ value, autoValue, choices, onChange, id }) {
  return (
    <select
      id={id}
      value={value === 'auto' ? 'auto' : String(value)}
      onChange={e => onChange(e.target.value === 'auto' ? 'auto' : Number(e.target.value))}
      style={{ ...inputStyle, minWidth: '140px' }}
    >
      <option value="auto">Auto ({autoValue} today)</option>
      {choices.map(n => <option key={n} value={n}>{n} a day</option>)}
    </select>
  )
}

const longDate = key => formatDateKey(key, { month: 'long', day: 'numeric', year: 'numeric' })

function Preview({ title, plan, settings, examDate, secondsPerItem, noun }) {
  const { items, getRating, getMem, kind, groupOf, doneToday, newToday } = plan
  const result = useMemo(
    () => simulateWorkload({ items, getRating, getMem, settings, kind, groupOf, todayDone: doneToday, todayNew: newToday }),
    [items, getRating, getMem, settings, kind, groupOf, doneToday, newToday]
  )
  const limit = resolveDailyLimit(settings, kind)
  const total = items.length
  const lines = []
  const today = dateKey()
  const simEnd = addDays(today, 27)
  const caughtUpLater = result.caughtUpBy && result.caughtUpBy > today
  const caughtUpText = caughtUpLater
    ? `Caught up on overdue reviews by ${formatDateKey(result.caughtUpBy, { weekday: 'long', month: 'short', day: 'numeric' })}`
    : null
  // The final pass on every card (3 weeks to 1 week before the exam)
  // falls inside the 4 weeks simulated.
  const finalPassSoon = !!examDate && addDays(examDate, -21) <= simEnd && examDate >= today

  if (result.behindAtEnd > 0 && result.caughtUpBy && finalPassSoon) {
    lines.push(`${caughtUpText ? `${caughtUpText}. ` : ''}The final pass on every ${noun} before your exam needs more than ${limit} a day, so about ${result.behindAtEnd} reviews would be waiting by ${formatDateKey(simEnd)}. Raise the daily limit for those weeks or pause a subspecialty.`)
  } else if (result.behindAtEnd > 0 && result.caughtUpBy) {
    const opener = caughtUpText ? `${caughtUpText}, but reviews` : `At ${limit} a day, reviews`
    lines.push(`${opener} build up again: about ${result.behindAtEnd} would be waiting in 4 weeks. Raise the daily limit, choose a lighter intensity, or pause a subspecialty.`)
  } else if (result.behindAtEnd > 0) {
    lines.push(`At ${limit} a day, reviews keep piling up: about ${result.behindAtEnd} would still be waiting in 4 weeks. Raise the daily limit, choose a lighter intensity, or pause a subspecialty.`)
  } else if (caughtUpText) {
    lines.push(`${caughtUpText}.`)
  }

  if (result.unseen === 0) {
    lines.push(`You've seen every ${noun}.`)
  } else if (result.unseenAtExam > 0 && total > 0) {
    const pct = Math.round(((total - result.unseenAtExam) / total) * 100)
    // The advice is already there if the reviews line above gave it.
    const advice = result.behindAtEnd > 0 ? '' : ' To see them all, raise the daily limit or pause a subspecialty.'
    lines.push(`About ${pct}% of ${noun}s seen by your exam (${result.unseenAtExam} not yet).${advice}`)
  } else if (result.allSeenBy) {
    lines.push(`Every ${noun} seen by ${longDate(result.allSeenBy)}.`)
  } else {
    lines.push(`No new ${noun}s are being added, so ${result.unseen} stay unseen.`)
  }

  return (
    <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
      <b style={{ color: 'var(--text-primary)' }}>{title}:</b>{' '}
      About {result.newPerDay} new and {result.itemsPerDay} total a day
      {result.perDay > result.itemsPerDay ? `, plus about ${result.perDay - result.itemsPerDay} retries of missed ${noun}s` : ''}
      {' '}(~{formatMinutes((result.perDay * secondsPerItem) / 60)}). {lines.join(' ')}
    </div>
  )
}

export function CoachSettingsSection() {
  const navigate = useNavigate()
  const { settings, isLoaded, loadError, hasAccess, ctx } = useCoachStatus()
  const updateSettings = useCoachStore(s => s.updateSettings)
  const flashcardPlan = useFlashcardPlan()
  const sprintPlan = useSprintPlan()
  const [confirmReset, setConfirmReset] = useState(false)
  const [resetDone, setResetDone] = useState(false)

  if (!hasAccess) {
    return (
      <div>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '16px' }}>
          A daily review plan built around your exam date. Cards you miss come back soon; cards you know get spaced out. Included with Premium.
        </p>
        <button onClick={() => navigate('/pricing')} style={{ ...smallBtn, background: 'var(--accent-cyan)', color: 'var(--bg-primary)', border: 'none', fontWeight: '700' }}>
          View Plans →
        </button>
      </div>
    )
  }
  if (!isLoaded) return <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Loading…</div>
  if (loadError) {
    return (
      <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
        Study Coach settings couldn't be loaded right now. Please refresh the page, or try again later.
      </div>
    )
  }

  const anyOn = settings.flashcards || settings.sprint
  const tomorrow = addDays(dateKey(), 1)
  const autoIntensityLabel = { light: 'Light', balanced: 'Balanced', intensive: 'Intensive' }[ctx.intensity]
  const excluded = new Set(settings.excludedSubspecialties ?? [])

  const toggleSubspecialty = (id) => {
    const next = new Set(excluded)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    updateSettings({ excludedSubspecialties: [...next] })
  }

  return (
    <div>
      <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '16px' }}>
        The coach picks what to review each day. Rate each card Got it, Partial or Missed: cards you miss come back soon, cards you know get spaced out, all timed to your exam date.
      </p>

      <div style={block}>
        <Toggle on={settings.flashcards} onChange={v => updateSettings({ flashcards: v, welcomeDone: true })} title="Coach my flashcards" desc="Daily list of flashcards due + new" />
        <Toggle on={settings.sprint} onChange={v => updateSettings({ sprint: v, welcomeDone: true })} title="Coach my Differential Sprint" desc={'Daily "Coach: due today" list in Differential Sprint'} />
      </div>

      {anyOn && (
        <>
          {/* Exam date */}
          <div style={block}>
            <label style={label} htmlFor="coach-settings-exam">Exam date</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <input
                id="coach-settings-exam"
                type="date"
                value={settings.examDate ?? ''}
                min={tomorrow}
                onChange={e => e.target.value && updateSettings({ examDate: e.target.value, maintenance: false })}
                style={inputStyle}
              />
              {settings.examDate && (
                <button type="button" onClick={() => updateSettings({ examDate: null })} style={smallBtn}>
                  I don't have a date
                </button>
              )}
            </div>
            <div style={hint}>
              {settings.maintenance
                ? 'Maintenance mode: light reviews of what you know, no new cards. Pick a new exam date to switch back.'
                : ctx.daysLeft != null && ctx.daysLeft >= 0
                  ? `${ctx.daysLeft} day${ctx.daysLeft === 1 ? '' : 's'} to go. Every card gets a final review 3 weeks to 1 week before, and no new cards in the last week.`
                  : 'Without a date the coach uses a steady pace.'}
            </div>
            {settings.maintenance && (
              <button type="button" onClick={() => updateSettings({ maintenance: false })} style={{ ...smallBtn, marginTop: '8px' }}>
                Leave maintenance mode
              </button>
            )}
          </div>

          {/* Daily limit */}
          <div style={{ ...block, display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            {settings.flashcards && (
              <div>
                <label style={label} htmlFor="coach-daily-limit-settings">Flashcards a day</label>
                <DailyLimitSelect
                  id="coach-daily-limit-settings"
                  value={resolveDailyLimit(settings, 'flashcards')}
                  onChange={v => updateSettings({ dailyLimit: v })}
                />
              </div>
            )}
            {settings.sprint && (
              <div>
                <label style={label} htmlFor="coach-sprint-daily-limit">Sprint questions a day</label>
                <DailyLimitSelect
                  id="coach-sprint-daily-limit"
                  kind="sprint"
                  value={resolveDailyLimit(settings, 'sprint')}
                  onChange={v => updateSettings({ sprintDailyLimit: v })}
                />
              </div>
            )}
            <div style={{ ...hint, flexBasis: '100%', marginTop: 0 }}>
              Reviews and new together. The coach plans this many a day, riskiest reviews first. Anything that doesn't fit waits for the next day. Once you're done you can always keep going: catch up on reviews or learn new ones.
            </div>
          </div>

          {/* New per day */}
          <div style={{ ...block, display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            {settings.flashcards && (
              <div>
                <label style={label} htmlFor="coach-new-cards">New flashcards a day</label>
                <NewPerDaySelect
                  id="coach-new-cards"
                  value={settings.newPerDay}
                  autoValue={autoNewToday(flashcardPlan, ctx, 'flashcards')}
                  choices={[5, 10, 15, 20, 25, 30, 40, NEW_PER_DAY.flashcards.cap]}
                  onChange={v => updateSettings({ newPerDay: v })}
                />
              </div>
            )}
            {settings.sprint && (
              <div>
                <label style={label} htmlFor="coach-new-sprint">New Sprint questions a day</label>
                <NewPerDaySelect
                  id="coach-new-sprint"
                  value={settings.sprintNewPerDay}
                  autoValue={autoNewToday(sprintPlan, ctx, 'sprint')}
                  choices={[2, 3, 5, 8, 10, 15, NEW_PER_DAY.sprint.cap]}
                  onChange={v => updateSettings({ sprintNewPerDay: v })}
                />
              </div>
            )}
            <div style={{ ...hint, flexBasis: '100%', marginTop: 0 }}>
              Auto spreads the cards you haven't seen so you've seen them all a month before your exam. New cards come out of the daily limit: when reviews fill most of it, new cards still get a fifth so you keep moving through the deck.
            </div>
          </div>

          {/* Intensity */}
          <div style={block}>
            <span style={label}>Intensity</span>
            <Segmented
              value={settings.intensity}
              onChange={v => updateSettings({ intensity: v })}
              options={[
                { value: 'auto', label: `Auto (${autoIntensityLabel} now)` },
                { value: 'light', label: `Light ${Math.round(INTENSITY_RETENTION.light * 100)}%` },
                { value: 'balanced', label: `Balanced ${Math.round(INTENSITY_RETENTION.balanced * 100)}%` },
                { value: 'intensive', label: `Intensive ${Math.round(INTENSITY_RETENTION.intensive * 100)}%` },
              ]}
            />
            <div style={hint}>
              How sure you want to be of remembering a card when it comes back. Higher means more reviews: Intensive is about twice as many as Balanced. Auto: Light more than 3 months out, then Balanced. Intensive is only used if you pick it.
            </div>
          </div>

          {/* Repeat missed */}
          {settings.flashcards && (
            <div style={block}>
              <Toggle
                on={settings.repeatMissed !== false}
                onChange={v => updateSettings({ repeatMissed: v })}
                title="Repeat missed cards in the same session"
                desc="A missed card comes back once, 15 to 25 cards later, then tomorrow"
              />
            </div>
          )}

          {/* Subspecialties */}
          <div style={block}>
            <span style={label}>Subspecialties in the coach</span>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '8px' }}>
              {SUBSPECIALTY_CONFIG.map(sub => (
                <label key={sub.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-primary)', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={!excluded.has(sub.id)}
                    onChange={() => toggleSubspecialty(sub.id)}
                    style={{ accentColor: 'var(--accent-emerald)', width: '15px', height: '15px' }}
                  />
                  <Icon name={sub.icon} size={14} color={sub.color} />
                  {sub.label}
                </label>
              ))}
            </div>
            <div style={hint}>Unticked subspecialties are paused: no reviews and no new cards from them until you tick them again.</div>
          </div>

          {/* Preview */}
          <div style={{
            ...block, padding: '14px 16px', borderRadius: 'var(--radius-md)',
            background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
            display: 'flex', flexDirection: 'column', gap: '6px',
          }}>
            {settings.flashcards && (
              <Preview
                title="Flashcards" noun="card" plan={flashcardPlan}
                settings={settings} examDate={ctx.examDate} secondsPerItem={SECONDS_PER_CARD}
              />
            )}
            {settings.sprint && (
              <Preview
                title="Differential Sprint" noun="question" plan={sprintPlan}
                settings={settings} examDate={ctx.examDate} secondsPerItem={SECONDS_PER_SPRINT_QUESTION}
              />
            )}
            <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
              Average for the next 4 weeks if you follow the plan. Time is a rough guide.
            </div>
          </div>

          {/* Reset */}
          <div>
            <span style={label}>Reset coach schedule</span>
            {!confirmReset ? (
              <>
                <button type="button" onClick={() => { setConfirmReset(true); setResetDone(false) }} style={smallBtn}>
                  Reset schedule…
                </button>
                {resetDone && <span style={{ fontSize: '12.5px', color: 'var(--accent-emerald)', marginLeft: '10px' }}>Schedule reset.</span>}
              </>
            ) : (
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                The coach forgets how well it thinks you know each card (review gaps and problem-card counts) and starts again from your last rating. Your Got it / Partial / Missed ratings stay. Expect more reviews for a while.
                <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                  <button type="button" onClick={() => setConfirmReset(false)} style={smallBtn}>Cancel</button>
                  <button
                    type="button"
                    onClick={() => { updateSettings({ scheduleResetAt: Date.now() }); setConfirmReset(false); setResetDone(true) }}
                    style={{ ...smallBtn, borderColor: 'var(--accent-rose)', color: 'var(--accent-rose)' }}
                  >
                    Reset schedule
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
