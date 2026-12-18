import React, { useState, useEffect } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { SUBSPECIALTIES, ANATOMY_SECTIONS, FREE_SECTIONS, isSectionAccessible, getPremiumCardCount, getCardsBySubsection } from '../data/index'
import { trackEvent } from '../utils/analytics'
import { useProgressStore } from '../store/progressStore'
import { useAuthStore } from '../store/authStore'
import { useSubscriptionStore } from '../store/subscriptionStore'
import { Navbar } from '../components/layout/Navbar'
import { TriProgressBar } from '../components/ui/ProgressBar'
import { CoachTeaser } from '../components/coach/CoachTeaser'
import { StartStudyModal } from '../components/cards/StartStudyModal'
import { SampleCards } from '../components/cards/SampleCards'
import { Modal } from '../components/ui/Modal'
import { Button } from '../components/ui/Button'
import { LinkButton } from '../components/ui/LinkButton'
import { PreviewBar } from '../components/paywall/PreviewBar'
import { ExpiringSoonBanner } from '../components/paywall/ExpiringSoonBanner'
import { usePageMeta } from '../hooks/usePageMeta'
import { Icon } from '../components/ui/Icon'
import { UnlockPill } from '../components/paywall/UnlockPill'
import { Breadcrumbs } from '../components/seo/Breadcrumbs'
import { RelatedStudyLinks } from '../components/seo/RelatedStudyLinks'
import { SITE_ORIGIN, FLASHCARDS_PATH, flashcardsPath, subspecialtySlug, subspecialtyIdFromParam } from '../data/routes'
import { SUBSPECIALTY_COPY } from '../data/subspecialtyCopy'
import { pickSampleQuestions } from '../utils/sampleQuestions'

// ── SubsectionRow ─────────────────────────────────────────────

function SubsectionRow({ section, subspecialtyId, subspecialtyColor, onStudy, hasAccess, hasAnatomyAccess, showSampleQuestions }) {
  const { getStatsForCards, resetDeck } = useProgressStore()
  const [resetOpen, setResetOpen] = useState(false)
  const allCards = getCardsBySubsection(section.id)

  const isEmpty      = allCards.length === 0
  const isPremiumLocked = !isEmpty && !isSectionAccessible(section.id, hasAccess, hasAnatomyAccess)

  useEffect(() => {
    if (isPremiumLocked) {
      trackEvent('locked_section_hit', { section_id: section.id, subspecialty: subspecialtyId })
    }
  }, [isPremiumLocked, section.id, subspecialtyId])

  const accessibleCards = isPremiumLocked ? [] : allCards
  // Locked sections list a few of their questions (no answers) so visitors
  // and search engines can see what's inside before unlocking.
  const sampleQuestions = isPremiumLocked && showSampleQuestions ? pickSampleQuestions(allCards) : []
  // With sample questions below it, the Unlock pill moves up beside the
  // title so the questions can use the full width (matters on phones).
  const pillInHeader = sampleQuestions.length > 0
  const stats = getStatsForCards(accessibleCards.length > 0 ? accessibleCards : allCards)
  const pct   = stats.total ? Math.round((stats.gotIt / stats.total) * 100) : 0
  const hasProgress = stats.gotIt > 0 || stats.partial > 0 || stats.missed > 0

  const handleStudyClick = () => {
    onStudy(accessibleCards, { type: 'subsection', id: section.id, label: section.label })
  }

  return (
    <>
      <div className="section-row" style={{
        padding: '16px 20px', background: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-md)',
        display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap',
        opacity: (isPremiumLocked || isEmpty) ? (isEmpty ? 0.5 : 0.7) : 1,
      }}>
        <div style={{ flex: 1, minWidth: '180px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: isEmpty ? 0 : '6px' }}>
            <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>
              {section.label}
            </div>
            {/* Locked sections show only the Unlock button on the right (no separate Premium badge) */}
            {/* On phones the % sits beside the title so the Study button can take a full-width row */}
            {!isEmpty && !isPremiumLocked && (
              <span className="section-pct-mobile" style={{
                marginLeft: 'auto', fontSize: '13px', fontWeight: '700', color: subspecialtyColor,
              }}>{pct}%</span>
            )}
            {pillInHeader && <UnlockPill style={{ marginLeft: 'auto', flexShrink: 0 }} />}
          </div>
          {!isEmpty && (
            <>
              <TriProgressBar
                gotIt={isPremiumLocked ? 0 : stats.gotIt}
                partial={isPremiumLocked ? 0 : stats.partial}
                missed={isPremiumLocked ? 0 : stats.missed}
                total={allCards.length}
              />
              <div style={{ display: 'flex', gap: '10px', marginTop: '6px', fontSize: '11px' }}>
                <span style={{ color: 'var(--text-muted)' }}>
                  {isPremiumLocked ? `${allCards.length} cards` : `${accessibleCards.length} cards`}
                </span>
                {!isPremiumLocked && (
                  <>
                    <span title="Got it" style={{ color: 'var(--accent-emerald)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Icon name="check" />{stats.gotIt}</span>
                    <span title="Partial" style={{ color: 'var(--accent-amber)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Icon name="half-circle" />{stats.partial}</span>
                    <span title="Missed" style={{ color: 'var(--accent-rose)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Icon name="x" />{stats.missed}</span>
                    <span title="Unseen" style={{ color: 'var(--text-muted)' }}>● {stats.unseen}</span>
                  </>
                )}
              </div>
              {sampleQuestions.length > 0 && (
                <ul style={{
                  listStyle: 'none', margin: '10px 0 0', padding: 0,
                  display: 'flex', flexDirection: 'column', gap: '5px',
                }}>
                  {sampleQuestions.map(q => (
                    <li key={q} style={{
                      fontSize: '12.5px', lineHeight: '1.45', color: 'var(--text-secondary)',
                      paddingLeft: '12px', position: 'relative',
                    }}>
                      <span aria-hidden="true" style={{ position: 'absolute', left: 0, color: 'var(--text-muted)' }}>·</span>
                      {q}
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>

        {!pillInHeader && <div className={`section-actions${!isEmpty && !isPremiumLocked ? ' section-actions--full' : ''}`} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {!isEmpty && !isPremiumLocked && (
            <span className="section-pct-desktop" style={{
              fontSize: '13px', fontWeight: '700',
              color: subspecialtyColor, minWidth: '36px', textAlign: 'right',
            }}>{pct}%</span>
          )}

          {!isEmpty && hasProgress && !isPremiumLocked && (
            <button
              onClick={() => setResetOpen(true)}
              title="Reset section progress"
              style={{
                background: 'none', border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)', padding: '6px 10px',
                cursor: 'pointer', color: 'var(--text-muted)', fontSize: '12px',
                fontFamily: 'var(--font-body)', transition: 'all var(--transition)',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent-rose)'; e.currentTarget.style.color = 'var(--accent-rose)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-subtle)'; e.currentTarget.style.color = 'var(--text-muted)' }}
            >↺</button>
          )}

          {isEmpty ? (
            <span style={{
              fontSize: '12px', fontWeight: '600', letterSpacing: '0.05em',
              textTransform: 'uppercase', color: 'var(--text-muted)',
              background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
              borderRadius: '999px', padding: '6px 14px', whiteSpace: 'nowrap',
            }}>
              Coming Soon
            </span>
          ) : isPremiumLocked ? (
            <UnlockPill />
          ) : (
            <button
              onClick={handleStudyClick}
              className="section-main-btn"
              style={{
                padding: '8px 16px', borderRadius: 'var(--radius-sm)',
                background: 'var(--accent-cyan)', border: 'none',
                color: 'var(--bg-primary)', fontSize: '13px', fontWeight: '600',
                cursor: 'pointer', fontFamily: 'var(--font-body)',
                whiteSpace: 'nowrap',
              }}
            >
              Study →
            </button>
          )}
        </div>}
      </div>

      <Modal isOpen={resetOpen} onClose={() => setResetOpen(false)} title="Reset Section Progress">
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6', marginBottom: '16px' }}>
          Reset all cards in <strong style={{ color: 'var(--text-primary)' }}>{section.label}</strong> back to <strong style={{ color: 'var(--text-primary)' }}>Unseen</strong>?
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '24px' }}>This cannot be undone.</p>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Button variant="secondary" onClick={() => setResetOpen(false)} fullWidth>Cancel</Button>
          <Button variant="danger" onClick={() => { resetDeck(accessibleCards.map(c => c.id)); setResetOpen(false) }} fullWidth>Reset</Button>
        </div>
      </Modal>
    </>
  )
}

function SubspecialtyTab({ sub, isActive }) {
  return (
    <LinkButton
      to={flashcardsPath(sub.id)}
      style={{
        padding: '8px 16px', borderRadius: 'var(--radius-md)',
        border: `1px solid ${isActive ? sub.color + '50' : 'var(--border-subtle)'}`,
        background: isActive ? sub.colorDim : 'transparent',
        color: isActive ? sub.color : 'var(--text-secondary)',
        cursor: 'pointer', fontSize: '14px', fontWeight: isActive ? '600' : '400',
        fontFamily: 'var(--font-body)', transition: 'all var(--transition)',
        display: 'flex', alignItems: 'center', gap: '6px',
        whiteSpace: 'nowrap',
      }}
    >
      <Icon name={sub.icon} size={16} />
      <span>{sub.label}</span>
    </LinkButton>
  )
}

// The URL takes the search-friendly slug (/flashcards/neuroradiology).
// An old-style id (/flashcards/neuro) is sent to the slug, and anything
// unknown goes to the flashcards hub.
export function DecksPage() {
  const { subspecialtyId: param } = useParams()
  const id = subspecialtyIdFromParam(param)
  if (!id) return <Navigate to={FLASHCARDS_PATH} replace />
  if (param !== subspecialtySlug(id)) return <Navigate to={flashcardsPath(id)} replace />
  return <SubspecialtyFlashcardsPage subspecialtyId={id} />
}

function SubspecialtyFlashcardsPage({ subspecialtyId }) {
  const { isAuthenticated } = useAuthStore()
  const { hasAccess, hasAnatomyAccess } = useSubscriptionStore()
  const { getStatsForCards, resetDeck } = useProgressStore()

  const activeSub = SUBSPECIALTIES.find(s => s.id === subspecialtyId) || SUBSPECIALTIES[0]
  const copy = SUBSPECIALTY_COPY[activeSub.id] || { name: activeSub.label, intro: '' }

  // Subsections visible to this user (anatomy sections hidden if no anatomy access)
  const visibleSubsections = activeSub.subsections.filter(
    s => hasAnatomyAccess || !ANATOMY_SECTIONS.has(s.id)
  )

  // Accessible cards for this subspecialty
  const accessibleCards = visibleSubsections
    .filter(s => isSectionAccessible(s.id, hasAccess, hasAnatomyAccess))
    .flatMap(s => getCardsBySubsection(s.id))

  // Free section used for the public sample cards (signed-out visitors only)
  const freeSection = activeSub.subsections.find(s => FREE_SECTIONS.has(s.id))

  // Every card this user can see listed (locked or not), for the total.
  const visibleCards = visibleSubsections.flatMap(s => getCardsBySubsection(s.id))
  const stats = getStatsForCards(accessibleCards)

  // Search titles/descriptions use the public (non-anatomy) sections only,
  // so they read the same for every visitor.
  const publicSections = activeSub.subsections.filter(s => !ANATOMY_SECTIONS.has(s.id) && s.cards.length > 0)
  const publicCardCount = publicSections.reduce((n, s) => n + s.cards.length, 0)
  const topicList = publicSections.slice(0, 3).map(s => s.label).join(', ')

  usePageMeta({
    title: `${copy.name} Flashcards for the Core Exam | RadiologyStack`,
    description: `${publicCardCount} high-yield ${copy.name} flashcards for the ABR Core Exam and FRCPC: ${topicList} and more.${freeSection ? ` Study the ${freeSection.label} section free.` : ''}`,
    canonical: `${SITE_ORIGIN}${flashcardsPath(activeSub.id)}`,
  })

  const [modalOpen, setModalOpen] = useState(false)
  const [modalCards, setModalCards] = useState([])
  const [modalSource, setModalSource] = useState(null)
  const [resetModalOpen, setResetModalOpen] = useState(false)

  const hasProgress = stats.gotIt > 0 || stats.partial > 0 || stats.missed > 0

  // Whether any visible section is premium-locked (for contextual upgrade note)
  const hasPremiumLocked = !hasAccess && !hasAnatomyAccess &&
    visibleSubsections.some(s => !FREE_SECTIONS.has(s.id) && !ANATOMY_SECTIONS.has(s.id))

  const handleStudy = (cards, source) => {
    setModalCards(cards)
    setModalSource({ ...source, subspecialtyId: activeSub.id })
    setModalOpen(true)
  }

  const handleResetDeck = () => {
    resetDeck(accessibleCards.map(c => c.id))
    setResetModalOpen(false)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Navbar />

      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '24px 24px 32px' }}>
        <ExpiringSoonBanner />

        <Breadcrumbs items={[
          { name: 'Flashcards', path: FLASHCARDS_PATH },
          { name: copy.name, path: flashcardsPath(activeSub.id) },
        ]} />

        {/* Subspecialty tabs */}
        <div style={{ overflowX: 'auto', paddingBottom: '4px', marginBottom: '32px' }}>
          <div style={{ display: 'flex', gap: '8px', width: 'max-content' }}>
            {SUBSPECIALTIES.map(sub => (
              <SubspecialtyTab
                key={sub.id}
                sub={sub}
                isActive={sub.id === activeSub.id}
              />
            ))}
          </div>
        </div>

        {/* Subspecialty header */}
        <div style={{
          display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
          marginBottom: '24px', flexWrap: 'wrap', gap: '16px',
        }}>
          <div style={{ flex: '1 1 420px', minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <Icon name={activeSub.icon} size={32} color={activeSub.color} />
              <h1 style={{
                fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 4vw, 30px)',
                fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em',
              }}>
                {copy.name} Flashcards
              </h1>
            </div>
            {hasAccess ? (
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.5', margin: '0 0 10px' }}>
                High-yield {copy.name} flashcards for the ABR Core Exam and Royal College (FRCPC) boards.
              </p>
            ) : (
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6', margin: '0 0 10px', maxWidth: '640px' }}>
                {copy.intro} Most cards come with a high-yield pearl and a Radiopaedia link, for the ABR Core Exam and Royal College (FRCPC) boards.
              </p>
            )}
            <div style={{ display: 'flex', gap: '12px', fontSize: '13px', flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--text-muted)' }}>
                {accessibleCards.length} card{accessibleCards.length !== 1 ? 's' : ''}
                {hasPremiumLocked && (
                  <span style={{ color: 'var(--text-muted)', opacity: 0.6 }}>
                    {' '}· {visibleCards.length} total
                  </span>
                )}
              </span>
              <span style={{ color: 'var(--accent-emerald)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Icon name="check" />{stats.gotIt} got it</span>
              <span style={{ color: 'var(--accent-amber)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Icon name="half-circle" />{stats.partial} partial</span>
              <span style={{ color: 'var(--accent-rose)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}><Icon name="x" />{stats.missed} missed</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexShrink: 0 }}>
            {isAuthenticated && hasProgress && (
              <button
                onClick={() => setResetModalOpen(true)}
                style={{
                  padding: '12px 16px', borderRadius: 'var(--radius-md)',
                  background: 'transparent', border: '1px solid var(--border-default)',
                  color: 'var(--text-muted)', fontSize: '14px', fontWeight: '500',
                  cursor: 'pointer', fontFamily: 'var(--font-body)',
                  transition: 'all var(--transition)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--accent-rose)'
                  e.currentTarget.style.color = 'var(--accent-rose)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border-default)'
                  e.currentTarget.style.color = 'var(--text-muted)'
                }}
              >
                ↺ Reset Progress
              </button>
            )}

            {accessibleCards.length > 0 && (
              <button
                onClick={() => handleStudy(accessibleCards, { type: 'subspecialty', id: activeSub.id, label: activeSub.label })}
                style={{
                  padding: '12px 24px', borderRadius: 'var(--radius-md)',
                  background: activeSub.color, border: 'none',
                  color: '#fff', fontSize: '15px', fontWeight: '700',
                  cursor: 'pointer', fontFamily: 'var(--font-display)',
                }}
              >
                Study All {accessibleCards.length} Cards →
              </button>
            )}
          </div>
        </div>

        {/* Whole subspecialty progress bar */}
        <div style={{ marginBottom: '24px' }}>
          <TriProgressBar gotIt={stats.gotIt} partial={stats.partial} missed={stats.missed} total={accessibleCards.length || visibleCards.length} />
        </div>

        {/* Combined premium / sign-in prompt */}
        {hasPremiumLocked && (
          <PreviewBar
            theme="blue"
            headline="One free section per subspecialty."
            description={`Subscribe to unlock ${getPremiumCardCount()}+ cards across all 12 subspecialties.`}
            showSignIn={!isAuthenticated}
            style={{ marginBottom: '24px' }}
          />
        )}

        {/* Study Coach teaser — free signed-in users never see the Dashboard
            (it's Premium), so this is where they learn the coach exists. */}
        {isAuthenticated && !hasAccess && <CoachTeaser />}

        {/* Subsections */}
        <h2 style={{
          fontSize: '12px', fontWeight: '600', letterSpacing: '0.06em',
          textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px',
          fontFamily: 'var(--font-body)',
        }}>
          {copy.name} sections
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {visibleSubsections.map(section => (
            <SubsectionRow
              key={section.id}
              section={section}
              subspecialtyId={activeSub.id}
              subspecialtyColor={activeSub.color}
              onStudy={handleStudy}
              hasAccess={hasAccess}
              hasAnatomyAccess={hasAnatomyAccess}
              showSampleQuestions={!hasAccess}
            />
          ))}
        </div>

        {!isAuthenticated && freeSection && (
          <SampleCards
            key={activeSub.id}
            cards={getCardsBySubsection(freeSection.id)}
            sectionLabel={freeSection.label}
            subspecialtyLabel={copy.name}
            color={activeSub.color}
          />
        )}

        <RelatedStudyLinks subspecialtyId={activeSub.id} current="flashcards" />
      </div>

      <StartStudyModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        cards={modalCards}
        source={modalSource}
      />

      <Modal isOpen={resetModalOpen} onClose={() => setResetModalOpen(false)} title="Reset Progress">
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6', marginBottom: '16px' }}>
          This will reset all cards in <strong style={{ color: 'var(--text-primary)' }}>{activeSub.label}</strong> back to <strong style={{ color: 'var(--text-primary)' }}>Unseen</strong>.
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '24px' }}>
          All Got It, Partial and Missed ratings will be cleared, along with the Study Coach's schedule for these cards. This cannot be undone.
        </p>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Button variant="secondary" onClick={() => setResetModalOpen(false)} fullWidth>Cancel</Button>
          <Button variant="danger" onClick={handleResetDeck} fullWidth>Reset</Button>
        </div>
      </Modal>
    </div>
  )
}
