import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { JsonLd } from './JsonLd'
import { SITE_ORIGIN } from '../../data/routes'

// ============================================================
// Breadcrumbs
//
// A small "Home › Flashcards › Neuroradiology" trail plus the matching
// BreadcrumbList structured data. Google uses both to understand how the
// site's pages fit together (and may show the trail in search results).
//
// items: [{ name, path }] from the top level down; the last item is the
// current page and isn't a link.
// ============================================================

export function Breadcrumbs({ items, style }) {
  const all = [{ name: 'Home', path: '/' }, ...items]
  const key = all.map(i => `${i.name}|${i.path}`).join('>')

  // JsonLd re-injects whenever `data` changes identity, so build it once
  // per distinct trail rather than on every render.
  const data = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_ORIGIN}${item.path}`,
    })),
  }), [key]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <JsonLd data={data} />
      <nav aria-label="Breadcrumb" style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px', ...style }}>
        <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {all.map((item, i) => {
            const isLast = i === all.length - 1
            return (
              <li key={item.path} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                {isLast ? (
                  <span aria-current="page" style={{ color: 'var(--text-secondary)' }}>{item.name}</span>
                ) : (
                  <>
                    <Link to={item.path} style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>{item.name}</Link>
                    <span aria-hidden="true" style={{ opacity: 0.6 }}>›</span>
                  </>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
