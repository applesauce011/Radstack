// DRAFT CONTENT — pending clinical accuracy review before publishing.

/**
 * @typedef {Object} CheatSheetCard
 * @property {string} title       Short card title, 1-5 words, an emoji prefix is welcome and is drawn as its icon (e.g. "🧠 Hemorrhage Shapes"; see src/icons/icons.js)
 * @property {string[]} facts     3-6 short bullet facts. Each fact is a SHORT fragment or one short sentence (aim under ~90 characters), not a paragraph. Use "Term — definition" or "Term: fact" style where natural.
 */

/**
 * @typedef {Object} CheatSheet
 * @property {string} id          Matches the filename without extension, e.g. 'foundations'
 * @property {string} title       Display title, e.g. "Foundations"
 * @property {string} icon        Icon name from src/icons/icons.js
 * @property {string} dek         One short sentence describing what this sheet covers
 * @property {CheatSheetCard[]} cards   6-10 cards per sheet
 */

/** @type {CheatSheet} */
export const orderingCommunicatingSheet = {
  id: 'ordering-communicating',
  title: 'Ordering & Communicating',
  icon: 'phone',
  dek: 'Writing an indication that works, picking the right study, and handling critical results.',
  cards: [
    {
      title: '✍️ Bad vs Good Indication',
      facts: [
        '"Pain" → generic read. Better: "RUQ pain 2d, fever 38.6, WBC 16, + Murphy sign. Cholecystitis?"',
        '"SOB" → PE not considered. Better: name the risk factors + the actual question',
        '"Rule out fracture" → only the obvious bone checked. Give the evidence, not just the hypothesis',
        'Formula: Who (age/sex/status) + What (symptom/duration) + Findings + The question',
        'Never copy the last order\'s indication verbatim; it hides what actually changed',
      ],
    },
    {
      title: '📋 ACR Appropriateness Criteria',
      facts: [
        'Rated 1–9 by expert panel: 1–3 not appropriate, 4–6 may be, 7–9 usually appropriate',
        'Rated by "variant" (precise clinical scenario), not by complaint',
        'Don\'t quote a number from memory. Describe the direction instead ("favors CT with contrast")',
        'Highest-yield: uncomplicated low back pain <6 weeks, no red flags → imaging usually not appropriate',
      ],
    },
    {
      title: '🚨 Critical Results: Rules',
      facts: [
        'Critical findings (e.g. tension pneumothorax, dissection) go to a named person, in minutes',
        'A report posting to the chart is NOT communication by itself',
        'Recipient must read back the finding; radiologist documents who/how/when',
        'Student rule: never be the endpoint. Write it down, read it back, hand it to your resident',
        'An unanswered page does not discharge the obligation; escalation continues',
      ],
    },
    {
      title: '📖 Report Structure',
      facts: [
        'Clinical history → Comparison → Technique → Findings → Impression',
        '"No prior available" in Comparison is a real limitation, not boilerplate',
        'Impression answers the clinical question. Read it first, then comparison, then findings',
        'Certainty ladder: "diagnostic of" > "consistent with" > "suggestive of" > "cannot be excluded"',
        '"Clinical correlation advised" = a real request for your history/exam, not a brush-off',
        'An amended report supersedes the original; check for addenda',
      ],
    },
    {
      title: '🔭 Choosing the Right Study: Principles',
      facts: [
        'Ask: what is the question (not the symptom), and will the result change management?',
        'Least invasive test that answers it: ultrasound before CT, CT before MRI',
        'Check for contraindications first: pregnancy, renal function, prior reaction, pacemaker',
        'If unsure, call before ordering; a 30-second conversation gets a better-protocolled study',
      ],
    },
    {
      title: '🔭 Default First Study by Scenario',
      facts: [
        'RUQ pain → ultrasound. Flank pain/stone → non-contrast CT (US first in pregnancy)',
        'Suspected PE → CTPA (V/Q if contrast contraindicated)',
        'Acute stroke/head trauma → non-contrast CT head',
        'Suspected appendicitis (adult) → CT with IV contrast; ultrasound first in children/pregnancy',
        'Suspected DVT → compression ultrasound with Doppler',
        'Torsion and cauda equina are clinical diagnoses; imaging must never delay the call to the surgeon',
      ],
    },
    {
      title: '☎️ Calling It In',
      facts: [
        'State who you are, name the patient with two identifiers, state the finding in one sentence',
        'State what it means, then ask for read-back',
        'Confirm what happens next before hanging up',
        'Write down finding + radiologist name + time if you receive the call',
      ],
    },
  ],
}
