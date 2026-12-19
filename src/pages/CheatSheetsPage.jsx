import React, { useState, useEffect, useRef, useMemo } from 'react'
import { useParams, useNavigate, useSearchParams, useLocation, Navigate } from 'react-router-dom'
import { Navbar } from '../components/layout/Navbar'
import { usePageMeta } from '../hooks/usePageMeta'
import { useAuthStore } from '../store/authStore'
import { useSubscriptionStore } from '../store/subscriptionStore'
import { CHEAT_SHEETS, getCheatSheet, getCheatSheetForDataId, isCheatSheetFree } from '../data/cheatSheets'
import { SUBSPECIALTY_COPY } from '../data/subspecialtyCopy'
import { SITE_ORIGIN, CHEAT_SHEETS_PATH, cheatSheetPath, subspecialtySlug, subspecialtyIdFromParam } from '../data/routes'
import { useCheatSheetViewStore } from '../store/cheatSheetViewStore'
import { loadSheetRuntime, loadSearchIndex } from '../utils/sheetLoader'
import { ExpiringSoonBanner } from '../components/paywall/ExpiringSoonBanner'
import { PreviewBar } from '../components/paywall/PreviewBar'
import { UnlockPill } from '../components/paywall/UnlockPill'
import { Breadcrumbs } from '../components/seo/Breadcrumbs'
import { RelatedStudyLinks } from '../components/seo/RelatedStudyLinks'
import { LinkButton } from '../components/ui/LinkButton'
import { scrollActiveTabIntoView } from '../utils/scrollActiveTab'
import '../styles/cheatSheetTheme.css'
import '../styles/cheatSheetIcons.css'
import { iconizeSheetData, iconizeSheetChrome, prepareSheetContainer, STAR_TOGGLE_LABEL } from '../utils/sheetIcons'
import { stripEmoji } from '../icons/icons'
import { Icon } from '../components/ui/Icon'

// A locked sheet shows its first few topics (cards) in full as a free
// preview; everything after them is listed by title with an Unlock pill.
const PREVIEW_CARD_COUNT = 3

// Split a sheet's sections into the free preview (the first `cardCount`
// cards, keeping their section headers) and the locked rest. A section cut
// part-way appears in both: its first cards shown, the remainder listed.
function splitPreview(sections, cardCount) {
  const shown = []
  const rest = []
  let left = cardCount
  for (const section of sections) {
    if (left >= section.cards.length) {
      shown.push(section)
      left -= section.cards.length
    } else if (left > 0) {
      shown.push({ ...section, cards: section.cards.slice(0, left) })
      rest.push({ ...section, cards: section.cards.slice(left) })
      left = 0
    } else {
      rest.push(section)
    }
  }
  return { shown, rest }
}

// ── Tabs ─────────────────────────────────────────────────────

const tabStyle = (sheet, isActive, isSoon) => ({
  padding: '8px 16px', borderRadius: 'var(--radius-md)',
  border: `1px solid ${isActive ? sheet.color + '50' : 'var(--border-subtle)'}`,
  background: isActive ? sheet.colorDim : 'transparent',
  color: isActive ? sheet.color : (isSoon ? 'var(--text-muted)' : 'var(--text-secondary)'),
  cursor: isSoon ? 'default' : 'pointer', fontSize: '14px', fontWeight: isActive ? '600' : '400',
  fontFamily: 'var(--font-body)', transition: 'all var(--transition)',
  display: 'flex', alignItems: 'center', gap: '6px',
  whiteSpace: 'nowrap', opacity: isSoon ? 0.6 : 1, textDecoration: 'none',
})

// Real sheets are links (so search engines can follow them); "coming
// soon" sheets have no page worth visiting yet, so they stay inert.
function SheetTab({ sheet, isActive, isSoon, isLocked }) {
  const content = (
    <>
      <Icon name={sheet.icon} size={16} />
      <span>{sheet.label}</span>
      {isLocked && <Icon name="lock" size={12} />}
      {isSoon && (
        <span style={{
          fontSize: '9px', fontWeight: '700', letterSpacing: '0.04em', textTransform: 'uppercase',
          color: 'var(--text-muted)', border: '1px solid var(--border-default)',
          borderRadius: '999px', padding: '1px 6px', marginLeft: '2px',
        }}>
          Soon
        </span>
      )}
    </>
  )
  if (isSoon) {
    return <button type="button" disabled aria-current={isActive ? 'page' : undefined} style={tabStyle(sheet, isActive, true)}>{content}</button>
  }
  return (
    <LinkButton to={cheatSheetPath(sheet.id)} aria-current={isActive ? 'page' : undefined} style={tabStyle(sheet, isActive, false)}>
      {content}
    </LinkButton>
  )
}

// ── Locked-sheet preview: what's in the rest of the sheet ─────

function LockedSections({ sections, sheetName }) {
  if (!sections.length) return null
  return (
    <section style={{ marginTop: '28px' }}>
      <h2 style={{
        fontSize: '12px', fontWeight: '600', letterSpacing: '0.06em',
        textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px',
        fontFamily: 'var(--font-body)',
      }}>
        Rest of the {sheetName} cheat sheet
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {sections.map((section, i) => (
          <div key={i} style={{
            padding: '16px 20px', background: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)',
            opacity: 0.85,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)', margin: 0, fontFamily: 'var(--font-body)' }}>
                {stripEmoji(section.title) || 'More topics'}
              </h3>
              <UnlockPill style={{ marginLeft: 'auto', flexShrink: 0 }} />
            </div>
            <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: '1.5', margin: 0 }}>
              {section.cards.map(c => stripEmoji(c.title)).filter(Boolean).join(' · ')}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

// ── Search ───────────────────────────────────────────────────

function highlightedSnippet(text, query) {
  const i = text.toLowerCase().indexOf(query.toLowerCase())
  if (i === -1) return text.slice(0, 120)
  const start = Math.max(0, i - 40)
  const end = Math.min(text.length, i + query.length + 60)
  const prefix = start > 0 ? '…' : ''
  const suffix = end < text.length ? '…' : ''
  return {
    before: prefix + text.slice(start, i),
    match: text.slice(i, i + query.length),
    after: text.slice(i + query.length, end) + suffix,
  }
}

function SearchResultRow({ entry, query, locked, onPick }) {
  const sheet = getCheatSheetForDataId(entry.sheet)
  const snippet = highlightedSnippet(stripEmoji(entry.text), query)
  return (
    <button
      onClick={onPick}
      style={{
        display: 'block', width: '100%', textAlign: 'left', padding: '10px 14px',
        background: 'none', border: 'none', borderBottom: '1px solid var(--border-subtle)',
        cursor: 'pointer', fontFamily: 'var(--font-body)',
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
      onMouseLeave={e => e.currentTarget.style.background = 'none'}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
        {sheet?.icon && <Icon name={sheet.icon} size={13} color={sheet.color} />}
        <span style={{ fontSize: '11px', fontWeight: '600', color: sheet?.color || 'var(--text-secondary)' }}>
          {sheet?.label}
        </span>
        <span style={{ fontSize: '12px', color: 'var(--text-primary)', fontWeight: '600' }}>
          {stripEmoji(entry.cardTitle)}
        </span>
        {locked && <Icon name="lock" size={12} color="var(--text-muted)" />}
      </div>
      {typeof snippet === 'string' ? (
        <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{snippet}</div>
      ) : (
        <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
          {snippet.before}
          <b style={{ color: 'var(--accent-cyan)' }}>{snippet.match}</b>
          {snippet.after}
        </div>
      )}
    </button>
  )
}

function SheetSearchBar({ hasAccess, onNavigate }) {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(null)
  const [open, setOpen] = useState(false)
  const boxRef = useRef(null)

  useEffect(() => {
    loadSearchIndex().then(setIndex).catch(() => setIndex([]))
  }, [])

  useEffect(() => {
    function onDocClick(e) {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  const results = useMemo(() => {
    if (!index || query.trim().length < 2) return []
    const q = query.trim().toLowerCase()
    return index
      .filter(e => e.text.toLowerCase().includes(q) || e.cardTitle.toLowerCase().includes(q))
      .sort((a, b) => b.cardTitle.toLowerCase().includes(q) - a.cardTitle.toLowerCase().includes(q))
      .slice(0, 25)
  }, [index, query])

  function pick(entry) {
    setOpen(false)
    setQuery('')
    const locked = !isCheatSheetFree(entry.sheet) && !hasAccess
    onNavigate(entry.sheet, locked ? null : entry.cardIndex, locked)
  }

  return (
    <div ref={boxRef} style={{ position: 'relative', marginBottom: '20px' }}>
      <input
        value={query}
        onChange={e => { setQuery(e.target.value); setOpen(true) }}
        onFocus={() => setOpen(true)}
        placeholder='Search all cheat sheets (e.g. "Colles", "HIDA", "endoleak")…'
        style={{
          width: '100%', padding: '11px 14px', fontSize: '14px',
          background: 'var(--bg-elevated)', border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-md)', color: 'var(--text-primary)',
          fontFamily: 'var(--font-body)', outline: 'none',
        }}
      />
      {open && query.trim().length >= 2 && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 6px)', left: 0, right: 0,
          maxHeight: '420px', overflowY: 'auto', zIndex: 30,
          background: 'var(--bg-card)', border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)',
        }}>
          {results.length === 0 ? (
            <div style={{ padding: '14px', fontSize: '13px', color: 'var(--text-muted)' }}>
              No matches.
            </div>
          ) : (
            results.map((entry, i) => (
              <SearchResultRow
                key={`${entry.sheet}-${entry.cardIndex}-${i}`}
                entry={entry}
                query={query}
                locked={!isCheatSheetFree(entry.sheet) && !hasAccess}
                onPick={() => pick(entry)}
              />
            ))
          )}
        </div>
      )}
    </div>
  )
}

// ── Sheet rendering helpers ────────────────────────────────────

function setToggle(root, label, on) {
  const btn = Array.from(root.querySelectorAll('.rs-tgl')).find(b => b.textContent.includes(label))
  if (btn && (btn.getAttribute('aria-pressed') === 'true') !== on) btn.click()
}

function jumpToCard(root, idx) {
  setToggle(root, 'Quiz mode', false)
  setToggle(root, STAR_TOGGLE_LABEL, false)
  requestAnimationFrame(() => {
    const card = root.querySelector(`.rs-card[data-card-idx="${idx}"]`)
    if (!card) return
    card.scrollIntoView({ behavior: 'smooth', block: 'center' })
    card.classList.add('cs-search-hit')
    setTimeout(() => card.classList.remove('cs-search-hit'), 2400)
  })
}

// ── Page ─────────────────────────────────────────────────────

// The URL takes the search-friendly slug (/cheat-sheets/nuclear-medicine).
// An old-style id (/cheat-sheets/nucs) is sent to the slug, keeping any
// ?card= jump, and anything unknown goes to the cheat sheets hub.
export function CheatSheetsPage() {
  const { sheetId: param } = useParams()
  const { search } = useLocation()
  const id = subspecialtyIdFromParam(param)
  if (!id || !getCheatSheet(id)) return <Navigate to={CHEAT_SHEETS_PATH} replace />
  if (param !== subspecialtySlug(id)) return <Navigate to={`${cheatSheetPath(id)}${search}`} replace />
  return <CheatSheetPage sheetId={id} />
}

function CheatSheetPage({ sheetId }) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { user, isAuthenticated, isLoading: authLoading } = useAuthStore()
  const { hasAccess, isLoaded: subLoaded } = useSubscriptionStore()
  const { loadForUser: loadCheatSheetViews, recordView } = useCheatSheetViewStore()

  const activeSheet = getCheatSheet(sheetId) || CHEAT_SHEETS[0]
  const sheetName = SUBSPECIALTY_COPY[activeSheet.id]?.name || activeSheet.label
  const isRealSheet = !!activeSheet.file
  const isFree = isCheatSheetFree(activeSheet.id)
  const accessReady = !authLoading && (!isAuthenticated || subLoaded)
  const locked = isRealSheet && !isFree && !hasAccess

  usePageMeta({
    title: `${sheetName} Cheat Sheet: High-Yield Core Exam Review | RadiologyStack`,
    description: isFree
      ? `Free ${sheetName} cheat sheet for the ABR Core Exam and FRCPC: the high-yield facts, numbers and buzzwords on one page, with quiz mode for daily review.`
      : `${sheetName} cheat sheet for the ABR Core Exam and FRCPC: the high-yield facts, numbers and buzzwords on one page, with quiz mode for daily review. Free preview.`,
    canonical: `${SITE_ORIGIN}${cheatSheetPath(activeSheet.id)}`,
    // "Coming soon" sheets have nothing on them yet.
    noindex: !isRealSheet,
  })

  const containerRef = useRef(null)
  const tabsRef = useRef(null)

  // On phones the tab row is wider than the screen: bring this sheet's tab into view.
  useEffect(() => {
    scrollActiveTabIntoView(tabsRef.current)
  }, [activeSheet.id])
  const [renderState, setRenderState] = useState('idle') // idle | loading | ready | error
  const [lockedSections, setLockedSections] = useState([])

  useEffect(() => {
    if (!isRealSheet || !accessReady) return
    let cancelled = false
    setRenderState('loading')
    setLockedSections([])
    Promise.all([loadSheetRuntime(), fetch(`/sheets/data/${activeSheet.file}`).then(r => r.json())])
      .then(([RSheet, data]) => {
        if (cancelled || !containerRef.current) return
        // Locked: render the first few topics in full, list the rest by title.
        const preview = locked ? splitPreview(data.sections, PREVIEW_CARD_COUNT) : null
        const shown = preview ? { ...data, sections: preview.shown } : data
        setLockedSections(preview ? preview.rest : [])
        containerRef.current.setAttribute('data-theme', 'dark')
        prepareSheetContainer(containerRef.current)
        return RSheet.render(containerRef.current, iconizeSheetData(shown), { diagramBase: '/sheets/diagrams/' })
      })
      .then(container => {
        if (cancelled || !container) return
        iconizeSheetChrome(container)
        container.querySelectorAll('.rs-card').forEach((card, i) => card.setAttribute('data-card-idx', String(i)))
        setRenderState('ready')
      })
      .catch(err => {
        console.error('Cheat sheet render failed:', err)
        if (!cancelled) setRenderState('error')
      })
    return () => { cancelled = true }
  }, [activeSheet.id, isRealSheet, accessReady, locked])

  // Jump to a card when ?card= is present and the sheet has finished rendering.
  useEffect(() => {
    if (renderState !== 'ready' || !containerRef.current) return
    const cardParam = searchParams.get('card')
    if (cardParam == null) return
    jumpToCard(containerRef.current, Number(cardParam))
  }, [renderState, searchParams])

  // Loaded lazily here (not from the shared auth listener), same
  // isolation approach as the Differential Sprint progress store.
  useEffect(() => {
    if (user?.id) loadCheatSheetViews(user.id)
  }, [user?.id])

  // Only counts as "reviewed" once the sheet has been open and rendered
  // for a full continuous minute — a quick scan-and-bounce shouldn't
  // register, since the recommendation engine uses this for spaced
  // repetition staleness ("haven't reviewed this in N days"). Switching
  // sheets or navigating away before the minute is up cancels the timer
  // via this effect's cleanup, so there's no partial credit. A locked
  // preview never counts.
  useEffect(() => {
    if (renderState !== 'ready' || !isAuthenticated || locked) return
    const sheetId = activeSheet.id
    const timer = setTimeout(() => recordView(sheetId), 60_000)
    return () => clearTimeout(timer)
  }, [renderState, activeSheet.id, isAuthenticated, locked, recordView])

  // Search results carry the sheet JSON's own id; a locked sheet opens on
  // its preview rather than jumping to a card that isn't shown.
  function handleSearchNavigate(dataId, cardIndex, isLockedResult) {
    const sheet = getCheatSheetForDataId(dataId)
    if (!sheet) return
    navigate(`${cheatSheetPath(sheet.id)}${!isLockedResult && cardIndex != null ? `?card=${cardIndex}` : ''}`)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Navbar />
      <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '24px 24px 32px' }}>
        <ExpiringSoonBanner />

        <Breadcrumbs items={[
          { name: 'Cheat Sheets', path: CHEAT_SHEETS_PATH },
          { name: sheetName, path: cheatSheetPath(activeSheet.id) },
        ]} />

        <div style={{ marginBottom: '16px' }}>
          <h1 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 4vw, 28px)', fontWeight: '800',
            color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '6px',
          }}>
            {sheetName} Cheat Sheet
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.5', margin: 0, maxWidth: '720px' }}>
            The high-yield {sheetName} facts for the ABR Core Exam and FRCPC on one page. Turn on quiz mode to hide the answers for daily review.
          </p>
        </div>

        <SheetSearchBar hasAccess={hasAccess} onNavigate={handleSearchNavigate} />

        <div ref={tabsRef} style={{ overflowX: 'auto', paddingBottom: '4px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', gap: '8px', width: 'max-content' }}>
            {CHEAT_SHEETS.map(sheet => (
              <SheetTab
                key={sheet.id}
                sheet={sheet}
                isActive={sheet.id === activeSheet.id}
                isSoon={!sheet.file}
                isLocked={!!sheet.file && !isCheatSheetFree(sheet.id) && !hasAccess}
              />
            ))}
          </div>
        </div>

        {!isRealSheet && (
          <div style={{
            textAlign: 'center', padding: '80px 24px', color: 'var(--text-secondary)',
          }}>
            <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--accent-cyan)', marginBottom: '8px' }}>
              <Icon name="barrier" style={{ marginRight: '6px' }} />Coming soon
            </div>
            <p style={{ fontSize: '15px' }}>
              The {activeSheet.label} cheat sheet is being built. Check back soon.
            </p>
          </div>
        )}

        {isRealSheet && !accessReady && (
          <div style={{ padding: '80px 0', textAlign: 'center', color: 'var(--text-muted)', fontSize: '14px' }}>
            Loading…
          </div>
        )}

        {isRealSheet && accessReady && (
          <>
            {isFree && !hasAccess && (
              <PreviewBar
                theme="blue"
                headline={`${activeSheet.label} is free.`}
                description="Subscribe to unlock all 12 subspecialties, Differential Sprint and every flashcard."
                showSignIn={!isAuthenticated}
                style={{ marginBottom: '20px' }}
              />
            )}
            {locked && (
              <PreviewBar
                theme="blue"
                headline={`First ${PREVIEW_CARD_COUNT} topics free.`}
                description={`Subscribe to unlock the full ${activeSheet.label} sheet, every other cheat sheet, Differential Sprint and every flashcard.`}
                showSignIn={!isAuthenticated}
                style={{ marginBottom: '20px' }}
              />
            )}
            {renderState === 'error' && (
              <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text-muted)', fontSize: '14px' }}>
                Couldn't load this sheet. Try refreshing the page.
              </div>
            )}
            <div ref={containerRef} />
            {locked && <LockedSections sections={lockedSections} sheetName={sheetName} />}
          </>
        )}

        <div style={{ maxWidth: '960px' }}>
          <RelatedStudyLinks subspecialtyId={activeSheet.id} current="cheat-sheet" />
        </div>
      </div>
    </div>
  )
}
