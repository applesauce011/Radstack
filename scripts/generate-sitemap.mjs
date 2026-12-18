// ============================================================
// Sitemap generator
//
// Regenerates two blocks of public/sitemap.xml from the app's data, so a
// new page never needs a manual sitemap edit:
//
//   - "Resident study pages": the homepage, the flashcards / cheat sheets /
//     differentials hubs, one flashcard page per subspecialty, and one
//     cheat sheet page per sheet that actually exists (src/data/routes.js,
//     config.js and cheatSheets.js).
//   - "Med-student Library pages": from content.raw.txt's article list.
//
// The legal block between them is left byte-for-byte untouched.
//
// Plain Node + fs/regex, no Vite import: content.raw.txt is loaded via
// Vite's `?raw` import at runtime, which only works inside the Vite build,
// not in this standalone pre-build script. The slug/title extraction here
// is intentionally a minimal duplicate of parseLibrary.js's slugify(), kept
// small on purpose since it only needs to produce sitemap URLs. The
// resident data files it imports are plain ES modules with no imports of
// their own.
//
// Wired into package.json's "build" script directly (not an npm `prebuild`
// hook) because Vercel's configured Build Command may invoke `vite build`
// directly and would silently skip a prebuild lifecycle hook.
//
// After adding a page here, re-run `npm run prerender` locally so it gets
// a static HTML file too (see scripts/prerender.mjs).
// ============================================================

import { readFileSync, writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const CONTENT_PATH = join(ROOT, 'src/data/library/content.raw.txt')
const SITEMAP_PATH = join(ROOT, 'public/sitemap.xml')

const { SITE_ORIGIN, FLASHCARDS_PATH, CHEAT_SHEETS_PATH, DIFFERENTIALS_PATH, flashcardsPath, cheatSheetPath } =
  await import('../src/data/routes.js')
const { SUBSPECIALTY_CONFIG } = await import('../src/data/config.js')
const { CHEAT_SHEETS } = await import('../src/data/cheatSheets.js')

// Bump when the resident pages change meaningfully. A fixed date (not the
// build date) so every deploy doesn't claim every page just changed.
const RESIDENT_LASTMOD = '2026-12-18'

function urlEntry(path, changefreq, priority) {
  return [
    '  <url>',
    `    <loc>${SITE_ORIGIN}${path}</loc>`,
    `    <lastmod>${RESIDENT_LASTMOD}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    '  </url>',
  ]
}

function buildResidentBlock() {
  const lines = ['  <!-- Resident study pages -->']
  lines.push(...urlEntry('/', 'weekly', '1.0'))
  lines.push(...urlEntry(FLASHCARDS_PATH, 'weekly', '0.9'))
  lines.push(...urlEntry(DIFFERENTIALS_PATH, 'weekly', '0.9'))
  lines.push(...urlEntry(CHEAT_SHEETS_PATH, 'weekly', '0.8'))
  lines.push(...urlEntry('/pricing', 'monthly', '0.8'))
  lines.push('', '  <!-- Flashcards by subspecialty -->')
  for (const sub of SUBSPECIALTY_CONFIG) lines.push(...urlEntry(flashcardsPath(sub.id), 'weekly', '0.8'))
  lines.push('', '  <!-- Cheat sheets (only sheets that exist; "coming soon" ones are noindex) -->')
  for (const sheet of CHEAT_SHEETS.filter(s => s.file)) lines.push(...urlEntry(cheatSheetPath(sheet.id), 'monthly', '0.7'))
  return lines.join('\n')
}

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
  const urlsetOpen = '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  const legalMarker = '  <!-- Legal pages -->'
  const libraryMarker = '  <!-- Med-student Library pages -->'
  const endMarker = '</urlset>'

  const openIdx = sitemap.indexOf(urlsetOpen)
  const legalIdx = sitemap.indexOf(legalMarker)
  const libraryIdx = sitemap.indexOf(libraryMarker)
  const endIdx = sitemap.indexOf(endMarker)
  if ([openIdx, legalIdx, libraryIdx, endIdx].includes(-1) || !(openIdx < legalIdx && legalIdx < libraryIdx && libraryIdx < endIdx)) {
    console.error('[generate-sitemap] could not find the block markers in sitemap.xml — leaving it untouched')
    return
  }

  const slugs = getArticleSlugs()
  const updated =
    sitemap.slice(0, openIdx + urlsetOpen.length) + '\n\n' +
    buildResidentBlock() + '\n\n' +
    sitemap.slice(legalIdx, libraryIdx) +
    buildLibraryBlock(slugs) + '\n\n' +
    sitemap.slice(endIdx)

  writeFileSync(SITEMAP_PATH, updated)
  console.log(`[generate-sitemap] wrote the resident study pages and ${slugs.length} Library article URLs to public/sitemap.xml`)
}

main()
