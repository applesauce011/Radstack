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
export const crossSectionalAnatomySheet = {
  id: 'cross-sectional-anatomy',
  title: 'Cross-Sectional Anatomy',
  icon: 'puzzle',
  dek: 'Orientation rules and the landmark levels for head, chest, abdomen/pelvis, and spine, condensed for rapid recall.',
  cards: [
    {
      title: '🧭 Orientation Rule',
      facts: [
        'Axial and coronal images are viewed as if standing at the foot of the bed',
        "Patient's left is always on the right of your screen",
        'Find the vertebral body (posterior, midline) to fix your bearings fast',
        'The aorta (anterior and slightly left of the vertebral body) anchors the rest',
        'Side errors here are the highest-consequence orientation mistake in imaging',
      ],
    },
    {
      title: '🧠 CT Head: Key Levels',
      facts: [
        'Foramen magnum/medulla → pons/4th ventricle → midbrain/quadrigeminal cistern',
        'Basal ganglia/3rd ventricle (the "smiley face" level) → lateral ventricle bodies → vertex',
        'Basal cisterns efface early in mass effect, often before midline shift is visible',
        'Suprasellar cistern loses its star shape early in uncal herniation',
        'Read in brain, bone, and a narrowed stroke/subdural window, every time',
      ],
    },
    {
      title: '🩸 Hemorrhage Shapes (Head)',
      facts: [
        'Epidural: biconvex/lens-shaped, bounded by suture lines, often arterial',
        'Subdural: crescent-shaped, crosses sutures but not falx/tentorium, usually venous',
        'Subarachnoid: follows sulci/cisterns, no discrete collection',
        'Midline shift measured from septum pellucidum to the true anterior-posterior falx line',
      ],
    },
    {
      title: '🫁 CT Chest: Key Levels',
      facts: [
        'Thoracic inlet → aortic arch → aortopulmonary window → carina → 4-chamber heart → diaphragm',
        'Right lung: 3 lobes (major + minor fissure). Left lung: 2 lobes + lingula',
        'Mediastinal compartments: prevascular (4 Ts), visceral, paravertebral (neurogenic tumors)',
        'Right PA sits anterior/lateral to the bronchus; left PA arches over the left mainstem',
        'The costophrenic angles are the most sensitive spot for a small effusion, so check them first',
      ],
    },
    {
      title: '🫀 Abdomen/Pelvis: Upper Levels',
      facts: [
        'Liver dome → celiac axis (trident: hepatic/splenic/left gastric) → SMA origin → renal hila',
        'Couinaud liver segments I–VIII: segment number is the surgical language, memorize it',
        "Morrison's pouch: the most dependent space supine, the first place free fluid collects (FAST exam)",
        'Pancreas: head in the duodenal C-loop, neck at the SMV/portal confluence (resectability landmark)',
      ],
    },
    {
      title: '🦴 Abdomen/Pelvis: Lower Levels',
      facts: [
        'Aortic bifurcation ≈ L4 → iliac bifurcation → femoral heads/pubic symphysis',
        "Paracolic gutters connect to the pelvis, a route for spread (e.g. appendicitis → subphrenic abscess)",
        "Pelvic recesses: pouch of Douglas (female) or rectovesical pouch (male), most dependent upright",
        "Remember SAD PUCKER for retroperitoneal organs",
      ],
    },
    {
      title: '🦴 CT Spine: Levels & Zones',
      facts: [
        'Vertebral level ≠ nerve root level: in the neck, roots exit above their number (except C8)',
        'In thoracic/lumbar spine, roots exit below their same-numbered vertebra',
        'Conus medullaris ends ~L1–L2; below that is the cauda equina (safe level for LP)',
        'Canal zones: central → subarticular (lateral recess) → neural foramen → extraforaminal',
        'Pars interarticularis: classic site of spondylolysis, esp. at L5',
      ],
    },
    {
      title: '📐 Reformats Matter',
      facts: [
        'Anything running head-to-foot is easier to see on coronal/sagittal',
        'Ureter course, spinal canal, dissection flap, fracture line crossing a vertebral body',
        'Axial-only reading is a common reason a student misses what the resident sees instantly',
      ],
    },
  ],
}
