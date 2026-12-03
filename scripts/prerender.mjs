// ============================================================
// Build-time prerenderer for the public, sitemap-listed routes.
//
// This app is a plain Vite + React SPA (react-dom/client's createRoot,
// not hydrateRoot — see src/main.jsx), with per-page SEO metadata already
// applied client-side via usePageMeta/JsonLd (src/hooks/usePageMeta.js,
// src/components/seo/JsonLd.jsx). That logic only runs after hydration,
// so crawlers that don't execute JS (or that weight the raw HTML heavily)
// see the shared app-shell's defaults on every route.
//
// Rather than duplicating each page's title/description/canonical copy in
// a second, separate config, this script boots a real headless Chromium
// (via Playwright) against the production build, visits every URL in
// public/sitemap.xml, lets the page's own React tree mount and its
// usePageMeta/JsonLd effects run exactly as they would for a real visitor,
// then serializes the resulting DOM to a static HTML file per route. This
// is the same technique tools like prerender-spa-plugin/react-snap use,
// and most faithfully matches what Googlebot itself does (it also renders
// with a headless Chromium) — no polyfilling of browser APIs needed,
// and zero duplicated copy to keep in sync.
//
// Output: dist/<route>/index.html for every sitemap URL (dist/index.html
// itself for "/"). vercel.json's SPA catch-all rewrite only kicks in for
// routes that are NOT one of these static files, because Vercel checks
// the filesystem before applying rewrites — so this requires no rewrite
// changes, only that these files exist in the deploy output.
//
// Runs fully offline/deterministic: all cross-origin requests (analytics,
// fonts, Supabase, Stripe, Google) are aborted, so no analytics events
// fire at build time and the build never depends on a live backend.
// ============================================================

import { chromium } from 'playwright'
import { preview } from 'vite'
import { readFileSync, mkdirSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const ROOT = join(__dirname, '..')
const SITEMAP_PATH = join(ROOT, 'public/sitemap.xml')
const DIST = join(ROOT, 'dist')
const ORIGIN = 'https://radiologystack.com'

function getRoutes() {
  const xml = readFileSync(SITEMAP_PATH, 'utf-8')
  const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1])
  const routes = locs.map(url => {
    const path = url.replace(ORIGIN, '')
    return path === '' ? '/' : path
  })
  // Process "/" last — it overwrites dist/index.html, which Vite's preview
  // server also serves as the SPA fallback for every not-yet-written route
  // earlier in this same loop. Order has no effect on correctness (the
  // client bundle re-renders based on the real URL regardless of what
  // static markup was first served — see main.jsx), but doing it last
  // avoids ever depending on that fact.
  routes.sort((a, b) => (a === '/' ? 1 : b === '/' ? -1 : 0))
  return routes
}

function outPathFor(route) {
  if (route === '/') return join(DIST, 'index.html')
  return join(DIST, route.replace(/^\//, ''), 'index.html')
}

async function main() {
  const routes = getRoutes()
  console.log(`[prerender] prerendering ${routes.length} routes from sitemap.xml…`)

  const previewServer = await preview({
    root: ROOT,
    logLevel: 'error',
    preview: { port: 4173, strictPort: false, host: '127.0.0.1' },
  })
  const baseUrl = previewServer.resolvedUrls.local[0].replace(/\/$/, '')

  const browser = await chromium.launch()
  const page = await browser.newPage()

  await page.route('**/*', (route) => {
    const url = route.request().url()
    if (url.startsWith(baseUrl)) return route.continue()
    return route.abort()
  })

  let failures = 0
  for (const routePath of routes) {
    try {
      await page.goto(`${baseUrl}${routePath}`, { waitUntil: 'networkidle', timeout: 30000 })
      // usePageMeta's effect runs synchronously right after mount; this
      // just gives any route-param-driven lookup (e.g. an article slug)
      // a beat to settle before we snapshot the DOM.
      await page.waitForTimeout(150)
      const html = await page.content()
      const outPath = outPathFor(routePath)
      mkdirSync(dirname(outPath), { recursive: true })
      writeFileSync(outPath, html)
      console.log(`[prerender] ✓ ${routePath}`)
    } catch (err) {
      failures++
      console.error(`[prerender] ✗ ${routePath}: ${err.message}`)
    }
  }

  await browser.close()
  await new Promise((resolve, reject) => {
    previewServer.httpServer.close((err) => (err ? reject(err) : resolve()))
  })

  if (failures > 0) {
    console.error(`[prerender] ${failures} of ${routes.length} route(s) failed`)
    process.exit(1)
  }
  console.log(`[prerender] done — wrote ${routes.length} static HTML files`)
}

main()
