import React from 'react'
import { Link } from 'react-router-dom'
import { SUBSPECIALTIES, ANATOMY_SECTIONS, getPremiumCardCount, getAccessibleCardsBySubspecialty } from '../data/index'
import { subspecialtyShortName } from '../data/subspecialtyCopy'
import { SITE_ORIGIN, FLASHCARDS_PATH, CHEAT_SHEETS_PATH, DIFFERENTIALS_PATH, flashcardsPath } from '../data/routes'
import { useAuthStore } from '../store/authStore'
import { useSubscriptionStore } from '../store/subscriptionStore'
import { useProgressStore } from '../store/progressStore'
import { Navbar } from '../components/layout/Navbar'
import { ExpiringSoonBanner } from '../components/paywall/ExpiringSoonBanner'
import { Breadcrumbs } from '../components/seo/Breadcrumbs'
import { LinkButton } from '../components/ui/LinkButton'
import { Icon } from '../components/ui/Icon'
import { usePageMeta } from '../hooks/usePageMeta'

// ============================================================
// /flashcards — the flashcards hub
//
// One page that lists every subspecialty as an icon tile with its card
// count, linking to each subspecialty page. It's the page meant to
// rank for "radiology flashcards"; the subspecialty pages target
// "<subspecialty> flashcards".
// ============================================================

const headingStyle = {
  fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: '800',
  color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '8px',
}
const textStyle = { fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }
const inlineLink = { color: 'var(--accent-cyan)', textDecoration: 'none', fontWeight: '600' }

function publicSections(sub) {
  return sub.subsections.filter(s => !ANATOMY_SECTIONS.has(s.id) && s.cards.length > 0)
}

// Ring around a subspecialty icon for signed-in users: green got it,
// orange partial, red missed, the same colours as the section bars.
// With no ratings yet it is just the empty grey track.
const RING_R = 23
const RING_C = 2 * Math.PI * RING_R

function ProgressRing({ stats }) {
  const parts = [
    [stats.gotIt, 'var(--accent-emerald)'],
    [stats.partial, 'var(--accent-amber)'],
    [stats.missed, 'var(--accent-rose)'],
  ]
  let offset = 0
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true"
      style={{ position: 'absolute', inset: '-4px', transform: 'rotate(-90deg)' }}>
      <circle cx="26" cy="26" r={RING_R} fill="none" strokeWidth="3" style={{ stroke: 'rgba(255,255,255,0.08)' }} />
      {parts.map(([n, color]) => {
        if (!n || !stats.total) return null
        const len = (n / stats.total) * RING_C
        const seg = (
          <circle key={color} cx="26" cy="26" r={RING_R} fill="none" strokeWidth="3"
            strokeDasharray={`${len} ${RING_C - len}`} strokeDashoffset={-offset}
            style={{ stroke: color }} />
        )
        offset += len
        return seg
      })}
    </svg>
  )
}

function SubspecialtyCard({ sub, stats }) {
  const cardCount = publicSections(sub).reduce((n, s) => n + s.cards.length, 0)
  const pct = stats?.total ? Math.round((stats.gotIt / stats.total) * 100) : 0

  return (
    <LinkButton
      to={flashcardsPath(sub.id)}
      style={{
        textAlign: 'left', textDecoration: 'none',
        display: 'flex', flexDirection: 'column', gap: '10px',
        padding: '16px 14px', borderRadius: 'var(--radius-lg)',
        background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
        fontFamily: 'var(--font-body)', height: '100%',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div
          title={stats ? `${stats.gotIt} got it · ${stats.partial} partial · ${stats.missed} missed` : undefined}
          style={{
            position: 'relative', width: '44px', height: '44px', borderRadius: '50%',
            display: 'grid', placeItems: 'center', background: sub.colorDim, flexShrink: 0,
          }}
        >
          <Icon name={sub.icon} size={24} color={sub.color} />
          {stats && <ProgressRing stats={stats} />}
        </div>
        {/* Signed-in users always see their %, even at 0 */}
        {stats && <span style={{ fontSize: '13px', fontWeight: '700', color: sub.color }}>{pct}%</span>}
      </div>
      <div>
        <h2 style={{
          fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: '600',
          color: 'var(--text-primary)', margin: '0 0 2px', lineHeight: '1.3',
        }}>
          {subspecialtyShortName(sub.id, sub.label)}
        </h2>
        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{cardCount} cards</div>
      </div>
    </LinkButton>
  )
}

export function FlashcardsHubPage() {
  const { isAuthenticated } = useAuthStore()
  const { hasAccess, hasAnatomyAccess } = useSubscriptionStore()
  const { getStatsForCards } = useProgressStore()
  const total = getPremiumCardCount()

  usePageMeta({
    title: 'Radiology Flashcards for the ABR Core Exam & FRCPC | RadiologyStack',
    description: `${total}+ high-yield radiology flashcards across 12 subspecialties for the ABR Core Exam and FRCPC: neuro, chest, MSK, abdominal, nuclear medicine, physics and more. Free section in each.`,
    canonical: `${SITE_ORIGIN}${FLASHCARDS_PATH}`,
  })

  // Signed-in users see their progress on every tile (even at 0).
  const statsFor = (sub) => {
    if (!isAuthenticated) return null
    return getStatsForCards(getAccessibleCardsBySubspecialty(sub.id, hasAccess, hasAnatomyAccess))
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Navbar />
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '24px 24px 48px' }}>
        <ExpiringSoonBanner />
        <Breadcrumbs items={[{ name: 'Flashcards', path: FLASHCARDS_PATH }]} />

        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 4.5vw, 36px)',
          fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '10px',
        }}>
          Radiology Flashcards for the Core Exam
        </h1>
        <p style={{ ...textStyle, fontSize: '15px', maxWidth: '680px', marginBottom: '16px' }}>
          {total}+ high-yield radiology flashcards across 12 subspecialties, written for the ABR Core Exam
          and the Royal College (FRCPC) exam.
        </p>

        {!hasAccess && (
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '16px',
            fontSize: '12.5px', color: 'var(--accent-emerald)',
            background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)',
            borderRadius: '999px', padding: '5px 12px',
          }}>
            ● Free section in every subspecialty{!isAuthenticated ? ', no sign-up' : ''}
          </div>
        )}

        <div style={{
          display: 'grid', gap: '10px', marginBottom: '44px',
          gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
        }}>
          {SUBSPECIALTIES.map(sub => (
            <SubspecialtyCard key={sub.id} sub={sub} stats={statsFor(sub)} />
          ))}
        </div>

        <section style={{ marginBottom: '36px', maxWidth: '720px' }}>
          <h2 style={headingStyle}>How it works</h2>
          <ul style={{ ...textStyle, margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <li>Each card asks one exam-style question. Flip it for the answer and, on most cards, a short explanation and a high-yield pearl.</li>
            <li>Rate every card Missed, Partial or Got it, so you can see what you know in each section.</li>
            <li>With a subscription, the Study Coach brings cards back on a spaced-repetition schedule timed to your exam date.</li>
            <li>Most cards link to the matching Radiopaedia article when you want to read more.</li>
          </ul>
        </section>

        <section style={{ maxWidth: '720px' }}>
          <h2 style={headingStyle}>More ways to study</h2>
          <p style={{ ...textStyle, margin: 0 }}>
            Review the high-yield facts on one page with the{' '}
            <Link to={CHEAT_SHEETS_PATH} style={inlineLink}>radiology cheat sheets</Link>,
            or practice building differentials under time pressure with{' '}
            <Link to={DIFFERENTIALS_PATH} style={inlineLink}>differential diagnosis practice questions</Link>.
          </p>
        </section>
      </div>
    </div>
  )
}
