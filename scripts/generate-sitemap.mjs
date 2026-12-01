// ============================================================
// Sitemap generator — med-student Library section only
//
// Regenerates ONLY the "Med-student Library pages" block in
// public/sitemap.xml from the current content.raw.txt article list, so a
// new/renamed/removed Library article never needs a manual sitemap edit
// again. Every other block (core pages, resident deck pages, legal pages)
// is left byte-for-byte untouched — this script never touches resident SEO.
//
// Plain Node + fs/regex, no Vite import: content.raw.txt is loaded via
// Vite's `?raw` import at runtime, which only works inside the Vite build,
// not in this standalone pre-build script. The slug/title extraction here
// is intentionally a minimal duplicate of parseLibrary.js's slugify(), kept
// small on purpose since it only needs to produce sitemap URLs.
//
// Wired into package.json's "build" script directly (not an npm `prebuild`
// hook) because Vercel's configured Build Command may invoke `vite build`
// directly and would silently skip a prebuild lifecycle hook.
// ============================================================

import { readFileSync, writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const CONTENT_PATH = join(ROOT, 'src/data/library/content.raw.txt')
const SITEMAP_PATH = join(ROOT, 'public/sitemap.xml')

function slugify(s) {
  return s
    .toLowerCase().trim()
    .replace(/[’'"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function getArticleSlugs() {
  const raw = readFileSync(CONTENT_PATH, 'utf-8')
  const lines = raw.split('\n')
  const usedSlugs = new Set()
  const slugs = []
  for (const rawLine of lines) {
    const line = rawLine.replace(/\r$/, '') // CRLF-safe: content.raw.txt has Windows line endings
    const m = /^##\s+(.+)$/.exec(line)
    if (!m) continue
    const title = m[1].trim()
    let slug = slugify(title)
    let n = 2
    while (usedSlugs.has(slug)) { slug = `${slugify(title)}-${n}`; n++ }
    usedSlugs.add(slug)
    slugs.push(slug)
  }
  return slugs
}

function buildLibraryBlock(slugs) {
  const lines = [
    '  <!-- Med-student Library pages -->',
    '  <url>',
    '    <loc>https://radiologystack.com/medstudents</loc>',
    '    <changefreq>monthly</changefreq>',
    '    <priority>0.8</priority>',
    '  </url>',
    '  <url>',
    '    <loc>https://radiologystack.com/medstudents/library</loc>',
    '    <changefreq>weekly</changefreq>',
    '    <priority>0.8</priority>',
    '  </url>',
    '  <url>',
    '    <loc>https://radiologystack.com/medstudents/questions</loc>',
    '    <changefreq>weekly</changefreq>',
    '    <priority>0.8</priority>',
    '  </url>',
    '  <url>',
    '    <loc>https://radiologystack.com/medstudents/cheat-sheets</loc>',
    '    <changefreq>monthly</changefreq>',
    '    <priority>0.7</priority>',
    '  </url>',
    '  <url>',
    '    <loc>https://radiologystack.com/medstudents/how-to-read</loc>',
    '    <changefreq>monthly</changefreq>',
    '    <priority>0.7</priority>',
    '  </url>',
    '  <url>',
    '    <loc>https://radiologystack.com/medstudents/pricing</loc>',
    '    <changefreq>monthly</changefreq>',
    '    <priority>0.5</priority>',
    '  </url>',
  ]
  for (const slug of slugs) {
    lines.push(
      '  <url>',
      `    <loc>https://radiologystack.com/medstudents/library/${slug}</loc>`,
      '    <changefreq>monthly</changefreq>',
      '    <priority>0.6</priority>',
      '  </url>',
    )
  }
  return lines.join('\n')
}

function main() {
  const sitemap = readFileSync(SITEMAP_PATH, 'utf-8')
  const startMarker = '  <!-- Med-student Library pages -->'
  const endMarker = '</urlset>'

  const startIdx = sitemap.indexOf(startMarker)
  const endIdx = sitemap.indexOf(endMarker)
  if (startIdx === -1 || endIdx === -1) {
    console.error('[generate-sitemap] could not find Library block markers in sitemap.xml — leaving it untouched')
    return
  }

  const slugs = getArticleSlugs()
  const newBlock = buildLibraryBlock(slugs) + '\n\n'
  const updated = sitemap.slice(0, startIdx) + newBlock + sitemap.slice(endIdx)

  writeFileSync(SITEMAP_PATH, updated)
  console.log(`[generate-sitemap] wrote ${slugs.length} Library article URLs to public/sitemap.xml`)
}

main()
