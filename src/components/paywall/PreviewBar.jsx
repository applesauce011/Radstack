import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { trackEvent } from '../../utils/analytics'

// Slim, low-key "you're on the free preview" bar. Sits at the top of a
// page whose free content the visitor can already use (Nuclear Medicine
// cheat sheet, free decks, Sprint/QB setup), so it should label the page
// without pushing that content below the fold. Ad traffic lands straight
// on these pages.
//
// The bold UnlockPrompt card is still the right tool once someone has
// used up the free part (session-complete screens, hard locks).
const THEMES = {
  blue: {
    background: 'rgba(34,211,238,0.05)',
    border: 'rgba(34,211,238,0.18)',
    pillColor: 'var(--accent-cyan)',
    pillBg: 'rgba(34,211,238,0.12)',
    pillBorder: 'rgba(34,211,238,0.30)',
    ctaBorder: 'rgba(34,211,238,0.40)',
  },
  purple: {
    background: 'rgba(139,92,246,0.06)',
    border: 'rgba(139,92,246,0.25)',
    pillColor: '#A78BFA',
    pillBg: 'rgba(139,92,246,0.14)',
    pillBorder: 'rgba(139,92,246,0.35)',
    ctaBorder: 'rgba(139,92,246,0.45)',
  },
  amber: {
    background: 'rgba(245,158,11,0.06)',
    border: 'rgba(245,158,11,0.25)',
    pillColor: 'var(--accent-amber)',
    pillBg: 'rgba(245,158,11,0.14)',
    pillBorder: 'rgba(245,158,11,0.35)',
    ctaBorder: 'rgba(245,158,11,0.45)',
  },
}

export function PreviewBar({
  theme = 'blue',
  label = 'Free preview',
  headline,
  description,
  buttonText = 'View plans →',
  onButtonClick,
  showSignIn = false,
  style: extraStyle,
}) {
  const navigate = useNavigate()
  const t = THEMES[theme] || THEMES.blue

  // Same event the old UnlockPrompt fired here, so existing reporting
  // keeps counting these views; `variant` tells the two apart.
  useEffect(() => {
    trackEvent('unlock_prompt_viewed', { theme, title: label, variant: 'bar' })
  }, [theme, label])

  return (
    <div style={{
      display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px 14px',
      padding: '10px 12px 10px 14px',
      background: t.background, border: `1px solid ${t.border}`,
      borderRadius: 'var(--radius-md)',
      ...extraStyle,
    }}>
      <span style={{
        flex: 'none', fontSize: '11px', fontWeight: '700', letterSpacing: '0.08em',
        textTransform: 'uppercase', padding: '3px 9px', borderRadius: '999px',
        color: t.pillColor, background: t.pillBg, border: `1px solid ${t.pillBorder}`,
      }}>
        {label}
      </span>

      <span style={{
        flex: '1 1 260px', fontSize: '13.5px', lineHeight: '1.45',
        color: 'var(--text-secondary)',
      }}>
        {headline && (
          <strong style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{headline}</strong>
        )}
        {headline && description && ' '}
        {description}
      </span>

      <span style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 'none' }}>
        {showSignIn && (
          <button
            onClick={() => navigate('/login')}
            style={{
              background: 'none', border: 'none', padding: 0, cursor: 'pointer',
              color: 'var(--text-secondary)', fontSize: '13px', fontFamily: 'inherit',
              textDecoration: 'underline', textUnderlineOffset: '2px',
            }}
          >
            Sign in
          </button>
        )}
        <button
          onClick={onButtonClick || (() => navigate('/pricing'))}
          style={{
            padding: '7px 14px', borderRadius: 'var(--radius-sm)', cursor: 'pointer',
            background: 'transparent', border: `1px solid ${t.ctaBorder}`,
            color: t.pillColor, fontSize: '13px', fontWeight: '600',
            fontFamily: 'inherit', whiteSpace: 'nowrap',
          }}
        >
          {buttonText}
        </button>
      </span>
    </div>
  )
}
