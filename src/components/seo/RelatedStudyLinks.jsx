import React from 'react'
import { LinkButton } from '../ui/LinkButton'
import { Icon } from '../ui/Icon'
import { getCheatSheet, isCheatSheetFree } from '../../data/cheatSheets'
import { SUBSPECIALTY_COPY } from '../../data/subspecialtyCopy'
import { FLASHCARDS_PATH, CHEAT_SHEETS_PATH, DIFFERENTIALS_PATH, flashcardsPath, cheatSheetPath } from '../../data/routes'

// ============================================================
// RelatedStudyLinks
//
// "Keep studying" links at the bottom of a subspecialty page: the same
// subspecialty's flashcards / cheat sheet, the differentials practice,
// and the hub. Cross-links like these are how Google learns the
// flashcard, cheat sheet and differentials pages belong together.
//
// current: 'flashcards' | 'cheat-sheet' (which page we're on)
// ============================================================

function RelatedLink({ to, icon, color, title, detail }) {
  return (
    <LinkButton
      to={to}
      style={{
        flex: '1 1 220px', textAlign: 'left', textDecoration: 'none',
        display: 'flex', alignItems: 'flex-start', gap: '12px',
        padding: '14px 16px', borderRadius: 'var(--radius-md)',
        background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)',
        fontFamily: 'var(--font-body)',
      }}
    >
      <Icon name={icon} size={20} color={color} style={{ marginTop: '1px', flexShrink: 0 }} />
      <span>
        <span style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '2px' }}>
          {title}
        </span>
        <span style={{ display: 'block', fontSize: '12.5px', color: 'var(--text-muted)', lineHeight: '1.45' }}>
          {detail}
        </span>
      </span>
    </LinkButton>
  )
}

export function RelatedStudyLinks({ subspecialtyId, current }) {
  const name = SUBSPECIALTY_COPY[subspecialtyId]?.name || ''
  const sheet = getCheatSheet(subspecialtyId)
  const hasSheet = !!sheet?.file

  const links = []
  if (current !== 'flashcards') {
    links.push({
      to: flashcardsPath(subspecialtyId), icon: 'cards', color: 'var(--accent-cyan)',
      title: `${name} flashcards`,
      detail: 'Spaced-repetition cards with a free section to start.',
    })
  }
  if (current !== 'cheat-sheet' && hasSheet) {
    links.push({
      to: cheatSheetPath(subspecialtyId), icon: 'clipboard', color: 'var(--accent-amber)',
      title: `${name} cheat sheet`,
      detail: isCheatSheetFree(subspecialtyId) ? 'The whole sheet is free.' : 'One-page daily review. First section free.',
    })
  }
  links.push({
    to: DIFFERENTIALS_PATH, icon: 'bolt', color: '#8B5CF6',
    title: 'Differential diagnosis practice',
    detail: 'Rapid-fire differentials across every subspecialty.',
  })
  links.push(current === 'flashcards'
    ? { to: FLASHCARDS_PATH, icon: 'folders', color: 'var(--text-secondary)', title: 'All radiology flashcards', detail: 'Browse all 12 subspecialties.' }
    : { to: CHEAT_SHEETS_PATH, icon: 'folders', color: 'var(--text-secondary)', title: 'All cheat sheets', detail: 'Browse every subspecialty sheet.' })

  return (
    <section style={{ marginTop: '40px' }}>
      <h2 style={{
        fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: '800',
        color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '12px',
      }}>
        Keep studying
      </h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {links.map(l => <RelatedLink key={l.to} {...l} />)}
      </div>
    </section>
  )
}
