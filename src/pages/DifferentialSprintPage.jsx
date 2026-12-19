import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { useSubscriptionStore } from '../store/subscriptionStore'
import { useDifferentialSprintStore, DS_PHASE } from '../store/differentialSprintStore'
import { useDifferentialSprintProgressStore } from '../store/differentialSprintProgressStore'
import { DIFFERENTIAL_SPRINT_QUESTION_BANK, FREE_PREVIEW_QUESTION_IDS } from '../data/differentialSprint/questionBank'
import { getDifferentialSprintSubspecialty, DIFFERENTIAL_SPRINT_SUBSPECIALTIES } from '../data/differentialSprint/subspecialties'
import { selectDifferentialSprintQuestions } from '../data/differentialSprint/selectQuestions'
import { DS_POOL, DS_STATUS } from '../data/differentialSprint/types'
import { Navbar } from '../components/layout/Navbar'
import { Button } from '../components/ui/Button'
import { UnlockPrompt } from '../components/paywall/UnlockPrompt'
import { PreviewBar } from '../components/paywall/PreviewBar'
import { ExpiringSoonBanner } from '../components/paywall/ExpiringSoonBanner'
import { usePageMeta } from '../hooks/usePageMeta'
import { SprintSetupControls } from '../components/differentialSprint/SprintSetupControls'
import { UnlockPill } from '../components/paywall/UnlockPill'
import { SprintProgressHeader } from '../components/differentialSprint/SprintProgressHeader'
import { QuestionCard } from '../components/differentialSprint/QuestionCard'
import { AnswerRevealPanel } from '../components/differentialSprint/AnswerRevealPanel'
import { SprintIntro, SprintExamples } from '../components/differentialSprint/SprintIntro'
import { SelfRatingButtons } from '../components/differentialSprint/SelfRatingButtons'
import { Icon } from '../components/ui/Icon'
import { Breadcrumbs } from '../components/seo/Breadcrumbs'
import { SITE_ORIGIN, DIFFERENTIALS_PATH } from '../data/routes'
import { useCoachStatus, useSprintPlan } from '../hooks/useCoach'
import { keepGoingOptions } from '../utils/coach/plan'
import { previewDays, formatInterval, effectiveMemory, DAILY_LIMIT } from '../utils/coach/schedule'

const RATING_COLORS = {
  [DS_STATUS.GOT_IT]:  'var(--accent-emerald)',
  [DS_STATUS.PARTIAL]: 'var(--accent-amber)',
  [DS_STATUS.MISSED]:  'var(--accent-rose)',
}

// Differential Sprint is a paid feature (hasAccess). Anyone without an
// active subscription — logged in or not — gets a fixed free preview
// instead of being blocked outright: the same FREE_PREVIEW_QUESTION_IDS
// every time (not a random sample), so refreshing the page can't be used
// to farm new content for free.
const FREE_PREVIEW_LIMIT = FREE_PREVIEW_QUESTION_IDS.length
const FREE_PREVIEW_QUESTIONS = DIFFERENTIAL_SPRINT_QUESTION_BANK.filter(
  q => FREE_PREVIEW_QUESTION_IDS.includes(q.id)
)
// Worked examples shown to signed-out visitors (tap-to-flip card under the
// heading). Only half of the free set, so the free sprint still has
// questions they haven't seen answered.
const SAMPLE_QUESTIONS = FREE_PREVIEW_QUESTIONS.slice(0, 2)

// A mixed handful of prompts (no answers) from the paid bank, listed for
// signed-out visitors so the page shows the range of patterns covered.
// Taken round-robin across subspecialties so it reads as one mixed list,
// the way a sprint does, without splitting the page by subspecialty.
const EXAMPLE_PROMPT_COUNT = 12
const EXAMPLE_PROMPTS = (() => {
  const queues = DIFFERENTIAL_SPRINT_SUBSPECIALTIES.map(sub =>
    DIFFERENTIAL_SPRINT_QUESTION_BANK.filter(q =>
      q.subspecialties[0] === sub.id &&
      q.questionType === 'pattern_to_differential' &&
      !FREE_PREVIEW_QUESTION_IDS.includes(q.id) &&
      q.prompt.length <= 110
    )
  )
  const picked = []
  for (let round = 0; picked.length < EXAMPLE_PROMPT_COUNT && queues.some(q => q.length > round); round++) {
    for (const queue of queues) {
      if (queue[round] && picked.length < EXAMPLE_PROMPT_COUNT) picked.push(queue[round].prompt)
    }
  }
  return picked
})()

// ── Disclaimer ───────────────────────────────────────────────
function Disclaimer() {
  return (
    <p style={{
      fontSize: '11px', color: 'var(--text-muted)', textAlign: 'center',
      marginTop: '32px', lineHeight: '1.5',
    }}>
      Differential Sprint is for educational exam preparation only and should not be used for clinical decision-making.
    </p>
  )
}

// ── Landing / Setup ──────────────────────────────────────────
function SprintLanding() {
  const {
    selectedSubspecialties, pool, count, randomOrder,
    setSelectedSubspecialties, setPool, setCount, setRandomOrder, startSprint,
  } = useDifferentialSprintStore()
  const { progress, isSynced } = useDifferentialSprintProgressStore()
  const { hasAccess } = useSubscriptionStore()
  const { isAuthenticated } = useAuthStore()
  const { sprintOn } = useCoachStatus()
  const plan = useSprintPlan()
  const [error, setError] = useState('')
  // The coach pool: today's list, or once that's done, the next "Keep
  // going" batch (overdue questions first when behind, else new ones).
  let coachList = plan.queue
  if (coachList.length === 0) {
    const { catchUp, fresh, primary } = keepGoingOptions(plan, DAILY_LIMIT.sprint)
    coachList = primary === 'catchUp' ? catchUp : fresh
  }
  // "Coach: due today" is only offered while the Sprint coach is on.
  const activePool = pool === DS_POOL.DUE && !sprintOn ? DS_POOL.ALL : pool

  const toggleSubspecialty = (id) => {
    setSelectedSubspecialties(
      selectedSubspecialties.includes(id)
        ? selectedSubspecialties.filter(s => s !== id)
        : [...selectedSubspecialties, id]
    )
  }

  const handleStart = () => {
    setError('')

    // Free preview: always the same fixed question set, regardless of
    // subspecialty/pool/count selection — those controls are locked below.
    if (!hasAccess) {
      const sprintQuestions = selectDifferentialSprintQuestions({
        allQuestions: FREE_PREVIEW_QUESTIONS, progress: {},
        subspecialtyIds: [], pool: DS_POOL.ALL, count: FREE_PREVIEW_QUESTIONS.length, randomOrder,
      })
      startSprint(sprintQuestions)
      return
    }

    if (activePool === DS_POOL.DUE) {
      if (!isSynced) {
        setError('Still loading your progress. Try again in a moment.')
        return
      }
      if (coachList.length === 0) {
        setError("You're all caught up for today. Pick another question pool to keep practising.")
        return
      }
      startSprint(coachList, { coach: true })
      return
    }

    const available = selectDifferentialSprintQuestions({
      allQuestions: DIFFERENTIAL_SPRINT_QUESTION_BANK, progress,
      subspecialtyIds: selectedSubspecialties, pool: activePool, count: Infinity, randomOrder: false,
    })
    if (available.length === 0) {
      setError('No questions match these filters. Try selecting more subspecialties, choosing "All questions," or changing the question pool.')
      return
    }
    const sprintQuestions = selectDifferentialSprintQuestions({
      allQuestions: DIFFERENTIAL_SPRINT_QUESTION_BANK, progress,
      subspecialtyIds: selectedSubspecialties, pool: activePool, count, randomOrder,
    })
    startSprint(sprintQuestions)
  }

  return (
    <div>
      <div style={{
        fontSize: '11px', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase',
        color: '#A78BFA', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px',
      }}>
        <Icon name="bolt" size={13} />Differential Sprint
      </div>
      <h1 style={{
        fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 4vw, 32px)',
        fontWeight: '800', color: 'var(--text-primary)', marginBottom: '6px',
        letterSpacing: '-0.02em',
      }}>
        Radiology Differential Diagnosis Practice
      </h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '15px', marginBottom: '16px', lineHeight: '1.5' }}>
        Rapid differential diagnosis practice questions for the ABR Core Exam and Royal College (FRCPC) boards.
        {hasAccess && ' Mix every subspecialty in one sprint, or pick just the ones you want.'}
      </p>

      {/* Signed-out visitors try a worked example first (shows, not tells). */}
      {!isAuthenticated && <SprintExamples samples={SAMPLE_QUESTIONS} />}

      {!hasAccess && (
        <>
          <Button variant="primary" fullWidth onClick={handleStart} style={{ marginBottom: '12px' }}>
            Start Free Sprint
          </Button>
          <PreviewBar
            theme="purple"
            headline={`${FREE_PREVIEW_LIMIT} free questions.`}
            description="Subscribe for unlimited sprints across every subspecialty, with per-subspecialty stats."
            showSignIn={!isAuthenticated}
            style={{ marginBottom: '12px' }}
          />
          {/* The full setup (subspecialties, question pool, length, order) is
              Premium. Free users see one quiet line about it instead of a
              form full of locked controls. */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '12px',
            padding: '12px 16px', background: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)',
          }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '2px' }}>
                Custom sprints
              </div>
              <div style={{ fontSize: '12px', lineHeight: '1.45', color: 'var(--text-secondary)' }}>
                Pick subspecialties, replay missed questions and set the length.
              </div>
            </div>
            <UnlockPill style={{ flexShrink: 0 }} />
          </div>
        </>
      )}

      {hasAccess && <SprintSetupControls
        allQuestions={DIFFERENTIAL_SPRINT_QUESTION_BANK}
        progress={progress}
        selectedSubspecialties={selectedSubspecialties}
        onToggleSubspecialty={toggleSubspecialty}
        onSelectAllSubspecialties={() => setSelectedSubspecialties([])}
        pool={activePool}
        onSetPool={(p) => { setError(''); setPool(p) }}
        count={count}
        onSetCount={setCount}
        randomOrder={randomOrder}
        onSetRandomOrder={setRandomOrder}
        coachDueCount={sprintOn ? coachList.length : null}
      />}

      {error && (
        <div style={{
          marginTop: '16px', padding: '12px 16px', borderRadius: 'var(--radius-md)',
          background: 'var(--accent-rose-dim)', border: '1px solid rgba(244,63,94,0.25)',
          color: 'var(--accent-rose)', fontSize: '13px', lineHeight: '1.5',
        }}>
          {error}
        </div>
      )}

      {hasAccess && (
        <Button variant="primary" fullWidth onClick={handleStart} style={{ marginTop: '20px' }}>
          Start Sprint
        </Button>
      )}

      {!isAuthenticated && (
        <SprintIntro
          examplePrompts={EXAMPLE_PROMPTS}
          questionCount={DIFFERENTIAL_SPRINT_QUESTION_BANK.length}
          subspecialtyCount={DIFFERENTIAL_SPRINT_SUBSPECIALTIES.length}
        />
      )}

      <Disclaimer />
    </div>
  )
}

// ── Active Session ───────────────────────────────────────────
function SprintSession() {
  const {
    ratings, ratingBases, typedAnswer, isRevealed,
    setTypedAnswer, reveal, rateCurrent, recordRatingBase, next, backToSetup,
    getCurrentQuestion, getProgress,
  } = useDifferentialSprintStore()
  const setQuestionStatus = useDifferentialSprintProgressStore(s => s.setQuestionStatus)
  const getMemory = useDifferentialSprintProgressStore(s => s.getMemory)
  const { hasAccess } = useSubscriptionStore()
  const { sprintOn, ctx, settings } = useCoachStatus()

  const question = getCurrentQuestion()
  const progress = getProgress()
  const currentRating = question ? ratings[question.id] : undefined

  const handleRate = (status) => {
    if (!question || status === currentRating) return
    rateCurrent(status)
    // Persistent progress tracking is a paid feature — free-preview ratings
    // still work locally for this session's summary, just aren't saved.
    // Changing your mind on the same question replaces the earlier rating
    // (rated against the pre-sprint snapshot) instead of adding a review.
    if (hasAccess) {
      const base = ratingBases[question.id]
      const snapshot = setQuestionStatus(question.id, status, base ? { base } : undefined)
      if (!base) recordRatingBase(question.id, snapshot)
    }
  }

  // Keys after the answer is revealed: A missed, S partial, D got it
  // (by physical key, so they sit under the left hand on any layout),
  // Enter for the next question once rated.
  useEffect(() => {
    if (!isRevealed) return
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const t = e.target
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable) && !t.disabled) return
      const status = { KeyA: DS_STATUS.MISSED, KeyS: DS_STATUS.PARTIAL, KeyD: DS_STATUS.GOT_IT }[e.code]
      if (status) {
        e.preventDefault()
        handleRate(status)
      } else if (e.key === 'Enter' && currentRating) {
        e.preventDefault()
        next()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (!question) return null

  // Study Coach: when each rating would bring this question back.
  // Worked out from the pre-sprint state, so changing your mind shows
  // the same choices.
  let previews = null
  if (sprintOn) {
    const base = ratingBases[question.id]
    const mem = base
      ? effectiveMemory(base.raw, base.state === DS_STATUS.UNSEEN ? null : base.state, base.updatedAt, settings.scheduleResetAt)
      : getMemory(question.id)
    const days = previewDays(question.id, mem, ctx)
    previews = {
      [DS_STATUS.MISSED]:  formatInterval(days[DS_STATUS.MISSED]),
      [DS_STATUS.PARTIAL]: formatInterval(days[DS_STATUS.PARTIAL]),
      [DS_STATUS.GOT_IT]:  formatInterval(days[DS_STATUS.GOT_IT]),
    }
  }

  return (
    <div>
      <SprintProgressHeader current={progress.current} total={progress.total} onExit={backToSetup} />

      <div style={{ marginTop: '20px' }}>
        <QuestionCard
          question={question}
          typedAnswer={typedAnswer}
          onTypedAnswerChange={setTypedAnswer}
          disabled={isRevealed}
        />
      </div>

      {!isRevealed ? (
        <Button variant="primary" fullWidth onClick={reveal} style={{ marginTop: '16px' }}>
          Reveal Answer
        </Button>
      ) : (
        <>
          <AnswerRevealPanel question={question} />
          <div style={{ marginTop: '16px' }}>
            <SelfRatingButtons value={currentRating} onRate={handleRate} previews={previews} />
          </div>
          <Button
            variant="primary"
            fullWidth
            onClick={next}
            disabled={!currentRating}
            style={{ marginTop: '16px' }}
          >
            {progress.current === progress.total ? 'Finish Sprint' : 'Next Question'}
          </Button>
          <div className="kbd-hint" style={{
            textAlign: 'center', marginTop: '12px', fontSize: '12px', color: 'var(--text-muted)',
            display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap',
          }}>
            <span style={{ color: 'var(--accent-rose)' }}>A — missed</span>
            <span style={{ color: 'var(--accent-amber)' }}>S — partial</span>
            <span style={{ color: 'var(--accent-emerald)' }}>D — got it</span>
            <span>Enter — next</span>
          </div>
        </>
      )}
    </div>
  )
}

// ── Summary ──────────────────────────────────────────────────
function SprintSummary() {
  const {
    ratings, questions, isCoachSprint, getSessionSummary, retryMissedPartial, backToSetup, appendQuestions,
  } = useDifferentialSprintStore()
  const { hasAccess } = useSubscriptionStore()
  const { sprintOn } = useCoachStatus()
  const plan = useSprintPlan()
  const navigate = useNavigate()
  const summary = getSessionSummary()

  const hasRetry = summary.missedOrPartialQuestions.length > 0
  // Study Coach sprint: the rest of today's list if any is left, else
  // "Keep going" batches past the daily limit (overdue first when behind).
  const coachSprint = isCoachSprint && sprintOn
  const planLeft = coachSprint ? plan.queue : []
  const keepGoing = coachSprint && planLeft.length === 0
    ? keepGoingOptions(plan, DAILY_LIMIT.sprint, new Set(questions.map(q => q.id)))
    : { catchUp: [], fresh: [], primary: null }

  return (
    <div>
      <h2 style={{
        fontFamily: 'var(--font-display)', fontSize: '26px',
        fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px',
      }}>
        Sprint Complete
      </h2>
      <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>
        {summary.completed} of {summary.total} questions rated.
      </p>

      {!hasAccess && (
        <UnlockPrompt
          theme="purple"
          icon="unlock"
          title="That's Your Free Preview!"
          description="Subscribe to unlock unlimited Differential Sprint questions across every subspecialty, customize your sprints, and track your progress by specialty on your Stats page."
          buttonText="Unlock Unlimited Access →"
          style={{ marginBottom: '28px' }}
        />
      )}

      {/* Stats */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '28px', flexWrap: 'wrap' }}>
        {[
          { label: 'Got It', value: summary.gotIt, color: 'var(--accent-emerald)' },
          { label: 'Partial', value: summary.partial, color: 'var(--accent-amber)' },
          { label: 'Missed', value: summary.missed, color: 'var(--accent-rose)' },
        ].map(s => (
          <div key={s.label} style={{
            flex: 1, minWidth: '100px', padding: '16px', background: 'var(--bg-card)',
            border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)',
          }}>
            <div style={{ fontSize: '26px', fontWeight: '700', color: s.color, fontFamily: 'var(--font-display)' }}>
              {s.value}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Breakdown by subspecialty */}
      {Object.keys(summary.bySubspecialty).length > 0 && (
        <div style={{ marginBottom: '28px' }}>
          <div style={{
            fontSize: '12px', fontWeight: '600', letterSpacing: '0.06em', textTransform: 'uppercase',
            color: 'var(--text-muted)', marginBottom: '10px',
          }}>
            By Subspecialty
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {Object.entries(summary.bySubspecialty).map(([subId, stats]) => {
              const sub = getDifferentialSprintSubspecialty(subId)
              if (!sub) return null
              return (
                <div key={subId} style={{
                  display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 14px',
                  background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                }}>
                  <Icon name={sub.icon} size={16} color={sub.color} />
                  <span style={{ flex: 1, fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)' }}>
                    {sub.label}
                  </span>
                  <span style={{ fontSize: '12px', color: 'var(--accent-emerald)' }}>✓ {stats.gotIt}</span>
                  <span style={{ fontSize: '12px', color: 'var(--accent-amber)' }}>◐ {stats.partial}</span>
                  <span style={{ fontSize: '12px', color: 'var(--accent-rose)' }}>✕ {stats.missed}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Missed / partial prompts */}
      {hasRetry && (
        <div style={{ marginBottom: '28px' }}>
          <div style={{
            fontSize: '12px', fontWeight: '600', letterSpacing: '0.06em', textTransform: 'uppercase',
            color: 'var(--text-muted)', marginBottom: '10px',
          }}>
            Missed &amp; Partial This Sprint
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {summary.missedOrPartialQuestions.map(q => (
              <div key={q.id} style={{
                display: 'flex', alignItems: 'flex-start', gap: '8px', padding: '10px 14px',
                background: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm)',
                fontSize: '13px', color: 'var(--text-secondary)',
              }}>
                <span style={{ color: RATING_COLORS[ratings[q.id]], flexShrink: 0 }}>●</span>
                <span>{q.prompt}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {coachSprint && planLeft.length === 0 && plan.limitReached && (
        <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '14px', lineHeight: 1.5 }}>
          That's today's {plan.limit} done.
          {plan.behind > 0
            ? ` ${plan.behind} review${plan.behind === 1 ? ' is' : 's are'} still waiting. Keep going if you have time, or come back tomorrow.`
            : ' Keep going with new questions if you have time.'}
        </p>
      )}

      {coachSprint ? (
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {planLeft.length > 0 && (
            <Button variant="primary" onClick={() => appendQuestions(planLeft)}>
              Continue today's plan: {planLeft.length} left
            </Button>
          )}
          {keepGoing.catchUp.length > 0 && (
            <Button variant={keepGoing.primary === 'catchUp' ? 'primary' : 'secondary'} onClick={() => appendQuestions(keepGoing.catchUp)}>
              Catch up: {keepGoing.catchUp.length} overdue question{keepGoing.catchUp.length === 1 ? '' : 's'}
            </Button>
          )}
          {keepGoing.fresh.length > 0 && (
            <Button variant={keepGoing.primary === 'fresh' ? 'primary' : 'secondary'} onClick={() => appendQuestions(keepGoing.fresh)}>
              {keepGoing.fresh.length} new question{keepGoing.fresh.length === 1 ? '' : 's'}
            </Button>
          )}
          {hasRetry && (
            <Button variant="secondary" onClick={retryMissedPartial}>
              Retry missed &amp; partial ({summary.missedOrPartialQuestions.length})
            </Button>
          )}
          <Button variant="ghost" onClick={() => { backToSetup(); navigate('/dashboard') }}>
            Back to Dashboard
          </Button>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Button variant="secondary" onClick={backToSetup}>New Sprint</Button>
          {hasRetry && (
            <Button variant="primary" onClick={retryMissedPartial}>
              Retry This Sprint ({summary.missedOrPartialQuestions.length})
            </Button>
          )}
        </div>
      )}

      <Disclaimer />
    </div>
  )
}

// ── Page ─────────────────────────────────────────────────────
export function DifferentialSprintPage() {
  usePageMeta({
    title: 'Radiology Differential Diagnosis Practice Questions | RadiologyStack',
    description: `${DIFFERENTIAL_SPRINT_QUESTION_BANK.length} radiology differential diagnosis practice questions for the ABR Core Exam and FRCPC. Mix subspecialties in one Differential Sprint and retry what you missed. Free preview.`,
    canonical: `${SITE_ORIGIN}${DIFFERENTIALS_PATH}`,
  })

  const { user, isAuthenticated } = useAuthStore()
  const { loadForUser } = useDifferentialSprintProgressStore()
  const { phase } = useDifferentialSprintStore()

  useEffect(() => {
    if (isAuthenticated && user?.id) loadForUser(user.id)
  }, [isAuthenticated, user?.id])

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Navbar />
      <div
        className={phase === DS_PHASE.ACTIVE ? 'sprint-wrap--active' : undefined}
        style={{ maxWidth: '680px', margin: '0 auto', padding: '24px 24px 60px' }}
      >
        {/* Hidden mid-sprint (DS_PHASE.ACTIVE) — a user answering a question
            shouldn't have their flow interrupted by a renewal nudge. */}
        {phase !== DS_PHASE.ACTIVE && <ExpiringSoonBanner />}
        {phase === DS_PHASE.SETUP && (
          <Breadcrumbs items={[{ name: 'Differentials', path: DIFFERENTIALS_PATH }]} />
        )}

        {phase === DS_PHASE.SETUP   && <SprintLanding />}
        {phase === DS_PHASE.ACTIVE  && <SprintSession />}
        {phase === DS_PHASE.SUMMARY && <SprintSummary />}
      </div>
    </div>
  )
}
