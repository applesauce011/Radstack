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
export const preRotationPrepSheet = {
  id: 'pre-rotation-prep',
  title: 'Pre-Rotation Prep',
  icon: 'backpack',
  dek: 'PACS basics, vocabulary, reading-room etiquette, and the fastest anatomy refresh before day one.',
  cards: [
    {
      title: '🗓️ Before You Start',
      facts: [
        'Request your PACS login a week early, in writing, and chase it',
        'Access setup routinely takes days plus a training module',
        'Ask in advance to be paged for procedures; nobody will track you down otherwise',
        'Know your goal for the rotation so you can say it in two sentences on day one',
      ],
    },
    {
      title: '🖥️ PACS Survival Checklist',
      facts: [
        'Open/filter the worklist by modality, date, priority, section',
        'Open a study and its prior side by side: the single most valuable click you can make',
        'Learn window/level keyboard shortcuts for lung, soft tissue, bone, brain',
        'Learn to link two series so they scroll together for comparison',
        'Find the report pane and prior reports',
      ],
    },
    {
      title: '🚫 PACS: Never Do This',
      facts: [
        'Never dictate, edit, or sign a report. It is a legal document',
        "Never photograph the screen: a data protection breach everywhere",
        'Never move, delete, or reassign studies',
        "Never leave a study open under someone else's login",
        'Record learning, never patient identifiers, in your own notes',
      ],
    },
    {
      title: '💬 Radiology Vocabulary',
      facts: [
        'Say opacity, not "shadow" or "density" for a white area',
        'Say consolidation/airspace opacity, not "infiltrate"',
        'Description order: modality → location → size → shape/margin → density/signal → change from prior',
        'Hedge with a reason attached: "limited by motion," "cannot exclude X on this projection"',
        'Say laterality out loud, first, every time. It prevents the costliest error',
      ],
    },
    {
      title: '🏢 Being Useful in the Reading Room',
      facts: [
        'Previewing the next case yourself before the resident opens it is the single highest-value habit',
        'Have a question ready for the gap between cases, not during dictation',
        'Never touch the dictaphone, mic, or someone else\'s worklist',
        'Bring back outcomes: "that mass was lymphoma on biopsy" is memorable',
        'Ask for feedback at the midpoint, not the end',
      ],
    },
    {
      title: '📅 Day-by-Day Prep Checklist',
      facts: [
        'Week 1: learn the software, people, and routine. Say yes to everything',
        'Week 2: start previewing cases before they\'re opened',
        'Week 3: commit out loud. Give a read, be wrong in public',
        'Week 4: work a subset of the list independently, ask for feedback',
      ],
    },
    {
      title: '🧠 Anatomy Refresh Priorities',
      facts: [
        'Neuro: vascular territories (ACA/MCA/PCA), the single highest-yield item overall',
        'Chest: lobes/fissures, mediastinal compartments, hilar structures',
        'Abdomen: Couinaud liver segments, aortic branch order, retroperitoneal organs',
        'MSK: carpal bones, elbow ossification centers, Salter-Harris growth plate zones',
        'Scroll a normal study of each type before looking at any abnormal ones',
      ],
    },
  ],
}
