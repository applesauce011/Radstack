// ============================================================
// RadStack — Section topics
// ============================================================
// Three short topics per flashcard section, shown under a locked
// section on the public flashcard pages so visitors (and search
// engines) can see what the section covers without seeing cards.
//
// Keep each topic to one or two words. When you add a new section,
// add a line here; a section without one just shows no topics.
// Free and admin-only anatomy sections never show topics, so they
// are left out.
// ============================================================

export const SECTION_TOPICS = {
  // Neuroradiology
  'neuro-tumors':          ['Gliomas', 'Meningioma', 'CNS lymphoma'],
  'neuro-trauma':          ['Extra-axial hematomas', 'Axonal injury', 'Herniation'],
  'neuro-infection':       ['Brain abscess', 'Encephalitis', 'Opportunistic infections'],
  'neuro-demyelinating':   ['Multiple sclerosis', 'Neuromyelitis optica', 'ADEM'],
  'neuro-spine':           ['Disc disease', 'Cord tumors', 'Myelopathy'],
  'neuro-congenital':      ['Holoprosencephaly', 'Heterotopia', 'Schizencephaly'],
  'neuro-sella':           ['Sellar masses', 'Pituitary apoplexy', 'Ectopic pituitary'],
  'neuro-neurocutaneous':  ['NF1', 'NF2', 'Von Hippel-Lindau'],
  'neuro-metabolic':       ['Hepatic encephalopathy', 'CO poisoning', 'Methanol toxicity'],
  'neuro-hn':              ['Salivary glands', 'Neck cysts', 'Paragangliomas'],

  // Chest
  'chest-atelectasis':          ['Lobar collapse', 'Collapse signs', 'Rounded atelectasis'],
  'chest-airways':              ['Emphysema', 'Bronchiectasis', 'Tracheal disease'],
  'chest-ild':                  ['UIP pattern', 'Hypersensitivity pneumonitis', 'Sarcoidosis'],
  'chest-cystic':               ['LAM', 'Langerhans histiocytosis', 'Birt-Hogg-Dubé'],
  'chest-infection':            ['Tuberculosis', 'Fungal infection', 'Pneumocystis'],
  'chest-nodules-patterns':     ['Fleischner criteria', 'Lung-RADS', 'Nodule features'],
  'chest-tumors':               ['Lung cancer', 'Pancoast tumor', 'Carcinoid'],
  'chest-pulm-vascular':        ['Pulmonary embolism', 'Pulmonary hypertension', 'Pulmonary AVMs'],
  'chest-pleura':               ['Mesothelioma', 'Mediastinal masses', 'Asbestos disease'],
  'chest-lines-devices':        ['Tube positions', 'Aortic injury', 'Chest trauma'],
  'chest-radiation-iatrogenic': ['Radiation injury', 'Drug toxicity', 'Post-pneumonectomy'],

  // MSK
  'msk-trauma-named':  ['Wrist fractures', 'Ankle fractures', 'Avulsion fractures'],
  'msk-arthritis':     ['Rheumatoid arthritis', 'Crystal arthropathy', 'Spondyloarthropathy'],
  'msk-infection':     ['Osteomyelitis', 'Brodie abscess', 'Necrotizing fasciitis'],
  'msk-sports':        ['Rotator cuff', 'Knee ligaments', 'Shoulder instability'],
  'msk-metabolic':     ['DEXA', 'Hyperparathyroidism', 'Paget disease'],
  'msk-avn-marrow':    ['Avascular necrosis', 'Transient osteoporosis', 'Marrow reconversion'],
  'msk-joints':        ['Carpal instability', 'Knee MRI', 'Hip imaging'],
  'msk-developmental': ['Tarsal coalition', 'Perthes disease', 'Bone dysplasias'],
  'msk-systemic':      ['Hemochromatosis', 'Acromegaly', 'Hemophilia'],

  // Abdominal
  'abd-gi-stomach':      ['Gastric cancer', 'GIST', 'Gastric volvulus'],
  'abd-gi-smallbowel':   ['Celiac disease', 'Meckel diverticulum', 'Carcinoid'],
  'abd-gi':              ['Crohn disease', 'Colitis', 'Colorectal cancer'],
  'abd-liver':           ['Liver lesions', 'LI-RADS', 'Cirrhosis'],
  'abd-biliary':         ['Choledochal cysts', 'Cholangitis', 'Gallbladder disease'],
  'abd-pancreas':        ['Pancreatitis', 'Pancreatic cancer', 'Cystic lesions'],
  'abd-spleen':          ['Splenic masses', 'Accessory spleen', 'Splenic infarct'],
  'abd-peritoneum':      ['Internal hernias', 'Carcinomatosis', 'Mesenteritis'],
  'abd-vasculature':     ['Aortic aneurysm', 'Mesenteric ischemia', 'Retroperitoneal fibrosis'],
  'abd-hepatic-doppler': ['Portal vein', 'Hepatic veins', 'Tardus parvus'],
  'abd-abdominal-wall':  ['Diverticulitis', 'Gossypiboma', 'Ultrasound signs'],

  // Breast
  'breast-birads':          ['BI-RADS categories', 'Breast density', 'Asymmetries'],
  'breast-benign':          ['Cysts', 'Fibroadenoma', 'Phyllodes tumor'],
  'breast-malignant':       ['DCIS', 'Lobular carcinoma', 'Inflammatory cancer'],
  'breast-calcifications':  ['Benign morphology', 'Suspicious morphology', 'Distribution'],
  'breast-intervention':    ['High-risk screening', 'Biopsy technique', 'Nipple discharge'],
  'breast-imaging-special': ['Implant rupture', 'Gynecomastia', 'Male breast'],
  'breast-inflammatory':    ['Mastitis', 'Breast abscess', 'Granulomatous mastitis'],
  'breast-special2':        ['Normal variants', 'Pregnancy imaging', 'Localization'],
  'breast-pathways':        ['Palpable lumps', 'Discordant biopsy', 'Nipple discharge'],

  // Genitourinary
  'gu-renal':      ['Renal masses', 'Bosniak cysts', 'Pyelonephritis'],
  'gu-stones':     ['Urolithiasis', 'UPJ obstruction', 'Ureteral tumors'],
  'gu-bladder':    ['Bladder cancer', 'Bladder rupture', 'Urethral injury'],
  'gu-prostate':   ['PI-RADS', 'Prostate cancer', 'Zonal anatomy'],
  'gu-male':       ['Testicular tumors', 'Torsion', 'Epididymitis'],
  'gu-female':     ['Uterine anomalies', 'Adnexal masses', 'Endometrial cancer'],
  'abd-adrenal':   ['Adrenal adenoma', 'Adrenal washout', 'Pheochromocytoma'],
  'abd-renal':     ['Bosniak cysts', 'Renal masses', 'Renovascular disease'],
  'gu-transplant': ['Rejection', 'Vascular complications', 'PTLD'],

  // Pediatric
  'peds-cardiac':    ['Tetralogy', 'Transposition', 'Ebstein anomaly'],
  'peds-abdomen':    ['Pyloric stenosis', 'Malrotation', 'Pediatric tumors'],
  'peds-msk':        ['Salter-Harris', 'Elbow fractures', 'Pediatric hip'],
  'peds-neuro':      ['Germinal matrix', 'Myelination', 'Chiari malformations'],
  'peds-congenital': ['VACTERL', 'Down syndrome', 'Bowel atresias'],

  // Nuclear medicine
  'nucs-pet':       ['FDG biodistribution', 'Lung cancer', 'Treatment response'],
  'nucs-thyroid':   ['Radioiodine', 'Graves disease', 'Parathyroid'],
  'nucs-bone':      ['Superscan', 'Stress fractures', 'Paget disease'],
  'nucs-cardiac':   ['Perfusion SPECT', 'Viability', 'Stress agents'],
  'nucs-pulm':      ['V/Q scan', 'PIOPED II', 'Pregnancy'],
  'nucs-gi':        ['HIDA scan', 'Meckel scan', 'GI bleeding'],
  'nucs-renal':     ['MAG3', 'DMSA', 'Renal transplant'],
  'nucs-neuro':     ['Dementia', 'DaTscan', 'Brain death'],
  'nucs-infection': ['Gallium', 'WBC scan', 'Octreotide'],
  'nucs-other':     ['Cystography', 'MIBG', 'DOTATATE'],

  // Interventional
  'ir-vascular':   ['Aortic dissection', 'Endoleaks', 'Vasculitis'],
  'ir-techniques': ['Seldinger technique', 'Embolic agents', 'Catheters'],
  'ir-oncology':   ['TACE', 'Ablation', 'Y-90'],
  'ir-biliary':    ['TIPS', 'Biliary drainage', 'Mesenteric ischemia'],
  'ir-gu':         ['Nephrostomy', 'Varicocele', 'Pelvic congestion'],
  'ir-venous':     ['IVC filters', 'SVC syndrome', 'Thrombolysis'],
  'ir-msk':        ['Vertebroplasty', 'Osteoid osteoma', 'Hypothenar hammer'],
  'ir-neuro':      ['Adamkiewicz artery', 'Central lines', 'Gastrostomy'],

  // OB/GYN
  'ob-ectopic':                 ['Tubal ectopic', 'Scar ectopic', 'Heterotopic pregnancy'],
  'ob-gtt':                     ['Complete mole', 'Partial mole', 'Choriocarcinoma'],
  'ob-second-third':            ['Fetal biometry', 'Nuchal fold', 'Dating accuracy'],
  'ob-cervix':                  ['Cervical length', 'Vasa previa', 'Amniotic fluid'],
  'ob-placenta':                ['Placenta previa', 'Accreta spectrum', 'Abruption'],
  'ob-twins':                   ['Chorionicity', 'TTTS', 'TRAP sequence'],
  'ob-iugr':                    ['Growth restriction', 'Umbilical Doppler', 'Biophysical profile'],
  'ob-hydrops':                 ['Hydrops', 'Fetal anemia', 'Retained products'],
  'ob-brain':                   ['Ventriculomegaly', 'Chiari II', 'Holoprosencephaly'],
  'ob-spine':                   ['Myelomeningocele', 'Skeletal dysplasias', 'Sacrococcygeal teratoma'],
  'ob-thorax':                  ['Diaphragmatic hernia', 'CPAM', 'Fetal echo'],
  'ob-abdomen':                 ['Omphalocele', 'Duodenal atresia', 'Echogenic bowel'],
  'ob-gu':                      ['Hydronephrosis', 'Urethral valves', 'Cystic kidneys'],
  'ob-trisomies':               ['Trisomies', 'VACTERL', 'Amniotic bands'],
  'ob-maternal':                ['HELLP', 'Sheehan syndrome', 'Postpartum complications'],
  'ob-fetal-face':              ['Nasal bone', 'Soft markers', 'Cystic hygroma'],
  'ob-first-trimester-anatomy': ['11–14 weeks', 'Embryo anatomy'],

  // Cardiac
  'cardiac-coronary':       ['Coronary CTA', 'Anomalous coronaries', 'Myocardial bridging'],
  'cardiac-nuclear':        ['Perfusion imaging', 'Viability', 'Cardiac amyloid'],
  'cardiac-mri':            ['Late enhancement', 'Phase contrast', 'Myocarditis'],
  'cardiac-ischemic':       ['Infarct patterns', 'Stress imaging', 'Mitral regurgitation'],
  'cardiac-cardiomyopathy': ['HCM', 'Amyloidosis', 'ARVC'],
  'cardiac-valves':         ['Aortic stenosis', 'Bicuspid valve', 'Mitral disease'],
  'cardiac-pericardium':    ['Effusion', 'Tamponade', 'Constriction'],
  'cardiac-masses':         ['Myxoma', 'Fibroelastoma', 'Cardiac sarcoma'],
  'cardiac-congenital':     ['Septal defects', 'Coarctation', 'Anomalous veins'],
  'cardiac-great-vessels':  ['Subclavian steal', 'Aberrant subclavian', 'Vascular rings'],
  'cardiac-surgery':        ['Fontan', 'Glenn shunt', 'Bentall'],
  'cardiac-devices':        ['Pacemakers', 'ICDs', 'Assist devices'],

  // Physics
  'physics-xray':         ['X-ray production', 'Photoelectric effect', 'Fluoroscopy'],
  'physics-mammo':        ['X-ray spectrum', 'Glandular dose', 'Magnification'],
  'physics-ct':           ['Hounsfield units', 'CTDI', 'CT artifacts'],
  'physics-dosimetry':    ['Dose units', 'Dose limits', 'Inverse square'],
  'physics-radiobiology': ['Deterministic effects', 'Stochastic effects', 'Fetal dose'],
  'physics-mri':          ['Pulse sequences', 'MRI artifacts', 'MRI safety'],
  'physics-ultrasound':   ['Resolution', 'US artifacts', 'Doppler'],
  'physics-nucs':         ['Radioactive decay', 'Half-life', 'Gamma camera'],
  'physics-stats':        ['Sensitivity', 'ROC curves', 'Predictive values'],
}

export function getSectionTopics(sectionId) {
  return SECTION_TOPICS[sectionId] || []
}
