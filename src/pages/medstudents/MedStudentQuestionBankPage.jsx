import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Navbar } from '../../components/layout/Navbar'
import { usePageMeta } from '../../hooks/usePageMeta'
import { Button } from '../../components/ui/Button'
import { UnlockPrompt } from '../../components/paywall/UnlockPrompt'
import { MedStudentExpiringSoonBanner } from '../../components/paywall/MedStudentExpiringSoonBanner'
import { useAuthStore } from '../../store/authStore'
import { useMedStudentAccessStore } from '../../store/medStudentAccessStore'
import { useMedStudentQuestionBankStore } from '../../store/medStudentQuestionBankStore'
import { MSQB_QUESTIONS, getMsqbQuestionCount } from '../../data/medstudents/questionBank'
import { MSQB_POOL } from '../../data/medstudents/questionBank/types'
import { MSQB_SUBSPECIALTIES } from '../../data/medstudents/questionBank/subspecialties'
import { selectMsqbQuestions } from '../../data/medstudents/questionBank/selectQuestions'
import { QuestionBankDashboard } from '../../components/medstudents/questionBank/QuestionBankDashboard'
import { QuestionBankSetupControls } from '../../components/medstudents/questionBank/QuestionBankSetupControls'
import { QuizProgressHeader } from '../../components/medstudents/questionBank/QuizProgressHeader'
import { MCQCard } from '../../components/medstudents/questionBank/MCQCard'
import { AnswerExplanationPanel } from '../../components/medstudents/questionBank/AnswerExplanationPanel'
import { startMedStudentCheckout, storePendingMedStudentPurchase, storeAuthTrack } from '../../utils/medStudentCheckout'
import { Icon } from '../../components/ui/Icon'
import { trackPurchaseForCheckoutSession } from '../../utils/metaPixel'

// Free preview: a deterministic (not random — refreshing can't farm new
// content for free) sample spread across every clerkship, so an anonymous
// visitor sees the bank's breadth rather than just its first bucket.
// Round-robins one question per clerkship per pass until the cap is hit.
function buildFreePreviewQuestions(limit) {
  const byClerkship = MSQB_SUBSPECIALTIES.map(sub =>
    MSQB_QUESTIONS.filter(q => q.subspecialties[0] === sub.id)
  )
  const picked = []
  const seen = new Set()
  let round = 0
  while (picked.length < limit && round < Math.max(...byClerkship.map(l => l.length), 1)) {
    for (const list of byClerkship) {
      if (picked.length >= limit) break
      const q = list[round]
      if (q && !seen.has(q.id)) { picked.push(q); seen.add(q.id) }
    }
    round++
  }
  return picked
}

const FREE_PREVIEW_LIMIT = Math.min(12, MSQB_QUESTIONS.length)
const FREE_PREVIEW_QUESTIONS = buildFreePreviewQuestions(FREE_PREVIEW_LIMIT)

// Shared by the Setup screen and the Dashboard view — this is the ONLY
// paid thing in the med-student section, so an anonymous visitor's path
// is always "create an account, then pay" in one flow rather than two
// disconnected steps. storePendingMedStudentPurchase() marks the intent
// so AuthForms.jsx sends them straight to Stripe once they've signed up
// (mirroring the resident pendingPlan convention in utils/checkout.js).
async function handleUnlockClick({ isAuthenticated, navigate, setCheckoutError }) {
  setCheckoutError('')
  if (!isAuthenticated) {
    storePendingMedStudentPurchase()
    navigate('/register')
    return
  }
  try {
    await startMedStudentCheckout()
  } catch (err) {
    setCheckoutError(err.message)
  }
}

// Dev-only — never rendered in a production build (gated on import.meta.env.DEV
// by the caller). Lets the site owner preview the unlocked question-bank
// experience locally without a real Stripe payment.
function DevPremiumToggle() {
  const { hasQbAccess, simulated, simulatePremium, restoreReal } = useMedStudentAccessStore()
  if (hasQbAccess && !simulated) return null // already has real access, nothing to preview
  return (
    <button
      type="button"
      onClick={() => simulated ? restoreReal() : simulatePremium()}
      style={{
        display: 'block', margin: '0 0 16px', padding: '8px 14px',
        borderRadius: 'var(--radius-md)', border: '1px dashed rgba(139,92,246,0.5)',
        background: 'rgba(139,92,246,0.08)', color: '#A78BFA',
        fontSize: '12px', fontWeight: '600', cursor: 'pointer', fontFamily: 'var(--font-body)',
      }}
    >
      <Icon name="test-tube" style={{ marginRight: '5px' }} />Dev only: {simulated ? 'Exit premium preview' : 'Preview premium (unlocked) version'}
    </button>
  )
}

function Disclaimer() {
  return (
    <p style={{
      fontSize: '11px', color: 'var(--text-muted)', textAlign: 'center',
      marginTop: '32px', lineHeight: '1.5',
    }}>
      This question bank is for educational exam preparation only and should not be used for clinical decision-making.
    </p>
  )
}

// Internal Dashboard / Practice switcher — the Question Bank is the only
// paid feature in /medstudents, so its progress dashboard lives inside this
// page (not a separate top-level nav destination) rather than bolted onto
// the free Library/Cheat Sheets experience.
function SectionTabs({ section, onSetSection }) {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: 'bar-chart' },
    { id: 'practice', label: 'Practice', icon: 'note' },
  ]
  return (
    <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
      {tabs.map(t => (
        <button
          key={t.id}
          type="button"
          onClick={() => onSetSection(t.id)}
          style={{
            flex: 1, padding: '10px 14px', borderRadius: 'var(--radius-md)',
            border: `2px solid ${section === t.id ? 'var(--accent-amber)' : 'var(--border-default)'}`,
            background: section === t.id ? 'var(--accent-amber-dim)' : 'var(--bg-elevated)',
            color: section === t.id ? 'var(--accent-amber)' : 'var(--text-secondary)',
            fontSize: '13px', fontWeight: '700', cursor: 'pointer', fontFamily: 'var(--font-body)',
          }}
        >
          <Icon name={t.icon} style={{ marginRight: '6px' }} />{t.label}
        </button>
      ))}
    </div>
  )
}

function Dashboard() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuthStore()
  const { hasQbAccess } = useMedStudentAccessStore()
  const { getStatsForQuestions, getLocalStreak } = useMedStudentQuestionBankStore()
  const [checkoutError, setCheckoutError] = useState('')

  return (
    <div>
      {!isAuthenticated && (
        <UnlockPrompt
          theme="amber"
          icon="user"
          title="Sign Up to Unlock the Question Bank"
          description={`Create a free account, then unlock all ${getMsqbQuestionCount()} questions across every clerkship for $12: 4 months of full access, progress tracking, and streaks.`}
          buttonText="Sign Up & Unlock →"
          note={null}
          onButtonClick={() => handleUnlockClick({ isAuthenticated, navigate, setCheckoutError })}
          style={{ marginBottom: '24px' }}
        />
      )}

      {isAuthenticated && !hasQbAccess && (
        <UnlockPrompt
          theme="amber"
          icon="lock"
          title="Unlock Full Progress Tracking"
          description={`You're on the free preview. Unlock full access to all ${getMsqbQuestionCount()} questions to track progress across every clerkship.`}
          buttonText="Unlock Full Access →"
          note="$12 for 4 months"
          onButtonClick={() => handleUnlockClick({ isAuthenticated, navigate, setCheckoutError })}
          style={{ marginBottom: '24px' }}
        />
      )}
      {checkoutError && (
        <div style={{ fontSize: '13px', color: 'var(--accent-rose)', marginBottom: '16px' }}>{checkoutError}</div>
      )}

      <QuestionBankDashboard
        allQuestions={MSQB_QUESTIONS}
        getStatsForQuestions={getStatsForQuestions}
        streak={getLocalStreak()}
      />
    </div>
  )
}

function Setup({ onStart }) {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuthStore()
  const { hasQbAccess } = useMedStudentAccessStore()
  const { progress, flagged } = useMedStudentQuestionBankStore()
  const [selectedSubspecialties, setSelectedSubspecialties] = useState([])
  const [pool, setPool] = useState(MSQB_POOL.ALL)
  const [count, setCount] = useState(10)
  const [error, setError] = useState('')
  const [checkoutError, setCheckoutError] = useState('')

  const countCap = hasQbAccess ? null : FREE_PREVIEW_LIMIT
  const activeQuestions = hasQbAccess ? MSQB_QUESTIONS : FREE_PREVIEW_QUESTIONS
  const activeProgress = hasQbAccess ? progress : {}
  const activeFlagged = hasQbAccess ? flagged : {}

  const toggleSubspecialty = (id) => {
    setSelectedSubspecialties(
      selectedSubspecialties.includes(id)
        ? selectedSubspecialties.filter(s => s !== id)
        : [...selectedSubspecialties, id]
    )
  }

  const handleStart = () => {
    setError('')
    const available = selectMsqbQuestions({
      allQuestions: activeQuestions, progress: activeProgress, flagged: activeFlagged,
      subspecialtyIds: selectedSubspecialties,
      pool, count: Infinity, randomOrder: false,
    })
    if (available.length === 0) {
      setError('No questions match these filters. Try "All questions," or widen your clerkship selection.')
      return
    }
    const quizQuestions = selectMsqbQuestions({
      allQuestions: activeQuestions, progress: activeProgress, flagged: activeFlagged,
      subspecialtyIds: selectedSubspecialties,
      pool, count, randomOrder: true,
    })
    onStart(quizQuestions)
  }

  return (
    <div>
      {import.meta.env.DEV && <DevPremiumToggle />}

      {!hasQbAccess && (
        <>
          <UnlockPrompt
            theme="amber"
            icon="lock"
            title={isAuthenticated ? 'This Is a Free Preview' : 'Sign Up to Unlock the Question Bank'}
            description={
              isAuthenticated
                ? `This is a free preview with access to ${FREE_PREVIEW_LIMIT} questions. Unlock full access to all ${getMsqbQuestionCount()} questions across every clerkship, with progress tracking.`
                : `Try ${FREE_PREVIEW_LIMIT} free questions below, or create a free account and unlock all ${getMsqbQuestionCount()} questions for $12: 4 months of full access.`
            }
            buttonText={isAuthenticated ? 'Unlock Full Access →' : 'Sign Up & Unlock →'}
            note={isAuthenticated ? '$12 for 4 months' : null}
            onButtonClick={() => handleUnlockClick({ isAuthenticated, navigate, setCheckoutError })}
            style={{ marginBottom: '20px' }}
          />
          {checkoutError && (
            <div style={{ fontSize: '13px', color: 'var(--accent-rose)', marginBottom: '16px' }}>{checkoutError}</div>
          )}
          <Button variant="amber" fullWidth onClick={handleStart} style={{ marginBottom: '24px' }}>
            Start Free Preview
          </Button>
        </>
      )}

      <QuestionBankSetupControls
        allQuestions={activeQuestions}
        progress={activeProgress}
        flagged={activeFlagged}
        selectedSubspecialties={selectedSubspecialties}
        onToggleSubspecialty={toggleSubspecialty}
        onSelectAllSubspecialties={() => setSelectedSubspecialties([])}
        pool={pool}
        onSetPool={setPool}
        count={count}
        onSetCount={setCount}
        countCap={countCap}
        locked={!hasQbAccess}
      />

      {error && (
        <div style={{
          marginTop: '16px', padding: '12px 16px', borderRadius: 'var(--radius-md)',
          background: 'var(--accent-rose-dim)', border: '1px solid rgba(244,63,94,0.25)',
          color: 'var(--accent-rose)', fontSize: '13px', lineHeight: '1.5',
        }}>
          {error}
        </div>
      )}

      {hasQbAccess && (
        <Button variant="amber" fullWidth onClick={handleStart} style={{ marginTop: '20px' }}>
          Start Quiz
        </Button>
      )}

      <Disclaimer />
    </div>
  )
}

function Quiz({ questions, onFinish, onExit }) {
  const { hasQbAccess } = useMedStudentAccessStore()
  const { recordAnswer, toggleFlag, isFlagged } = useMedStudentQuestionBankStore()
  const [index, setIndex] = useState(0)
  const [selections, setSelections] = useState({})     // { [questionId]: optionIndex }
  const [results, setResults] = useState({})            // { [questionId]: boolean }

  const question = questions[index]
  const selectedIndex = selections[question.id]
  const answered = selectedIndex != null

  const handleSelect = (optionIndex) => {
    const isCorrect = optionIndex === question.correctIndex
    setSelections(s => ({ ...s, [question.id]: optionIndex }))
    setResults(r => ({ ...r, [question.id]: isCorrect }))
    if (hasQbAccess) recordAnswer(question.id, isCorrect)
  }

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      onFinish(results)
    } else {
      setIndex(i => i + 1)
    }
  }

  return (
    <div>
      <QuizProgressHeader current={index + 1} total={questions.length} onExit={onExit} />
      <div style={{ marginTop: '20px' }}>
        <MCQCard
          question={question}
          selectedIndex={selectedIndex}
          onSelect={handleSelect}
          isFlagged={hasQbAccess ? isFlagged(question.id) : false}
          onToggleFlag={hasQbAccess ? () => toggleFlag(question.id) : undefined}
        />
        {answered && <AnswerExplanationPanel question={question} selectedIndex={selectedIndex} />}
      </div>
      {answered && (
        <Button variant="amber" fullWidth onClick={handleNext} style={{ marginTop: '16px' }}>
          {index + 1 === questions.length ? 'Finish Quiz' : 'Next Question'}
        </Button>
      )}
    </div>
  )
}

function Summary({ questions, results, onRestart }) {
  const { hasQbAccess } = useMedStudentAccessStore()
  const { isAuthenticated } = useAuthStore()
  const navigate = useNavigate()
  const [checkoutError, setCheckoutError] = useState('')
  const correct = Object.values(results).filter(Boolean).length
  const total = questions.length
  const pct = total ? Math.round((correct / total) * 100) : 0

  return (
    <div>
      <h2 style={{
        fontFamily: 'var(--font-display)', fontSize: '26px',
        fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px',
      }}>
        Quiz Complete
      </h2>
      <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>
        {correct} of {total} correct ({pct}%).
      </p>

      {!hasQbAccess && (
        <UnlockPrompt
          theme="amber"
          icon="unlock"
          title="That's Your Free Preview!"
          description={`Unlock full access to all ${getMsqbQuestionCount()} questions across every clerkship, with progress tracking and streaks.`}
          buttonText={isAuthenticated ? 'Unlock Full Access →' : 'Sign Up & Unlock →'}
          note={isAuthenticated ? '$12 for 4 months' : null}
          onButtonClick={() => handleUnlockClick({ isAuthenticated, navigate, setCheckoutError })}
          style={{ marginBottom: '28px' }}
        />
      )}
      {checkoutError && (
        <div style={{ fontSize: '13px', color: 'var(--accent-rose)', marginBottom: '16px' }}>{checkoutError}</div>
      )}

      <div style={{ display: 'flex', gap: '12px', marginBottom: '28px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '100px', padding: '16px', background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)' }}>
          <div style={{ fontSize: '26px', fontWeight: '700', color: 'var(--accent-emerald)', fontFamily: 'var(--font-display)' }}>{correct}</div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>Correct</div>
        </div>
        <div style={{ flex: 1, minWidth: '100px', padding: '16px', background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)' }}>
          <div style={{ fontSize: '26px', fontWeight: '700', color: 'var(--accent-rose)', fontFamily: 'var(--font-display)' }}>{total - correct}</div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>Incorrect</div>
        </div>
      </div>

      <Button variant="secondary" onClick={onRestart}>New Quiz</Button>
      <Disclaimer />
    </div>
  )
}

export function MedStudentQuestionBankPage() {
  usePageMeta({
    title: 'Radiology Question Bank for Med Students | RadiologyStack',
    description: 'Shelf exam and USMLE Step 2 radiology practice questions, organized by clerkship, with full explanations. Free preview available.',
    canonical: 'https://radiologystack.com/medstudents/questions',
    keywords: 'radiology shelf exam questions, USMLE Step 2 radiology practice questions, medical student radiology question bank, clerkship radiology quiz',
  })

  const { user, isAuthenticated } = useAuthStore()
  const { refresh: refreshAccess } = useMedStudentAccessStore()
  const { loadForUser } = useMedStudentQuestionBankStore()
  const [section, setSection] = useState('dashboard') // 'dashboard' | 'practice'
  const [phase, setPhase] = useState('setup') // 'setup' | 'quiz' | 'summary' (within 'practice')
  const [quizQuestions, setQuizQuestions] = useState([])
  const [quizResults, setQuizResults] = useState({})

  useEffect(() => {
    if (isAuthenticated && user?.id) loadForUser(user.id)
  }, [isAuthenticated, user?.id])

  // Returning from Stripe Checkout (success_url=/medstudents/questions?purchased=1) —
  // the webhook may take a few seconds, so re-check access a couple of times.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('purchased') !== '1') return
    // Meta Pixel Purchase, once per order (see src/utils/metaPixel.js).
    trackPurchaseForCheckoutSession(params.get('session_id'))
    let attempts = 0
    const poll = async () => {
      await refreshAccess()
      if (++attempts < 5) setTimeout(poll, 2000)
    }
    poll()
  }, [])

  const inQuizFlow = section === 'practice' && phase !== 'setup'

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Navbar />
      <div style={{ maxWidth: inQuizFlow ? '680px' : '900px', margin: '0 auto', padding: '24px 24px 60px' }}>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 4vw, 32px)',
          fontWeight: '800', color: 'var(--text-primary)', marginBottom: '6px',
          letterSpacing: '-0.02em',
        }}>
          <Icon name="note" size="0.9em" color="var(--accent-amber)" style={{ marginRight: '10px' }} />Question Bank
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '15px', marginBottom: '20px' }}>
          {getMsqbQuestionCount()} shelf- and Step 2-level practice questions, with full explanations.
        </p>

        {phase !== 'quiz' && <MedStudentExpiringSoonBanner />}

        {!inQuizFlow && <SectionTabs section={section} onSetSection={setSection} />}

        {section === 'dashboard' && <Dashboard />}
        {section === 'practice' && phase === 'setup' && (
          <Setup onStart={(questions) => { setQuizQuestions(questions); setPhase('quiz') }} />
        )}
        {section === 'practice' && phase === 'quiz' && (
          <Quiz
            questions={quizQuestions}
            onExit={() => setPhase('setup')}
            onFinish={(results) => { setQuizResults(results); setPhase('summary') }}
          />
        )}
        {section === 'practice' && phase === 'summary' && (
          <Summary questions={quizQuestions} results={quizResults} onRestart={() => setPhase('setup')} />
        )}
      </div>
    </div>
  )
}
