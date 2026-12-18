import { useEffect } from 'react'

// ============================================================
// JsonLd
//
// Injects a <script type="application/ld+json"> tag into <head> for the
// lifetime of the mounting component, same DOM-mutation approach usePageMeta
// already uses (there's no react-helmet in this project). Scoped to a single
// tag per mount via a stable data attribute so re-renders replace it in place
// instead of stacking duplicates, and it's removed on unmount so navigating
// away from a med-student page never leaves stale structured data behind for
// the next page that mounts.
//
// Used for page-specific data (breadcrumbs, articles, the homepage's
// SoftwareApplication). index.html's own site-wide JSON-LD (WebSite and
// Organization) is never touched by this.
// ============================================================

let _counter = 0

export function JsonLd({ data }) {
  useEffect(() => {
    if (!data) return
    const id = `jsonld-${++_counter}`
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = id
    script.text = JSON.stringify(data)
    document.head.appendChild(script)
    return () => {
      document.getElementById(id)?.remove()
    }
  }, [data])

  return null
}
