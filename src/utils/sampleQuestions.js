// Picks a few flashcard questions (fronts only, never answers) to show
// under a locked section on the public flashcard pages, so visitors and
// search engines can see what the section covers.
//
// Skips image cards and questions that only make sense next to an image
// ("What does this CT show?"), and very long case stems.

const IMAGE_REFERENCE = /\bthis (image|ct|mri|radiograph|film|scan|x-ray|ultrasound|study|mammogram)\b|\bshown\b|\barrows?\b|\blabell?ed\b/i

export function pickSampleQuestions(cards, count = 3) {
  return cards
    .filter(c => !c.front.image && !c.front.images?.length)
    .map(c => (c.front.question || '').trim())
    .filter(q => q.length >= 25 && q.length <= 200 && !IMAGE_REFERENCE.test(q))
    .slice(0, count)
}
