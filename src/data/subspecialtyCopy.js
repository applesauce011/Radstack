// ============================================================
// Public-page wording for each subspecialty
// ============================================================
// `name` is the phrase people type into Google ("Neuroradiology
// flashcards", "Radiology physics flashcards"), used in page titles and
// headings. It can differ from the in-app tab label in config.js.
//
// `short` is the compact label for tight spots (tiles, footer links),
// where the page around it already says what kind of page it links to.
//
// `intro` is the one-paragraph summary at the top of each public
// flashcard page. Keep it to what the cards really cover: it's the main
// text that makes each page different from the other eleven.
// ============================================================

export const SUBSPECIALTY_COPY = {
  neuro: {
    name: 'Neuroradiology',
    short: 'Neuroradiology',
    intro: 'Neuroradiology flashcards that run from the hyperacute stroke signs you can\'t miss to brain tumors, head trauma, infection, demyelinating disease, the spine, congenital malformations, the sella and skull base, neurocutaneous syndromes and head and neck cases.',
  },
  chest: {
    name: 'Chest Radiology',
    short: 'Chest',
    intro: 'Chest radiology flashcards covering lobar collapse and chest radiograph signs, airways disease and COPD, interstitial and cystic lung disease, infection, pulmonary nodules, thoracic tumors, pulmonary vascular disease, the pleura and mediastinum, and lines, tubes and devices.',
  },
  msk: {
    name: 'MSK Radiology',
    short: 'MSK',
    intro: 'Musculoskeletal radiology flashcards covering named fractures and eponyms, arthritis and crystal disease, bone and soft tissue tumors, osteomyelitis, sports injuries and tendons, metabolic bone disease, AVN and marrow, and joint-by-joint high-yield facts.',
  },
  abdominal: {
    name: 'Abdominal Radiology',
    short: 'Abdominal',
    intro: 'Abdominal radiology flashcards that work through the esophagus, stomach, small bowel and the rest of the GI tract, then the liver, biliary system, pancreas, spleen, peritoneum and mesentery, the abdominal vessels and hepatic Doppler.',
  },
  breast: {
    name: 'Breast Imaging',
    short: 'Breast',
    intro: 'Breast imaging flashcards covering technique, BI-RADS and reporting, benign masses, malignancy, calcifications, biopsy and staging, implants and the male breast, inflammatory disease, normal variants and the next-step pathways that come up on the exam.',
  },
  gu: {
    name: 'Genitourinary Radiology',
    short: 'Genitourinary',
    intro: 'GU radiology flashcards covering the retroperitoneum and adrenal glands, renal masses, stones and obstruction, the bladder and urethra, the prostate, the scrotum, the female pelvis, uterus and ovaries, and renal transplant imaging.',
  },
  pediatric: {
    name: 'Pediatric Radiology',
    short: 'Pediatric',
    intro: 'Pediatric radiology flashcards covering the neonatal and pediatric chest, pediatric cardiac imaging, the pediatric abdomen, pediatric MSK, pediatric neuro, and congenital and syndromic conditions.',
  },
  nucs: {
    name: 'Nuclear Medicine',
    short: 'Nuclear Medicine',
    intro: 'Nuclear medicine flashcards covering radiopharmacy and physics, oncologic PET/CT, thyroid and parathyroid imaging, bone scans, nuclear cardiology, V/Q scans, hepatobiliary and GI studies, renal scans, brain SPECT and PET, and infection imaging.',
  },
  ir: {
    name: 'Interventional Radiology',
    short: 'Interventional',
    intro: 'Interventional radiology flashcards covering vascular anatomy, arterial and venous intervention, IR tools and techniques, oncologic, biliary and GI intervention, genitourinary procedures, MSK and spine procedures, and neuro IR and access devices.',
  },
  obstetrics: {
    name: 'OB/GYN Imaging',
    short: 'OB/GYN',
    intro: 'Obstetric and gynecologic imaging flashcards covering early pregnancy and viability, ectopic pregnancy, gestational trophoblastic disease, fetal measurements and Doppler, the placenta, cervix and cord, twins, fetal anomalies from the brain to the GU tract, trisomies and maternal conditions.',
  },
  cardiac: {
    name: 'Cardiac Imaging',
    short: 'Cardiac',
    intro: 'Cardiac imaging flashcards covering cardiac anatomy, coronary CT angiography, nuclear cardiology, cardiac MRI technique, ischemic and non-ischemic cardiomyopathy, valvular and pericardial disease, cardiac masses, congenital heart disease and post-operative imaging.',
  },
  physics: {
    name: 'Radiology Physics',
    short: 'Physics',
    intro: 'Radiology physics flashcards for the physics part of the Core Exam: contrast media, X-ray and fluoroscopy, mammography, CT, dosimetry and radiation safety, radiation biology, MRI, ultrasound, nuclear medicine physics, and image quality and statistics.',
  },
}

export function subspecialtyName(id, fallback = '') {
  return SUBSPECIALTY_COPY[id]?.name || fallback
}

export function subspecialtyShortName(id, fallback = '') {
  return SUBSPECIALTY_COPY[id]?.short || SUBSPECIALTY_COPY[id]?.name || fallback
}
