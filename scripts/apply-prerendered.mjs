// ============================================================
// Copies the committed prerendered/ directory over the freshly-built
// dist/ output — e.g. prerendered/decks/obstetrics/index.html ->
// dist/decks/obstetrics/index.html, and prerendered/index.html ->
// dist/index.html for "/".
//
// This is the ONLY piece of the SEO-prerendering setup that runs during
// Vercel's actual build (wired into package.json's "build" script, after
// `vite build`). It only touches fs/path from Node's standard library —
// no browser, no network. The browser-based generation itself
// (scripts/prerender.mjs) runs locally, manually, whenever sitemap-listed
// content changes; see that file's header comment for the workflow.
//
// IMPORTANT — asset hashes: the prerendered HTML was captured from a
// *local* build, so it references that build's hashed bundle names
// (e.g. /assets/index-AbC123.js). Vite's hashes change whenever the code
// or the inlined VITE_* env vars differ, so on Vercel those filenames
// almost never exist. A missing bundle gets answered by the SPA catch-all
// rewrite with HTML, the browser refuses to execute it, React never
// mounts, and every page becomes dead static markup. So before copying,
// each prerendered file has its /assets/ script/stylesheet/modulepreload
// tags stripped and replaced with the ones from THIS build's
// dist/index.html. The build fails loudly if any reference still points
// at a file that doesn't exist.
//
// SPA fallback: dist/index.html is overwritten by the prerendered
// homepage (with a homepage canonical), so the untouched Vite shell is
// first saved as dist/spa-shell.html; vercel.json's catch-all rewrite
// targets that file, so routes like /signin get the neutral app shell
// rather than the homepage's static markup and canonical.
//
// Safe to run even if prerendered/ doesn't exist yet — it just skips with
// a warning instead of failing the build.
// ============================================================

import { existsSync, readdirSync, statSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'fs'
import { join, relative, dirname } from 'path'
import { fileURLToPath } from 'url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const SRC = join(ROOT, 'prerendered')
const DIST = join(ROOT, 'dist')
const SHELL_NAME = 'spa-shell.html'

// <script type="module" ... src="/assets/..."></script> and
// <link rel="stylesheet|modulepreload" ... href="/assets/...">
const ASSET_SCRIPT_RE = /<script\b[^>]*\bsrc="\/assets\/[^"]+"[^>]*>\s*<\/script>/g
const ASSET_LINK_RE = /<link\b(?=[^>]*\brel="(?:stylesheet|modulepreload)")[^>]*\bhref="\/assets\/[^"]+"[^>]*\/?>/g

function extractAssetTags(html) {
  return [...html.matchAll(ASSET_SCRIPT_RE), ...html.matchAll(ASSET_LINK_RE)].map(m => m[0])
}

function stripAssetTags(html) {
  return html.replace(ASSET_SCRIPT_RE, '').replace(ASSET_LINK_RE, '')
}

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry)
    if (statSync(p).isDirectory()) walk(p, out)
    else out.push(p)
  }
  return out
}

function main() {
  if (!existsSync(SRC)) {
    console.warn(`[apply-prerendered] no ${relative(ROOT, SRC)}/ directory found — skipping (run "npm run prerender" locally to generate it)`)
    return
  }
  const distIndex = join(DIST, 'index.html')
  if (!existsSync(distIndex)) {
    console.error(`[apply-prerendered] ${relative(ROOT, distIndex)} not found — run vite build first`)
    process.exit(1)
  }

  const shellHtml = readFileSync(distIndex, 'utf-8')
  const freshTags = extractAssetTags(shellHtml)
  if (!freshTags.some(t => t.startsWith('<script'))) {
    console.error('[apply-prerendered] could not find the entry <script> in dist/index.html — refusing to continue')
    process.exit(1)
  }
  // Keep the pristine Vite shell for the SPA catch-all rewrite (vercel.json).
  writeFileSync(join(DIST, SHELL_NAME), shellHtml)

  const injection = '\n    ' + freshTags.join('\n    ') + '\n  '
  let count = 0
  for (const srcPath of walk(SRC)) {
    const destPath = join(DIST, relative(SRC, srcPath))
    mkdirSync(dirname(destPath), { recursive: true })
    if (!srcPath.endsWith('.html')) {
      copyFileSync(srcPath, destPath)
      count++
      continue
    }
    let html = stripAssetTags(readFileSync(srcPath, 'utf-8'))
    if (!html.includes('</head>')) {
      console.error(`[apply-prerendered] ${relative(ROOT, srcPath)} has no </head> — cannot inject assets`)
      process.exit(1)
    }
    html = html.replace('</head>', injection + '</head>')

    // Sanity check: every /assets/ reference must exist in this build.
    for (const [, ref] of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) {
      if (!existsSync(join(DIST, ref))) {
        console.error(`[apply-prerendered] ${relative(ROOT, srcPath)} references missing ${ref}`)
        process.exit(1)
      }
    }
    writeFileSync(destPath, html)
    count++
  }
  console.log(`[apply-prerendered] wrote ${count} prerendered file(s) into dist/ (assets: ${freshTags.length} tag(s) from this build; SPA shell saved as ${SHELL_NAME})`)
}

main()
