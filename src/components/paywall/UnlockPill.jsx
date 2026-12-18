import React from 'react'
import { LinkButton } from '../ui/LinkButton'
import { Icon } from '../ui/Icon'

// The small, quiet "Unlock" pill used on locked flashcard sections and
// locked cheat sheet sections. Kept deliberately low-key so a visitor
// landing from search sees the content first, not a wall.
export function UnlockPill({ style }) {
  return (
    <LinkButton
      to="/pricing"
      style={{
        fontSize: '12px', fontWeight: '600', letterSpacing: '0.04em',
        color: 'var(--accent-cyan)',
        background: 'rgba(34,211,238,0.08)', border: '1px solid rgba(34,211,238,0.25)',
        borderRadius: '999px', padding: '6px 14px', whiteSpace: 'nowrap',
        cursor: 'pointer', fontFamily: 'var(--font-body)', textDecoration: 'none',
        ...style,
      }}
    >
      <Icon name="lock" style={{ marginRight: '5px' }} />Unlock
    </LinkButton>
  )
}
