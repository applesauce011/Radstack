import React from 'react'
import { Link } from 'react-router-dom'

// A link that looks like one of our buttons. Use it for anything that only
// takes the visitor to another public page.
//
// Search engines follow <a href> but never click a <button>, so a page that is
// only reachable through onClick={() => navigate(...)} looks unlinked to them.
// <Link> still does in-app navigation on a normal click (no page reload), and
// adds open-in-new-tab.
//
// The defaults below copy what browsers give a <button>, so swapping one for
// the other doesn't change how it looks. Keep using a real <button> for actions
// (checkout, study, sign out) and anything that must run code first.
const BUTTON_DEFAULTS = {
  display: 'inline-block',
  textAlign: 'center',
  fontSize: '13.3333px',
  fontWeight: '400',
  lineHeight: 'normal',
  letterSpacing: 'normal',
  cursor: 'pointer',
  userSelect: 'none',
  WebkitUserSelect: 'none',
}

export function LinkButton({ to, style, children, ...props }) {
  return (
    <Link to={to} style={{ ...BUTTON_DEFAULTS, ...style }} {...props}>
      {children}
    </Link>
  )
}
