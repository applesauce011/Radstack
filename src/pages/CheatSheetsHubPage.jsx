import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CHEAT_SHEETS, isCheatSheetFree } from '../data/cheatSheets'
import { SUBSPECIALTY_COPY } from '../data/subspecialtyCopy'
import { SITE_ORIGIN, CHEAT_SHEETS_PATH, FLASHCARDS_PATH, DIFFERENTIALS_PATH, cheatSheetPath } from '../data/routes'
import { loadSheetSummary } from '../utils/sheetLoader'
import { stripEmoji } from '../icons/icons'
import { Navbar } from '../components/layout/Navbar'
import { ExpiringSoonBanner } from '../components/paywall/ExpiringSoonBanner'
import { Breadcrumbs } from '../components/seo/Breadcrumbs'
import { LinkButton } from '../components/ui/LinkButton'
import { Icon } from '../components/ui/Icon'
import { usePageMeta } from '../hooks/usePageMeta'
import { useSubscriptionStore } from '../store/subscriptionStore'

// ============================================================
// /cheat-sheets — the cheat sheets hub
//
// Lists every subspecialty sheet, linking to each sheet page. Each tile
// shows the top of one text topic from the sheet (public/sheets/thumbs/,
// made by scripts/build-sheet-thumbnails.mjs); its alt text names the first
// topics (card titles from public/sheets/summary.json), and the topic list
// is shown instead if the image can't load. Sheets that aren't written
// yet are shown as "coming soon" without a link.
// ============================================================

const headingStyle = {
  fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: '800',
  color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '8px',
}
const textStyle = { fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }
const inlineLink = { color: 'var(--accent-cyan)', textDecoration: 'none', fontWeight: '600' }

const TOPIC_PREVIEW_COUNT = 4
// Preview images are 2:1 (see ASPECT in scripts/build-sheet-thumbnails.mjs).
const THUMB_WIDTH = 576
const THUMB_HEIGHT = 288
const thumbPath = id => `/sheets/thumbs/${id}.jpg`

function SheetCard({ sheet, summary, showAccessLabel }) {
  const name = SUBSPECIALTY_COPY[sheet.id]?.name || sheet.label
  const cardTitles = summary
    ? summary.sections.flatMap(s => s.cards).map(stripEmoji).filter(Boolean)
    : []
  const free = isCheatSheetFree(sheet.id)
  const [thumbFailed, setThumbFailed] = useState(false)
  const topicPreview = cardTitles.slice(0, TOPIC_PREVIEW_COUNT).join(', ')

  return (
    <LinkButton
      to={cheatSheetPath(sheet.id)}
      style={{
        textAlign: 'left', textDecoration: 'none', display: 'block',
        padding: '18px 20px', borderRadius: 'var(--radius-lg)',
        background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
        fontFamily: 'var(--font-body)', height: '100%',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
        <Icon name={sheet.icon} size={22} color={sheet.color} />
        <h2 style={{
          fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: '800',
          color: 'var(--text-primary)', letterSpacing: '-0.01em', margin: 0,
        }}>
          {name}
        </h2>
      </div>
      <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginBottom: '8px' }}>
        {cardTitles.length > 0 && <>{cardTitles.length} topics</>}
        {/* Subscribers already have every sheet: no Free / Free preview label */}
        {showAccessLabel && (
          <>
            {cardTitles.length > 0 && ' · '}
            <span style={{ color: free ? 'var(--accent-emerald)' : 'var(--text-muted)' }}>
              {free ? 'Free' : 'Free preview'}
            </span>
          </>
        )}
      </div>
      {!thumbFailed ? (
        <div style={{ position: 'relative' }}>
          <img
            src={thumbPath(sheet.id)}
            width={THUMB_WIDTH}
            height={THUMB_HEIGHT}
            loading="lazy"
            decoding="async"
            alt={`${name} cheat sheet preview${topicPreview ? `: ${topicPreview}` : ''}`}
            onError={() => setThumbFailed(true)}
            style={{
              display: 'block', width: '100%', height: 'auto', aspectRatio: `${THUMB_WIDTH} / ${THUMB_HEIGHT}`,
              objectFit: 'cover', objectPosition: 'top', borderRadius: '10px',
              border: '1px solid var(--border-subtle)', background: 'var(--bg-elevated)',
            }}
          />
          {/* The slice ends mid-line: fade it out instead of a hard cut. */}
          <div aria-hidden="true" style={{
            position: 'absolute', left: 0, right: 0, bottom: 0, height: '45%',
            borderRadius: '0 0 10px 10px', pointerEvents: 'none',
            background: 'linear-gradient(to bottom, transparent, var(--bg-card))',
          }} />
        </div>
      ) : cardTitles.length > 0 && (
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5', margin: 0 }}>
          {cardTitles.slice(0, TOPIC_PREVIEW_COUNT).join(' · ')}
          {cardTitles.length > TOPIC_PREVIEW_COUNT ? ' · and more' : ''}
        </p>
      )}
    </LinkButton>
  )
}

function ComingSoonCard({ sheet }) {
  const name = SUBSPECIALTY_COPY[sheet.id]?.name || sheet.label
  return (
    <div style={{
      padding: '14px 20px', borderRadius: 'var(--radius-lg)',
      border: '1px dashed var(--border-subtle)', opacity: 0.6,
      display: 'flex', alignItems: 'center', gap: '10px',
    }}>
      <Icon name={sheet.icon} size={18} color={sheet.color} />
      <span style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: '600' }}>{name}</span>
      <span style={{ marginLeft: 'auto', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '700' }}>
        Coming soon
      </span>
    </div>
  )
}

export function CheatSheetsHubPage() {
  const [summary, setSummary] = useState(null)
  const { hasAccess } = useSubscriptionStore()

  useEffect(() => {
    let cancelled = false
    loadSheetSummary()
      .then(s => { if (!cancelled) setSummary(s) })
      .catch(() => { if (!cancelled) setSummary({}) })
    return () => { cancelled = true }
  }, [])

  usePageMeta({
    title: 'Radiology Cheat Sheets for the ABR Core Exam & FRCPC | RadiologyStack',
    description: 'High-yield radiology cheat sheets for the ABR Core Exam and FRCPC: nuclear medicine, MSK, chest, abdominal, GU, pediatric and IR facts on one page each, with quiz mode for daily review.',
    canonical: `${SITE_ORIGIN}${CHEAT_SHEETS_PATH}`,
  })

  const available = CHEAT_SHEETS.filter(s => s.file)
  const comingSoon = CHEAT_SHEETS.filter(s => !s.file)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Navbar />
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '24px 24px 48px' }}>
        <ExpiringSoonBanner />
        <Breadcrumbs items={[{ name: 'Cheat Sheets', path: CHEAT_SHEETS_PATH }]} />

        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 4.5vw, 36px)',
          fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '10px',
        }}>
          Radiology Cheat Sheets for the Core Exam
        </h1>
        <p style={{ ...textStyle, fontSize: '15px', maxWidth: '680px', marginBottom: '28px' }}>
          One-page, high-yield review sheets for the ABR Core Exam and the Royal College (FRCPC) exam:
          the facts, numbers and buzzwords for each subspecialty in one place.
          {!hasAccess && ' The Nuclear Medicine sheet is free, and every other sheet has a free preview.'}
        </p>

        <div style={{
          display: 'grid', gap: '12px', marginBottom: '16px',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        }}>
          {available.map(sheet => (
            <SheetCard key={sheet.id} sheet={sheet} summary={summary?.[sheet.file]} showAccessLabel={!hasAccess} />
          ))}
        </div>

        {comingSoon.length > 0 && (
          <div style={{
            display: 'grid', gap: '8px', marginBottom: '44px',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          }}>
            {comingSoon.map(sheet => <ComingSoonCard key={sheet.id} sheet={sheet} />)}
          </div>
        )}

        <section style={{ marginBottom: '36px', maxWidth: '720px' }}>
          <h2 style={headingStyle}>How to use them</h2>
          <ul style={{ ...textStyle, margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <li>Read a sheet in a few minutes: buzzwords, numbers and next steps are color-coded so they stand out.</li>
            <li>Turn on quiz mode to hide the answers, then tap each one to check yourself.</li>
            <li>Use the star filter to show only the must-know lines the night before.</li>
            <li>Search across every sheet at once, for example "Colles", "HIDA" or "endoleak".</li>
          </ul>
        </section>

        <section style={{ maxWidth: '720px' }}>
          <h2 style={headingStyle}>More ways to study</h2>
          <p style={{ ...textStyle, margin: 0 }}>
            Go deeper with the{' '}
            <Link to={FLASHCARDS_PATH} style={inlineLink}>radiology flashcards</Link>{' '}
            for each subspecialty, or practice building differentials with{' '}
            <Link to={DIFFERENTIALS_PATH} style={inlineLink}>differential diagnosis practice questions</Link>.
          </p>
        </section>
      </div>
    </div>
  )
}
