import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { LAST_UPDATED } from '../../data/config'
import { LinkButton } from '../ui/LinkButton'

export function Footer() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isMedStudent = pathname.startsWith('/medstudents')

  return (
    <footer style={{
      borderTop: '1px solid var(--border-subtle)',
      padding: '24px',
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '12px',
      background: 'var(--bg-primary)',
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
    </footer>
  )
}
