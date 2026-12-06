// Fails if any emoji in the site's source or cheat-sheet data has no
// Clinical Line icon (see src/icons/icons.js). Run: npm run check:icons
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'
import { resolveIcon } from '../src/icons/icons.js'

const ROOTS = ['src', 'public/sheets/data']
const SKIP = ['src/icons/icons.js', 'src/components/ui/Icon.jsx']
const EXT = new Set(['.js', '.jsx', '.json', '.css'])
const EMOJI = /(?:\p{Emoji_Presentation}|\p{Extended_Pictographic}️)️?/gu

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) yield* files(p)
    else if (EXT.has(extname(p)) && !SKIP.includes(p)) yield p
  }
}

const missing = new Map()
for (const root of ROOTS) {
  for (const file of files(root)) {
    readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
      // comments may mention emoji; only check code and data
      if (/^\s*(\/\/|\*|\/\*)/.test(line)) return
      for (const [e] of line.matchAll(EMOJI)) {
        if (!resolveIcon(e)) missing.set(e, [...(missing.get(e) || []), `${file}:${i + 1}`])
      }
    })
  }
}

if (missing.size) {
  console.error('Emoji with no icon (add to EMOJI_ICONS in src/icons/icons.js):')
  for (const [e, where] of missing) console.error(`  ${e}  ${where.slice(0, 3).join(', ')}${where.length > 3 ? ` (+${where.length - 3})` : ''}`)
  process.exit(1)
}
console.log('Every emoji has an icon.')
