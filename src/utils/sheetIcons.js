// Draws the cheat-sheet package's emoji as Clinical Line icons without
// touching the package itself (public/sheets/template/sheet.js + sheet.css
// are kept as delivered):
//   - card, section and sheet titles in the JSON start with an emoji marker
//     ("🦴 Pelvic avulsions"); iconizeSheetData() swaps it for inline SVG
//     before RSheet.render() (which sets titles via innerHTML)
//   - the toolbar's "⭐ only" toggle and "🟢 mnemonic" key are fixed up after
//     render by iconizeSheetChrome()
//   - the ⭐ / 🟢 ::before markers in sheet.css are overridden in
//     styles/cheatSheetIcons.css, which masks these CSS variables
import { iconizeHtml, iconSvg } from '../icons/icons'

const svgUrl = (name) => `url("data:image/svg+xml,${encodeURIComponent(
  iconSvg(name, { className: '', strokeWidth: 1.9 }).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '),
)}")`

export const STAR_TOGGLE_LABEL = 'only'

export function iconizeSheetData(data) {
  const ic = (h) => (typeof h === 'string' ? iconizeHtml(h, { className: 'rs-ic' }) : h)
  return {
    ...data,
    title: ic(data.title),
    sections: (data.sections || []).map(s => ({
      ...s,
      title: ic(s.title),
      cards: (s.cards || []).map(c => ({ ...c, title: ic(c.title) })),
    })),
  }
}

export function prepareSheetContainer(el) {
  el.style.setProperty('--rs-star-mask', svgUrl('star'))
  el.style.setProperty('--rs-mn-mask', svgUrl('brain'))
}

export function iconizeSheetChrome(root) {
  root.querySelectorAll('.rs-tgl, .rs-key').forEach(el => {
    el.innerHTML = el.innerHTML
      .replace(/⭐️?\s*/g, iconSvg('star', { className: 'rs-ic rs-ic-star' }) + ' ')
      .replace(/🟢\s*/g, iconSvg('brain', { className: 'rs-ic rs-ic-mn' }) + ' ')
  })
}
