// ============================================================
// Copies the committed prerendered/ directory over the freshly-built
// dist/ output — e.g. prerendered/decks/obstetrics/index.html ->
// dist/decks/obstetrics/index.html, and prerendered/index.html ->
// dist/index.html for "/".
//
// This is the ONLY piece of the SEO-prerendering setup that runs during
// Vercel's actual build (wired into package.json's "build" script, after
// `vite build`). It only touches fs/path from Node's standard library —
// no browser, no network, nothing that can fail the way a headless-
// Chromium step can on a build container that doesn't support one. The
// browser-based generation itself (scripts/prerender.mjs) runs locally,
// manually, whenever sitemap-listed content changes; see that file's
// header comment for the workflow.
//
// Safe to run even if prerendered/ doesn't exist yet (a fresh clone that
// has never had `npm run prerender` run against it) — it just skips with
// a warning instead of failing the build.
// ============================================================

import { existsSync, readdirSync, statSync, mkdirSync, copyFileSync } from 'fs'
import { join, relative } from 'path'
import { fileURLToPath } from 'url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const SRC = join(ROOT, 'prerendered')
const DIST = join(ROOT, 'dist')

function copyRecursive(src, dest) {
  let count = 0
  for (const entry of readdirSync(src)) {
    const srcPath = join(src, entry)
    const destPath = join(dest, entry)
    if (statSync(srcPath).isDirectory()) {
      mkdirSync(destPath, { recursive: true })
      count += copyRecursive(srcPath, destPath)
    } else {
      mkdirSync(join(destPath, '..'), { recursive: true })
      copyFileSync(srcPath, destPath)
      count++
    }
  }
  return count
}

function main() {
  if (!existsSync(SRC)) {
    console.warn(`[apply-prerendered] no ${relative(ROOT, SRC)}/ directory found — skipping (run "npm run prerender" locally to generate it)`)
    return
  }
  if (!existsSync(DIST)) {
    console.error(`[apply-prerendered] ${relative(ROOT, DIST)}/ not found — run vite build first`)
    process.exit(1)
  }
  const count = copyRecursive(SRC, DIST)
  console.log(`[apply-prerendered] copied ${count} prerendered file(s) into dist/`)
}

main()
