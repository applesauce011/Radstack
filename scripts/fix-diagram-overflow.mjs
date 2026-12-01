// One-off repair script (not part of the build) for a bug found across
// every diagram in public/medstudents/library/diagrams/: long bottom
// caption/key-fact <text> elements were written as a single unwrapped line,
// so most ran 1.5-2x past the viewBox width and got clipped when rendered
// via <img>. This wraps those lines into fitted <tspan>s and grows the
// viewBox downward (never touching existing diagram content) to fit them.
import { readFileSync, writeFileSync, readdirSync } from 'fs'
import { join } from 'path'

const DIR = 'public/medstudents/library/diagrams'
const CHAR_W = 0.56 // same heuristic used to detect the bug

function wrapText(text, maxWidth, fontSize) {
  const maxChars = Math.floor(maxWidth / (fontSize * CHAR_W))
  const words = text.split(' ')
  const lines = []
  let current = ''
  for (const word of words) {
    const candidate = current ? current + ' ' + word : word
    if (candidate.length > maxChars && current) {
      lines.push(current)
      current = word
    } else {
      current = candidate
    }
  }
  if (current) lines.push(current)
  return lines
}

function escapeXml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function fixFile(path) {
  let content = readFileSync(path, 'utf-8')
  const vbMatch = content.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/)
  if (!vbMatch) return false
  let W = parseFloat(vbMatch[1])
  let H = parseFloat(vbMatch[2])
  let extraHeight = 0
  let changed = false

  // Find bottom-caption-style <text> elements: anchor=start, x small (<=12),
  // plain text content (no nested tspans yet), whose estimated width overflows.
  const textRe = /<text\s+([^>]*?)>([^<]*)<\/text>/g
  let result = ''
  let lastIndex = 0
  let m
  while ((m = textRe.exec(content))) {
    const [full, attrs, label] = m
    const xMatch = attrs.match(/x="(-?[\d.]+)"/)
    const fsMatch = attrs.match(/font-size="([\d.]+)"/)
    const anchorMatch = attrs.match(/text-anchor="(\w+)"/)
    const x = xMatch ? parseFloat(xMatch[1]) : 0
    const fontSize = fsMatch ? parseFloat(fsMatch[1]) : 10
    const anchor = anchorMatch ? anchorMatch[1] : 'start'
    const estWidth = label.length * fontSize * CHAR_W

    const isCaptionCandidate = anchor === 'start' && x <= 12 && fontSize <= 11 && estWidth > (W - x - 8)

    if (isCaptionCandidate) {
      const yMatch = attrs.match(/y="(-?[\d.]+)"/)
      const y = yMatch ? parseFloat(yMatch[1]) : H - 10
      const lineHeight = fontSize * 1.35
      const lines = wrapText(label, W - x - 8, fontSize)
      if (lines.length > 1) {
        // Build wrapped tspans starting at the original y.
        const tspans = lines.map((line, i) =>
          i === 0
            ? `<tspan x="${x}" dy="0">${escapeXml(line)}</tspan>`
            : `<tspan x="${x}" dy="${lineHeight}">${escapeXml(line)}</tspan>`
        ).join('')
        const newAttrs = attrs.replace(/y="(-?[\d.]+)"/, `y="${y}"`)
        const replacement = `<text ${newAttrs}>${tspans}</text>`
        result += content.slice(lastIndex, m.index) + replacement
        lastIndex = m.index + full.length
        changed = true

        // If this text's lines now extend below the current viewBox, grow it.
        const bottomNeeded = y + (lines.length - 1) * lineHeight + fontSize
        if (bottomNeeded > H) extraHeight = Math.max(extraHeight, bottomNeeded - H + 10)
      }
    }
  }
  result += content.slice(lastIndex)

  if (!changed) return false

  if (extraHeight > 0) {
    H = H + extraHeight
    result = result.replace(/viewBox="0 0 [\d.]+ [\d.]+"/, `viewBox="0 0 ${W} ${H}"`)
  }

  writeFileSync(path, result)
  return true
}

const files = readdirSync(DIR).filter(f => f.endsWith('.svg'))
let fixedCount = 0
for (const f of files) {
  const changed = fixFile(join(DIR, f))
  if (changed) { fixedCount++; console.log('fixed:', f) }
}
console.log(`\n${fixedCount} / ${files.length} files updated`)
