// ============================================================
// Public URLs for the resident study pages
// ============================================================
// Search-friendly slugs for each subspecialty, shared by the flashcard
// and cheat sheet pages (both use the same subspecialty ids). The ids
// themselves never change, because saved progress is keyed on them;
// only the URL uses the slug.
//
// Plain data with no imports, so Node scripts (sitemap generator) can
// import it directly. Old /decks/* and /differential-sprint URLs are
// sent here by the 301 redirects in vercel.json; keep the two in step.
// ============================================================

export const SITE_ORIGIN = 'https://radiologystack.com'

export const FLASHCARDS_PATH = '/flashcards'
export const CHEAT_SHEETS_PATH = '/cheat-sheets'
export const DIFFERENTIALS_PATH = '/differentials'

export const SUBSPECIALTY_SLUGS = {
  neuro:      'neuroradiology',
  chest:      'chest',
  msk:        'msk',
  abdominal:  'abdominal',
  breast:     'breast',
  gu:         'genitourinary',
  pediatric:  'pediatric',
  nucs:       'nuclear-medicine',
  ir:         'interventional',
  obstetrics: 'ob-gyn',
  cardiac:    'cardiac',
  physics:    'physics',
}

export function subspecialtySlug(id) {
  return SUBSPECIALTY_SLUGS[id] || id
}

// Accepts a slug ("neuroradiology") or an old-style id ("neuro").
// Returns the subspecialty id, or null if it matches neither.
export function subspecialtyIdFromParam(param) {
  if (!param) return null
  const match = Object.keys(SUBSPECIALTY_SLUGS).find(id => SUBSPECIALTY_SLUGS[id] === param)
  if (match) return match
  return SUBSPECIALTY_SLUGS[param] ? param : null
}

export function flashcardsPath(id) {
  return `${FLASHCARDS_PATH}/${subspecialtySlug(id)}`
}

export function cheatSheetPath(id) {
  return `${CHEAT_SHEETS_PATH}/${subspecialtySlug(id)}`
}
