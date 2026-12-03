import { useEffect } from 'react'

// keywords/twitterTitle/twitterDescription are optional — pages that don't
// pass them leave index.html's site-wide (resident-focused) values alone,
// so this extension is additive-only for every existing caller.
//
// noindex defaults to false on every call, not just when a private page
// passes it — so client-side navigation from a private page (noindex) to a
// public one always resets the live <meta name="robots"> tag back to
// indexable, instead of leaking the previous page's noindex into the DOM
// a crawler would see on a fresh load of the new URL.
export function usePageMeta({ title, description, canonical, keywords, twitterTitle, twitterDescription, noindex = false }) {
  useEffect(() => {
    if (title) document.title = title

    const robotsEl = document.querySelector('meta[name="robots"]')
    if (robotsEl) robotsEl.setAttribute('content', noindex ? 'noindex, nofollow' : 'index, follow')

    const descEl = document.querySelector('meta[name="description"]')
    if (description && descEl) descEl.setAttribute('content', description)

    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (title && ogTitle) ogTitle.setAttribute('content', title)

    const ogDesc = document.querySelector('meta[property="og:description"]')
    if (description && ogDesc) ogDesc.setAttribute('content', description)

    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (canonical && ogUrl) ogUrl.setAttribute('content', canonical)

    // index.html ships with no canonical <link> at all (removed on purpose —
    // a site-wide hardcoded one told crawlers every route was a duplicate
    // of the homepage), so this creates the element on first use instead of
    // only updating one that's assumed to already exist.
    if (canonical) {
      let canonicalEl = document.querySelector('link[rel="canonical"]')
      if (!canonicalEl) {
        canonicalEl = document.createElement('link')
        canonicalEl.setAttribute('rel', 'canonical')
        document.head.appendChild(canonicalEl)
      }
      canonicalEl.setAttribute('href', canonical)
    }

    const keywordsEl = document.querySelector('meta[name="keywords"]')
    if (keywords && keywordsEl) keywordsEl.setAttribute('content', keywords)

    const twitterTitleEl = document.querySelector('meta[name="twitter:title"]')
    if (twitterTitle && twitterTitleEl) twitterTitleEl.setAttribute('content', twitterTitle)

    const twitterDescEl = document.querySelector('meta[name="twitter:description"]')
    if (twitterDescription && twitterDescEl) twitterDescEl.setAttribute('content', twitterDescription)
  }, [title, description, canonical, keywords, twitterTitle, twitterDescription, noindex])
}
