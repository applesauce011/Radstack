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
export const physicsSafetySheet = {
  id: 'physics-safety',
  title: 'Physics & Safety',
  icon: 'atom',
  dek: 'Density, windowing, MRI sequences, artifacts, dose, contrast, and MRI safety in quick-recall form.',
  cards: [
    {
      title: '🪜 Density Ladder',
      facts: [
        'Air: black, ~ -1000 HU',
        'Fat: dark grey, ~ -120 to -50 HU',
        'Fluid/soft tissue: grey, ~ -10 to +70 HU (indistinguishable on plain film)',
        'Bone: white, cortical bone often 1000+ HU',
        'Metal: bright white with streak, 2000+ HU',
        'Simple cyst under 20 HU; fat-containing lesion under -30 HU',
      ],
    },
    {
      title: '🖥️ Windowing Essentials',
      facts: [
        'Lung window (~1500/-600): pneumothorax, nodules, interstitial disease',
        'Soft tissue/mediastinum (~350/40): organs, nodes, fluid',
        'Bone window (~2000/400): fractures, cortical destruction',
        'Subdural window (~200/60): thin collections against the skull',
        'Every chest CT needs lung, soft tissue, and bone windows; one window alone isn\'t "normal"',
      ],
    },
    {
      title: '🧲 MRI Sequence Cheat',
      facts: [
        'Dark CSF = T1. Bright CSF = T2. Dark CSF + bright lesion = FLAIR',
        'T1 bright: fat, subacute blood, melanin, gadolinium',
        'T2 bright: edema, fluid, most tumors, inflammation',
        'DWI bright + ADC dark = true restricted diffusion (acute infarct, abscess)',
        'DWI bright + ADC bright = T2 shine-through, not true restriction',
        'STIR/fat-sat: fat dark, marrow edema bright. The go-to sequence for MSK and spine',
      ],
    },
    {
      title: '〰️ Artifacts Worth Naming',
      facts: [
        'Beam hardening/streak (CT): dark/bright bands from metal or dense bone',
        'Skin fold (radiograph): mimics pneumothorax but has lung markings on both sides',
        'Susceptibility/blooming (MRI, worst on GRE): signal dropout from blood or calcium',
        'Acoustic shadowing (US) behind an echogenic focus = stone',
        'Chemical shift (MRI): bright/dark rim at fat-water interfaces',
      ],
    },
    {
      title: '☢️ Radiation Dose in Context',
      facts: [
        'Chest radiograph ≈ a couple days of natural background',
        'CT head ≈ roughly 8 months of background',
        'CT abdomen/pelvis ≈ roughly a few years of background',
        'PET-CT is among the highest routine doses',
        'Natural background ≈ 3 mSv/year (US average)',
        'Stochastic risk model (linear no-threshold) is deliberately conservative, not a measured certainty',
      ],
    },
    {
      title: '💉 Contrast Reaction Severity',
      facts: [
        'Mild: limited urticaria, nausea, flushing → observe, antihistamine if bothersome',
        'Moderate: extensive urticaria, mild bronchospasm, facial edema → treat actively, keep IV in',
        'Severe: stridor, profound hypotension, arrest → epinephrine IM, call resuscitation team',
        'Vasovagal (bradycardia + hypotension) vs anaphylactoid (tachycardia): different treatment',
        'Epinephrine delay is the main driver of bad outcomes in severe reactions',
      ],
    },
    {
      title: '🧪 Gadolinium Classes',
      facts: [
        'Group I: older linear agents, most NSF cases, largely avoided now',
        'Group II: macrocyclic, workhorse, preferred in renal impairment',
        'NSF occurs almost only with severe renal impairment',
        'Gadolinium retention (brain deposition): no proven harm shown yet, still worth caution',
        'No meaningful cross-reactivity between iodinated and gadolinium reactions',
      ],
    },
    {
      title: '🧲 MRI Safety Zones',
      facts: [
        'The magnet is always on; no switch turns it off, even in a code',
        'Zone I: public. Zone II: screening. Zone III: restricted. Zone IV: scanner room',
        'Projectile hazard: ferromagnetic objects (O2 tanks, scissors, hairpins) accelerate into the bore',
        'Arrest in the scanner → remove patient from Zone IV first, resuscitate outside',
        'MR safe, MR conditional, and MR unsafe are not interchangeable; check the specific device',
      ],
    },
    {
      title: '🤰 Pregnancy Imaging Basics',
      facts: [
        'A needed study should not be withheld for pregnancy; a missed diagnosis is the bigger risk',
        'Ultrasound and non-contrast MRI are first-line; no ionizing radiation',
        'A single diagnostic study stays well under the ~50 mGy threshold of concern',
        'Iodinated contrast: acceptable when needed, no confirmed fetal harm',
        'Gadolinium: used only when benefit clearly outweighs risk',
        'Breastfeeding: no need to pump-and-dump after either contrast type',
      ],
    },
  ],
}
