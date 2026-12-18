import React from 'react'
import { Link } from 'react-router-dom'
import { SUBSPECIALTIES, ANATOMY_SECTIONS, FREE_SECTIONS, getPremiumCardCount, getAccessibleCardsBySubspecialty } from '../data/index'
import { SUBSPECIALTY_COPY } from '../data/subspecialtyCopy'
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

// How many section names each subspecialty card lists (kept short for phones).
const SECTION_PREVIEW_COUNT = 4

// ============================================================
// /flashcards — the flashcards hub
//
// One page that lists every subspecialty with its card count, topics and
// free section, linking to each subspecialty page. It's the page meant to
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

function SubspecialtyCard({ sub, progressPct }) {
  const copy = SUBSPECIALTY_COPY[sub.id] || { name: sub.label }
  const sections = publicSections(sub)
  const cardCount = sections.reduce((n, s) => n + s.cards.length, 0)
  const free = sections.find(s => FREE_SECTIONS.has(s.id))

  return (
    <LinkButton
      to={flashcardsPath(sub.id)}
      style={{
        textAlign: 'left', textDecoration: 'none', display: 'block',
        padding: '18px 20px', borderRadius: 'var(--radius-lg)',
        background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
        fontFamily: 'var(--font-body)', height: '100%',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
        <Icon name={sub.icon} size={22} color={sub.color} />
        <h2 style={{
          fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: '800',
          color: 'var(--text-primary)', letterSpacing: '-0.01em', margin: 0,
        }}>
          {copy.name} flashcards
        </h2>
        {progressPct != null && (
          <span style={{ marginLeft: 'auto', fontSize: '12px', fontWeight: '700', color: sub.color }}>{progressPct}%</span>
        )}
      </div>
      <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginBottom: '8px' }}>
        {cardCount} cards · {sections.length} sections
        {free && <> · <span style={{ color: 'var(--accent-emerald)' }}>Free: {free.label}</span></>}
      </div>
      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5', margin: 0 }}>
        {sections.slice(0, SECTION_PREVIEW_COUNT).map(s => s.label).join(' · ')}
        {sections.length > SECTION_PREVIEW_COUNT ? ' · and more' : ''}
      </p>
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

  // Signed-in users get a quick "% got it" per subspecialty.
  const progressFor = (sub) => {
    if (!isAuthenticated) return null
    const cards = getAccessibleCardsBySubspecialty(sub.id, hasAccess, hasAnatomyAccess)
    const stats = getStatsForCards(cards)
    if (!stats.total || (stats.gotIt + stats.partial + stats.missed) === 0) return null
    return Math.round((stats.gotIt / stats.total) * 100)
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
        <p style={{ ...textStyle, fontSize: '15px', maxWidth: '680px', marginBottom: '28px' }}>
          {total}+ high-yield radiology flashcards across 12 subspecialties, written for the ABR Core Exam
          and the Royal College (FRCPC) exam. Every subspecialty has a free section you can study right now,
          no account needed.
        </p>

        <div style={{
          display: 'grid', gap: '12px', marginBottom: '44px',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        }}>
          {SUBSPECIALTIES.map(sub => (
            <SubspecialtyCard key={sub.id} sub={sub} progressPct={progressFor(sub)} />
          ))}
        </div>

        <section style={{ marginBottom: '36px', maxWidth: '720px' }}>
          <h2 style={headingStyle}>How the flashcards work</h2>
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
