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
export const foundationsSheet = {
  id: 'foundations',
  title: 'Foundations',
  icon: 'xray',
  dek: 'The chain from order to report, common error traps, and the findings every student is expected to know.',
  cards: [
    {
      title: '🔗 Order → Report Chain',
      facts: [
        'Order placed → scheduled → protocolled (contrast? phases? body part)',
        'Technologist acquires → images land in PACS → worklist',
        'Resident or fellow reads first and dictates the prelim; the attending reviews and signs',
        'Signed report is the legal document; amendments supersede the prelim',
        'A protocol change usually means your indication could be answered better another way',
      ],
    },
    {
      title: '🔴 STAT vs Urgent vs Routine',
      facts: [
        'STAT: short window, radiologist interrupted if needed. Real emergencies only',
        'Urgent: read same day. The indication itself should make the urgency obvious',
        "Routine: read in worklist order. Don't flag routine as STAT to jump the queue",
        'A phone call moves a study faster than refreshing the chart',
      ],
    },
    {
      title: '🧠 Error Types to Know',
      facts: [
        'Satisfaction of search: the first finding stops the search, so a second finding gets missed',
        'Satisfaction of report: a prior conclusion gets accepted without a fresh look',
        'Anchoring: the clinical history locks in a diagnosis before the images are even read',
        'Inattentional blindness: an unexpected finding sits in plain view and never registers',
        'Under-reading: the finding is there, just outside the area you were focused on',
        'Habit: after any find, restart your search pattern from the beginning',
      ],
    },
    {
      title: '🫁 Fleischner: Solid Nodules',
      facts: [
        'Under 6mm, low risk: no routine follow-up',
        'Under 6mm, high risk: optional CT at 12 months',
        '6–8mm: CT at 6–12mo, consider a repeat at 18–24mo',
        'Over 8mm: consider CT at 3mo, PET-CT, or tissue sampling',
        'Applies to adults ~35+; not for screening (Lung-RADS) or known cancer',
      ],
    },
    {
      title: '🔍 Incidentaloma One-Liners',
      facts: [
        'Adrenal nodule under 10 HU non-contrast → lipid-rich adenoma, workup ends',
        'Renal lesion with simple fluid density and no enhancement: a simple cyst (Bosniak grades complexity)',
        'Hepatic lesion in non-cirrhotic liver, no risk factors: usually benign',
        "Pancreatic cyst: don't dismiss it. It has its own surveillance pathway",
      ],
    },
    {
      title: '🏷️ Buzzword Signs: Chest/Abdomen',
      facts: [
        'Silhouette sign: the border between same-density structures disappears, localizing an opacity to a lobe',
        'Deep sulcus sign: pneumothorax seen on a supine film',
        "Rigler's sign: gas visible on both sides of the bowel wall, meaning pneumoperitoneum",
        'Hyperdense MCA sign: acute thrombus in the middle cerebral artery',
        'Westermark sign: regional oligemia distal to a pulmonary embolus',
      ],
    },
    {
      title: '🏷️ Buzzword Signs: MSK/Neuro',
      facts: [
        'Codman triangle: elevated periosteum at the margin of an aggressive bone lesion',
        'Segond fracture: a lateral tibial avulsion strongly tied to ACL rupture',
        'Empty delta sign: venous sinus thrombosis',
        'Two traps: the same name can mean different things by system; a sign is suggestive, not diagnostic',
      ],
    },
    {
      title: '📍 Lines & Tubes: Where They Belong',
      facts: [
        'ETT tip: mid-trachea, about 5cm above the carina, neck neutral',
        'NG/OG tube: tip well below the diaphragm, side port past the GE junction',
        'Central line tip: cavoatrial junction or lower SVC',
        'Chest tube: all side holes should sit inside the pleural space',
        'IABP tip: just distal to the origin of the left subclavian',
      ],
    },
    {
      title: '🚨 The One That Kills',
      facts: [
        'An NG tube placed in the airway and then used for feeding causes chemical pneumonitis, even death',
        'Auscultation over the stomach does NOT confirm placement',
        'Confirm tip below the diaphragm on radiograph (or approved pH test) before feeding',
        'Sudden loss of left breath sounds after tube manipulation → think right mainstem intubation',
      ],
    },
  ],
}
