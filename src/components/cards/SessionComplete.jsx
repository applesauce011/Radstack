import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStudyStore, STUDY_MODE } from '../../store/studyStore'
import { useProgressStore, localDateKey } from '../../store/progressStore'
import { useCoachStore } from '../../store/coachStore'
import { useCoachStatus, useFlashcardPlan } from '../../hooks/useCoach'
import { keepGoingOptions } from '../../utils/coach/plan'
import { reviewsPerNewCardThisWeek, DAILY_LIMIT } from '../../utils/coach/schedule'
import { useAuthStore } from '../../store/authStore'
import { useSubscriptionStore } from '../../store/subscriptionStore'
import { ANATOMY_SECTIONS, FREE_SECTIONS } from '../../data/config'
import { getPremiumCardCount } from '../../data/index'
import { trackEvent } from '../../utils/analytics'
import { Button } from '../ui/Button'
import { UnlockPrompt } from '../paywall/UnlockPrompt'
import { Icon } from '../ui/Icon'

export function SessionComplete({ onRestart, onExit, sectionId }) {
  const navigate = useNavigate()
  const { cards, sessionSource, mode, appendCards } = useStudyStore()
  const { getStatsForCards } = useProgressStore()
  const { isAuthenticated } = useAuthStore()
  const { hasAccess } = useSubscriptionStore()
  const stats = getStatsForCards(cards)

  // ── Study Coach session extras ───────────────────────────────
  const { flashcardsOn, settings } = useCoachStatus()
  const updateCoachSettings = useCoachStore(s => s.updateSettings)
  const plan = useFlashcardPlan()
  const isCoachSession = flashcardsOn && mode === STUDY_MODE.COACH
  const sessionIds = new Set(cards.map(c => c.id))
  // What's next: the rest of today's list if any is left (e.g. cards
  // skipped with →), else "Keep going" batches past the daily limit:
  // overdue reviews and/or new cards, the suggested one first.
  const planLeft = isCoachSession ? plan.queue : []
  const keepGoing = isCoachSession && planLeft.length === 0
    ? keepGoingOptions(plan, DAILY_LIMIT.flashcards, sessionIds)
    : { catchUp: [], fresh: [], primary: null }
  const todayKey = localDateKey()
  const newToday = useProgressStore(s => s.meta.dailyActivity[todayKey]?.new ?? 0)

  // Once a day, after going well past today's new cards: a heads-up
  // (never a block) on what the extra cards add to the coming week.
  const [headsUp] = useState(() => {
    if (!isCoachSession || settings.headsUpDay === todayKey) return null
    const extra = newToday - plan.newTarget
    if (plan.newTarget <= 0 || newToday <= plan.newTarget * 2 || extra <= 0) return null
    const perDay = Math.max(1, Math.round((extra * reviewsPerNewCardThisWeek(settings)) / 7))
    return `These ${extra} extra new cards will add about ${perDay} review${perDay !== 1 ? 's' : ''} a day this week.`
  })
  useEffect(() => {
    if (headsUp) updateCoachSettings({ headsUpDay: todayKey })
  }, [headsUp])

  // Show signup prompt when studying any non-anatomy section without an account
  const showSignupPrompt = !isAuthenticated &&
    sessionSource?.type === 'subsection' &&
    !ANATOMY_SECTIONS.has(sessionSource?.id)

  // Show upgrade CTA when a logged-in free user completes a free section
  const effectiveSectionId = sectionId || sessionSource?.id
  const showUpgradeCTA = isAuthenticated && !hasAccess &&
    effectiveSectionId && FREE_SECTIONS.has(effectiveSectionId)

  useEffect(() => {
    if (showUpgradeCTA) {
      trackEvent('session_complete_upgrade_cta_shown', { section_id: effectiveSectionId })
    }
  }, [showUpgradeCTA, effectiveSectionId])

  const pctGotIt = stats.total ? Math.round((stats.gotIt / stats.total) * 100) : 0

  const getMessage = () => {
    if (pctGotIt === 100) return { icon: 'trophy', color: 'var(--accent-amber)', text: 'Perfect session! Every card marked.' }
    if (pctGotIt >= 75) return { icon: 'flame', color: '#F97316', text: 'Great work, solid session!' }
    if (pctGotIt >= 50) return { icon: 'chart-up', color: 'var(--accent-cyan)', text: 'Making progress. Keep going!' }
    return { icon: 'arm', color: 'var(--accent-emerald)', text: 'Keep studying, you\'ve got this.' }
  }

  const msg = getMessage()

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', minHeight: '60vh', textAlign: 'center',
      padding: '40px 24px', animation: 'fadeIn 0.4s ease',
    }}>
      <div style={{ marginBottom: '16px', color: msg.color }}><Icon name={msg.icon} size={56} strokeWidth={1.25} /></div>
      <h2 style={{
        fontFamily: 'var(--font-display)', fontSize: '28px',
        fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px',
      }}>
        Session Complete
      </h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '15px' }}>
        {msg.text}
      </p>

      {/* Stats */}
      <div style={{
        display: 'flex', gap: '16px', marginBottom: '40px', flexWrap: 'wrap', justifyContent: 'center',
      }}>
        {[
          { label: 'Total', value: stats.total, color: 'var(--text-secondary)' },
          { label: 'Got It', value: stats.gotIt, color: 'var(--accent-emerald)' },
          { label: 'Partial', value: stats.partial, color: 'var(--accent-amber)' },
          { label: 'Missed', value: stats.missed, color: 'var(--accent-rose)' },
          { label: 'Unseen', value: stats.unseen, color: 'var(--text-muted)' },
        ].map(s => (
          <div key={s.label} style={{
            padding: '16px 24px', background: 'var(--bg-card)',
            border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)',
            minWidth: '80px',
          }}>
            <div style={{ fontSize: '28px', fontWeight: '700', color: s.color, fontFamily: 'var(--font-display)' }}>
              {s.value}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {headsUp && (
        <p style={{
          maxWidth: '440px', margin: '-16px auto 24px', padding: '10px 14px',
          borderRadius: 'var(--radius-md)', background: 'var(--accent-amber-dim)',
          border: '1px solid rgba(245,158,11,0.25)', color: 'var(--accent-amber)',
          fontSize: '13px', lineHeight: '1.5',
        }}>
          {headsUp}
        </p>
      )}

      {sessionSource?.type === 'coach' ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
          {isCoachSession && planLeft.length === 0 && plan.limitReached && (
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', margin: 0, maxWidth: '440px', lineHeight: 1.5 }}>
              That's today's {plan.limit} done.
              {plan.behind > 0
                ? ` ${plan.behind} review${plan.behind !== 1 ? 's are' : ' is'} still waiting. Keep going if you have time, or come back tomorrow.`
                : ' Keep going with new cards if you have time.'}
            </p>
          )}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {planLeft.length > 0 && (
              <Button variant="primary" onClick={() => appendCards(planLeft)}>
                Continue today's plan: {planLeft.length} left
              </Button>
            )}
            {keepGoing.catchUp.length > 0 && (
              <Button variant={keepGoing.primary === 'catchUp' ? 'primary' : 'secondary'} onClick={() => appendCards(keepGoing.catchUp)}>
                Catch up: {keepGoing.catchUp.length} overdue card{keepGoing.catchUp.length !== 1 ? 's' : ''}
              </Button>
            )}
            {keepGoing.fresh.length > 0 && (
              <Button variant={keepGoing.primary === 'fresh' ? 'primary' : 'secondary'} onClick={() => appendCards(keepGoing.fresh)}>
                Learn {keepGoing.fresh.length} new card{keepGoing.fresh.length !== 1 ? 's' : ''}
              </Button>
            )}
            <Button
              variant={planLeft.length > 0 || keepGoing.primary ? 'ghost' : 'primary'}
              onClick={onExit}
            >
              Back to Dashboard
            </Button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button variant="primary" onClick={onRestart}>Restart Deck</Button>
          <Button variant="secondary" onClick={onExit}>Back to Flashcards</Button>
        </div>
      )}

      {showUpgradeCTA && (
        <div style={{ marginTop: '40px', maxWidth: '440px', width: '100%' }}>
          <UnlockPrompt
            theme="blue"
            icon="unlock"
            title="That's Your Free Preview!"
            description={`Subscribe to unlock ${getPremiumCardCount()}+ flashcards across all 12 subspecialties, including everything you haven't seen yet.`}
            buttonText="Unlock Unlimited Access →"
            note="Plans from $49"
            onButtonClick={() => {
              trackEvent('session_complete_upgrade_clicked', { section_id: effectiveSectionId })
              navigate('/pricing')
            }}
          />
        </div>
      )}

      {showSignupPrompt && (
        <div style={{ marginTop: '40px', maxWidth: '440px', width: '100%' }}>
          <UnlockPrompt
            theme="blue"
            icon="unlock"
            title="That's Your Free Preview!"
            description={`Subscribe to unlock ${getPremiumCardCount()}+ flashcards across all 12 subspecialties, and track your progress on every card.`}
            buttonText="Unlock Unlimited Access →"
            note="Plans from $49"
            onButtonClick={() => navigate('/pricing')}
          />
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '14px' }}>
            Already have an account?{' '}
            <button
              onClick={() => navigate('/login')}
              style={{
                background: 'none', border: 'none', color: 'var(--accent-cyan)',
                fontSize: '13px', cursor: 'pointer', fontFamily: 'var(--font-body)',
                fontWeight: '600', padding: 0, textDecoration: 'underline',
              }}
            >
              Sign in
            </button>
          </p>
        </div>
      )}
    </div>
  )
}
