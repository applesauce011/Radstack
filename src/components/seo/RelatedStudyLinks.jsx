import React from 'react'
import { LinkButton } from '../ui/LinkButton'
import { Icon } from '../ui/Icon'
import { getCheatSheet } from '../../data/cheatSheets'
import { FLASHCARDS_PATH, CHEAT_SHEETS_PATH, DIFFERENTIALS_PATH, flashcardsPath, cheatSheetPath } from '../../data/routes'

// ============================================================
// RelatedStudyLinks
//
// A row of small buttons at the bottom of a subspecialty page: the same
// subspecialty's flashcards / cheat sheet, the differentials practice,
// and the hub. Cross-links like these are how Google learns the
// flashcard, cheat sheet and differentials pages belong together.
//
// current: 'flashcards' | 'cheat-sheet' (which page we're on)
// ============================================================

function RelatedLink({ to, icon, color, label }) {
  return (
    <LinkButton
      to={to}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '8px',
        padding: '9px 14px', borderRadius: '999px', textDecoration: 'none',
        background: 'var(--bg-card)', border: '1px solid var(--border-subtle)',
        color: 'var(--text-primary)', fontSize: '13px', fontWeight: '600',
        fontFamily: 'var(--font-body)', whiteSpace: 'nowrap',
      }}
    >
      <Icon name={icon} size={16} color={color} />
      {label}
    </LinkButton>
  )
}

export function RelatedStudyLinks({ subspecialtyId, current }) {
  const hasSheet = !!getCheatSheet(subspecialtyId)?.file

  const links = []
  if (current !== 'flashcards') {
    links.push({ to: flashcardsPath(subspecialtyId), icon: 'cards', color: 'var(--accent-cyan)', label: 'Flashcards' })
  }
  if (current !== 'cheat-sheet' && hasSheet) {
    links.push({ to: cheatSheetPath(subspecialtyId), icon: 'clipboard', color: 'var(--accent-amber)', label: 'Cheat sheet' })
  }
  links.push({ to: DIFFERENTIALS_PATH, icon: 'bolt', color: '#8B5CF6', label: 'Differentials' })
  links.push(current === 'flashcards'
    ? { to: FLASHCARDS_PATH, icon: 'folders', color: 'var(--text-secondary)', label: 'All flashcards' }
    : { to: CHEAT_SHEETS_PATH, icon: 'folders', color: 'var(--text-secondary)', label: 'All cheat sheets' })

  return (
    <nav aria-label="Keep studying" style={{ marginTop: '28px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
      {links.map(l => <RelatedLink key={l.to} {...l} />)}
    </nav>
  )
}
