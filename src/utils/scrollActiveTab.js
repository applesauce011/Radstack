// Scrolls a horizontal tab row so its current tab (the one marked
// aria-current="page") is in view. On phones the subspecialty tab rows are
// wider than the screen, and without this a visitor landing on, say,
// Cardiac only sees the first few tabs. Only the row scrolls, never the page.
export function scrollActiveTabIntoView(row, margin = 16) {
  if (!row) return
  const tab = row.querySelector('[aria-current="page"]')
  if (!tab) return
  const rowBox = row.getBoundingClientRect()
  const tabBox = tab.getBoundingClientRect()
  if (tabBox.left >= rowBox.left && tabBox.right <= rowBox.right) return
  row.scrollLeft += tabBox.left - rowBox.left - margin
}
