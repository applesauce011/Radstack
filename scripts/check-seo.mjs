// ============================================================
// SEO verification — reads every URL from public/sitemap.xml, fetches
// the raw HTML (no JS execution) from a local build or a given base URL,
// and checks the things that actually matter for indexing: a crawler
// that never runs JS must already see a unique title, a unique
// description, a self-referencing canonical, exactly one H1, and real
// body text — not an empty <div id="root"></div>.
//
// Usage:
//   node scripts/check-seo.mjs                             # serves ./dist locally (run `npm run build` first)
//   node scripts/check-seo.mjs https://radiologystack.com   # production
// ============================================================

import { readFileSync, existsSync, statSync } from 'fs'
import { join } from 'path'
import { fileURLToPath } from 'url'
import { createServer } from 'http'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const DIST = join(ROOT, 'dist')
const SITEMAP_PATH = join(ROOT, 'public/sitemap.xml')
const ORIGIN = 'https://radiologystack.com'

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.xml': 'application/xml', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg' }

// A plain static file server replicating Vercel's actual contract for this
// deploy (vercel.json): the filesystem is checked first — including a
// directory's own index.html for an extensionless path, exactly how
// scripts/prerender.mjs lays its output out — and only a genuine miss
// falls back to the SPA rewrite ("/(.*)" -> "/index.html"). `vite preview`
// does NOT replicate this (its SPA fallback fires for any extensionless
// path regardless of whether dist/<path>/index.html exists), which is why
// this check needs its own tiny server instead of reusing it.
function serveDist(port) {
  return new Promise((resolve) => {
    const server = createServer((req, res) => {
      const pathname = decodeURIComponent(req.url.split('?')[0])
      const candidates = pathname === '/'
        ? [join(DIST, 'index.html')]
        : [join(DIST, pathname), join(DIST, pathname, 'index.html'), join(DIST, `${pathname}.html`)]

      const file = candidates.find(f => existsSync(f) && statSync(f).isFile()) ?? join(DIST, 'index.html')
      const ext = file.slice(file.lastIndexOf('.'))
      res.writeHead(200, { 'Content-Type': MIME[ext] ?? 'application/octet-stream' })
      res.end(readFileSync(file))
    })
    server.listen(port, '127.0.0.1', () => resolve(server))
  })
}

function getRoutes() {
  const xml = readFileSync(SITEMAP_PATH, 'utf-8')
  const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1])
  return locs.map(url => ({ url, path: url.replace(ORIGIN, '') || '/' }))
}

function extractTag(html, re) {
  const m = re.exec(html)
  return m ? m[1].trim() : null
}

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
}

// Strips tags/scripts/styles to approximate what a crawler would treat as
// "visible body text" — rough but good enough to catch an empty SPA shell.
function visibleBodyTextLength(html) {
  const bodyMatch = /<body[^>]*>([\s\S]*)<\/body>/i.exec(html)
  const body = bodyMatch ? bodyMatch[1] : html
  const stripped = body
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
  const text = decodeEntities(stripped).replace(/\s+/g, ' ').trim()
  return text.length
}

function countH1(html) {
  return (html.match(/<h1[\s>]/gi) || []).length
}

async function fetchHtml(baseUrl, path) {
  const res = await fetch(`${baseUrl}${path}`, { redirect: 'follow' })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.text()
}

async function main() {
  const explicitBase = process.argv[2]
  let localServer = null
  let baseUrl = explicitBase?.replace(/\/$/, '')

  if (!baseUrl) {
    if (!existsSync(join(DIST, 'index.html'))) {
      console.error('[check-seo] dist/index.html not found — run `npm run build` first')
      process.exit(1)
    }
    const port = 4174
    localServer = await serveDist(port)
    baseUrl = `http://127.0.0.1:${port}`
  }

  console.log(`[check-seo] checking against ${baseUrl}\n`)

  const routes = getRoutes()
  const rows = []
  const seenTitles = new Map()
  const seenDescriptions = new Map()
  let anyFail = false

  for (const { url, path } of routes) {
    const row = { path, url, issues: [] }
    try {
      const html = await fetchHtml(baseUrl, path)

      const title = extractTag(html, /<title>([^<]*)<\/title>/i)
      const description = extractTag(html, /<meta\s+name="description"\s+content="([^"]*)"/i)
      const canonical = extractTag(html, /<link\s+rel="canonical"\s+href="([^"]*)"/i)
      const h1Count = countH1(html)
      const bodyLen = visibleBodyTextLength(html)

      row.title = title
      row.description = description
      row.canonical = canonical
      row.h1Count = h1Count
      row.bodyLen = bodyLen

      if (!title) row.issues.push('missing <title>')
      else {
        const dupe = seenTitles.get(title)
        if (dupe && dupe !== path) row.issues.push(`title duplicates ${dupe}`)
        else seenTitles.set(title, path)
      }

      if (!description) row.issues.push('missing meta description')
      else {
        const dupe = seenDescriptions.get(description)
        if (dupe && dupe !== path) row.issues.push(`description duplicates ${dupe}`)
        else seenDescriptions.set(description, path)
      }

      if (!canonical) row.issues.push('missing canonical')
      else if (canonical !== url) row.issues.push(`canonical "${canonical}" !== own URL "${url}"`)

      if (h1Count !== 1) row.issues.push(`expected exactly 1 <h1>, found ${h1Count}`)

      if (bodyLen < 200) row.issues.push(`only ${bodyLen} chars of visible body text (need >=200)`)
    } catch (err) {
      row.issues.push(`fetch failed: ${err.message}`)
    }

    if (row.issues.length > 0) anyFail = true
    rows.push(row)
  }

  // ── Print table ──────────────────────────────────────────
  const pad = (s, n) => String(s ?? '').slice(0, n).padEnd(n)
  console.log(pad('PATH', 46) + pad('H1', 4) + pad('BODY', 6) + 'STATUS')
  console.log('-'.repeat(90))
  for (const row of rows) {
    const status = row.issues.length === 0 ? 'PASS' : `FAIL: ${row.issues.join('; ')}`
    console.log(pad(row.path, 46) + pad(row.h1Count ?? '-', 4) + pad(row.bodyLen ?? '-', 6) + status)
  }

  const failCount = rows.filter(r => r.issues.length > 0).length
  console.log('-'.repeat(90))
  console.log(`[check-seo] ${rows.length - failCount}/${rows.length} passed`)

  if (localServer) {
    await new Promise((resolve) => localServer.close(resolve))
  }

  if (anyFail) {
    console.error('[check-seo] FAILED')
    process.exit(1)
  }
  console.log('[check-seo] all checks passed')
}

main()
