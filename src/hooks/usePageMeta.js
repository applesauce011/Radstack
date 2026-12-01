import { useEffect } from 'react'

// keywords/twitterTitle/twitterDescription are optional — pages that don't
// pass them leave index.html's site-wide (resident-focused) values alone,
// so this extension is additive-only for every existing caller.
export function usePageMeta({ title, description, canonical, keywords, twitterTitle, twitterDescription }) {
  useEffect(() => {
    if (title) document.title = title

    const descEl = document.querySelector('meta[name="description"]')
    if (description && descEl) descEl.setAttribute('content', description)

    const ogTitle = document.querySelector('meta[property="og:title"]')
    if (title && ogTitle) ogTitle.setAttribute('content', title)

    const ogDesc = document.querySelector('meta[property="og:description"]')
    if (description && ogDesc) ogDesc.setAttribute('content', description)

    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (canonical && ogUrl) ogUrl.setAttribute('content', canonical)

    const canonicalEl = document.querySelector('link[rel="canonical"]')
    if (canonical && canonicalEl) canonicalEl.setAttribute('href', canonical)

    const keywordsEl = document.querySelector('meta[name="keywords"]')
    if (keywords && keywordsEl) keywordsEl.setAttribute('content', keywords)

    const twitterTitleEl = document.querySelector('meta[name="twitter:title"]')
    if (twitterTitleEl) twitterTitleEl.setAttribute('content', twitterTitle || title || twitterTitleEl.getAttribute('content'))

    const twitterDescEl = document.querySelector('meta[name="twitter:description"]')
    if (twitterDescEl) twitterDescEl.setAttribute('content', twitterDescription || description || twitterDescEl.getAttribute('content'))
  }, [title, description, canonical, keywords, twitterTitle, twitterDescription])
}
