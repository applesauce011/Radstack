// ============================================================
// Renders the social share images (public/og-image.png and
// public/og-image-square.png) from the HTML below, using the same local
// Playwright Chromium as scripts/prerender.mjs. Run it by hand after
// changing the copy:
//
//   node scripts/generate-og-images.mjs
//
// Needs network access once, to load the Syne and Inter web fonts.
// ============================================================

import { chromium } from 'playwright'
import { join } from 'path'
import { fileURLToPath } from 'url'
import { ICONS } from '../src/icons/icons.js'

const PUBLIC = fileURLToPath(new URL('../public/', import.meta.url))

const BADGE = 'ABR Core · Royal College Prep'
const HEADLINE = ['Sharpen your', 'differential.']
const HEADLINE_ACCENT = ['Master the', 'Core.']
const CARD_TEXT = 'Core-style flashcards and rapid differential-diagnosis practice for radiology residents.'

const icon = (name, size, color) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`

const IMAGES = [
  {
    file: 'og-image.png', width: 1200, height: 630,
    css: `
      body { background:
        radial-gradient(circle at 915px 300px, rgba(34,211,238,0.10), transparent 280px),
        radial-gradient(circle, rgba(255,255,255,0.035) 1px, transparent 1.5px) 0 0 / 26px 26px,
        #080D1A; }
      .copy { left: 88px; top: 110px; }
      .brand { font-size: 27px; gap: 15px; } .mark { width: 52px; height: 52px; font-size: 28px; }
      .badge { margin-top: 42px; height: 42px; padding: 0 23px; font-size: 15.5px; }
      h1 { margin-top: 34px; font-size: 53px; line-height: 60px; }
      .card, .back { width: 330px; height: 380px; }
      .card { left: 739px; top: 117px; transform: rotate(4deg); padding: 50px 30px; }
      .back { left: 788px; top: 127px; transform: rotate(-9deg); }
      .card p { font-size: 20px; line-height: 30px; }
      hr { margin: 26px 0 14px; }
      .row { height: 48px; margin-bottom: 10px; font-size: 14.5px; }`,
  },
  {
    file: 'og-image-square.png', width: 1080, height: 1080,
    css: `
      body { background:
        radial-gradient(circle at 920px 85px, rgba(34,211,238,0.16), transparent 480px),
        radial-gradient(circle at 30px 1040px, rgba(59,130,246,0.16), transparent 440px),
        #080D1A; }
      .copy { left: 72px; top: 163px; }
      .brand { font-size: 30px; gap: 15px; } .mark { width: 48px; height: 48px; font-size: 26px; }
      .badge { margin-top: 28px; height: 40px; padding: 0 20px; font-size: 15.5px; }
      h1 { margin-top: 40px; font-size: 68px; line-height: 74px; }
      .card, .back { width: 660px; height: 330px; }
      .card { left: 210px; top: 662px; transform: rotate(-1.4deg); padding: 40px 36px; }
      .back { left: 206px; top: 664px; transform: rotate(2deg); }
      .card p { font-size: 23.5px; line-height: 34px; }
      hr { margin: 26px 0 24px; }
      .row { height: 60px; margin-bottom: 12px; font-size: 19px; }`,
  },
]

const page = ({ css }) => `<!DOCTYPE html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Inter:wght@600;700&display=block" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; }
  body { position: relative; width: 100vw; height: 100vh; overflow: hidden; color: #F1F5F9; font-family: Inter, sans-serif; }
  .corner { position: absolute; width: 30px; height: 30px; border: 0 solid rgba(255,255,255,0.25); }
  .copy { position: absolute; }
  .brand { display: flex; align-items: center; font-family: Syne; font-weight: 700; }
  .brand b { color: #22D3EE; font-weight: 700; }
  .mark { display: grid; place-items: center; border-radius: 12px; font-weight: 800; color: #fff; background: linear-gradient(135deg, #22D3EE, #3B82F6); }
  .badge { display: inline-flex; align-items: center; gap: 9px; border-radius: 999px; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; color: #22D3EE; background: rgba(34,211,238,0.15); border: 1px solid rgba(34,211,238,0.35); }
  h1 { font-family: Syne; font-weight: 800; letter-spacing: -0.02em; white-space: nowrap; }
  h1 span { display: table; background: linear-gradient(135deg, #22D3EE, #3B82F6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; padding-bottom: 0.15em; }
  .card, .back { position: absolute; border-radius: 24px; border: 1px solid rgba(255,255,255,0.12); }
  .card { background: #111827; box-shadow: 0 24px 60px rgba(0,0,0,0.5); }
  .back { background: #0F1828; }
  .card p { font-weight: 600; }
  hr { border: 0; border-top: 1px solid rgba(255,255,255,0.10); }
  .row { display: flex; align-items: center; gap: 13px; padding: 0 14px; border-radius: 11px; font-weight: 600; background: #1A2235; border: 1px solid rgba(255,255,255,0.08); }
</style><style>${css}</style></head><body>
  <i class="corner" style="left:36px;top:36px;border-width:2px 0 0 2px"></i>
  <i class="corner" style="right:36px;top:36px;border-width:2px 2px 0 0"></i>
  <i class="corner" style="left:36px;bottom:36px;border-width:0 0 2px 2px"></i>
  <i class="corner" style="right:36px;bottom:36px;border-width:0 2px 2px 0"></i>
  <div class="copy">
    <div class="brand"><div class="mark">R</div><div>Radiology<b>Stack</b></div></div>
    <div class="badge">${icon('grad-cap', 18, '#22D3EE')}${BADGE}</div>
    <h1>${HEADLINE.join('<br>')}<span>${HEADLINE_ACCENT.join('<br>')}</span></h1>
  </div>
  <div class="back"></div>
  <div class="card">
    <p>${CARD_TEXT}</p><hr>
    <div class="row">${icon('cards', 22, '#22D3EE')}Flashcards</div>
    <div class="row">${icon('bolt', 22, '#8B5CF6')}Differential Sprint</div>
  </div>
</body></html>`

const browser = await chromium.launch()
try {
  for (const image of IMAGES) {
    const tab = await browser.newPage({ viewport: { width: image.width, height: image.height } })
    await tab.setContent(page(image), { waitUntil: 'networkidle' })
    const fontsReady = await tab.evaluate(async () => {
      await document.fonts.ready
      return document.fonts.check('800 60px Syne') && document.fonts.check('600 20px Inter') && document.fonts.size > 0
    })
    if (!fontsReady) throw new Error('Syne/Inter did not load, so the image would use fallback fonts')
    await tab.screenshot({ path: join(PUBLIC, image.file) })
    console.log(`[og-images] wrote public/${image.file}`)
    await tab.close()
  }
} finally {
  await browser.close()
}
