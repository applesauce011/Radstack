// ============================================================
// Preview images for the /cheat-sheets hub.
//
// Each cheat sheet tile on the hub shows the top of one text topic from
// the sheet's free preview: its title and first color-coded lines, with no
// diagram. That's the first topic without a diagram if the preview has
// one, otherwise the first topic with its diagram hidden. Screenshots of
// the real page, so the tiles match what a visitor sees on the sheet.
//
// Like scripts/prerender.mjs it needs a real headless Chromium, so it is
// run by hand, not during the Vercel build. Re-run it whenever a sheet's
// first topics change, then commit the images:
//
//   npm run sheet-thumbs
//   git add public/sheets/thumbs && git commit
//
// Output: public/sheets/thumbs/<sheet id>.jpg (one per sheet with a file
// in src/data/cheatSheets.js), at 2x for sharp phone screens.
// ============================================================

import { chromium } from 'playwright'
import { preview } from 'vite'
import { mkdirSync } from 'fs'
import { join } from 'path'
import { fileURLToPath } from 'url'
import { CHEAT_SHEETS } from '../src/data/cheatSheets.js'
import { cheatSheetPath } from '../src/data/routes.js'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const ROOT = join(__dirname, '..')
const OUT_DIR = join(ROOT, 'public/sheets/thumbs')

// Width:height of the slice. The hub shows it at the same ratio.
const ASPECT = 2

async function main() {
  const sheets = CHEAT_SHEETS.filter(s => s.file)
  mkdirSync(OUT_DIR, { recursive: true })

  const previewServer = await preview({
    root: ROOT,
    logLevel: 'error',
    preview: { port: 4174, strictPort: false, host: '127.0.0.1' },
  })
  const baseUrl = previewServer.resolvedUrls.local[0].replace(/\/$/, '')

  const browser = await chromium.launch()
  // About as wide as a hub tile on a phone, so the text isn't scaled down much.
  const page = await browser.newPage({ viewport: { width: 360, height: 900 }, deviceScaleFactor: 2 })

  // Offline and deterministic, as in prerender.mjs.
  await page.route('**/*', (route) => {
    const url = route.request().url()
    if (url.startsWith(baseUrl)) return route.continue()
    return route.abort()
  })

  let failures = 0
  for (const sheet of sheets) {
    try {
      await page.goto(`${baseUrl}${cheatSheetPath(sheet.id)}`, { waitUntil: 'networkidle', timeout: 30000 })
      await page.waitForSelector('.rs-card', { timeout: 15000 })
      await page.waitForTimeout(300)

      // First topic with no diagram, else the first topic with its diagram hidden.
      const el = await page.evaluateHandle(() => {
        const cards = [...document.querySelectorAll('.rs-card')]
        const card = cards.find(c => !c.querySelector('.rs-dg')) || cards[0]
        card.querySelectorAll('.rs-dg').forEach(d => { d.style.display = 'none' })
        return card
      })
      // Keep the card clear of the sheet's sticky toolbar at the top.
      await el.evaluate(c => window.scrollTo(0, c.getBoundingClientRect().top + window.scrollY - 300))
      await page.waitForTimeout(200)
      const box = await el.boundingBox()
      const clip = {
        x: box.x,
        y: box.y,
        width: box.width,
        height: Math.min(box.height, box.width / ASPECT),
      }
      const outPath = join(OUT_DIR, `${sheet.id}.jpg`)
      await page.screenshot({ path: outPath, type: 'jpeg', quality: 82, clip })
      console.log(`[sheet-thumbs] ✓ ${sheet.id}`)
    } catch (err) {
      failures++
      console.error(`[sheet-thumbs] ✗ ${sheet.id}: ${err.message}`)
    }
  }

  await browser.close()
  await new Promise((resolve, reject) => {
    previewServer.httpServer.close((err) => (err ? reject(err) : resolve()))
  })

  if (failures > 0) {
    console.error(`[sheet-thumbs] ${failures} of ${sheets.length} sheet(s) failed`)
    process.exit(1)
  }
  console.log(`[sheet-thumbs] done — wrote ${sheets.length} images to public/sheets/thumbs/`)
}

main()
