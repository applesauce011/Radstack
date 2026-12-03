# Flashcard back-of-card format rules

This is the finalized format for RadStack flashcards, worked out and fully
applied to `src/data/decks/ir.js` (79 cards). Apply this exact pattern to the
next deck with no new design discussion needed — every rule below was set
through iteration on IR and is final.

Renderer: `src/components/cards/Flashcard.jsx` (already built and handles
every type/field described here — **do not change the renderer** unless a
genuinely new content shape shows up that none of the existing types fit;
ask before adding anything to the renderer). Content lives in
`src/data/decks/<deck>.js` as a `<deck>Subsections` array of subsections,
each `{ id, label, cards: [...] }`.

## Hard constraint — read this first

`card_progress` in Supabase stores one row per `user_id` + `card_id`, where
`card_id` is just the card's `id` string from the JS data. There is no
separate `cards` table.

- **Never change an existing card's `id`.**
- **Never delete and recreate a card object**, even one that ends up looking
  identical — always edit the existing object's `front`/`back` fields in
  place.
- **Do not add or remove cards.** This is a reformat of existing cards only.
- After every edit, confirm with `git diff --unified=0 -- src/data/decks/<deck>.js | grep -c "^[+-]\s*id:"` → must print `0`.

## Governing principle

**"The answer" = everything the front question explicitly asked for, in
full, at full prominence.** Every distinct thing the question asks for gets
its own clearly labeled section — nothing is folded into a bullet list or a
`pearl` just because it came second in a sentence.

`pearl` is reserved **only** for a fact genuinely beyond what was asked
(a mnemonic, a contrast case, an extra buzzword). If you're putting
something in `pearl` that the front question actually asked for, that's a
bug — promote it to a `parts` entry (or `findings`/table row) instead.

No hidden/collapsed content, ever. Everything is visible the instant the
card flips.

No em dashes ("—") anywhere in any card content.

## The schema

```js
back: {
  questionType: 'define' | 'findings' | 'compare' | 'threshold' | 'differential' | 'imageId',

  // 'define' fallback when there's truly only one flowing fact and no parts;
  // optional lead-in for 'findings'; main centered label for 'imageId'
  answer?: string,

  // THE DEFAULT way to answer a 'define' card (see below). Also a valid
  // optional lead-in for 'compare', rendered before the table.
  parts?: { label: string, value: string | string[] }[],

  // Supplementary bullets, one atomic fact per line. Valid under 'define'
  // (rendered under an "Explanation" header — see below), 'findings', and
  // 'compare' (rendered after the table).
  findings?: string[],

  // 'findings' type only: unordered buzzword/term chips, each with an
  // optional clarifier (string, or string[] for a bulleted sub-list)
  terms?: { label: string, clarifier?: string | string[] }[],

  // 'differential' type only: ranked/numbered list, each with an optional
  // one-line discriminator
  ranked?: { label: string, clarifier?: string }[],

  // 'threshold' type only: one rule sentence with the number pulled out
  // into a highlighted badge
  rule?: { pre?: string, value: string, post?: string },

  // 'compare' type only. A row's values[i] can be a string, or a string[]
  // which renders as a small bulleted sub-list inside that cell.
  comparisonTable?: { columns: string[], rows: { label: string, values: (string | string[])[] }[] },

  // ONLY for a fact genuinely beyond what was asked — never used to bury
  // part of the real answer. May be absent.
  pearl?: string,

  radiopaediaUrl?: string,
  // tags still exists in some old cards but is not rendered anywhere — do
  // not bother adding it to new/edited cards.
}
```

## Choosing `questionType`

| Type | Use for | Shape |
|---|---|---|
| `define` | Default for "what is X" / "what is X and [[prevalence/origin/cause/etc.]]" questions | Stacked label+value `parts`, optional `findings` explanation below |
| `findings` | A buzzword/term dump ("what are the imaging findings of X") with no real ranking between terms | `terms` chips, optional `answer` lead-in, optional `findings` bullets after |
| `compare` | Two-or-more-entity comparison, or a multi-branch numeric rule table | `comparisonTable`, optional `parts` lead-in before it, optional `findings` after it |
| `threshold` | A single numeric cutoff/rule | `rule` with the number as a highlighted badge |
| `differential` | A ranked differential list where order is real information | `ranked`, numbered 1/2/3 |
| `imageId` | Front already shows an image; back is just naming the structure | Bare large centered `answer`, no prose |

(IR had 0 `threshold`/`differential`/`imageId` cards — don't force decks into
these types if they don't fit, but use them if the content is genuinely
that shape, e.g. a numeric cutoff or a ranked ddx list.)

## The `define` type — the default, most common case

Always prefer `parts` over a flowing `answer` paragraph, **even for a
single-concept card with one part**. Never write a restated full sentence
when the literal fact is short — get straight to the point.

Bad (old style): *"Where does the cystic artery typically arise, and why
does its origin matter for hepatic artery embolization?"* → "The cystic
artery typically arises from the right hepatic artery, which matters
because..."

Good:
```js
parts: [
  { label: 'Cystic artery origin', value: 'Right hepatic artery' },
  { label: 'Why it matters for hepatic artery embolization', value: '...' },
],
```

**One `parts` entry per genuinely distinct sub-question.** If the front
question has 2 or 3 separate asks, there must be 2 or 3 separate `parts`
entries — never fold the 2nd or 3rd ask into `findings`, into another
part's value, or (worst) into `pearl`.

**The "fused fact" exception** — the one real judgment call: if two asks are
*actually the same fact* stated two ways, don't force an artificial split.
Test: *if you removed one sub-question from the front text, would the
other part's value already contain that information?* If yes, they're
fused — leave it as one part.
- Fused example (leave as 1 part): "What is a replaced left hepatic artery,
  and **from where does it arise**?" → a replaced LHA is *defined by* its
  aberrant origin, so `{ label: 'Replaced left hepatic artery (RLHA)',
  value: 'Left hepatic artery arising from the left gastric artery instead
  of the proper hepatic artery' }` already answers both asks in one part.
- Not fused, must split: "What is subclavian steal syndrome, **what causes
  it**, and what is the imaging finding?" → the syndrome (retrograde flow)
  and its cause (proximal stenosis) are two separable facts even though
  related — give "What causes it" its own part.
- When genuinely unsure, split it. The cost of an extra short part is
  nothing; the cost of silently dropping an asked-for fact into a bullet is
  the exact bug this pass exists to fix.

**Multi-item values become a numbered list, never comma/and-joined prose.**
When a part's answer names 2+ discrete things, use an array value:
```js
{ label: 'Associated cardiovascular anomalies', value: ['Bicuspid aortic valve (75–80%)', 'VSD', 'PDA'] }
```
renders as 1. 2. 3., not "Bicuspid aortic valve, VSD, and PDA."

**`findings` under `define` = "Explanation", not more answer.** Bullets
placed in `findings` on a `define` card render under a small cyan
"EXPLANATION" header (same treatment as the page's "ANSWER" header, just
lower one level) — this is explicitly secondary/supplementary content
(mechanism detail, a related fact, something true but not literally asked
for). If a `findings` bullet is actually answering part of the original
question, it's misplaced — promote it to its own `parts` entry instead.

## The `compare` type

Use whenever the content is inherently two-or-more-entity side-by-side, or
a multi-branch numeric rule table.

**A well-designed table can itself answer more than one sub-question.**
Example: "What is Takayasu arteritis, how does it differ from giant cell
arteritis, and what are the imaging findings?" — a 3-row table (age/sex,
vessels, imaging) comparing Takayasu vs. GCA side-by-side already answers
all 3 asks (the juxtaposition itself IS "how it differs"). No `parts`
lead-in needed here.

**But if a sub-question's fact genuinely isn't captured by any table row or
column header, add a `parts` lead-in before the table for it.** Example:
"What is the ABI, what values indicate X vs Y, and what does an elevated
ABI suggest?" — the table covers the 2nd and 3rd asks (value→meaning rows),
but "what is the ABI" (the definition itself) isn't anywhere in the table,
so it needs its own `parts` entry:
```js
parts: [{ label: 'Ankle-brachial index (ABI)', value: 'Ratio of ankle systolic BP to brachial systolic BP, used to assess peripheral arterial disease' }],
comparisonTable: { ... },
```

Indications/contraindications/complications that apply generally (not
per-column) also belong in a `parts` lead-in — never stuffed into `pearl`
just because they don't fit a table row.

A table cell's `values[i]` can be a `string[]` to render as a bulleted
sub-list inside that cell, when one column's answer for a row is itself a
short list.

## The `findings` type

For true buzzword/term dumps with no real ranking. `terms` renders as
label chips with an inline clarifier (or a bulleted sub-list if the
clarifier is itself an array of facts). Add an `answer` lead-in whenever the
front question also asks "what is X" and that definition isn't otherwise
captured — don't leave a bare term list with no definition if one was
asked for. Use `findings` for anything else explicitly asked (e.g. "how is
dynamic imaging performed") that isn't a buzzword/term — never bury that in
`pearl` either.

## The "triple question" check — do this for every card

Front questions with 2+ "and"/wh-word clauses are not reliably caught by
one mechanical pattern (e.g. "What is PTC and what are the indications and
major risks?" only has one repeated "what", but is a genuine 3-ask
question). **Read every `define`/`compare`/`findings` card's front question
by hand and count the real, distinct sub-questions** (applying the "fused
fact" test above), then confirm the back has exactly that many labeled
answer sections (counting a `compare` table as covering whichever
sub-questions its rows/columns genuinely answer). Fix any card where a
real sub-question's answer is currently sitting in `findings`, folded into
another part's value, or in `pearl`.

## Validation checklist (run after converting a deck)

1. 0 cards missing `questionType`.
2. 0 legacy fields (`explanation`/`keyFact` — the pre-redesign field names).
3. 0 duplicate `id`s.
4. 0 schema issues (every type has its required field(s): `define` needs
   `parts` or `answer`; `findings` needs `terms`; `compare` needs
   `comparisonTable`; `threshold` needs `rule`; `differential` needs
   `ranked`; `imageId` needs `answer`).
5. 0 em-dash (`—`, U+2014) occurrences anywhere in the file.
6. `git diff --unified=0 -- src/data/decks/<deck>.js | grep -c "^[+-]\s*id:"` → `0`.

A quick Node script works well for 1-5 (load the file via a small
`export const X = ` → `module.exports.X = ` string replace + `new
Function('module','exports', src)` eval, flatten `subsections.flatMap(s =>
s.cards)`, then just walk the array checking the above). Write this script
fresh per session (it was only ever a scratchpad helper, not part of the
repo) — point it at whichever deck file you're converting.

## Rollout order

Already done: `ir.js` (reference/model deck — when in doubt about a
judgment call, find the closest analogous card in `ir.js` and match its
treatment exactly). Remaining, in order: `nucs.js`, `pediatric.js`, `gu.js`.
Convert one deck fully, run the full validation checklist, before moving to
the next.

**Important — `nucs.js`, `pediatric.js`, and `gu.js` are NOT in their
original state.** Earlier work-in-progress passes already converted many
cards in all three files to `questionType`, but using an older, pre-final
version of this pattern (before the terse-`parts`/numbered-list/
triple-question rules below were set). Do not assume an already-converted
card in these files is correct just because it has a `questionType` —
**every card in these decks (already-"converted" or not) needs to be
checked against every rule in this document**, not just the still-plain
`answer`/`explanation`/`keyFact` ones. Treat this exactly like the IR pass:
read each card fresh, fix anything that doesn't match this spec, and verify
with the full checklist at the end — the presence of `questionType` is not
itself evidence of correctness here.
