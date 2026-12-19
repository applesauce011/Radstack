import React from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { LAST_UPDATED, SUBSPECIALTY_CONFIG } from '../../data/config'
import { CHEAT_SHEETS } from '../../data/cheatSheets'
import { subspecialtyShortName } from '../../data/subspecialtyCopy'
import { FLASHCARDS_PATH, CHEAT_SHEETS_PATH, DIFFERENTIALS_PATH, flashcardsPath, cheatSheetPath } from '../../data/routes'
import { LinkButton } from '../ui/LinkButton'

// Links to every public study page, on every resident page. Besides
// helping visitors, this is the clearest signal Google gets about which
// pages matter most on the site (and which to show under a search result).
// Kept as compact rows ("Flashcards  Neuroradiology · Chest · …") so the
// footer stays short on phones.
const linkStyle = { fontSize: '12px', color: 'var(--text-muted)', textDecoration: 'none' }
const headLinkStyle = { ...linkStyle, color: 'var(--text-secondary)', fontWeight: '600', marginRight: '8px' }

function FooterRow({ title, to, links }) {
  return (
    <div style={{ fontSize: '12px', lineHeight: '1.9', color: 'var(--text-muted)' }}>
      {to
        ? <Link to={to} style={headLinkStyle}>{title}</Link>
        : <span style={headLinkStyle}>{title}</span>}
      {links.map((l, i) => (
        <React.Fragment key={l.to}>
          {i > 0 && ' · '}
          <Link to={l.to} style={linkStyle}>{l.label}</Link>
        </React.Fragment>
      ))}
    </div>
  )
}

function StudyLinks() {
  return (
    <nav aria-label="Study pages" style={{
      display: 'flex', flexDirection: 'column', gap: '4px',
      paddingBottom: '16px', marginBottom: '20px', borderBottom: '1px solid var(--border-subtle)',
    }}>
      <FooterRow
        title="Flashcards"
        to={FLASHCARDS_PATH}
        links={SUBSPECIALTY_CONFIG.map(s => ({ to: flashcardsPath(s.id), label: subspecialtyShortName(s.id, s.label) }))}
      />
      <FooterRow
        title="Cheat sheets"
        to={CHEAT_SHEETS_PATH}
        links={CHEAT_SHEETS.filter(s => s.file).map(s => ({ to: cheatSheetPath(s.id), label: subspecialtyShortName(s.id, s.label) }))}
      />
      <FooterRow
        title="More"
        links={[
          { to: DIFFERENTIALS_PATH, label: 'Differentials' },
          { to: '/pricing', label: 'Pricing' },
        ]}
      />
    </nav>
  )
}

export function Footer() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isMedStudent = pathname.startsWith('/medstudents')

  return (
    <footer style={{
      borderTop: '1px solid var(--border-subtle)',
      padding: '24px',
      background: 'var(--bg-primary)',
    }}>
      {!isMedStudent && <StudyLinks />}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
      }}>
      <div>
        <p style={{ margin: '0 0 2px', fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
          {isMedStudent
            ? 'RadiologyStack for Med Students · Not for clinical use'
            : 'RadiologyStack · Built for radiology residents · Not for clinical use'}
        </p>
        {!isMedStudent && (
          <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-muted)', lineHeight: '1.5', opacity: 0.7 }}>
            Cards continuously updated to reflect current literature · Last updated: {LAST_UPDATED}
          </p>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
        {/* Real <a href>, not a button: this toggle is the resident<->med-student
            cross-link shown on every page, so it's one of the main crawl paths
            search engines use to discover and credit /medstudents. */}
        <a
          href={isMedStudent ? '/' : '/medstudents'}
          onClick={(e) => { e.preventDefault(); navigate(isMedStudent ? '/' : '/medstudents') }}
          style={{
            background: 'none', border: 'none', padding: 0, cursor: 'pointer',
            fontSize: '12px', color: 'var(--text-muted)', textDecoration: 'none',
          }}
        >
          {isMedStudent ? 'For residents' : 'For med students'}
        </a>
        {isMedStudent && (
          <LinkButton
            to="/medstudents/pricing"
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontSize: '12px', color: 'var(--text-muted)' }}
          >
            Pricing
          </LinkButton>
        )}
        <LinkButton
          to="/terms"
          style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontSize: '12px', color: 'var(--text-muted)' }}
        >
          Terms of Service
        </LinkButton>
        <LinkButton
          to="/privacy"
          style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontSize: '12px', color: 'var(--text-muted)' }}
        >
          Privacy Policy
        </LinkButton>
        <a
          href="mailto:team@radiologystack.com"
          style={{ fontSize: '12px', color: 'var(--text-muted)', textDecoration: 'none' }}
        >
          team@radiologystack.com
        </a>
      </div>
      </div>
    </footer>
  )
}
