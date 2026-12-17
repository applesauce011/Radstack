// ============================================================
// RadStack: Genitourinary Deck
// ============================================================
// Naming convention: gu-[section]-[###]
// ============================================================

export const guSubsections = [
  { id: 'gu-retroperitoneum', label: 'Retroperitoneum & Adrenal', cards: [
    {
      id: 'gu-retroperitoneum-001',
      front: {
        question: 'What are the three compartments of the retroperitoneum and their contents?',
        hint: 'Separated by anterior/posterior renal fascia and lateroconal fascia',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Anterior pararenal space', clarifier: 'Colon, duodenum, pancreas' },
          { label: 'Perirenal space', clarifier: 'Kidneys, proximal ureter, adrenals' },
          { label: 'Posterior pararenal space', clarifier: 'Fat only' },
        ],
        pearl: "Gerota's fascia (anterior renal fascia) and Zuckerkandl's fascia (posterior renal fascia) separate the compartments; the perirenal space is the key one, containing kidneys, adrenals, and proximal ureters.",
        radiopaediaUrl: 'https://radiopaedia.org/articles/retroperitoneal-spaces',
        tags: ['anatomy', 'CT', 'retroperitoneum', 'fascia'],
      },
    },
    {
      id: 'gu-retroperitoneum-002',
      front: {
        question: 'What is the most common primary malignant retroperitoneal tumor in adults, and what is its imaging hallmark?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Most common primary malignant retroperitoneal tumor in adults', value: 'Liposarcoma' },
          { label: 'Imaging hallmark', value: 'A fat-containing retroperitoneal mass' },
        ],
        findings: [
          'The well-differentiated subtype is most common and predominantly fatty',
          'More aggressive subtypes (myxoid, round-cell, pleomorphic, dedifferentiated) have minimal macroscopic fat and may be indistinguishable from other sarcomas',
        ],
        pearl: 'Do NOT call a retroperitoneal fatty mass a lipoma: fat-containing retroperitoneal lesions are liposarcoma until proven otherwise. Fat plus calcification favors liposarcoma over AML.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/retroperitoneal-liposarcoma',
        tags: ['CT', 'retroperitoneum', 'tumor', 'liposarcoma', 'fat'],
      },
    },
    {
      id: 'gu-retroperitoneum-003',
      front: {
        question: 'What is retroperitoneal fibrosis, what does it do to the ureters on imaging, and what is its most common cause?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Retroperitoneal fibrosis (RPF)', value: 'Fibro-inflammatory tissue encasing retroperitoneal structures' },
          { label: 'Effect on the ureters', value: 'Causes medial ureteral deviation and obstruction' },
          { label: 'Most common cause', value: 'About 75% is idiopathic (Ormond disease)' },
        ],
        findings: [
          'Causes a soft tissue mantle around the aorta, IVC, and iliac vessels, with medial deviation and "waisting" of the ureters',
          'Unlike malignant lymphadenopathy, RPF rarely displaces the aorta anteriorly',
          'Associated with IgG4-related disease, medications (methysergide, ergotamine), and malignancy (~10%)',
        ],
        pearl: 'Active disease is FDG-avid and gallium-avid; late/fibrotic disease is cold.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/retroperitoneal-fibrosis',
        tags: ['CT', 'MRI', 'retroperitoneum', 'fibrosis', 'ureter'],
      },
    },
    {
      id: 'gu-retroperitoneum-004',
      front: {
        question: 'What are the CT criteria for diagnosing an adrenal adenoma on noncontrast imaging, and what is the washout threshold on adrenal protocol CT?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Criterion'],
          rows: [
            { label: 'Noncontrast attenuation', values: ['≤ 10 HU = adenoma'] },
            { label: 'If > 10 HU (absolute washout)', values: ['≥ 60% = adenoma'] },
            { label: 'If > 10 HU (relative washout)', values: ['≥ 40% = adenoma'] },
          ],
        },
        pearl: 'Absolute washout = (E−D)/(E−U) × 100; relative washout = (E−D)/E × 100, where U = unenhanced, E = enhanced (60s), D = delayed (15 min). About 70–80% of adenomas are lipid-rich (≤10 HU).',
        radiopaediaUrl: 'https://radiopaedia.org/articles/adrenal-adenoma',
        tags: ['CT', 'adrenal', 'adenoma', 'washout', 'incidentaloma'],
      },
    },
    {
      id: 'gu-retroperitoneum-005',
      front: {
        question: 'How does MRI chemical shift imaging diagnose a lipid-rich adrenal adenoma, and what is the mechanism?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Diagnostic finding', value: 'Signal drop-out on out-of-phase (OOP) images compared to in-phase (IP) images' },
          { label: 'Mechanism', value: 'Adenomas contain intracytoplasmic lipid; on GRE chemical shift imaging, fat and water protons cancel each other out on OOP images because they resonate at different frequencies' },
        ],
        findings: [
          'Metastases generally do not suppress on OOP images',
        ],
        pearl: 'Exceptions that can rarely drop out too: clear cell RCC metastasis, HCC metastasis, and well-differentiated adrenocortical carcinoma.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/adrenal-adenoma',
        tags: ['MRI', 'adrenal', 'adenoma', 'chemical-shift', 'lipid'],
      },
    },
    {
      id: 'gu-retroperitoneum-006',
      front: {
        question: 'What is an adrenal myelolipoma, and what is its pathognomonic imaging feature?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Adrenal myelolipoma', value: 'A benign adrenal neoplasm of myeloid cells and fat' },
          { label: 'Pathognomonic imaging feature', value: 'Macroscopic fat in an adrenal mass is virtually diagnostic' },
        ],
        findings: [
          'Usually an incidental finding and can be large (>4 cm)',
          'A retroperitoneal liposarcoma may mimic a myelolipoma, but typically displaces rather than arises from the adrenal',
        ],
        pearl: 'Do not confuse with AML (angiomyolipoma) despite the similar name: myelolipoma is adrenal, AML is renal.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/adrenal-myelolipoma',
        tags: ['CT', 'MRI', 'adrenal', 'myelolipoma', 'fat', 'benign'],
      },
    },
    {
      id: 'gu-retroperitoneum-007',
      front: {
        question: 'What is a pheochromocytoma, and what are its classic MRI features and associated syndromes?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Pheochromocytoma', value: 'A catecholamine-secreting neuroendocrine tumor of the adrenal medulla' },
          { label: 'Classic MRI features', value: 'T2 hyperintense "light bulb sign" with avid enhancement' },
          { label: 'Associated syndromes', value: 'MEN 2A/2B, VHL, NF1' },
        ],
        findings: [
          'Arises from chromaffin cells, causing episodic hypertension, headaches, and diaphoresis',
          'Can be large, heterogeneous, and cystic/necrotic, with variable washout',
        ],
        pearl: '"10% rule": 10% malignant, 10% bilateral, 10% extra-adrenal, 10% pediatric. Most common extra-adrenal site: organ of Zuckerkandl (aortic bifurcation to bladder).',
        radiopaediaUrl: 'https://radiopaedia.org/articles/phaeochromocytoma',
        tags: ['MRI', 'CT', 'adrenal', 'pheochromocytoma', 'tumor', 'neuroendocrine'],
      },
    },
    {
      id: 'gu-retroperitoneum-008',
      front: {
        question: 'What characterizes adrenal cortical carcinoma on imaging, and what hormonal syndromes may it cause?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Imaging characterization', value: 'A large (>4 cm), heterogeneous adrenal mass with internal necrosis/hemorrhage' },
          { label: 'Hormonal syndromes', value: 'Cushing syndrome, hyperaldosteronism, and/or virilization in about 66% of cases' },
        ],
        findings: [
          'A rare malignancy (prevalence ~1 in 1,000,000)',
          'Does not meet CT washout criteria for adenoma',
          'May show calcification in addition to necrosis and hemorrhage',
        ],
        pearl: 'Any adrenal mass >4 cm without diagnostic features of adenoma or myelolipoma is suspicious. Combined hypercortisolism plus hyperandrogenism (disordered hormone production) distinguishes ACC from an isolated Conn adenoma.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/adrenal-cortical-carcinoma',
        tags: ['CT', 'adrenal', 'carcinoma', 'malignant', 'tumor'],
      },
    },
    {
      id: 'gu-retroperitoneum-009',
      front: {
        question: 'What syndromes are associated with pheochromocytoma/paraganglioma, and what nuclear medicine studies detect extra-adrenal disease?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'MEN 2A / MEN 2B', clarifier: 'Typically bilateral intra-adrenal pheochromocytomas' },
          { label: 'VHL, NF1', clarifier: 'Hereditary tumor syndromes with pheochromocytoma risk' },
          { label: 'Hereditary paraganglioma-pheochromocytoma (SDHx)', clarifier: '50% risk of malignant pheochromocytoma' },
          { label: 'Detection of extra-adrenal disease', clarifier: 'I-123 MIBG, In-111 pentetreotide, Ga-68 DOTATATE PET/CT' },
        ],
        pearl: 'Bladder paraganglioma causes post-micturition syncope from catecholamine release during urination. Ga-68 DOTATATE PET/CT has high sensitivity for somatostatin receptor-expressing tumors.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/paraganglioma',
        tags: ['nuclear-medicine', 'adrenal', 'pheochromocytoma', 'paraganglioma', 'hereditary'],
      },
    },
    {
      id: 'gu-retroperitoneum-010',
      front: {
        question: 'What causes adrenal hemorrhage, and how is it distinguished from an adrenal mass on CT?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Causes', value: ['Anticoagulation', 'Trauma', 'Underlying malignancy', 'Waterhouse-Friderichsen syndrome (Neisseria meningitidis)'] },
          { label: 'Distinguishing from an adrenal mass on CT', value: 'Lack of enhancement and rapid onset' },
        ],
        findings: [
          'Hyperattenuating, heterogeneous on noncontrast CT, with NO enhancement on any postcontrast phase',
          'Rapid appearance of a new adrenal "mass" (vs. prior imaging) confirms hemorrhage; follow-up imaging confirms resolution',
          'Bilateral adrenal hemorrhage (Waterhouse-Friderichsen) causes acute adrenal insufficiency',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/adrenal-haemorrhage',
        tags: ['CT', 'adrenal', 'hemorrhage', 'trauma'],
      },
    },
    {
      id: 'gu-adrenal-extra-001',
      front: {
        question: 'What is Conn syndrome, and why are adrenal adenomas responsible for it typically difficult to detect on CT?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Conn syndrome', value: 'Primary hyperaldosteronism from an adrenal adenoma, causing hypertension and hypokalemia' },
          { label: 'Why detection on CT is difficult', value: 'Adenomas are typically small (<1 cm) and may be missed; adrenal venous sampling is used to localize the side' },
        ],
        findings: [
          'Adrenal venous sampling (AVS) is the most accurate method to lateralize the source and is performed before adrenalectomy',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/primary-hyperaldosteronism',
        tags: ['CT', 'adrenal', 'Conn', 'adenoma', 'hyperaldosteronism'],
      },
    },
    {
      id: 'gu-adrenal-extra-002',
      front: {
        question: 'What are the causes of adrenal calcification, and what are the causes of adrenal insufficiency (Addison disease)?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Adrenal calcification causes', clarifier: 'Prior hemorrhage, granulomatous disease (TB, histoplasmosis), Wolman disease' },
          { label: 'Addison disease causes', clarifier: 'Autoimmune destruction (most common in developed countries), TB (most common worldwide), metastases, adrenal hemorrhage' },
        ],
        findings: [
          'TB is the classic infectious cause of adrenal calcification',
          'Waterhouse-Friderichsen syndrome is post-hemorrhagic adrenal failure from Neisseria meningitidis septicemia',
          'Substantial bilateral destruction (more than 90% of adrenal cortex) is required to produce adrenal insufficiency',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/addison-disease',
        tags: ['CT', 'XR', 'adrenal', 'calcification', 'Addison', 'insufficiency'],
      },
    },
    {
      id: 'gu-retroperitoneum-011',
      front: {
        question: 'Which part of the pancreas and which part of the rectum are not retroperitoneal?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Pancreas', value: 'The tail' },
          { label: 'Rectum', value: 'The lower third' },
        ],
        findings: [
          'The rest of the pancreas, most of the duodenum, the ascending and descending colon and the upper two-thirds of the rectum are retroperitoneal. These two exceptions are the classic trick.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/retroperitoneum',
      },
    },
    {
      id: 'gu-retroperitoneum-012',
      front: {
        question: 'What is the most common retroperitoneal malignancy overall?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Answer', value: 'Lymphoma' },
        ],
        findings: [
          'About 75% of primary retroperitoneal tumors are malignant, and liposarcoma is the most common primary one. Lymphoma still leads overall because nodal disease is so common.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/primary-retroperitoneal-neoplasms',
      },
    },
    {
      id: 'gu-retroperitoneum-013',
      front: {
        question: 'Bulky retroperitoneal nodes: how does non-Hodgkin lymphoma spread compared with Hodgkin?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Non-Hodgkin', 'Hodgkin'],
          rows: [
            { label: 'Pattern', values: ['Large nodes that skip groups; often in the mesentery', 'Para-aortic nodes early, spreading to the next group in order'] },
          ],
        },
        findings: [
          'Hodgkin moves from one node chain to the next; non-Hodgkin jumps around. After treatment, FDG PET separates live tumor from scar.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/hodgkin-lymphoma',
      },
    },
    {
      id: 'gu-retroperitoneum-014',
      front: {
        question: 'A soft-tissue mantle surrounds the aorta. How do you tell lymphoma from retroperitoneal fibrosis?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Lymphoma', 'Retroperitoneal fibrosis'],
          rows: [
            { label: 'Aorta', values: ['Lifted forward off the spine', 'Stays in place'] },
            { label: 'Ureters', values: ['Pushed aside', 'Pulled medially and obstructed'] },
          ],
        },
        findings: [
          'Lymphoma also often extends above the renal arteries, which RPF rarely does. Erdheim-Chester disease is the zebra third choice, with symmetric sclerosis of the leg metaphyses.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/retroperitoneal-fibrosis-1',
      },
    },
    {
      id: 'gu-retroperitoneum-015',
      front: {
        question: 'Rank the causes of spontaneous retroperitoneal hemorrhage, from most to least common.',
      },
      back: {
        questionType: 'differential',
        ranked: [
          { label: 'Over-anticoagulation', clarifier: '' },
          { label: 'Ruptured or leaking aortic aneurysm', clarifier: '' },
          { label: 'Bleeding renal tumor: RCC or AML', clarifier: '' },
        ],
        pearl: 'Check the clotting numbers first. A large AML or RCC bleeding around the kidney is called Wunderlich syndrome.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/retroperitoneal-haemorrhage',
      },
    },
    {
      id: 'gu-retroperitoneum-016',
      front: {
        question: 'Lobulated soft-tissue masses along the spine in a patient with thalassemia. Diagnosis?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Diagnosis', value: 'Extramedullary hematopoiesis' },
        ],
        findings: [
          'When the marrow can\'t keep up, blood-forming tissue grows outside it, often beside the spine. The look is nonspecific, so the history of anemia makes the call.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/extramedullary-haematopoiesis',
      },
    },
  ]},

  { id: 'gu-renal', label: 'Kidneys & Renal Masses', cards: [
    {
      id: 'gu-renal-001',
      front: {
        question: 'What are the normal CT phases used in renal mass evaluation, and what is the primary utility of each?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Noncontrast', clarifier: 'Fat, calcification, baseline HU' },
          { label: 'Nephrographic phase (100s)', clarifier: 'Mass detection and enhancement, most sensitive for tumor detection' },
          { label: 'Excretory phase (8–15 min)', clarifier: 'Collecting system, urothelium' },
        ],
        pearl: 'Enhancement = an increase of ≥20 HU from noncontrast to nephrographic phase. Equivocal: 10–19 HU. No enhancement: <10 HU.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/ct-urography',
        tags: ['CT', 'kidney', 'renal-mass', 'protocol', 'enhancement'],
      },
    },
    {
      id: 'gu-renal-002',
      front: {
        question: 'Summarize the 2019 Bosniak classification of cystic renal masses and the malignancy risk for each category.',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Malignancy risk', 'Management'],
          rows: [
            { label: 'I', values: ['< 1%', 'Simple cyst, no follow-up'] },
            { label: 'II', values: ['< 1%', 'Thin septa/wall that may enhance, no follow-up'] },
            { label: 'IIF', values: ['0–38%', 'Follow-up required'] },
            { label: 'III', values: ['~50%', 'Surgical or close follow-up'] },
            { label: 'IV', values: ['~90%', 'Surgical excision'] },
          ],
        },
        pearl: 'IIF violates Category II rules but has no enhancing thick (≥4 mm) septa/wall; III requires an enhancing thick wall/septum; IV requires an enhancing nodule. Calcification alone does NOT upgrade a category (this was removed in the 2019 criteria).',
        radiopaediaUrl: 'https://radiopaedia.org/articles/bosniak-classification-of-renal-cystic-masses-2',
        tags: ['CT', 'MRI', 'kidney', 'cystic-mass', 'Bosniak', 'classification'],
      },
    },
    {
      id: 'gu-renal-003',
      front: {
        question: 'What are the classic imaging features of clear cell RCC, papillary RCC, and chromophobe RCC, and how does enhancement differ?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Clear cell', 'Papillary', 'Chromophobe'],
          rows: [
            { label: 'Enhancement', values: ['Avid, equal to cortex on CMP', 'Hypovascular, less than cortex', 'Intermediate'] },
            { label: 'T2 signal', values: ['Hyperintense', 'Hypointense', 'Variable'] },
            { label: 'Notes', values: ['Most common (~75%), most aggressive', 'Enters the "T2 dark cyst" differential', 'Best prognosis (~90% 5-year survival)'] },
          ],
        },
        pearl: 'Chromophobe RCC is associated with Birt-Hogg-Dubé syndrome. All RCC subtypes metastasize to bone as LYTIC lesions. Sarcomatoid differentiation can arise from any subtype and portends a poor prognosis.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-cell-carcinoma-1',
        tags: ['CT', 'MRI', 'kidney', 'RCC', 'renal-cell-carcinoma', 'tumor'],
      },
    },
    {
      id: 'gu-renal-004',
      front: {
        question: 'What is the diagnostic significance of macroscopic fat in a non-calcified renal lesion, and what is the exception?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Diagnostic significance', value: 'Diagnostic of angiomyolipoma (AML)' },
          { label: 'Exception', value: 'Calcification in a fat-containing lesion raises suspicion for RCC instead' },
        ],
        findings: [
          'AML is a benign hamartoma of blood vessels, smooth muscle, and fat, the most common benign renal neoplasm',
          'Most are sporadic (unilateral, solitary), but 40% are associated with tuberous sclerosis (multiple, bilateral)',
        ],
        pearl: 'AML >4 cm carries an increased risk of spontaneous hemorrhage from microaneurysm rupture.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-angiomyolipoma',
        tags: ['CT', 'MRI', 'kidney', 'AML', 'angiomyolipoma', 'fat', 'benign'],
      },
    },
    {
      id: 'gu-renal-005',
      front: {
        question: 'What are the key imaging features of oncocytoma, and how does it differ from RCC on imaging?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Key imaging features', value: 'Homogeneous enhancement, a central scar (33%), spoke-wheel vascularity on Doppler, and the segmental enhancement inversion sign' },
          { label: 'How it differs from RCC', value: 'Imaging cannot reliably differentiate oncocytoma from RCC' },
        ],
        findings: [
          'Segmental enhancement inversion: one part of the tumor is brighter early and darker late, while the other part does the opposite',
          'On PET, oncocytoma is typically HOTTER than renal parenchyma (the opposite of RCC, which is typically cold)',
        ],
        pearl: 'Despite these features, most oncocytomas still undergo biopsy or resection since imaging cannot exclude RCC.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-oncocytoma',
        tags: ['CT', 'MRI', 'ultrasound', 'kidney', 'oncocytoma', 'benign', 'tumor'],
      },
    },
    {
      id: 'gu-renal-006',
      front: {
        question: 'What are the inherited syndromes associated with renal cell carcinoma and what tumor type does each predispose to?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'VHL', clarifier: 'Bilateral clear cell RCC' },
          { label: 'Birt-Hogg-Dubé', clarifier: 'Chromophobe RCC + oncocytomas' },
          { label: 'Tuberous sclerosis', clarifier: 'Bilateral AMLs (+ slightly increased RCC risk)' },
          { label: 'Hereditary papillary RCC (MET mutation)', clarifier: 'Bilateral papillary RCC' },
          { label: 'HLRCC (FH mutation)', clarifier: 'Papillary RCC + uterine leiomyomas' },
          { label: 'Sickle cell trait', clarifier: 'Medullary RCC' },
        ],
        pearl: 'VHL (chromosome 3) also causes renal cysts, pheochromocytomas, CNS hemangioblastomas, and pancreatic cysts/neuroendocrine tumors. Tuberous sclerosis causes bilateral AMLs in 50% of patients, but RCC occurs in only ~2–3%.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/von-hippel-lindau-disease',
        tags: ['CT', 'MRI', 'kidney', 'RCC', 'hereditary', 'VHL', 'tuberous-sclerosis'],
      },
    },
    {
      id: 'gu-renal-007',
      front: {
        question: 'What is renal medullary carcinoma, and with what condition is it associated?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Renal medullary carcinoma', value: 'An aggressive, infiltrative central renal mass; mean survival about 15 months' },
          { label: 'Associated condition', value: 'Sickle cell TRAIT (not disease), occurring in young adult males' },
        ],
        findings: [
          'Arises from collecting duct cells in the renal medulla',
          'CT: ill-defined, infiltrative, hypovascular central mass with necrosis and hemorrhage',
          'Mimics renal TCC, which occurs in an older population',
        ],
        pearl: 'Not to be confused with collecting duct carcinoma, which it resembles. Responds poorly to chemotherapy.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-medullary-carcinoma',
        tags: ['CT', 'kidney', 'RCC', 'medullary', 'sickle-cell', 'tumor'],
      },
    },
    {
      id: 'gu-renal-008',
      front: {
        question: 'What are the common imaging presentations of renal lymphoma?',
        hint: 'Most common pattern involves bilateral involvement',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Multiple bilateral hypoechoic/hypoenhancing masses', clarifier: 'Most common pattern (~50%)' },
          { label: 'Diffuse infiltration', clarifier: 'Causes nephromegaly, preserves the normal reniform shape' },
          { label: 'Direct retroperitoneal extension', clarifier: 'Tumor invades the kidney from adjacent retroperitoneal disease' },
          { label: 'Solitary mass', clarifier: 'Least common presentation' },
        ],
        pearl: 'Renal lymphoma is the most common metastatic tumor to invade the kidney, and retroperitoneal adenopathy is usually present. Of all visceral organs, leukemia most commonly affects the kidney, causing smooth bilateral enlargement.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-lymphoma',
        tags: ['CT', 'ultrasound', 'kidney', 'lymphoma', 'bilateral', 'tumor'],
      },
    },
    {
      id: 'gu-renal-009',
      front: {
        question: 'What is a fat-poor (lipid-poor) AML and how should it be worked up on MRI?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Fat-poor (lipid-poor) AML', value: 'A T2 hypointense solid renal mass without macroscopic fat on CT' },
          { label: 'MRI work-up', value: 'Chemical shift and DWI can help, but biopsy is usually required to exclude RCC' },
        ],
        findings: [
          'About 4–5% of AMLs lack macroscopic fat, appearing as hyperdense enhancing masses on CT',
          'A T2 hypointense mass without fat may be fat-poor AML or papillary RCC: biopsy is usually recommended',
          'A T2 hyperintense solid mass without fat instead suggests clear cell RCC or oncocytoma',
        ],
        pearl: 'Fat-poor AMLs are overrepresented in tuberous sclerosis (~30% of TS-associated AMLs are lipid-poor).',
        tags: ['MRI', 'kidney', 'AML', 'renal-mass', 'T2'],
      },
    },
    {
      id: 'gu-renal-010',
      front: {
        question: 'How does RCC invade the venous system, and how does tumor thrombus differ from bland thrombus on Doppler?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Tumor thrombus', 'Bland thrombus'],
          rows: [
            { label: 'Color Doppler', values: ['Internal arterial flow present', 'No internal flow'] },
          ],
        },
        pearl: 'RCC has a propensity for renal vein → IVC → right atrium invasion (Robson stage IIIA and beyond). MRI best characterizes IVC extent relative to the hepatic veins and right atrium, which determines the surgical approach. Tumor thrombus does not preclude surgery.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-cell-carcinoma-1',
        tags: ['CT', 'MRI', 'ultrasound', 'kidney', 'RCC', 'vascular', 'tumor-thrombus'],
      },
    },
    {
      id: 'gu-renal-011',
      front: {
        question: 'What is autosomal dominant polycystic kidney disease (ADPKD), and what extra-renal manifestations are associated?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'ADPKD', value: 'Bilateral enlarged kidneys with multiple cysts of varying attenuation' },
          { label: 'Extra-renal manifestations', value: 'Hepatic cysts (70%), intracranial saccular (berry) aneurysms (15%), seminal vesicle cysts, mitral valve prolapse' },
        ],
        findings: [
          'The most common inherited renal disease, accounting for 10% of patients on long-term dialysis',
          'Presents with progressive renal failure in the 3rd to 4th decades',
        ],
        pearl: 'ADPKD does not intrinsically increase RCC risk, but dialysis (which many ADPKD patients eventually require) does. Screen for berry aneurysms with MRA.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/autosomal-dominant-polycystic-kidney-disease',
        tags: ['CT', 'MRI', 'ultrasound', 'kidney', 'ADPKD', 'cystic-disease', 'hereditary'],
      },
    },
    {
      id: 'gu-renal-012',
      front: {
        question: 'What distinguishes ADPKD from ARPKD on imaging, and what hepatic finding is characteristic of ARPKD?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['ADPKD', 'ARPKD'],
          rows: [
            { label: 'Cysts', values: ['Large, bilateral, individually visible', 'Innumerable tiny cysts too small to resolve (echogenic kidneys on US)'] },
            { label: 'Age', values: ['Adult', 'Neonate'] },
            { label: 'Liver', values: ['Hepatic cysts (70%)', 'Congenital hepatic fibrosis (always present)'] },
          ],
        },
        pearl: 'ARPKD liver and kidney disease severity are inversely related: worse liver disease means milder kidney disease, and vice versa.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/autosomal-recessive-polycystic-kidney-disease',
        tags: ['ultrasound', 'CT', 'kidney', 'ARPKD', 'cystic-disease', 'pediatric'],
      },
    },
    {
      id: 'gu-renal-013',
      front: {
        question: 'What is the classic triad of causes of medullary nephrocalcinosis, and what are the causes of cortical nephrocalcinosis?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Causes'],
          rows: [
            { label: 'Medullary', values: [['Hyperparathyroidism (most common)', 'Medullary sponge kidney', 'Type 1 RTA', 'Furosemide (in children)']] },
            { label: 'Cortical', values: [['Acute cortical necrosis', 'Chronic glomerulonephritis', 'Alport syndrome', 'Hyperoxaluria']] },
          ],
        },
        pearl: 'Hyperparathyroidism and medullary sponge kidney each get called the most common medullary cause. Distal RTA and hyperparathyroidism calcify more densely than medullary sponge kidney.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/nephrocalcinosis',
        tags: ['CT', 'ultrasound', 'XR', 'kidney', 'nephrocalcinosis', 'calcification'],
      },
    },
    {
      id: 'gu-renal-014',
      front: {
        question: 'What are the imaging signs of papillary necrosis and what conditions cause it?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Ball-on-tee sign', clarifier: 'Contrast fills a central papilla' },
          { label: 'Lobster claw sign', clarifier: 'Contrast fills only the periphery of the papilla' },
          { label: 'Signet ring sign', clarifier: 'Contrast surrounds a sloughed papilla' },
        ],
        findings: [
          'Causes, mnemonic "POSTCARD": Pyelonephritis, Obstruction, Sickle cell, TB, Cirrhosis, Analgesics (NSAIDs), Renal vein thrombosis, Diabetes (the most common cause)',
        ],
        pearl: 'About 50% of sickle cell patients develop papillary necrosis.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-papillary-necrosis',
        tags: ['CT', 'kidney', 'papillary-necrosis', 'collecting-system', 'IVP'],
      },
    },
    {
      id: 'gu-renal-015',
      front: {
        question: 'What is xanthogranulomatous pyelonephritis (XGP) and what is its classic imaging finding?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Xanthogranulomatous pyelonephritis (XGP)', value: 'Chronic destructive granulomatous infection replacing renal parenchyma with fibro-fatty tissue' },
          { label: 'Classic imaging finding', value: '"Bear paw sign": a staghorn calculus with radially arranged hypoattenuating masses' },
        ],
        findings: [
          'Caused by chronic obstruction from staghorn calculi; associated organisms: Proteus mirabilis, E. coli',
          'Can be diffuse (85%) or localized, with perinephric stranding and fascial thickening common',
          'Treatment is nephrectomy',
        ],
        pearl: 'Can be confused with an acute obstructing stone with pyonephrosis, or a renal neoplasm with calcification.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/xanthogranulomatous-pyelonephritis',
        tags: ['CT', 'kidney', 'infection', 'XGP', 'staghorn'],
      },
    },
    {
      id: 'gu-renal-016',
      front: {
        question: 'What is emphysematous pyelonephritis, in what patient population does it occur, and what is the emergency management?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Emphysematous pyelonephritis', value: 'Gas replacing renal parenchyma from gas-forming organisms (E. coli most common)' },
          { label: 'Patient population', value: 'Occurs almost exclusively in diabetics or the immunocompromised' },
          { label: 'Emergency management', value: 'Broad-spectrum antibiotics plus nephrectomy; mortality up to 40%' },
        ],
        findings: [
          'Ultrasound: high-amplitude echoes with dirty posterior acoustic shadowing from gas locules',
          'Gas extending into the perinephric space carries a worse prognosis',
        ],
        pearl: 'Distinct from emphysematous PYELITIS, where gas is limited to the collecting system: less severe, often managed medically.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/emphysematous-pyelonephritis',
        tags: ['CT', 'ultrasound', 'kidney', 'infection', 'gas', 'diabetes'],
      },
    },
    {
      id: 'gu-renal-017',
      front: {
        question: 'What are the imaging findings of renal tuberculosis, and what is the "putty kidney"?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Imaging findings of renal tuberculosis', value: 'Early: calyceal blunting ("moth-eaten" calyces). Late: focal cavitary lesions with calcification, scarring, infundibular strictures, and papillary necrosis' },
          { label: '"Putty kidney"', value: 'End-stage autonephrectomy with dystrophic calcification replacing the entire atrophic kidney' },
        ],
        findings: [
          'Results from hematogenous dissemination of Mycobacterium tuberculosis; active pulmonary TB is present in only ~10%',
          'Chronic changes tend to be unilateral despite bilateral initial infection',
          'The "phantom calyx" sign describes absence of calyceal opacification from focal infundibular stenosis',
        ],
        pearl: 'Progression: calyceal blunting → cavitary necrosis → infundibular stricture (phantom calyx) → ureteral strictures → contracted bladder → autonephrectomy (putty kidney). Calcified mesenteric nodes and adrenal glands may also be seen.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-tuberculosis',
        tags: ['CT', 'IVP', 'kidney', 'tuberculosis', 'infection', 'calcification'],
      },
    },
    {
      id: 'gu-renal-018',
      front: {
        question: 'What is a Page kidney, and what is the mechanism of hypertension?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Page kidney', value: 'Extrinsic renal compression by a subcapsular hematoma/urinoma' },
          { label: 'Mechanism of hypertension', value: 'Reduced renal blood flow activates the renin-angiotensin system, causing secondary hypertension' },
        ],
        findings: [
          'Classic history: new hypertension weeks after renal trauma, biopsy, or lithotripsy',
          'The unyielding renal capsule prevents expansion of the subcapsular collection, causing parenchymal compression',
          'Percutaneous drainage of the hematoma may be curative',
        ],
        pearl: 'Named after I. H. Page, who performed cellophane-wrapping experiments on kidneys: the tough renal capsule is the key mechanism.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/page-kidney',
        tags: ['CT', 'ultrasound', 'kidney', 'trauma', 'hypertension', 'hematoma'],
      },
    },
    {
      id: 'gu-renal-019',
      front: {
        question: 'What is the AAST (OIS) classification of renal trauma, and which grades involve the collecting system and vascular structures?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Finding'],
          rows: [
            { label: 'Grade I', values: ['Contusion/subcapsular hematoma (95% of injuries)'] },
            { label: 'Grade II', values: ['Superficial laceration ≤1 cm'] },
            { label: 'Grade III', values: ['Deep laceration >1 cm, no collecting system injury'] },
            { label: 'Grade IV', values: ['Collecting system injury (urinary extravasation), segmental vascular injury'] },
            { label: 'Grade V', values: ['Main renal artery/vein avulsion, shattered kidney'] },
          ],
        },
        pearl: 'Delayed CT phase is essential: it may reveal urinary extravasation (Grade IV) absent on initial imaging if a clot is present but later lysed by urokinase. On delayed imaging, active bleeding increases in density/size, while a pseudoaneurysm/AVF decreases.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-trauma',
        tags: ['CT', 'kidney', 'trauma', 'AAST', 'grading', 'laceration'],
      },
    },
    {
      id: 'gu-renal-020',
      front: {
        question: 'What are the sonographic criteria for a simple renal cyst, and what SRU follow-up guidelines apply to simple ovarian/renal cysts?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Sonographic criteria for a simple renal cyst', value: 'Imperceptibly thin wall, anechoic, posterior through-transmission, no internal flow' },
          { label: 'SRU follow-up guidelines', value: 'A renal cyst meeting simple criteria needs no follow-up regardless of size; for a premenopausal simple ovarian cyst, 7 cm or less needs no follow-up, and over 7 cm needs follow-up in 2 to 6 months' },
        ],
        findings: [
          'On CT, a simple cyst must be near 0 HU (<20 HU), have no enhancing components, and an imperceptible wall (Bosniak I)',
        ],
        pearl: 'Bosniak I and II carry <1% malignancy risk and need no follow-up. Harmonic imaging helps confirm a simple cyst by eliminating artifactual low-level echoes.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-cyst',
        tags: ['ultrasound', 'CT', 'kidney', 'cyst', 'Bosniak', 'follow-up'],
      },
    },
    {
      id: 'gu-renal-021',
      front: {
        question: 'What is the Weigert-Meyer rule for duplicated collecting systems, and which moiety is at risk for what complication?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Upper pole ureter', 'Lower pole ureter'],
          rows: [
            { label: 'Insertion', values: ['Ectopic (medial and inferior)', 'Normal (trigone)'] },
            { label: 'Complication', values: ['Ureterocele and obstruction', 'Vesicoureteral reflux'] },
          ],
        },
        pearl: 'Mnemonic: "upper obstructs, lower refluxes." A dilated, obstructed upper pole pushes the lower pole calyces down and out (drooping lily sign).',
        radiopaediaUrl: 'https://radiopaedia.org/articles/weigert-meyer-rule',
        tags: ['CT', 'ultrasound', 'kidney', 'duplication', 'Weigert-Meyer', 'congenital'],
      },
    },
    {
      id: 'gu-renal-022',
      front: {
        question: 'What is a striated nephrogram, and what are the differential diagnoses for unilateral versus bilateral patterns?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'Striated nephrogram', value: 'Alternating bands of low/high enhancement in a radial pattern, from alternating zones of normal and reduced perfusion' },
        ],
        comparisonTable: {
          columns: ['Differential'],
          rows: [
            { label: 'Unilateral', values: [['Acute ureteral obstruction', 'Acute pyelonephritis', 'Renal contusion', 'Renal vein thrombosis']] },
            { label: 'Bilateral', values: [['Pyelonephritis', 'ATN', 'Hypotension', 'ARPKD']] },
          ],
        },
        pearl: 'Bilateral striation in a hypotensive patient suggests ATN or systemic hypotension; unilateral favors obstruction or infection.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/striated-nephrogram',
        tags: ['CT', 'kidney', 'nephrogram', 'pyelonephritis', 'obstruction'],
      },
    },
    {
      id: 'gu-renal-023',
      front: {
        question: 'What is lithium nephropathy and what are its characteristic imaging features?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Lithium nephropathy', value: 'Long-term lithium use causing nephrogenic diabetes insipidus or chronic renal insufficiency' },
          { label: 'Characteristic imaging features', value: 'Numerous uniform microcysts (2 to 5 mm) in bilateral normal-sized kidneys, best seen on MRI' },
        ],
        findings: [
          'Ultrasound shows punctate echogenic foci; CT may show calcification within the cysts',
          'MRI is the most sensitive modality, showing tiny fluid-intensity nonenhancing cysts in the cortex and medulla',
        ],
        pearl: 'The cysts are uniform microcysts in NORMAL-SIZED kidneys, which distinguishes lithium nephropathy from uremic cystic disease, where the kidneys are small and atrophic.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/lithium-nephropathy',
        tags: ['MRI', 'CT', 'ultrasound', 'kidney', 'lithium', 'cystic', 'toxic'],
      },
    },
    {
      id: 'gu-renal-024',
      front: {
        question: 'What is medullary sponge kidney, and what is its classic imaging appearance?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Medullary sponge kidney', value: 'Cystic dilation of the collecting tubules in the medullary pyramids, causing stasis and stone formation' },
          { label: 'Classic imaging appearance', value: '"Paintbrush" or "fan-shaped" streaks of contrast extending from the papillae on IVP/excretory CT, with medullary nephrocalcinosis' },
        ],
        findings: [
          'A congenital condition associated with Ehlers-Danlos syndrome, Caroli disease, and Beckwith-Wiedemann syndrome',
          'The ectatic tubules cause stasis and recurrent nephrolithiasis',
        ],
        pearl: 'Think of it when medullary nephrocalcinosis is one-sided or uneven and fainter than usual. Beckwith-Wiedemann is the most testable association.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/medullary-sponge-kidney',
        tags: ['CT', 'IVP', 'kidney', 'medullary-sponge-kidney', 'nephrocalcinosis', 'congenital'],
      },
    },
    {
      id: 'gu-renal-extra-001',
      front: {
        question: 'What is the cortical rim sign in renal infarction, and how does it differ from active bleeding on CT?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Cortical rim sign', value: 'A thin enhancing peripheral cortical rim despite absent central enhancement, indicating preserved subcapsular perfusion via capsular arteries; appears 8 hours to days after infarct' },
          { label: 'Difference from active bleeding on CT', value: 'Active bleeding shows increasing density on the delayed phase, unlike the cortical rim sign' },
        ],
        findings: [
          'Renal infarcts appear as wedge-shaped perfusion defects on CT',
          'Flip-flop enhancement (hypodense early, relatively hyperdense on delayed imaging) is seen in both infarction and some tumors',
          'Traumatic renal artery thrombosis causes permanent renal dysfunction after about 2 hours of ischemia',
        ],
        pearl: 'Pseudoaneurysm/AVF decreases in attenuation on the delayed phase, distinguishing it from active bleeding, which increases.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-infarction',
        tags: ['CT', 'kidney', 'infarction', 'cortical-rim-sign', 'vascular'],
      },
    },
    {
      id: 'gu-renal-extra-002',
      front: {
        question: 'What is renal vein thrombosis in adults, what is the most common predisposing condition, and what is the classic Doppler finding?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Renal vein thrombosis in adults', value: 'Thrombosis of the renal vein; imaging shows an enlarged kidney with a persistent/delayed nephrogram on CT' },
          { label: 'Most common predisposing condition', value: 'Nephrotic syndrome (particularly membranous nephropathy)' },
          { label: 'Classic Doppler finding', value: 'Reversed diastolic arterial flow' },
        ],
        findings: [
          'In neonates, renal vein thrombosis occurs from dehydration or indwelling umbilical venous catheters',
          'Venous obstruction dramatically increases renal vascular resistance, impeding diastolic arterial flow',
          'On CT, the thrombosed vein may be visible as a filling defect',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-vein-thrombosis',
        tags: ['ultrasound', 'CT', 'Doppler', 'kidney', 'renal-vein-thrombosis', 'vascular'],
      },
    },
    {
      id: 'gu-renal-extra-003',
      front: {
        question: 'What is HIV nephropathy on imaging and what pathological process does it represent?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'HIV nephropathy on imaging', value: 'Bilateral enlarged and echogenic kidneys on ultrasound in an HIV-positive patient with nephrotic syndrome (massive proteinuria)' },
          { label: 'Pathological process', value: 'HIV directly infects the kidney, causing focal segmental glomerulosclerosis (FSGS)' },
        ],
        findings: [
          'The most common cause of renal impairment in AIDS (CD4 <200) patients',
          'Normal renal echotexture essentially excludes HIV nephropathy according to some sources',
          'Loss of the normal echogenic renal sinus fat (from edema) may also be seen',
        ],
        pearl: 'Final diagnosis requires biopsy showing FSGS.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/hiv-associated-nephropathy-2',
        tags: ['ultrasound', 'kidney', 'HIV', 'nephropathy', 'echogenic'],
      },
    },
    {
      id: 'gu-renal-extra-004',
      front: {
        question: 'What is multilocular cystic nephroma (MLCN) and what is its bimodal demographic distribution?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Multilocular cystic nephroma (MLCN)', value: 'A benign cystic neoplasm with non-communicating fluid-filled locules in a thick fibrous capsule, classically protruding into the renal pelvis causing hydronephrosis' },
          { label: 'Bimodal demographic distribution', value: 'Boys around age 4, and women around age 40' },
        ],
        findings: [
          'Has no solid or necrotic components by definition; if present, it is not MLCN',
          'In children, indistinguishable from cystic Wilms tumor; in adults, indistinguishable from cystic RCC',
          'Both may be Bosniak III or IV on CT',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/multilocular-cystic-nephroma',
        tags: ['CT', 'ultrasound', 'kidney', 'multilocular-cystic-nephroma', 'cystic-mass', 'pediatric'],
      },
    },
    {
      id: 'gu-renal-extra-005',
      front: {
        question: 'What is the "lying-down adrenal sign" and when is it used?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: '"Lying-down adrenal" sign', value: 'An elongated (horizontal) adrenal gland not normally molded by the adjacent kidney' },
          { label: 'When it is used', value: 'Indicates congenital absence of the kidney, versus a surgically absent kidney, where the adrenal retains its normal inverted-Y shape from prior remodeling' },
        ],
        findings: [
          'The adrenal gland normally conforms its shape (inverted Y or V) around the adjacent kidney',
          'Unilateral renal agenesis in women is associated with Müllerian anomalies (unicornuate uterus); in men, with an ipsilateral seminal vesicle cyst or absent vas deferens',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/lying-down-adrenal-sign',
        tags: ['CT', 'adrenal', 'kidney', 'agenesis', 'lying-down-sign', 'congenital'],
      },
    },
    {
      id: 'gu-renal-extra-006',
      front: {
        question: 'What genital anomalies are associated with unilateral renal agenesis in females versus males?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Females (70%)', 'Males (20%)'],
          rows: [
            { label: 'Associated anomaly', values: ['Müllerian anomalies (Mayer-Rokitansky-Küster-Hauser syndrome; most commonly unicornuate uterus)', 'Ipsilateral absent epididymis/vas deferens, ipsilateral seminal vesicle cyst'] },
          ],
        },
        findings: [
          'Results from failed ureteral bud development; the ipsilateral ureter and hemitrigone may also be absent',
          'Müllerian and Wolffian (mesonephric) ducts develop in close proximity, so renal and Müllerian anomalies frequently co-occur',
          'MRI of the female pelvis is important when unilateral renal agenesis is identified',
        ],
        pearl: 'The ipsilateral adrenal is usually present, since it arises from a different embryologic origin.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-agenesis',
        tags: ['CT', 'MRI', 'kidney', 'agenesis', 'Müllerian', 'congenital'],
      },
    },
    {
      id: 'gu-renal-extra-007',
      front: {
        question: 'What is a renal arteriovenous malformation (AVM), and what Doppler/CT clue distinguishes it from a true hypervascular solid renal mass?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Renal AVM', value: 'An abnormal direct artery-to-vein communication, congenital or acquired (classically post-biopsy)' },
          { label: 'Distinguishing clue', value: 'Asymmetric early enhancement of the ipsilateral renal vein from early arteriovenous shunting, not seen with a true solid neoplasm' },
        ],
        findings: [
          'An AVM enhances avidly and can mimic a hypervascular mass on imaging if the shunting clue is missed',
          'Acquired AVMs/fistulas are most often iatrogenic, from percutaneous renal biopsy',
        ],
        pearl: 'Always scrutinize the renal vein for asymmetric early enhancement before calling an avidly enhancing lesion a hypervascular tumor.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-arteriovenous-malformation',
        tags: ['CT', 'Doppler', 'kidney', 'AVM', 'mimic', 'vascular'],
      },
    },
    {
      id: 'gu-renal-masses-extra-001',
      front: {
        question: 'What is the RCC staging system and what features on CT/MRI define each stage?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Stage I', clarifier: '7 cm or less, confined to kidney' },
          { label: 'Stage II', clarifier: 'More than 7 cm, confined to kidney' },
          { label: 'Stage III', clarifier: "Outside the kidney but still inside Gerota's fascia: perinephric fat, renal vein or IVC (below or above the diaphragm)" },
          { label: 'Stage IV', clarifier: "Beyond Gerota's fascia, ipsilateral adrenal, or distant metastases" },
        ],
        findings: [
          'Renal vein invasion (IVC below the diaphragm = T3b; above the diaphragm = T3c) may still be resectable',
          "Extension beyond Gerota's fascia (T4) is generally not resectable",
          'Stages I to III are generally resectable',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-cell-carcinoma-staging',
        tags: ['CT', 'MRI', 'kidney', 'RCC', 'staging', 'Gerota'],
      },
    },
    {
      id: 'gu-renal-masses-extra-002',
      front: {
        question: 'What is the approach to an incidental solid enhancing renal mass <4 cm found in a patient with multiple comorbidities?',
      },
      back: {
        questionType: 'define',
        answer: 'About 20% of solid enhancing renal masses, especially those under 4 cm, are benign, predominantly oncocytomas and fat-poor AMLs.',
        findings: [
          'Biopsy to characterize',
          'Active surveillance',
          'Ablation (RFA or cryoablation) as a less invasive alternative to surgery',
        ],
        pearl: 'Percutaneous biopsy is indicated when definitive tissue diagnosis would change management (prior malignancy, multiple comorbidities, unresectable disease); even masses under 1 cm are about 50% benign in the largest series.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/small-renal-mass-active-surveillance',
        tags: ['CT', 'kidney', 'renal-mass', 'management', 'biopsy', 'ablation'],
      },
    },
    {
      id: 'gu-renal-masses-extra-003',
      front: {
        question: 'What causes uremic/acquired cystic kidney disease, and what is the key oncologic concern?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Cause of uremic (acquired) cystic kidney disease', value: 'Develops in about 40% of dialysis patients (90% after 5 or more years on dialysis), superimposed on small, atrophic kidneys' },
          { label: 'Key oncologic concern', value: 'Increased risk of RCC (3 to 6 times the general population), predominantly papillary subtype' },
        ],
        findings: [
          'Distinguished from ADPKD (enlarged kidneys) and lithium nephropathy (normal-sized kidneys) by the small, atrophic kidney size',
          'RCC risk is driven by dialysis duration; tends to occur at younger ages and may be bilateral/multifocal',
          'Cysts may regress after renal transplant',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/acquired-cystic-kidney-disease-1',
        tags: ['CT', 'ultrasound', 'kidney', 'uremic', 'cystic', 'dialysis', 'RCC'],
      },
    },
    {
      id: 'gu-renal-masses-extra-004',
      front: {
        question: 'How does the "T2 dark cyst" differential narrow the diagnosis of a renal mass?',
      },
      back: {
        questionType: 'findings',
        answer: 'On T2-weighted MRI, most cysts are T2 hyperintense; a T2 hypointense renal lesion narrows the differential significantly, since clear cell RCC (the most common RCC subtype) is T2 hyperintense.',
        terms: [
          { label: 'Lipid-poor AML', clarifier: 'T2 dark from its smooth muscle content' },
          { label: 'Papillary RCC', clarifier: 'T2 dark, hypovascular/hypoenhancing from dense cellularity and hemosiderin' },
          { label: 'Hemorrhagic cyst', clarifier: 'T2 dark, T1 bright, no enhancement (benign)' },
        ],
        pearl: 'This distinction helps guide biopsy decisions, since lipid-poor AML and papillary RCC look similar on CT and MRI.',
        tags: ['MRI', 'kidney', 'renal-mass', 'T2', 'papillary-RCC', 'AML'],
      },
    },
    {
      id: 'gu-renal-masses-extra-005',
      front: {
        question: 'What are the major risk factors for renal cell carcinoma, and why is a transplant recipient’s native kidney a special risk category?',
      },
      back: {
        questionType: 'findings',
        answer: 'Beyond VHL and tuberous sclerosis, acquired risk factors for RCC include smoking, long-term dialysis/acquired cystic kidney disease, and a family history of RCC; transplant recipients carry their own distinct elevated risk.',
        terms: [
          { label: 'Smoking', clarifier: 'An acquired risk factor for RCC' },
          { label: 'Long-term dialysis (>3 years)/acquired cystic kidney disease', clarifier: 'RCC risk rises with dialysis duration' },
          { label: 'Family history of RCC', clarifier: 'An acquired/non-syndromic risk factor' },
          { label: 'Renal transplant recipient', clarifier: 'Most RCCs (about 90%) arise in the native kidneys; the graft itself carries about 6 times normal risk, usually papillary' },
        ],
        pearl: 'A new solid mass in a transplant recipient’s native (or transplanted) kidney should raise suspicion for de novo RCC, not just rejection or PTLD.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-cell-carcinoma-1',
        tags: ['CT', 'MRI', 'kidney', 'RCC', 'risk-factors', 'transplant', 'papillary-RCC'],
      },
    },
    {
      id: 'gu-renal-masses-extra-006',
      front: {
        question: 'Does pregnancy affect the growth or hemorrhage risk of a renal angiomyolipoma?',
      },
      back: {
        questionType: 'define',
        answer: 'Classic teaching holds that pregnancy increases both the growth and hemorrhage risk of a known AML, from a proposed hormonal effect on its vascular smooth muscle component.',
        findings: [
          'More recent literature has called this classic teaching into question, but it remains a testable association',
          'A pregnant patient with a known AML, especially one ≥4 cm, is a recognized high-risk scenario for spontaneous hemorrhage',
        ],
        pearl: 'Even where the evidence is debated, "pregnancy increases AML bleeding/growth risk" remains the expected answer on exams.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-angiomyolipoma',
        tags: ['CT', 'MRI', 'kidney', 'AML', 'pregnancy', 'hemorrhage'],
      },
    },
    {
      id: 'gu-renal-masses-extra-007',
      front: {
        question: 'How do the enhancement kinetics of clear cell, papillary, and chromophobe RCC differ over time, and which subtype is most hypovascular?',
      },
      back: {
        questionType: 'findings',
        answer: 'Enhancement intensity over time, from highest to lowest: clear cell > chromophobe > papillary.',
        terms: [
          { label: 'Clear cell RCC', clarifier: 'Enhances earliest and most intensely; enhances equal to renal cortex on corticomedullary phase' },
          { label: 'Chromophobe RCC', clarifier: 'Intermediate enhancement' },
          { label: 'Papillary RCC', clarifier: 'Hypovascular throughout; does NOT enhance equal to cortex on corticomedullary phase' },
        ],
        pearl: 'Clear cell also tends to retain more contrast than the others on delayed imaging, consistent with its higher overall enhancement.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-cell-carcinoma-1',
        tags: ['CT', 'MRI', 'kidney', 'RCC', 'enhancement', 'subtype'],
      },
    },
    {
      id: 'gu-renal-masses-extra-008',
      front: {
        question: 'Rank the four major RCC subtypes — clear cell, papillary, chromophobe, medullary — by prevalence and by prognosis.',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Prevalence', 'Prognosis (5-yr survival)'],
          rows: [
            { label: '1st', values: ['Clear cell (~75–80%)', 'Chromophobe (best, ~90%)'] },
            { label: '2nd', values: ['Papillary (~10–15%)', 'Papillary (80–90%)'] },
            { label: '3rd', values: ['Chromophobe (~5%)', 'Clear cell (~55%)'] },
            { label: '4th', values: ['Medullary (rare)', 'Medullary (worst; mean survival ~15 months)'] },
          ],
        },
        pearl: 'The most common subtype (clear cell) does not have the best prognosis: chromophobe is rarer among the major three but has the best outcome, while medullary is rare but by far the most lethal.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-cell-carcinoma-1',
        tags: ['CT', 'MRI', 'kidney', 'RCC', 'prognosis', 'subtype', 'staging'],
      },
    },
    {
      id: 'gu-renal-masses-extra-009',
      front: {
        question: 'What are the single highest-yield "subtype → association" pairs for RCC, and what patient clue should make you think of medullary carcinoma specifically?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Clear cell', clarifier: 'VHL' },
          { label: 'Papillary', clarifier: 'Hereditary papillary RCC (HPRCC) / transplant kidney' },
          { label: 'Chromophobe', clarifier: 'Birt-Hogg-Dubé (BHD)' },
          { label: 'Medullary', clarifier: 'Sickle cell TRAIT (not disease), almost always in YOUNG patients' },
        ],
        pearl: 'The renal medulla is hypoxic, hyperosmolar, and acidic — exactly the conditions that make red cells sickle. That is why sickle cell trait causes disease specifically in the medulla (medullary carcinoma, and papillary necrosis), and why it presents in young patients. For chromophobe: BHD is the "hybrid tumor" syndrome, producing chromophobe RCC, oncocytomas, and hybrid oncocytic/chromophobe tumors together — pair the rarest major RCC subtype with the rarest-named syndrome.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-cell-carcinoma-1',
        tags: ['CT', 'MRI', 'kidney', 'RCC', 'subtype', 'syndrome', 'sickle-cell', 'Birt-Hogg-Dube', 'mnemonic'],
      },
    },
    {
      id: 'gu-renal-025',
      front: {
        question: 'On ultrasound, how bright is a normal kidney compared with the liver, and what does a brighter kidney mean?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Normal', value: 'Equal to or slightly darker than the liver' },
          { label: 'Brighter than the liver', value: 'Medical renal disease' },
        ],
        findings: [
          'Chronic damage of almost any kind raises renal echogenicity. A liver far brighter than the kidney points the other way, to fatty liver.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/increased-renal-echogenicity',
      },
    },
    {
      id: 'gu-renal-026',
      front: {
        question: 'Fetal lobulation vs renal scarring: where do the surface notches sit?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Fetal lobulation', 'Scarring'],
          rows: [
            { label: 'Notch location', values: ['Between the pyramids', 'Directly over a pyramid'] },
          ],
        },
        findings: [
          'Fetal lobulation is a harmless leftover of the fetal lobes. A scar pulls the cortex in over a damaged papilla, often with a blunted calyx beneath.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/persistent-fetal-lobulation-of-the-kidneys',
      },
    },
    {
      id: 'gu-renal-027',
      front: {
        question: 'A renal "mass" sits between two pyramids and enhances exactly like cortex on every phase. Diagnosis?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Diagnosis', value: 'Hypertrophied column of Bertin' },
        ],
        findings: [
          'It is normal cortex, so it matches the cortex on every phase; it is most often shown on ultrasound. A dromedary hump is the similar left-sided bulge shaped by the spleen.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/hypertrophied-column-of-bertin',
      },
    },
    {
      id: 'gu-renal-028',
      front: {
        question: 'Which CT phase best shows tumor in the renal vein, and which best detects a small renal mass?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Renal vein invasion', value: 'Corticomedullary phase (25 to 40 seconds)' },
          { label: 'Small mass detection', value: 'Nephrographic phase (about 80 to 100 seconds)' },
        ],
        findings: [
          'In the corticomedullary phase the medulla is still dark, so small central tumors can hide. Once cortex and medulla enhance evenly, masses stand out.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/ct-renal-mass-protocol-1',
      },
    },
    {
      id: 'gu-renal-029',
      front: {
        question: 'What is pseudoenhancement of a renal cyst, and which cysts does it affect?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'What it is', value: 'A false rise in a cyst\'s HU after contrast, caused by the bright kidney around it' },
          { label: 'Most affected', value: 'Small cysts (under about 1.5 cm) inside the kidney' },
        ],
        findings: [
          'A rise under 10 HU counts as noise, not enhancement. Larger cysts are rarely affected, because most of the cyst sits away from the bright cortex.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/pseudoenhancement',
      },
    },
    {
      id: 'gu-renal-030',
      front: {
        question: 'A homogeneous renal lesion measures over 70 HU on a noncontrast CT. What is it?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Answer', value: 'A benign hemorrhagic or protein-rich cyst' },
        ],
        findings: [
          'A homogeneous lesion this dense without contrast is benign about 99.9% of the time. Solid tumors rarely get this dense before contrast.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/hyperdense-renal-cyst',
      },
    },
    {
      id: 'gu-renal-031',
      front: {
        question: 'Parapelvic vs peripelvic cyst: where does each come from, and what can it mimic?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Parapelvic', 'Peripelvic'],
          rows: [
            { label: 'Origin', values: ['The renal parenchyma, bulging into the sinus', 'The renal sinus itself'] },
            { label: 'Look', values: ['Usually single; can press on the collecting system', 'Often multiple; mimics hydronephrosis'] },
          ],
        },
        findings: [
          'The excretory phase settles it: contrast fills a dilated collecting system but never enters a sinus cyst.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-sinus-cyst',
      },
    },
    {
      id: 'gu-renal-032',
      front: {
        question: 'A renal abscess complicates pyelonephritis. Above what size is it usually drained?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Size', value: 'Over 3 cm' },
        ],
        findings: [
          'Smaller abscesses usually resolve with antibiotics alone. On CT, an abscess is a low-density collection with an enhancing rim and no central enhancement.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-abscess',
      },
    },
    {
      id: 'gu-renal-033',
      front: {
        question: 'Delayed vs persistent nephrogram: how many kidneys, and what causes each?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Delayed nephrogram', 'Persistent nephrogram'],
          rows: [
            { label: 'Sides', values: ['Usually one', 'Both'] },
            { label: 'Causes', values: ['Obstruction (stone) or compression (Page kidney)', 'Hypotension or shock; ATN'] },
          ],
        },
        findings: [
          'A delayed kidney is slow to light up because something presses on it. A persistent nephrogram stays dense for hours, so the image\'s time stamp is the clue.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/persistent-nephrogram',
      },
    },
    {
      id: 'gu-renal-034',
      front: {
        question: 'Renal trauma: what is the difference between a fractured and a shattered kidney?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Fractured', 'Shattered'],
          rows: [
            { label: 'Meaning', values: ['A laceration through the full thickness, joining two cortical surfaces', 'Three or more fragments'] },
          ],
        },
        findings: [
          'A shattered kidney is the most severe fracture, AAST grade V. In any renal trauma, delayed images check for a urine leak.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/aast-kidney-injury-scale',
      },
    },
    {
      id: 'gu-renal-035',
      front: {
        question: 'Renal trauma CT: which vessel does each perfusion pattern point to?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Wedge-shaped defect', clarifier: 'Segmental artery injury' },
          { label: 'Whole kidney not enhancing', clarifier: 'Main renal artery injury (devascularized kidney)' },
          { label: 'Persistent nephrogram', clarifier: 'Renal vein injury or thrombosis' },
        ],
        findings: [
          'The pattern tells you which vessel is hurt before you trace it. A kidney that doesn\'t enhance at all needs urgent attention.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-trauma-1',
      },
    },
    {
      id: 'gu-renal-036',
      front: {
        question: 'After severe shock or a postpartum bleed, a thin rim of calcium forms in the renal cortex. Diagnosis?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Diagnosis', value: 'Cortical nephrocalcinosis from acute cortical necrosis' },
        ],
        findings: [
          'Early on, the dead cortex is a dark rim that doesn\'t enhance; calcium settles later. Disseminated PCP in AIDS is the mimic, with punctate cortical calcifications.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/cortical-nephrocalcinosis',
      },
    },
  ]},

  { id: 'gu-stones', label: 'Stones, Obstruction & Ureter', cards: [
    {
      id: 'gu-stones-001',
      front: {
        question: 'What are the types of urinary stones, which are radiopaque on plain film, and which are not visible on CT?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Finding'],
          rows: [
            { label: 'Radiopaque on XR', values: ['Calcium oxalate, calcium phosphate'] },
            { label: 'Radiolucent on XR', values: [['Uric acid', 'Xanthine', 'Matrix', 'Pure struvite', 'Indinavir']] },
            { label: 'Not visible on CT', values: ['Indinavir stones (matrix stones are also nearly invisible)'] },
          ],
        },
        pearl: 'Dual-energy CT differentiates composition: uric acid stones show minimal HU change between low and high kVp (ratio ~1.1), while calcium stones show the largest change (ratio >1.25). Calcium-containing stones make up 73% of all stones.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/urolithiasis',
        tags: ['CT', 'XR', 'kidney', 'urolithiasis', 'stones', 'dual-energy'],
      },
    },
    {
      id: 'gu-stones-002',
      front: {
        question: 'Where do ureteral stones most commonly lodge, and what is the soft tissue rim sign?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Ureteropelvic junction (UPJ)', clarifier: 'Common site of lodging' },
          { label: 'Pelvic brim', clarifier: 'Common site of lodging' },
          { label: 'Ureterovesical junction (UVJ)', clarifier: 'Most common site, the narrowest point of the ureter' },
          { label: 'Soft tissue rim sign', clarifier: 'A thin halo of edematous ureteral wall around a calcification, favoring a ureteral stone over a phlebolith (which often shows a lucent center instead, the "target sign")' },
        ],
        findings: [
          'Secondary signs of obstruction: ipsilateral hydronephrosis and perinephric stranding',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/soft-tissue-rim-sign',
        tags: ['CT', 'kidney', 'ureter', 'stones', 'obstruction'],
      },
    },
    {
      id: 'gu-stones-003',
      front: {
        question: 'What is the resistive index (RI) in renal Doppler, how is it calculated, and what threshold suggests acute obstruction?',
      },
      back: {
        questionType: 'threshold',
        answer: 'Resistive index (RI) = (PSV − EDV) / PSV. Normal RI is <0.7.',
        rule: { value: '> 0.7', post: 'on the affected side, or a >0.1 difference between kidneys, suggests acute obstruction' },
        pearl: 'Useful for ACUTE obstruction only, not chronic. Bilateral elevated RI is nonspecific (medical renal disease). With complete obstruction and no diastolic flow, RI = 1.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-arterial-resistive-index',
        tags: ['ultrasound', 'Doppler', 'kidney', 'obstruction', 'resistive-index'],
      },
    },
    {
      id: 'gu-stones-004',
      front: {
        question: 'What is ureteropelvic junction (UPJ) obstruction and what is its key imaging finding?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'UPJ obstruction', value: 'Obstruction at the UPJ causing hydronephrosis WITHOUT hydroureter' },
          { label: 'Key imaging finding', value: 'A dilated renal pelvis with a normal-caliber ureter distal to the obstruction' },
        ],
        findings: [
          'Primary UPJ obstruction: a congenital aperistaltic ureteral segment, high ureteral insertion on the renal pelvis, or a crossing vessel causing extrinsic compression (most common cause in adults)',
          'Secondary UPJ obstruction: stones, infection, or prior surgery',
        ],
        pearl: 'Confirm functional significance with a MAG-3 diuretic renogram. The most common cause in children is an aperistaltic segment.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/ureteropelvic-junction-obstruction',
        tags: ['CT', 'ultrasound', 'ureter', 'UPJ', 'obstruction', 'hydronephrosis'],
      },
    },
    {
      id: 'gu-stones-005',
      front: {
        question: 'What is an ureterocele, what are the types, and what is the cobra head sign?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'Ureterocele', value: 'Cystic dilation of the distal ureter as it inserts into the bladder' },
        ],
        comparisonTable: {
          columns: ['Orthotopic (adult-type)', 'Ectopic'],
          rows: [
            { label: 'Insertion', values: ['Normal, usually asymptomatic', 'Duplicated system, upper pole ureter, ectopic insertion (Weigert-Meyer)'] },
            { label: 'Sign', values: ['Cobra head sign on IVP/CT urography', 'No specific sign'] },
          ],
        },
        pearl: 'A pseudoureterocele is intussusception of the distal ureter into the bladder from tumor, radiation cystitis, or a vesicoureteral junction stone: think TCC.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/ureterocele',
        tags: ['CT', 'IVP', 'ureter', 'ureterocele', 'congenital', 'cobra-head'],
      },
    },
    {
      id: 'gu-stones-006',
      front: {
        question: 'What are transitional cell carcinoma (TCC) of the ureter and its key imaging features on CT urography?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'TCC of the ureter', value: 'The most common ureteral malignancy' },
          { label: 'Key imaging features on CT urography', value: 'Short-segment wall thickening, stricture, or filling defect on the excretory phase; "goblet sign" or "champagne glass sign"' },
        ],
        findings: [
          'About 40% is multifocal, so always check the bladder for a synchronous mass',
          'Ureteral TCC is rare; bladder TCC is 100x more common',
          'Within the ureter, 75% occur in the distal third',
        ],
        pearl: 'Upper tract TCC carries a 40% chance of subsequent bladder TCC; bladder TCC carries only a 4% chance of upper tract TCC. Risk factors: smoking, aromatic amines, cyclophosphamide, aristolochic acid (Balkan nephropathy), horseshoe kidney.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/transitional-cell-carcinoma-of-the-ureter',
        tags: ['CT', 'ureter', 'TCC', 'urothelial-carcinoma', 'filling-defect'],
      },
    },
    {
      id: 'gu-stones-007',
      front: {
        question: 'What is retroperitoneal fibrosis and how does it deviate the ureters? Compare to lateral deviation causes.',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'Retroperitoneal fibrosis', value: 'Fibro-inflammatory tissue encasing retroperitoneal structures' },
        ],
        comparisonTable: {
          columns: ['Ureteral deviation'],
          rows: [
            { label: 'Retroperitoneal fibrosis', values: ['Medial, with "waisting"'] },
            { label: 'Retroperitoneal adenopathy / aortic aneurysm', values: ['Lateral'] },
            { label: 'Psoas hypertrophy', values: ['Lateral (proximal ureter)'] },
            { label: 'Pelvic lipomatosis', values: ['Medial (distal ureters), with a pear-shaped bladder'] },
            { label: 'Retrocaval ureter', values: ['Right side: lateral-to-medial course'] },
          ],
        },
        pearl: 'A classic "this vs that": RPF, pelvic lipomatosis and a retrocaval ureter draw the ureters medially, while nodes and aneurysms push them laterally.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/retroperitoneal-fibrosis',
        tags: ['CT', 'ureter', 'deviation', 'retroperitoneal-fibrosis', 'IVP'],
      },
    },
    {
      id: 'gu-stones-008',
      front: {
        question: 'What is pyonephrosis and how is it distinguished from simple hydronephrosis on ultrasound?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Pyonephrosis', value: 'An infected, obstructed collecting system ("pus under pressure")' },
          { label: 'Distinguishing from simple hydronephrosis on ultrasound', value: 'Nonshadowing echogenic debris or a fluid-fluid level within a dilated collecting system, versus anechoic fluid in simple hydronephrosis; CT cannot reliably distinguish the two' },
        ],
        findings: [
          'Requires emergent relief of obstruction (percutaneous nephrostomy or ureteral stent); antibiotics alone are not sufficient',
          'Clinical context (fever, flank pain, positive urine culture) combined with imaging is key to diagnosis',
        ],
        pearl: 'A surgical emergency once suspected: do not rely on CT density alone to exclude it.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/pyonephrosis',
        tags: ['ultrasound', 'CT', 'kidney', 'pyonephrosis', 'infection', 'obstruction'],
      },
    },
    {
      id: 'gu-stones-009',
      front: {
        question: 'What is ureteritis cystica and how does it differ from ureteral pseudodiverticulosis?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Ureteritis cystica', 'Pseudodiverticulosis'],
          rows: [
            { label: 'Appearance', values: ['Multiple tiny subepithelial cysts → filling defects', 'Multiple small outpouchings (not cysts)'] },
            { label: 'Malignancy', values: ['NOT premalignant', 'Associated with urothelial malignancy'] },
            { label: 'Distribution', values: ['Proximal ureter and renal pelvis', 'Upper/middle ureter, 75% bilateral'] },
          ],
        },
        pearl: 'Both result from chronic inflammation and are seen in diabetics with recurrent UTIs.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/ureteritis-cystica',
        tags: ['CT', 'IVP', 'ureter', 'ureteritis-cystica', 'filling-defect', 'infection'],
      },
    },
    {
      id: 'gu-stones-010',
      front: {
        question: 'Which ureteral stones usually pass on their own, and which usually don\'t?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Usually pass', value: '5 mm or smaller' },
          { label: 'Usually don\'t', value: '1 cm or larger' },
        ],
        findings: [
          'Between these sizes, the odds of passing fall as the stone gets bigger. Size is the main factor in deciding whether to intervene.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/ureteric-calculi',
      },
    },
    {
      id: 'gu-stones-011',
      front: {
        question: 'Why does it matter if a stone is uric acid, and what CT clues suggest it?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Why', value: 'It can be dissolved by making the urine alkaline (potassium citrate), so no procedure is needed' },
          { label: 'CT clues', value: 'Low density (under about 500 HU); little HU change on dual-energy CT' },
        ],
        findings: [
          'Uric acid stones form in acidic urine, which is common in obesity and diabetes. Calcium stones can\'t be dissolved by changing the pH.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/urolithiasis',
      },
    },
    {
      id: 'gu-stones-012',
      front: {
        question: 'Struvite stones: what causes them, and what shape do they often form?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Cause', value: 'Urinary infection with urease-making bacteria such as Proteus' },
          { label: 'Shape', value: 'Staghorn calculus' },
        ],
        findings: [
          'Urease makes the urine alkaline, which lets struvite form. They are more common in women, and a staghorn stone is the usual set-up for XGP.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/staghorn-calculus-kidney',
      },
    },
    {
      id: 'gu-stones-013',
      front: {
        question: 'The ureteral wall itself is calcified. Which two infections cause this?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Tuberculosis' },
          { label: 'Schistosomiasis' },
        ],
        findings: [
          'Both inflame the wall for years until it scars and calcifies. Schistosomiasis also calcifies the bladder; TB also causes multiple strictures.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/ureteral-calcification',
      },
    },
    {
      id: 'gu-stones-014',
      front: {
        question: 'Malakoplakia vs leukoplakia of the urinary tract: which is premalignant?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Malakoplakia', 'Leukoplakia'],
          rows: [
            { label: 'Premalignant?', values: ['No; it improves with antibiotics', 'Yes; it leads to squamous cell carcinoma'] },
            { label: 'Cause', values: ['Chronic E. coli infection, often in immunocompromised women', 'Squamous metaplasia from chronic irritation (stones, infection)'] },
          ],
        },
        findings: [
          'Both favor the bladder over the ureter and form plaques or filling defects. Michaelis-Gutmann bodies on biopsy mean malakoplakia.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/leukoplakia-of-the-urinary-tract-1',
      },
    },
    {
      id: 'gu-stones-015',
      front: {
        question: 'A patient with hemophilia has a thick renal pelvis wall that looks like TCC. What else should you think of, and how do you prove it?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Diagnosis', value: 'Subepithelial hematoma of the renal pelvis' },
          { label: 'Proof', value: 'Dense on the noncontrast scan, with no enhancement after contrast' },
        ],
        findings: [
          'Long-term anticoagulation is the other classic setting. Comparing the scans before and after contrast separates blood from tumor.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/spontaneous-suburothelial-haemorrhage',
      },
    },
    {
      id: 'gu-stones-016',
      front: {
        question: 'A filling defect in the renal pelvis: what three things should you consider first?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Clot' },
          { label: 'Stone' },
          { label: 'Cancer (TCC)' },
        ],
        findings: [
          'These cover nearly every case. A noncontrast scan finds the stone, and a clot changes or clears on follow-up while cancer stays.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/urothelial-carcinoma-renal-pelvis',
      },
    },
    {
      id: 'gu-stones-017',
      front: {
        question: 'Fibroepithelial polyp vs TCC of the upper urinary tract: how do they differ?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Fibroepithelial polyp', 'TCC'],
          rows: [
            { label: 'Patient', values: ['Younger (30s to 40s)', 'Older (60s to 70s)'] },
            { label: 'Look', values: ['Smooth, long and mobile', 'Irregular and fixed'] },
          ],
        },
        findings: [
          'The polyp is benign and favors the renal pelvis or proximal ureter. Imaging can\'t safely exclude cancer, so it is usually diagnosed only after removal.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/solitary-filling-defect-in-ureters-mnemonic',
      },
    },
  ]},

  { id: 'gu-bladder', label: 'Bladder & Urethra', cards: [
    {
      id: 'gu-bladder-001',
      front: {
        question: 'What is the most common bladder malignancy, and how is muscle invasion assessed on MRI?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Most common bladder malignancy', value: 'Transitional cell (urothelial) carcinoma (about 90%)' },
          { label: 'Assessing muscle invasion on MRI', value: 'Tumor signal invading through the hypointense muscularis propria indicates muscle-invasive disease (T2 or higher)' },
        ],
        findings: [
          'Non-muscle-invasive disease (70% of cases) is typically resected endoscopically',
          'Restricted diffusion (low ADC) helps characterize the solid tumor "cap"',
          'On CT urography, the delayed (excretory) phase shows bladder tumors best; cystoscopy remains the reference test',
        ],
        pearl: 'Painless hematuria in an older male with risk factors (smoking, aromatic amines) warrants cystoscopy plus CT urography. Interrupted muscularis propria on MRI requires radical cystectomy.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/transitional-cell-carcinoma-of-the-bladder',
        tags: ['MRI', 'CT', 'bladder', 'TCC', 'urothelial-carcinoma', 'staging'],
      },
    },
    {
      id: 'gu-bladder-002',
      front: {
        question: 'What bladder cancer subtypes are associated with schistosomiasis, urachal remnant, and rhabdomyosarcoma (pediatric)?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Schistosomiasis', clarifier: 'Squamous cell carcinoma, with calcified bladder/distal ureters on plain film' },
          { label: 'Urachal remnant', clarifier: 'Adenocarcinoma, midline dome mass with calcification' },
          { label: 'Pediatric (<10 years)', clarifier: 'Rhabdomyosarcoma (sarcoma botryoides), grape-like masses' },
        ],
        pearl: 'Squamous cell carcinoma is the second most common bladder cancer and favors the trigone and lateral walls. About 70% of urachal adenocarcinomas show calcification.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/urachal-carcinoma',
        tags: ['CT', 'XR', 'bladder', 'squamous-cell', 'adenocarcinoma', 'urachal'],
      },
    },
    {
      id: 'gu-bladder-003',
      front: {
        question: 'How is bladder rupture classified, and what is the management of each type?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Extraperitoneal (80–90%)', 'Intraperitoneal'],
          rows: [
            { label: 'Mechanism', values: ['Usually with pelvic fracture, direct laceration from a bone fragment', 'Blow to a full bladder, rupture at the dome (weakest point)'] },
            { label: 'CT cystography', values: ['Molar tooth sign (contrast in the space of Retzius)', 'Contrast interdigitating between bowel loops'] },
            { label: 'Management', values: ['Conservative (Foley catheter)', 'Surgical repair'] },
          ],
        },
        pearl: 'CT cystography requires at least 300 mL of retrograde bladder distension via Foley; routine excretory-phase CT is not adequate. If urethral injury is suspected (blood at the meatus), perform RUG BEFORE Foley placement.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/bladder-rupture',
        tags: ['CT', 'bladder', 'trauma', 'rupture', 'cystography'],
      },
    },
    {
      id: 'gu-bladder-004',
      front: {
        question: 'What is the most common cause of a colovesical fistula, and how does the imaging location of fistula differ by etiology?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Colovesical fistula', clarifier: 'Diverticulitis, the most common cause overall' },
          { label: 'Ileovesical fistula', clarifier: "Crohn's disease" },
          { label: 'Rectovesical fistula', clarifier: 'Neoplasm or trauma' },
        ],
        pearl: 'Pneumaturia (air in the bladder without recent instrumentation) is pathognomonic for a fistula. Women are at lower risk since the uterus normally protects the bladder from the colon; risk rises after hysterectomy.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/colovesical-fistula',
        tags: ['CT', 'bladder', 'fistula', 'diverticulitis', 'Crohn'],
      },
    },
    {
      id: 'gu-bladder-005',
      front: {
        question: 'What urethral injury type is most common in blunt pelvic trauma, and how is urethral injury diagnosed?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Most common urethral injury in blunt pelvic trauma', value: 'Type III: disruption of the urogenital diaphragm with bulbomembranous urethral rupture, showing contrast extravasation into both the pelvis and perineum' },
          { label: 'Diagnosis', value: 'Retrograde urethrogram (RUG) if there is blood at the urethral meatus, painful urination, or inability to void' },
        ],
        findings: [
          'The 5-type classification divides injuries by location: Type I (stretched but intact), Type II (above the UG diaphragm), Type III (most common, disruption above and below the UG diaphragm), Type IV (extends to the prostatic urethra/bladder base), Type V (bulbous urethra, straddle injury)',
          'If urethral injury is confirmed, a suprapubic catheter is placed instead of a Foley',
        ],
        pearl: 'Blood at the urethral meatus after trauma means RUG BEFORE Foley. A Type V straddle injury produces a short-segment bulbous urethral stricture, versus the long irregular stricture of gonococcal urethritis.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/urethral-injury',
        tags: ['XR', 'CT', 'urethra', 'trauma', 'RUG', 'pelvis'],
      },
    },
    {
      id: 'gu-bladder-006',
      front: {
        question: 'Where does urethral stricture typically occur based on etiology: gonococcal infection, straddle injury, and iatrogenic (Foley catheter)?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Finding'],
          rows: [
            { label: 'Gonococcal', values: ['Long, irregular stricture in the distal bulbous urethra'] },
            { label: 'Straddle injury', values: ['Short, focal stricture in the bulbous urethra, where it is crushed against the pubic bone'] },
            { label: 'Iatrogenic (Foley catheter)', values: ['Stricture in the penile urethra at the penoscrotal junction'] },
          ],
        },
        pearl: 'All these classic stricture types affect the bulbous urethra EXCEPT the Foley catheter stricture, which occurs in the penile urethra. Gonococcal urethritis causes chronic periurethral fibrosis and can produce a periurethral abscess or urethroperineal fistula.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/urethral-stricture',
        tags: ['XR', 'urethra', 'RUG', 'stricture', 'gonococcal', 'trauma'],
      },
    },
    {
      id: 'gu-bladder-007',
      front: {
        question: 'What is a female urethral diverticulum and what is its classic imaging appearance on MRI?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Female urethral diverticulum', value: 'A periurethral cystic lesion' },
          { label: 'Classic imaging appearance on MRI', value: 'Saddlebag/U-shaped morphology wrapping around the posterolateral urethra, best seen on sagittal and axial MRI' },
        ],
        findings: [
          'Arises from glandular dilation due to inflammation and chronic infection of the paraurethral glands of Skene',
          'Associated with recurrent UTIs, dyspareunia, and post-void dribbling',
          'Frequently coexists with stress incontinence (60%)',
        ],
        pearl: 'The most important complication is malignant transformation; adenocarcinoma (60%) is the most common cancer arising within a urethral diverticulum, not squamous cell carcinoma.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/urethral-diverticulum-1',
        tags: ['MRI', 'urethra', 'diverticulum', 'female', 'saddlebag'],
      },
    },
    {
      id: 'gu-bladder-008',
      front: {
        question: 'What is a pear-shaped bladder and what are the two classic causes?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'Pear-shaped bladder', value: 'A sign of extrinsic bladder compression, not a specific diagnosis' },
        ],
        comparisonTable: {
          columns: ['Finding'],
          rows: [
            { label: 'Pelvic lipomatosis', values: ['Overgrowth of benign pelvic fat; bladder displaced anteriorly and superiorly'] },
            { label: 'Pelvic hematoma', values: ['Pelvic fracture or post-surgical; compresses the bladder laterally'] },
          ],
        },
        pearl: 'Pelvic lipomatosis classically presents with incomplete bladder emptying in an obese patient.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/pelvic-lipomatosis',
        tags: ['CT', 'bladder', 'pelvic-lipomatosis', 'hematoma', 'sign'],
      },
    },
    {
      id: 'gu-bladder-009',
      front: {
        question: 'What is emphysematous cystitis, in which patients does it occur, and what does it look like on imaging?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Emphysematous cystitis', value: 'A gas-forming bacterial infection of the bladder wall' },
          { label: 'Patient population', value: 'Most common in diabetic women' },
          { label: 'Imaging appearance', value: 'Gas within the bladder wall itself on plain film and CT, with "dirty shadowing" on ultrasound' },
        ],
        findings: [
          'Caused by gas-producing organisms, most commonly E. coli',
          'Usually less severe clinically than emphysematous pyelonephritis',
          'The differential for bladder wall gas includes a fistula from bowel, recent instrumentation, or infection',
        ],
        pearl: 'Associated with diabetes in over 50% of cases.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/emphysematous-cystitis',
        tags: ['CT', 'XR', 'bladder', 'infection', 'gas', 'diabetes'],
      },
    },
    {
      id: 'gu-bladder-extra-001',
      front: {
        question: 'What is the psoas hitch procedure and what is its pathognomonic imaging appearance?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Psoas hitch procedure', value: 'The ipsilateral bladder is mobilized and "hitched" to the psoas muscle to bridge the gap for a short residual ureter' },
          { label: 'Pathognomonic imaging appearance', value: 'Asymmetric upward projection of the bladder toward the psoas on CT IVP or cystography' },
        ],
        findings: [
          'Performed when a long segment of the distal ureter is lost to injury or pathology (stricture, cancer, trauma) and the residual ureter is too short for direct reimplantation',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/psoas-hitch',
        tags: ['CT', 'IVP', 'bladder', 'psoas-hitch', 'ureter', 'post-surgical'],
      },
    },
    {
      id: 'gu-bladder-extra-002',
      front: {
        question: 'What is a neurogenic bladder and what are the two main imaging patterns?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Neurogenic bladder', value: 'Bladder dysfunction from neurologic disease' },
          { label: 'Two main imaging patterns', value: ['Small, contracted, spastic bladder (upper motor neuron); classic "pine cone" or Christmas tree appearance from irregular trabeculation', 'Large, atonic bladder (lower motor neuron); thin-walled and incompletely empties'] },
        ],
        findings: [
          'Urinary stasis from either type predisposes to bladder stones, infection, and urothelial malignancy',
          'Bladder diverticula may develop from chronic outlet obstruction or may be congenital',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/neurogenic-bladder',
        tags: ['CT', 'XR', 'bladder', 'neurogenic', 'pine-cone', 'complications'],
      },
    },
    {
      id: 'gu-bladder-extra-003',
      front: {
        question: 'What is schistosomiasis of the bladder, how does it appear on imaging, and what cancer does it cause?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Schistosomiasis of the bladder', value: 'Schistosoma hematobium eggs deposited in the bladder wall causing chronic inflammation' },
          { label: 'Imaging appearance', value: 'Densely calcified bladder, sometimes with calcified distal ureters, on plain film/CT; calcification may show a thin "eggshell" linear pattern' },
          { label: 'Cancer it causes', value: 'Squamous cell carcinoma' },
        ],
        findings: [
          'The second most common parasitic disease worldwide after malaria, endemic in Africa and the Middle East',
          'The trigone and lateral walls are preferentially involved',
        ],
        pearl: 'Heavy bladder wall calcification in a patient from Africa or the Middle East suggests Schistosoma hematobium.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/schistosomiasis',
        tags: ['CT', 'XR', 'bladder', 'schistosomiasis', 'calcification', 'SCC'],
      },
    },
    {
      id: 'gu-bladder-010',
      front: {
        question: 'What is the most common benign bladder tumor, and how does it look?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Tumor', value: 'Leiomyoma' },
          { label: 'Look', value: 'A smooth, solid, uniform mass in the wall, like a fibroid' },
        ],
        findings: [
          'It is usually found by chance in young or middle-aged adults, most often at the trigone. Symptoms, if any, are hesitancy or dribbling.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/leiomyoma-of-the-urinary-bladder',
      },
    },
    {
      id: 'gu-bladder-011',
      front: {
        question: 'The whole bladder wall is smoothly and evenly thickened. Is cancer likely?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Answer', value: 'Usually not; think cystitis or chronic outlet obstruction (a big prostate)' },
        ],
        findings: [
          'Bladder cancer is focal: a nodule or uneven thickening in a well-distended bladder. Only call cancer if a lump sits on top of the diffuse thickening.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/urinary-bladder-wall-thickening-1',
      },
    },
    {
      id: 'gu-bladder-012',
      front: {
        question: 'Why does cancer in a bladder diverticulum reach the surrounding fat early?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Answer', value: 'The diverticulum wall has little or no muscle' },
        ],
        findings: [
          'Urine stagnates in a diverticulum, which raises the cancer risk. With no muscle layer to cross, tumor reaches the perivesical fat sooner.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/urinary-bladder-diverticulum',
      },
    },
    {
      id: 'gu-bladder-013',
      front: {
        question: 'Squamous cell carcinoma vs adenocarcinoma of the bladder: what are the classic associations?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Squamous cell carcinoma', 'Adenocarcinoma'],
          rows: [
            { label: 'Associations', values: ['Schistosomiasis; long-term suprapubic catheter; chronic infection or stones', 'Urachal remnant (midline dome); bladder exstrophy'] },
          ],
        },
        findings: [
          'Squamous, schistosomiasis and suprapubic catheter all start with S. Adenocarcinoma is the midline dome mass, often calcified.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/squamous-cell-carcinoma-urinary-bladder',
      },
    },
    {
      id: 'gu-bladder-014',
      front: {
        question: 'After pelvic trauma, the serum creatinine soars but the kidneys look normal. What happened?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Answer', value: 'Intraperitoneal bladder rupture (pseudo-azotemia)' },
        ],
        findings: [
          'Urine leaks into the peritoneal cavity, and the peritoneum absorbs its creatinine. The kidneys are fine, and the number falls once the bladder is repaired.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/urinary-bladder-trauma',
      },
    },
    {
      id: 'gu-bladder-015',
      front: {
        question: 'On a cystogram, the bladder bulges into both inguinal canals through wide necks. Name?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Name', value: 'Bladder ears' },
        ],
        findings: [
          'This is a common, temporary bulge, mostly in infants, not a true diverticulum. Smooth walls and wide necks tell them apart; some come with an inguinal hernia.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/bladder-ears',
      },
    },
    {
      id: 'gu-bladder-016',
      front: {
        question: 'After cystectomy with an ileal conduit, what is the most common early complication, and which ureter strictures more often later?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Early', value: 'Adynamic ileus (about 25%)' },
          { label: 'Later stricture', value: 'The left ureter' },
        ],
        findings: [
          'The left ureter must pass under the sigmoid mesentery to reach the conduit, and that angle narrows it. Early urine leaks usually come from the ureter-to-bowel joint.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/ileal-conduit',
      },
    },
    {
      id: 'gu-bladder-017',
      front: {
        question: 'Male urethra: which parts are anterior and which are posterior, and which study fills each?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Anterior', value: 'Penile and bulbar urethra; fills on a retrograde urethrogram' },
          { label: 'Posterior', value: 'Membranous and prostatic urethra; fills on a voiding urethrogram' },
        ],
        findings: [
          'Straddle injuries hit the anterior urethra; pelvic fractures hit the posterior. The membranous urethra runs through the urogenital diaphragm.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/male-urethra',
      },
    },
    {
      id: 'gu-bladder-018',
      front: {
        question: 'Where is the verumontanum, and what opens at its center?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Location', value: 'Back wall of the prostatic urethra' },
          { label: 'Center', value: 'The prostatic utricle (a Müllerian remnant)' },
        ],
        findings: [
          'The ejaculatory ducts open on either side of the utricle. It marks the prostatic urethra on a voiding study.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/verumontanum',
      },
    },
    {
      id: 'gu-bladder-019',
      front: {
        question: 'A retrograde urethrogram shows many small filling defects in the anterior urethra. Diagnosis, and why avoid instruments?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Diagnosis', value: 'Condyloma acuminatum (HPV warts)' },
          { label: 'Avoid instruments', value: 'They can push the warts further up the urethra' },
        ],
        findings: [
          'The warts usually start at the meatus and creep inward. A retrograde study is generally avoided for that reason.',
        ],
      },
    },
    {
      id: 'gu-bladder-020',
      front: {
        question: 'Male urethral cancer: what is the usual type, and what is the exception?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Usual type', value: 'Squamous cell carcinoma (about 80%)' },
          { label: 'Exception', value: 'The prostatic urethra, where most are urothelial (TCC)' },
        ],
        findings: [
          'The tumor type follows the lining: squamous distally, urothelium in the prostatic part. Cancer in a urethral diverticulum is usually adenocarcinoma.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/primary-urethral-cancer',
      },
    },
    {
      id: 'gu-bladder-021',
      front: {
        question: 'What usually causes a urethral diverticulum in a man?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Cause', value: 'A long-term Foley catheter' },
        ],
        findings: [
          'Women get them far more often, from repeated infection of the periurethral glands. In men, chronic catheter pressure is the classic cause.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/urethral-diverticulum',
      },
    },
    {
      id: 'gu-bladder-022',
      front: {
        question: 'Hutch diverticulum: where does it sit, and what does it cause?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Location', value: 'At the ureteral orifice (ureterovesical junction)' },
          { label: 'Causes', value: 'Reflux into that ureter' },
        ],
        findings: [
          'It isn\'t linked to posterior urethral valves or neurogenic bladder. A diverticulum at the dome or front of the bladder is more likely urachal.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/hutch-diverticulum',
      },
    },
  ]},

  { id: 'gu-prostate', label: 'Prostate', cards: [
    {
      id: 'gu-prostate-001',
      front: {
        question: 'What are the zones of the prostate, where do most cancers arise, and where does BPH develop?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Peripheral zone (PZ)', clarifier: '70% of prostate cancers arise here' },
          { label: 'Transition zone (TZ)', clarifier: 'Site of BPH development' },
          { label: 'Central zone (CZ)', clarifier: 'Rarely affected by cancer' },
        ],
        pearl: 'On T2W MRI, the PZ is hyperintense (making a hypointense cancer focus easy to detect), while the TZ is heterogeneous (making cancer harder to detect there). The verumontanum, where the ejaculatory ducts open, is a key prostatic urethral landmark.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/prostate-anatomy',
        tags: ['MRI', 'prostate', 'anatomy', 'cancer', 'BPH'],
      },
    },
    {
      id: 'gu-prostate-002',
      front: {
        question: 'Describe the PI-RADS v2.1 scoring system: what MRI features are used, which sequences are dominant for PZ versus TZ lesions, and the clinical significance of each score?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'MRI features used', value: 'DWI/ADC, T2WI, and dynamic contrast enhancement (DCE)' },
          { label: 'Dominant sequence by zone', value: 'Peripheral zone (PZ) lesions are scored primarily by DWI/ADC; transition zone (TZ) lesions primarily by T2WI' },
        ],
        comparisonTable: {
          columns: ['Significant cancer risk'],
          rows: [
            { label: 'PI-RADS 1', values: ['~0%'] },
            { label: 'PI-RADS 2', values: ['~10%'] },
            { label: 'PI-RADS 3', values: ['16–20%'] },
            { label: 'PI-RADS 4', values: ['21–86%'] },
            { label: 'PI-RADS 5', values: ['~93%'] },
          ],
        },
        findings: [
          'DCE acts as a tie-breaker for PZ-3, upgrading to PI-RADS 4 if positive',
          'Any extraprostatic extension (EPE) automatically upgrades a lesion to PI-RADS 5',
        ],
        pearl: 'PI-RADS targets clinically significant cancer (Gleason ≥3+4=7), not low-grade (Gleason ≤6) disease.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/prostate-imaging-reporting-and-data-system-pi-rads-2',
        tags: ['MRI', 'prostate', 'PI-RADS', 'cancer', 'DWI'],
      },
    },
    {
      id: 'gu-prostate-003',
      front: {
        question: 'What are the MRI features of prostate cancer, and what is the hemorrhage exclusion sign?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'MRI features of prostate cancer', value: 'T2 hypointense, restricted diffusion (low ADC), early enhancement' },
          { label: 'Hemorrhage exclusion sign', value: 'After biopsy, normal tissue bleeds and appears T1 bright (citrate-mediated), while cancer tissue produces less citrate, bleeds less, and stays T1 dark, surrounded by the T1-bright hemorrhage' },
        ],
        findings: [
          'Normal prostatic tissue is T2 hyperintense in the PZ, which is what allows a T2 hypointense cancer focus to be detected',
        ],
        pearl: 'Best to wait 6 to 8 weeks after biopsy before MRI, to let post-biopsy hemorrhage clear.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/prostate-cancer',
        tags: ['MRI', 'prostate', 'cancer', 'DWI', 'ADC', 'hemorrhage-exclusion'],
      },
    },
    {
      id: 'gu-prostate-004',
      front: {
        question: 'What are the key MRI findings that determine T-stage in prostate cancer, and which stage is treated surgically vs. non-surgically?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Finding', 'Management'],
          rows: [
            { label: 'T2', values: ['Tumor confined within the gland', 'Surgical (radical prostatectomy)'] },
            { label: 'T3a', values: ['Extracapsular extension', 'Radiation + androgen deprivation'] },
            { label: 'T3b', values: ['Seminal vesicle invasion', 'Radiation + androgen deprivation'] },
            { label: 'T4', values: ['Adjacent organ invasion', 'Radiation + androgen deprivation'] },
          ],
        },
        pearl: 'Seminal vesicle invasion (T3b) appears on MRI as T2 hypointense signal replacing the normally T2-bright seminal vesicles. If PSA is high, a bone scan evaluates for osteoblastic bone metastases.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/prostate-cancer-staging',
        tags: ['MRI', 'prostate', 'cancer', 'staging', 'T-stage'],
      },
    },
    {
      id: 'gu-prostate-005',
      front: {
        question: 'What is prostatitis on MRI, and how does it overlap with prostate cancer?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Prostatitis on MRI', value: 'T2 hypointense with mild-to-moderate diffusion restriction and early enhancement, usually involving the peripheral zone' },
          { label: 'Overlap with prostate cancer', value: 'These features overlap significantly with prostate cancer' },
        ],
        findings: [
          'Chronic prostatitis shows LESS diffusion restriction than cancer, though ADC thresholds are not routinely used clinically',
          'Fluctuating PSA, or PSA decreasing with antibiotic therapy, favors prostatitis over cancer',
          'Granulomatous prostatitis is usually idiopathic and self-limited, and can also mimic cancer on MRI',
        ],
        pearl: 'Post-biopsy blood products also mimic cancer on T2: wait 6 to 8 weeks after biopsy before MRI.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/prostatitis',
        tags: ['MRI', 'prostate', 'prostatitis', 'cancer', 'DWI', 'differential'],
      },
    },
    {
      id: 'gu-prostate-006',
      front: {
        question: 'What is a prostatic utricle cyst, and how does it differ from a Müllerian duct cyst?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'Prostatic utricle cyst', value: 'A cystic dilation of the prostatic utricle, the vestigial remnant of the Müllerian duct within the prostate' },
        ],
        comparisonTable: {
          columns: ['Utricle cyst', 'Müllerian duct cyst'],
          rows: [
            { label: 'Location', values: ['Midline, within the prostate', 'Midline, can extend outside the prostate'] },
            { label: 'Urethral communication', values: ['Yes (causes post-void dribbling)', 'No'] },
            { label: 'Age', values: ['10–20 years', '30–40 years'] },
            { label: 'Association', values: ['Hypospadias', 'No specific association'] },
          ],
        },
        pearl: 'Both are Müllerian duct derivatives and appear as T2 hyperintense midline structures on MRI.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/prostatic-utricle-cyst',
        tags: ['MRI', 'prostate', 'utricle', 'cyst', 'congenital', 'Müllerian'],
      },
    },
    {
      id: 'gu-prostate-007',
      front: {
        question: 'What is a seminal vesicle cyst, and how do the congenital and acquired causes differ?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'Seminal vesicle cyst', value: 'A unilateral cystic lesion lateral to the prostate; large cysts can appear midline, mimicking a utricle cyst' },
        ],
        comparisonTable: {
          columns: ['Congenital', 'Acquired'],
          rows: [
            { label: 'Associations', values: [['Renal agenesis', 'Ipsilateral vas deferens agenesis', 'Ectopic ureteral insertion', 'Polycystic kidney disease'], ['Prostatic hypertrophy (BPH)', 'Chronic infection/scarring']] },
            { label: 'Classic history', values: ['Incidental, young patient', 'Prior prostate surgery'] },
          ],
        },
        pearl: 'A unilateral seminal vesicle cyst with ipsilateral renal agenesis is a classic congenital pairing; always check for the kidney when one is found.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/seminal-vesicle-cyst',
        tags: ['MRI', 'ultrasound', 'prostate', 'seminal-vesicle', 'cyst', 'congenital', 'renal-agenesis'],
      },
    },
    {
      id: 'gu-prostate-008',
      front: {
        question: 'What is a prostate abscess, what is its typical imaging appearance, and how is it managed?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Prostate abscess', value: 'A usually bacterial (E. coli) infection within the prostate' },
          { label: 'Typical imaging appearance', value: 'A thick-walled, septated, heterogeneous cystic lesion; chronic cases show a "swiss cheese" appearance (cavitary prostatitis)' },
          { label: 'Management', value: 'Transrectal ultrasound is the typical imaging route, since it also allows image-guided percutaneous drainage' },
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/prostatic-abscess',
        tags: ['ultrasound', 'prostate', 'abscess', 'infection', 'drainage'],
      },
    },
  ]},

  { id: 'gu-male', label: 'Male GU & Scrotum', cards: [
    {
      id: 'gu-male-001',
      front: {
        question: 'What is testicular torsion and what are the ultrasound findings based on the time elapsed since torsion?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'Testicular torsion', value: 'Twisting of the spermatic cord, compromising testicular blood flow' },
        ],
        comparisonTable: {
          columns: ['Ultrasound findings'],
          rows: [
            { label: 'Hyperacute (< a few hours)', values: ['Shadowing torsion knot, no flow'] },
            { label: 'Acute (a few hours to 24h)', values: ['Enlarged, heterogeneous testis, no flow'] },
            { label: 'Missed (> 24h)', values: [['Heterogeneous testis', 'Scrotal skin thickening', 'Complex hydrocele', 'Paradoxically increased scrotal wall flow']] },
          ],
        },
        pearl: 'The main differential is epididymitis: torsion shows DECREASED testicular flow, while epididymitis shows INCREASED epididymal flow. Whirlpool sign (twisted spermatic cord) is very specific for torsion. Detorsion within 6 hours has an excellent prognosis for salvage; after 24 hours, the prognosis is poor.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/testicular-torsion',
        tags: ['ultrasound', 'Doppler', 'testis', 'torsion', 'emergency'],
      },
    },
    {
      id: 'gu-male-002',
      front: {
        question: 'What is seminoma and how does it differ from NSGCTs in demographics, tumor markers, and imaging?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Seminoma', 'NSGCT'],
          rows: [
            { label: 'Frequency', values: ['Most common testicular GCT (~50%)', 'Less common individually'] },
            { label: 'Age', values: ['35–45 years', '20s–30s'] },
            { label: 'Ultrasound', values: ['Uniformly hypoechoic', 'Heterogeneous, with cystic/solid components and calcification'] },
            { label: 'Tumor markers', values: ['hCG mildly elevated (rarely)', 'AFP often elevated'] },
            { label: 'Behavior', values: ['Less aggressive', 'More aggressive, with visceral metastases'] },
          ],
        },
        pearl: 'Mixed GCT is the most common NSGCT and the second most common testicular malignancy overall. Choriocarcinoma is the most aggressive NSGCT, with early hemorrhagic metastases to brain and lung and hCG that is always elevated. Yolk sac tumor is the most common testicular tumor of infancy, with elevated AFP.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/testicular-germ-cell-tumour',
        tags: ['ultrasound', 'testis', 'germ-cell-tumor', 'seminoma', 'NSGCT', 'cancer'],
      },
    },
    {
      id: 'gu-male-003',
      front: {
        question: 'What is a burnt-out germ cell tumor, and what is its classic imaging finding?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Burnt-out germ cell tumor', value: 'The primary testicular tumor has regressed, but metastatic disease (usually retroperitoneal) remains viable' },
          { label: 'Classic imaging finding', value: 'Focal testicular calcification with posterior shadowing, with or without a small residual mass' },
        ],
        findings: [
          'Accompanied by retroperitoneal adenopathy',
          'Treatment is orchiectomy plus systemic chemotherapy for the retroperitoneal disease',
        ],
        pearl: 'Retroperitoneal adenopathy in a young male should always prompt testicular ultrasound, even with no palpable testicular mass: focal calcification may be the only evidence of the primary tumor.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/burned-out-testis-tumour-1',
        tags: ['ultrasound', 'CT', 'testis', 'germ-cell-tumor', 'burnt-out'],
      },
    },
    {
      id: 'gu-male-004',
      front: {
        question: 'What is a varicocele, why are they predominantly left-sided, and when should a right-sided varicocele prompt further evaluation?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Varicocele', value: 'Dilation of the pampiniform plexus (more than 2 to 3 mm)' },
          { label: 'Why predominantly left-sided', value: 'Left-sided in 85% of cases, because the left testicular vein drains at a right angle into the left renal vein (higher resistance) rather than directly into the IVC' },
          { label: 'When a right-sided varicocele prompts further evaluation', value: 'An isolated right-sided varicocele is a red flag and should prompt a search for a right-sided retroperitoneal mass obstructing the IVC' },
        ],
        findings: [
          'Primary varicoceles result from incompetent internal spermatic vein valves',
          'Secondary (reactive) varicoceles are caused by increased venous pressure from retroperitoneal mass obstruction',
          'Varicoceles cause 40 to 75% of male infertility cases, making them the most common treatable cause',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/varicocele',
        tags: ['ultrasound', 'Doppler', 'testis', 'varicocele', 'infertility'],
      },
    },
    {
      id: 'gu-male-005',
      front: {
        question: 'What are the key features of epididymitis on ultrasound and how does it differ from torsion?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Epididymitis', 'Torsion'],
          rows: [
            { label: 'Doppler flow', values: ['Markedly increased epididymal flow, normal testicular flow', 'Absent or decreased testicular flow'] },
            { label: 'Onset', values: ['Gradual, with fever and history of UTI', 'Sudden, severe pain'] },
          ],
        },
        pearl: 'Epididymitis is almost always ascending infection from the urinary tract, and may show an associated reactive hydrocele with internal echoes. Epididymo-orchitis is spread to the testicle itself, with increased testicular flow as well, and can cause venous hypertension and focal testicular ischemia. Always include torsion in the differential of acute scrotal pain: Doppler is the discriminating test.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/epididymitis',
        tags: ['ultrasound', 'Doppler', 'epididymis', 'epididymitis', 'infection'],
      },
    },
    {
      id: 'gu-male-006',
      front: {
        question: 'What is Fournier gangrene, and what is its key imaging finding?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Fournier gangrene', value: 'Necrotizing fasciitis of the scrotum and perineum, from polymicrobial infection; a surgical emergency' },
          { label: 'Key imaging finding', value: 'Subcutaneous gas on CT, tracking along fascial planes of the perineum and scrotum' },
        ],
        findings: [
          'On ultrasound: multiple echogenic foci in the scrotal wall and subcutaneous tissues with dirty posterior shadowing',
          'CT is the optimal modality for showing the extent of gas spread',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/fournier-gangrene',
        tags: ['CT', 'ultrasound', 'scrotum', 'Fournier', 'necrotizing-fasciitis', 'emergency'],
      },
    },
    {
      id: 'gu-male-007',
      front: {
        question: 'What is testicular microlithiasis and what are the current guidelines for follow-up?',
      },
      back: {
        questionType: 'threshold',
        answer: 'Current guidelines do not recommend routine ultrasound screening or tumor markers for testicular microlithiasis; patient self-examination and clinical follow-up are sufficient.',
        rule: { pre: 'Testicular microlithiasis is defined as', value: '≥5 calcifications', post: 'per ultrasound image (fewer is called "limited microlithiasis").' },
        pearl: 'The absolute risk of testicular cancer remains very small, though relative risk may be increased. If risk factors for germ cell tumor are present (cryptorchidism, prior GCT, family history), more active surveillance is reasonable.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/testicular-microlithiasis',
        tags: ['ultrasound', 'testis', 'microlithiasis', 'calcification'],
      },
    },
    {
      id: 'gu-male-008',
      front: {
        question: 'What is tubular ectasia of the rete testis, and how is it recognized on ultrasound?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Tubular ectasia of the rete testis', value: 'Cystic dilation of the tubules at the mediastinum testis, caused by epididymal obstruction; a benign, common incidental finding, often bilateral, usually in older patients' },
        ],
        findings: [
          'Ultrasound shows multiple tiny avascular cystic structures elongated along the mediastinum testis',
          'Often accompanied by an adjacent epididymal cyst or spermatocele',
          'Confirmed by showing elongation of the cystic structures along the mediastinum on sagittal imaging',
          'No internal Doppler flow, distinguishing it from tumor',
        ],
        pearl: 'Benign and requires no treatment.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/tubular-ectasia-of-the-rete-testis',
        tags: ['ultrasound', 'testis', 'tubular-ectasia', 'cystic', 'benign'],
      },
    },
    {
      id: 'gu-male-009',
      front: {
        question: 'What is Peyronie disease and what does ultrasound reveal?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Peyronie disease', value: 'An acquired condition causing penile deformity from plaque formation in the tunica albuginea' },
        ],
        findings: [
          'Ultrasound shows echogenic thickening of the tunica albuginea, with or without calcification, most commonly on the dorsal surface (70%) or midshaft',
          'Acute phase (12 to 18 months): pain and progressive deformity',
          'Chronic phase: fixed deformity, most commonly dorsal curvature (77%)',
        ],
        pearl: 'Surgery is deferred until the chronic phase. MRI better characterizes plaque location and extent for surgical planning: plaques are T1 and T2 hypointense, but calcifications are difficult to see on MRI.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/peyronie-disease',
        tags: ['ultrasound', 'MRI', 'penis', 'Peyronie', 'plaque'],
      },
    },
    {
      id: 'gu-male-010',
      front: {
        question: 'What are the sex cord-stromal tumors of the testis, and what are their unique associations?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Association'],
          rows: [
            { label: 'Leydig cell tumor', values: ['Gynecomastia in men (estrogen); precocious puberty in boys (testosterone)'] },
            { label: 'Sertoli cell tumor', values: [['Peutz-Jeghers syndrome', 'Klinefelter syndrome', 'Carney complex (large cell calcifying type)']] },
          ],
        },
        pearl: 'Sex cord-stromal tumors comprise about 5% of testicular neoplasms. Both types are 90% benign, but imaging cannot distinguish them from malignant tumors, so orchiectomy remains standard regardless.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/sex-cord-stromal-testicular-tumours',
        tags: ['ultrasound', 'testis', 'sex-cord-stromal', 'Leydig', 'Sertoli'],
      },
    },
    {
      id: 'gu-male-011',
      front: {
        question: 'How do seminoma, mixed germ cell tumor/teratoma, choriocarcinoma, and yolk sac tumor differ in ultrasound appearance, tumor markers, and metastatic route?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Ultrasound pattern', 'Tumor marker', 'Metastatic route'],
          rows: [
            { label: 'Seminoma', values: ['Homogeneous, with microcalcifications', 'β-hCG mildly elevated (rarely)', 'Lymphatic (to retroperitoneal nodes)'] },
            { label: 'Mixed GCT / teratoma', values: ['Heterogeneous, cystic elements with macrocalcifications', 'AFP elevated', 'Lymphatic'] },
            { label: 'Choriocarcinoma', values: ['Heterogeneous, hemorrhagic', 'β-hCG always elevated', 'Hematogenous — early hemorrhagic mets to brain and lung'] },
            { label: 'Yolk sac tumor', values: ['Heterogeneous; most common testicular tumor of infancy', 'AFP elevated', 'Lymphatic'] },
          ],
        },
        pearl: 'Seminoma is the most common testicular tumor and has the best prognosis because it is highly radiosensitive ("melts with radiation"). Most testicular tumors metastasize via the lymphatics; choriocarcinoma is the testable exception, spreading hematogenously.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/testicular-germ-cell-tumour',
        tags: ['ultrasound', 'testis', 'germ-cell-tumor', 'seminoma', 'choriocarcinoma', 'yolk-sac', 'tumor-markers'],
      },
    },
    {
      id: 'gu-male-012',
      front: {
        question: 'What is the staging pearl for testicular cancer nodal metastases, and which node groups make a case automatically M1 disease?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Regional (N1–N3) nodal spread', value: 'Para-aortic, aortic, and caval nodes — an embryologic consequence of testicular descent' },
          { label: 'Automatically M1 (non-regional) disease', value: 'Pelvic, external iliac, or inguinal nodal metastases' },
        ],
        findings: [
          'The exception is a patient with prior inguinal or scrotal surgery, which can alter lymphatic drainage',
        ],
        pearl: 'Remember: inguinal/pelvic nodal involvement is non-regional and upstages to M1, unlike most other GU cancers.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/testicular-germ-cell-tumour',
        tags: ['CT', 'testis', 'germ-cell-tumor', 'staging', 'lymph-nodes'],
      },
    },
    {
      id: 'gu-male-013',
      front: {
        question: 'What is testicular lymphoma, which patients are at increased risk, and what is its classic ultrasound appearance?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Testicular lymphoma', value: 'Almost always non-Hodgkin B-cell lymphoma; the testis can "hide" tumor behind the blood-testis barrier' },
          { label: 'Increased-risk population', value: 'Men over 60 (the most common testicular tumor at that age, often bilateral); also immunosuppressed patients' },
        ],
        findings: [
          'Normal homogeneous echogenic testicular parenchyma is replaced focally or diffusely by hypoechoic, vascular lymphomatous tissue',
        ],
        pearl: 'Buzzword: multiple hypoechoic masses of the testicle.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/testicular-lymphoma',
        tags: ['ultrasound', 'testis', 'lymphoma', 'immunosuppression'],
      },
    },
    {
      id: 'gu-male-014',
      front: {
        question: 'What is a testicular epidermoid cyst, and what is its classic ultrasound appearance?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Testicular epidermoid cyst', value: 'A benign intratesticular mass with no malignant potential' },
          { label: 'Classic ultrasound appearance', value: '"Onion skin" sign — alternating hypoechoic and hyperechoic concentric rings' },
        ],
        findings: [
          'Relatively avascular compared to the rest of the testicle',
        ],
        pearl: 'Unlike most solid intratesticular masses (cancer until proven otherwise), a confidently diagnosed epidermoid cyst can be managed with testis-sparing enucleation rather than orchiectomy.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/testicular-epidermoid-cyst',
        tags: ['ultrasound', 'testis', 'epidermoid-cyst', 'benign'],
      },
    },
    {
      id: 'gu-male-015',
      front: {
        question: 'In what clinical context is a calcified vas deferens classically seen, and how is it imaged?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Classic clinical context', value: 'Longstanding diabetes mellitus' },
          { label: 'Imaging', value: 'Visible on plain radiograph or CT as linear/tubular calcification tracking the course of the vas deferens' },
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/vas-deferens-calcification',
        tags: ['XR', 'CT', 'vas-deferens', 'calcification', 'diabetes'],
      },
    },
    {
      id: 'gu-male-016',
      front: {
        question: 'How do testicular rupture and testicular fracture differ on imaging, and which requires surgery?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Testicular rupture', 'Testicular fracture'],
          rows: [
            { label: 'Tunica albuginea', values: ['Disrupted', 'Intact'] },
            { label: 'Appearance', values: ['Heterogeneous testicle, poorly defined outline', 'Linear hypoechoic band across the parenchyma, well-defined outline'] },
            { label: 'Management', values: ['Surgical exploration/repair', 'Non-operative (unless a significant hematoma develops)'] },
          ],
        },
        pearl: 'Small intratesticular hematomas without rupture or fracture also do not require surgery.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/testicular-trauma',
        tags: ['ultrasound', 'testis', 'trauma', 'rupture', 'fracture'],
      },
    },
    {
      id: 'gu-male-017',
      front: {
        question: 'What is cryptorchidism, where is the testis usually found, and what are its major complications?',
      },
      back: {
        questionType: 'findings',
        answer: 'Cryptorchidism (undescended testis) is most commonly found arrested in the inguinal canal, seen in about 20% of premature infants.',
        terms: [
          { label: 'Malignant degeneration', clarifier: 'Risk is increased in BOTH the undescended and the contralateral testicle, and is NOT reduced by orchiopexy' },
          { label: 'Infertility', clarifier: 'A recognized complication' },
          { label: 'Torsion', clarifier: 'A recognized complication' },
          { label: 'Bowel incarceration', clarifier: 'From the associated indirect inguinal hernia' },
        ],
        pearl: 'Orchitis is a common wrong-answer distractor — it is not an increased-rate association of cryptorchidism, despite both involving the testis.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/cryptorchidism',
        tags: ['ultrasound', 'testis', 'cryptorchidism', 'undescended', 'complications'],
      },
    },
    {
      id: 'gu-male-018',
      front: {
        question: 'What are the obstructive versus non-obstructive causes of male infertility, and which syndromes should come to mind?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Obstructive', clarifier: 'Congenital bilateral absence of the vas deferens (seen in cystic fibrosis), ejaculatory duct obstruction, prostatic cysts' },
          { label: 'Non-obstructive', clarifier: 'Varicocele (most common correctable cause), cryptorchidism, anabolic steroid use, erectile dysfunction' },
          { label: 'Kallmann syndrome', clarifier: 'Anosmia plus infertility (hypogonadotropic hypogonadism)' },
          { label: 'Klinefelter syndrome', clarifier: 'Tall stature, gynecomastia, infertility' },
          { label: 'Zinner syndrome', clarifier: 'Renal agenesis plus ipsilateral seminal vesicle cyst' },
        ],
        findings: [
          'A prolactin-secreting pituitary adenoma is another zebra cause of male infertility',
        ],
        pearl: 'Think of associated renal anomalies whenever obstructive infertility is on the differential, since the vas deferens and kidney share embryologic origin (Zinner syndrome).',
        radiopaediaUrl: 'https://radiopaedia.org/articles/male-infertility',
        tags: ['ultrasound', 'MRI', 'infertility', 'vas-deferens', 'Zinner', 'Klinefelter', 'Kallmann'],
      },
    },
    {
      id: 'gu-male-019',
      front: {
        question: 'Bilateral solid-cystic masses in the epididymis. Which syndrome should you think of?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Syndrome', value: 'von Hippel-Lindau (papillary cystadenomas of the epididymis)' },
        ],
        findings: [
          'Bilateral epididymal papillary cystadenomas are nearly diagnostic of VHL. Look for renal cancers, pancreatic cysts and CNS hemangioblastomas.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/papillary-cystadenoma-of-the-epididymis',
      },
    },
  ]},

  { id: 'gu-female', label: 'Female Pelvis, Uterus & Ovaries', cards: [
    {
      id: 'gu-female-001',
      front: {
        question: 'What are the T2 MRI zonal anatomy layers of the uterus and what is the diagnostic significance of the junctional zone?',
      },
      back: {
        questionType: 'threshold',
        answer: 'Endometrium is T2 hyperintense; the junctional zone (inner myometrium) is T2 hypointense from compact smooth muscle; the outer myometrium is intermediate T2.',
        rule: { pre: 'A junctional zone of', value: '≥12 mm', post: ', especially with internal T2 hyperintense foci, is diagnostic of adenomyosis (8 to 12 mm is borderline).' },
        pearl: 'Loss of the junctional zone is a pitfall in postmenopausal patients. The JZ\'s T2 hypointensity comes from compact smooth muscle, not fibrous tissue (fibrous tissue instead explains the inner cervical stroma).',
        radiopaediaUrl: 'https://radiopaedia.org/articles/junctional-zone-uterus',
        tags: ['MRI', 'uterus', 'anatomy', 'junctional-zone', 'adenomyosis'],
      },
    },
    {
      id: 'gu-female-002',
      front: {
        question: 'What is adenomyosis and how is it distinguished from uterine leiomyoma on imaging?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'Adenomyosis', value: 'Ectopic, nonfunctioning endometrial glands and stroma within the myometrium' },
        ],
        comparisonTable: {
          columns: ['Adenomyosis', 'Leiomyoma'],
          rows: [
            { label: 'Margins', values: ['Ill-defined, no discrete mass', 'Well-defined'] },
            { label: 'Relationship to junctional zone', values: ['Diffuse or focal JZ thickening (>12 mm) with T2 bright cystic foci', 'None'] },
            { label: 'Effect on uterus', values: ['Heterogeneous myometrium, posterior wall predominance', 'Mass effect with lobular external contour'] },
          ],
        },
        findings: [
          'Adenomyosis does not respond to cyclic hormones, unlike endometriosis; classic symptoms are dysmenorrhea, menorrhagia, and dyspareunia',
        ],
        pearl: 'Focal adenomyosis can mimic a leiomyoma but lacks well-defined margins and still relates to the junctional zone.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/adenomyosis',
        tags: ['MRI', 'ultrasound', 'uterus', 'adenomyosis', 'JZ', 'fibroid'],
      },
    },
    {
      id: 'gu-female-003',
      front: {
        question: 'What is the endometrial thickness threshold for workup in postmenopausal women with and without bleeding?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Threshold for workup'],
          rows: [
            { label: 'With postmenopausal bleeding', values: ['≥5 mm (some use ≥4 mm per ACOG); <5 mm suggests atrophy'] },
            { label: 'Without bleeding', values: ['≥8 to 11 mm'] },
            { label: 'On hormone replacement therapy', values: ['≥8 mm'] },
          ],
        },
        pearl: 'Focal endometrial thickening always requires workup, regardless of overall thickness. Endometrial carcinoma is the most common female gynecologic malignancy; over 95% present with postmenopausal bleeding, with an average thickness of 21 mm at diagnosis. The most suggestive finding for endometrial cancer is an ill-defined endometrial-myometrial margin.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/endometrial-carcinoma',
        tags: ['ultrasound', 'MRI', 'uterus', 'endometrium', 'postmenopausal', 'carcinoma'],
      },
    },
    {
      id: 'gu-female-004',
      front: {
        question: 'How is endometrial carcinoma staged and what MRI feature distinguishes Stage IA from IB and Stage I from Stage II?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Finding'],
          rows: [
            { label: 'Stage IA', values: ['<50% myometrial invasion'] },
            { label: 'Stage IB', values: ['>50% myometrial invasion'] },
            { label: 'Stage II', values: ['Cervical stromal invasion'] },
            { label: 'Stage IIIA or higher', values: ['Uterine serosal or adnexal spread'] },
          ],
        },
        pearl: 'On postcontrast MRI, endometrial carcinoma enhances less avidly than the surrounding myometrium (hypointense relative to myometrium); intact, enhancing low-signal cervical stroma indicates no cervical invasion. Depth of myometrial invasion, the most critical staging feature, is best assessed 2 to 3 minutes post-contrast and correlates strongly with lymph node metastasis risk. In postmenopausal patients the junctional zone may not be visible, making early invasion harder to assess.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/endometrial-carcinoma',
        tags: ['MRI', 'uterus', 'endometrial-carcinoma', 'staging', 'FIGO'],
      },
    },
    {
      id: 'gu-female-005',
      front: {
        question: 'What is cervical carcinoma staging on MRI, and what is the key finding that changes management from surgical to non-surgical?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Finding', 'Management'],
          rows: [
            { label: 'Stage IIA or below', values: ['No parametrial invasion: intact T2 hypointense cervical stroma', 'Surgery'] },
            { label: 'Stage IIB', values: ['Parametrial invasion: interrupted dark ring with irregular parametrial signal', 'Chemoradiation'] },
          ],
        },
        pearl: 'Cervical carcinoma is most commonly squamous cell (90%), caused by HPV. A cervical mass over 1.5 cm requires MRI staging. Bladder or rectal mucosal involvement upstages disease to Stage IVA.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/cervical-cancer',
        tags: ['MRI', 'cervix', 'carcinoma', 'staging', 'FIGO', 'parametrium'],
      },
    },
    {
      id: 'gu-female-006',
      front: {
        question: 'What are the Müllerian duct anomalies (uterine malformations) and how is septate distinguished from bicornuate uterus on MRI?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'Müllerian duct anomalies', value: 'Uterine malformations from failed fusion or resorption of the Müllerian ducts, including septate, bicornuate, and uterine didelphys (two complete uteri and two cervices)' },
        ],
        comparisonTable: {
          columns: ['Fundal contour', 'Treatment'],
          rows: [
            { label: 'Septate (most common)', values: ['Convex, no fundal cleft', 'Hysteroscopic metroplasty'] },
            { label: 'Bicornuate', values: ['Concave, cleft >15 mm', 'Laparoscopic'] },
          ],
        },
        findings: [
          'Septate uterus carries the highest risk of pregnancy loss, since its septum is relatively avascular',
          'HSG cannot distinguish septate from bicornuate, since both show two cavities; MRI is required to assess the external fundal contour',
        ],
        pearl: 'Congenital uterine anomalies are associated with renal agenesis or ectopia.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/uterine-anomalies',
        tags: ['MRI', 'uterus', 'congenital', 'Müllerian', 'septate', 'bicornuate'],
      },
    },
    {
      id: 'gu-female-007',
      front: {
        question: 'What is the classic imaging appearance of an endometrioma on ultrasound and MRI?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Ultrasound appearance', value: 'A well-defined cystic mass with homogeneous low-level internal echoes, posterior acoustic enhancement, and no internal Doppler flow' },
          { label: 'MRI appearance', value: 'T1 hyperintense, T2 hypointense with a "shading sign," and does NOT suppress on fat-saturated sequences (no fat)' },
        ],
        findings: [
          'Often bilateral (30 to 50%)',
          'The shading sign is progressive T2 hypointensity within a T1-bright lesion, from iron content in old hemorrhage',
          'Malignant transformation (~1%) is more likely in women over 45 with cysts larger than 6 to 9 cm',
        ],
        pearl: 'Unlike a teratoma, which is T1 bright from fat and DOES suppress on fat-sat, an endometrioma does not suppress. "Kissing ovaries" sign describes bilateral endometriomas adherent to each other.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/endometrioma',
        tags: ['MRI', 'ultrasound', 'ovary', 'endometrioma', 'endometriosis', 'T1', 'T2'],
      },
    },
    {
      id: 'gu-female-008',
      front: {
        question: 'What is ovarian torsion and what are its imaging features on ultrasound?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Ovarian torsion', value: 'Twisting of the ovarian vascular pedicle' },
          { label: 'Most common ultrasound findings', value: ['Enlarged ovary (>4 cm)', 'Follicles displaced to the periphery', 'Abnormal or absent Doppler flow', 'Free pelvic fluid'] },
        ],
        findings: [
          'Whirlpool sign (twisted pedicle) is the most specific finding but is uncommon',
          'More common on the right side, since the sigmoid colon inhibits rotation of the left adnexa',
          'A lead-point mass, especially a dermoid larger than 4 cm, predisposes to torsion',
        ],
        pearl: 'Normal Doppler flow doesn\'t exclude torsion: the ovary has a dual blood supply and can twist and untwist. The clinical differential is appendicitis when right-sided.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/ovarian-torsion',
        tags: ['ultrasound', 'Doppler', 'ovary', 'torsion', 'emergency'],
      },
    },
    {
      id: 'gu-female-009',
      front: {
        question: 'What are the SRU 2019 guidelines for simple ovarian cyst follow-up in premenopausal and postmenopausal women?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['No follow-up needed', 'Follow-up interval if larger'],
          rows: [
            { label: 'Premenopausal', values: ['≤7 cm', '2 to 6, or 6 to 12 months'] },
            { label: 'Postmenopausal', values: ['≤5 cm', '3 to 6, or 6 to 12 months'] },
          ],
        },
        pearl: 'A cyst stable for 2 years, or decreasing in size by more than 10 to 15%, is considered benign. Hemorrhagic cysts larger than 5 cm require follow-up in 6 to 12 weeks regardless of menopausal status, to confirm resolution and exclude endometrioma if persistent. Simple ovarian cysts carry no increased malignancy risk as long as they are completely visualized and reliably characterized as simple.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/ovarian-cyst',
        tags: ['ultrasound', 'ovary', 'cyst', 'follow-up', 'SRU', 'management'],
      },
    },
    {
      id: 'gu-female-010',
      front: {
        question: 'What is a dermoid cyst (mature cystic teratoma) and what are its classic imaging features?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Dermoid cyst (mature cystic teratoma)', value: 'The most common ovarian neoplasm' },
          { label: 'Classic ultrasound features', value: 'An echogenic Rokitansky nodule, a dot-dash pattern, and the "tip of the iceberg" sign' },
          { label: 'CT/MRI features', value: 'A heterogeneous cyst with fat density/signal, calcification, and sebaceous material' },
        ],
        findings: [
          'The Rokitansky nodule is a solid nodule projecting into the cyst cavity, from which hair or teeth may arise',
          'The dot-dash pattern represents interrupted echogenic keratin fibers',
          'The "tip of the iceberg" sign describes obscuration of the deeper contents by high-attenuation material',
          'On MRI, T1 hyperintense and DOES suppress on fat-sat (unlike endometrioma, which does not)',
        ],
        pearl: 'Malignant transformation is rare (1 to 2%) and occurs mainly in postmenopausal women. A dermoid larger than 4 cm can act as a lead point for ovarian torsion.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/rokitansky-nodule',
        tags: ['ultrasound', 'CT', 'MRI', 'ovary', 'dermoid', 'teratoma', 'Rokitansky'],
      },
    },
    {
      id: 'gu-female-011',
      front: {
        question: 'What are the US features suggesting a malignant ovarian mass, and what are the most common subtypes of epithelial ovarian cancer?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Features'],
          rows: [
            { label: 'Malignant US features', values: [['Mural nodule', 'Thick irregular walls or septa', 'Solid components', 'High Doppler flow', 'Ascites', 'Papillary projections']] },
            { label: 'Serous (most common subtype)', values: ['Frequently bilateral, mixed solid-cystic'] },
            { label: 'Mucinous', values: ['Large, unilateral, multilocular (the largest ovarian tumors)'] },
            { label: 'Endometrioid / clear cell', values: ['Associated with endometriosis'] },
          ],
        },
        pearl: 'Ovarian cancer is the 5th leading cause of cancer death in women and typically presents late. About 90% of malignant ovarian tumors are epithelial. Krukenberg tumor is ovarian metastasis from a mucin-producing primary (usually gastric or colonic adenocarcinoma), typically bilateral.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/malignant-ovarian-lesions-sonographic-features-1',
        tags: ['ultrasound', 'CT', 'MRI', 'ovary', 'cancer', 'epithelial', 'Krukenberg'],
      },
    },
    {
      id: 'gu-female-012',
      front: {
        question: 'What is the fibroma-Meigs syndrome association, and what do sex cord-stromal tumors (fibrothecoma) do hormonally?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Meigs syndrome', value: 'Triad of benign ovarian fibroma, ascites, and right pleural effusion; benign and reversible, resolving after tumor resection' },
          { label: 'Hormonal activity of sex cord-stromal tumors (fibrothecoma)', value: 'Thecoma/fibrothecoma produce estrogen, causing endometrial hyperplasia/carcinoma risk' },
        ],
        findings: [
          'Fibroma is the most common sex cord-stromal tumor, arising from connective tissue, appearing as a solid, T2 hypointense mass on MRI',
        ],
        pearl: 'A right-sided pleural effusion in Meigs syndrome is a classic distinguishing point.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/meigs-syndrome',
        tags: ['MRI', 'ultrasound', 'ovary', 'fibroma', 'Meigs', 'sex-cord-stromal'],
      },
    },
    {
      id: 'gu-female-013',
      front: {
        question: 'What is polycystic ovarian syndrome (PCOS) and what are the ultrasound criteria?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Polycystic ovarian syndrome (PCOS)', value: 'A clinical syndrome of obesity, insulin resistance, anovulation, and hirsutism (excess androgens)' },
          { label: 'Ultrasound criteria', value: ['More than 12 small follicles per ovary (peripheral "string of pearls"), none larger than 9 mm', 'Ovarian volume greater than 10 mL', 'Increased stromal vascularity on Doppler'] },
        ],
        findings: [
          'PCOS is the most common endocrinopathy in women of reproductive age',
          'Ovarian volume is calculated as length x width x height x 0.52',
        ],
        pearl: 'Oral contraceptives do not increase ovarian vascularity, unlike PCOS, which helps distinguish normal ovaries under OCP influence from PCOS.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/polycystic-ovarian-syndrome',
        tags: ['ultrasound', 'Doppler', 'ovary', 'PCOS', 'endocrine'],
      },
    },
    {
      id: 'gu-female-014',
      front: {
        question: 'What are the vaginal retention cysts (Skene, Bartholin, Gartner, Nabothian), and how are they distinguished by location?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Skene duct cyst', clarifier: 'Anterior, midline, below the pubic symphysis (paraurethral gland obstruction)' },
          { label: 'Gartner duct cyst', clarifier: 'Anterolateral vaginal wall, above the pubic symphysis (Wolffian duct remnant)' },
          { label: 'Bartholin cyst', clarifier: 'Posterolateral, inferior third of the vagina (labia majora), below the pubic symphysis' },
          { label: 'Nabothian cyst', clarifier: 'At the cervix (cervical glandular retention cyst)' },
        ],
        findings: [
          'These are usually incidental on MRI, typically T2 hyperintense and simple',
          'Gartner duct cysts are associated with renal anomalies',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/gartner-duct-cyst',
        tags: ['MRI', 'vagina', 'cyst', 'Bartholin', 'Gartner', 'Skene', 'Nabothian'],
      },
    },
    {
      id: 'gu-female-015',
      front: {
        question: 'What is a hysterosalpingogram (HSG) used for, and what does free intraperitoneal contrast spillage indicate?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Hysterosalpingogram (HSG)', value: 'Evaluates uterine contour and fallopian tube patency in an infertility workup' },
          { label: 'Free intraperitoneal contrast spillage', value: 'Bilateral spillage indicates patent tubes; absent spillage suggests occlusion (though tubal spasm should be considered, with continued slow injection); loculated peritoneal contrast indicates pelvic adhesions (PID)' },
        ],
        findings: [
          'Performed by instilling contrast through a catheter placed in the uterine cervix under fluoroscopy',
          'Evaluates the uterine cavity for congenital anomalies and acquired filling defects (polyps, cancer)',
          'Pregnancy must be excluded before the procedure',
        ],
        pearl: 'HSG cannot distinguish a septate from a bicornuate uterus; MRI is needed for that distinction.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/hysterosalpingography',
        tags: ['XR', 'fluoroscopy', 'uterus', 'HSG', 'fallopian-tube', 'infertility'],
      },
    },
    {
      id: 'gu-female-016',
      front: {
        question: 'What is a hydrosalpinx, and how does it appear on ultrasound and MRI?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Hydrosalpinx', value: 'A fluid-filled, dilated fallopian tube lacking internal echoes' },
          { label: 'Ultrasound appearance', value: 'A paraovarian tubular anechoic structure with incomplete septations (mucosal infoldings)' },
          { label: 'MRI appearance', value: 'A tubular T2 hyperintense structure that does not enhance' },
        ],
        findings: [
          'Results from tubal obstruction and fluid accumulation, usually from prior infection (PID), surgery, or endometriosis',
          'Hematosalpinx (blood-filled) and pyosalpinx (pus-filled) both show internal echoes, unlike hydrosalpinx',
        ],
        pearl: 'Tubo-ovarian abscess is the most severe complication of PID.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/hydrosalpinx',
        tags: ['ultrasound', 'MRI', 'fallopian-tube', 'hydrosalpinx', 'PID'],
      },
    },
    {
      id: 'gu-female-017',
      front: {
        question: 'What are the leiomyoma (fibroid) locations, and which has the most impact on fertility and which can be treated hysteroscopically?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Fibroid locations', value: ['Intramural (most common)', 'Submucosal (distorts the endometrial cavity)', 'Subserosal (exophytic, may simulate an adnexal mass)'] },
          { label: 'Most impact on fertility', value: 'Submucosal fibroids' },
          { label: 'Treatable hysteroscopically', value: 'Submucosal fibroids with more than 50% intraluminal component' },
        ],
        findings: [
          'Fibroids are the most common benign uterine tumor, seen in up to 50% of Black women and 25% of White women over age 30',
          'On MRI, fibroids are T2 hypointense (compact smooth muscle); up to two-thirds show degenerative changes',
          'Red (carneous) degeneration, from hemorrhagic infarction during pregnancy or OCP use, appears T1 hyperintense',
          'MRI is performed before uterine artery embolization (UAE) to assess fibroid type, since necrotic/hemorrhagic fibroids do not respond well to UAE',
        ],
        pearl: 'T2 dark with a well-defined margin and no junctional zone relationship favors fibroid; T2 dark with ill-defined margins and junctional zone thickening favors adenomyosis.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/uterine-leiomyoma',
        tags: ['MRI', 'ultrasound', 'uterus', 'fibroid', 'leiomyoma', 'submucosal'],
      },
    },
    {
      id: 'gu-female-018',
      front: {
        question: 'What is ovarian hyperstimulation syndrome (OHSS) and how is it diagnosed on imaging?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Ovarian hyperstimulation syndrome (OHSS)', value: 'A complication of fertility treatment from VEGF dysregulation causing capillary leak' },
          { label: 'Diagnosis on imaging', value: 'Ultrasound criteria: bilateral enlarged ovaries (>5 cm) with multiple enlarged follicles (spoke-wheel pattern) plus ascites or hydrothorax, plus at least one additional clinical/laboratory criterion (hematocrit 45% or higher, WBC over 15,000, elevated LFTs, acute renal failure, dyspnea)' },
        ],
        findings: [
          'Occurs in about 5% of women undergoing fertility treatment',
          'Associated risks: ovarian torsion (from enlarged ovaries) and ectopic pregnancy',
          'Complications include coagulopathy and hypovolemic shock',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/ovarian-hyperstimulation-syndrome',
        tags: ['ultrasound', 'ovary', 'OHSS', 'fertility', 'complication'],
      },
    },
    {
      id: 'gu-female-019',
      front: {
        question: 'What is a peritoneal inclusion cyst and how does it differ from a cystadenoma?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'Peritoneal inclusion cyst', value: 'A septated fluid collection from post-surgical adhesions trapping ovarian secretions, with the ovary trapped within or adjacent' },
        ],
        comparisonTable: {
          columns: ['Peritoneal inclusion cyst', 'Cystadenoma'],
          rows: [
            { label: 'Septations', values: ['Thin', 'Thick'] },
            { label: 'Mass effect', values: ['None; conforms to adjacent structures', 'Exerts mass effect (round/oval)'] },
            { label: 'Surgery', values: ['Not recommended (creates more adhesions)', 'May be needed'] },
          ],
        },
        findings: [
          'Forms when ovarian secretions accumulate within loculated adhesions after surgery or PID',
        ],
        pearl: 'Classic history: prior pelvic surgery plus a complex adnexal lesion conforming to pelvic structures.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/peritoneal-inclusion-cyst',
        tags: ['ultrasound', 'MRI', 'ovary', 'peritoneal-inclusion-cyst', 'adhesions'],
      },
    },
    {
      id: 'gu-female-020',
      front: {
        question: 'What vaginal cancer types are most common by age group, and what are their associations?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Adult (SCC, 85%)', clarifier: 'Associated with HPV, typically postmenopausal' },
          { label: 'Pediatric (rhabdomyosarcoma / sarcoma botryoides)', clarifier: 'Bimodal ages 2 to 6 and 14 to 18, anterior wall near the cervix, grape-like polypoid mass' },
          { label: 'Clear cell adenocarcinoma', clarifier: 'Prior DES exposure, T-shaped uterus' },
          { label: 'Primary melanoma', clarifier: 'Postmenopausal, aggressive' },
        ],
        findings: [
          'Metastatic vaginal lesions are more common than primary vaginal cancers',
          'Anterior upper third vaginal metastasis typically comes from the upper genital tract; posterior lower third from the GI tract',
          'DES-associated clear cell carcinoma is now rare, since DES was discontinued in the 1970s',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/vaginal-cancer',
        tags: ['MRI', 'vagina', 'cancer', 'SCC', 'rhabdomyosarcoma', 'DES'],
      },
    },
    {
      id: 'gu-female-021',
      front: {
        question: 'What is adenoma malignum (minimal deviation adenocarcinoma) of the cervix and with what syndrome is it associated?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Adenoma malignum (minimal deviation adenocarcinoma)', value: 'A rare, well-differentiated mucinous adenocarcinoma of the cervix; despite "adenoma" in the name, it is a malignancy with poor prognosis' },
          { label: 'Associated syndrome', value: 'Peutz-Jeghers syndrome' },
        ],
        findings: [
          'Classic appearance: a multicystic mass (cluster of cysts) with solid components extending from endocervical glands into deep cervical stroma',
          'Unfavorable prognosis due to peritoneal dissemination at an early stage and poor response to radiation and chemotherapy',
        ],
        pearl: 'Solid components help distinguish adenoma malignum from Nabothian cysts; association with mucinous ovarian neoplasms makes this a testable combination.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/adenoma-malignum',
        tags: ['MRI', 'cervix', 'adenoma-malignum', 'Peutz-Jeghers', 'mucinous'],
      },
    },
    {
      id: 'gu-female-extra-001',
      front: {
        question: 'What is a uterine arteriovenous malformation (AVM), and how does it differ from gestational trophoblastic disease (GTD)?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'Uterine arteriovenous malformation (AVM)', value: 'An abnormal arterial-venous communication causing a heterogeneous, multicystic uterus on ultrasound with low-resistance, high-velocity Doppler flow' },
        ],
        comparisonTable: {
          columns: ['Uterine AVM', 'Gestational trophoblastic disease (GTD)'],
          rows: [
            { label: 'Grayscale ultrasound appearance', values: ['Heterogeneous, multicystic (similar to GTD)', 'Heterogeneous, multicystic (similar to AVM)'] },
            { label: 'β-hCG', values: ['Negative', 'Positive'] },
          ],
        },
        findings: [
          'Uterine AVMs may be congenital (rare) or acquired (post-D&C, infection, post-surgical), presenting with life-threatening hemorrhage',
          'Uterine artery embolization is the preferred treatment for acquired AVMs',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/uterine-arteriovenous-malformation',
        tags: ['ultrasound', 'Doppler', 'uterus', 'AVM', 'GTD', 'hemorrhage'],
      },
    },
    {
      id: 'gu-female-extra-002',
      front: {
        question: 'What are the IUD types and their ultrasound appearances, and what complications can occur?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Hormonal IUD', clarifier: 'Plastic, progesterone-releasing; shadowing structure in the endometrial canal' },
          { label: 'Copper IUD', clarifier: 'Highly echogenic' },
        ],
        findings: [
          'Complications: malpositioning (most common), infection (actinomycosis with prolonged use), ectopic pregnancy risk, uterine perforation (rare)',
          'IUD position is confirmed by identifying both arms in the endometrial cavity, the shaft in the cervical canal, and the tip within the fundus',
          'Prolonged IUD use (especially more than 5 years) increases the risk of pelvic actinomycosis',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/intrauterine-contraceptive-device',
        tags: ['ultrasound', 'uterus', 'IUD', 'complication', 'malposition'],
      },
    },
    {
      id: 'gu-female-extra-003',
      front: {
        question: 'What is the O-RADS classification, and how does it differ from IOTA simple rules?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'O-RADS (Ovarian-Adnexal Reporting and Data System)', value: 'A 5-tier risk stratification (1 = normal, up to 5 = more than 50% malignancy risk on ultrasound, about 90% on MRI), used for both ultrasound and MRI' },
          { label: 'Difference from IOTA simple rules', value: 'IOTA simple rules classify a mass as benign, malignant, or indeterminate based on specific B-features (benign) and M-features (malignant), rather than a tiered risk score' },
        ],
        findings: [
          'O-RADS provides standardized reporting for ovarian and adnexal masses, similar to BI-RADS for the breast',
          'Category 1 = normal ovary; Category 2 = almost certainly benign physiologic finding; Category 3 = low risk; Category 4 = intermediate risk; Category 5 = high risk',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/o-rads',
        tags: ['ultrasound', 'MRI', 'ovary', 'O-RADS', 'classification', 'malignancy'],
      },
    },
    {
      id: 'gu-female-extra-004',
      front: {
        question: 'What is a corpus luteum cyst and what are its typical Doppler features? How does it mimic an ectopic pregnancy?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Corpus luteum cyst', value: 'A functional ovarian cyst larger than 3 cm, with variable appearance from solid-appearing to cystic' },
          { label: 'Typical Doppler features', value: '"Ring of fire": intense peripheral blood flow' },
          { label: 'How it mimics an ectopic pregnancy', value: 'An ectopic gestational ring can show the same "ring of fire" pattern; the key differentiators are that the corpus luteum moves with the ovary under transducer pressure while an ectopic moves separately, an ectopic sac contains a yolk sac or embryo, and serum β-hCG is elevated in ectopic pregnancy' },
        ],
        findings: [
          'The corpus luteum develops from the dominant follicle after ovulation and can grow up to 3 cm normally',
          'A corpus luteum cyst forms when it fails to involute',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/corpus-luteum-cyst',
        tags: ['ultrasound', 'Doppler', 'ovary', 'corpus-luteum', 'ectopic-pregnancy', 'functional-cyst'],
      },
    },
    {
      id: 'gu-female-extra-005',
      front: {
        question: 'What is Turner syndrome and what imaging findings are characteristic?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Turner syndrome', value: 'A chromosomal abnormality (45,X or mosaic) causing primary hypogonadism in females' },
          { label: 'Characteristic imaging findings', value: ['Streak (dysgenetic) ovaries on ultrasound', 'Prepubertal uterus', 'Horseshoe kidney (most common renal anomaly)', 'Cardiovascular: aortic coarctation, bicuspid aortic valve'] },
        ],
        findings: [
          'Streak gonads are fibrous tissue remnants with no functional follicles',
          'Other renal anomalies include renal ectopia and duplex collecting system',
        ],
        pearl: '"45,XO = no O-vary": ovaries are absent or streak.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/turner-syndrome',
        tags: ['ultrasound', 'MRI', 'ovary', 'Turner', 'congenital', 'uterus'],
      },
    },
    {
      id: 'gu-female-extra-006',
      front: {
        question: 'What are the imaging findings of pelvic inflammatory disease (PID) and its complications?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Endometritis', clarifier: 'Ultrasound often normal, may show endometrial fluid/gas' },
          { label: 'Salpingitis', clarifier: 'Tubal wall thickening' },
          { label: 'Pyosalpinx', clarifier: 'Pus-filled tube with echogenic debris' },
          { label: 'Tubo-ovarian abscess', clarifier: 'Complex adnexal mass, no internal flow' },
        ],
        findings: [
          'Results from ascending infection, most commonly Neisseria gonorrhoeae and Chlamydia trachomatis',
          'On CT, hyperemic, thickened fallopian tube walls with surrounding fat stranding are characteristic',
          'Treatment is antibiotics; an abscess is treated with percutaneous drainage',
        ],
        pearl: 'Fitz-Hugh-Curtis syndrome is right upper quadrant perihepatitis from PID.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/pelvic-inflammatory-disease',
        tags: ['ultrasound', 'CT', 'fallopian-tube', 'PID', 'abscess', 'infection'],
      },
    },
    {
      id: 'gu-female-extra-007',
      front: {
        question: 'What is Mayer-Rokitansky-Küster-Hauser (MRKH) syndrome and what renal anomaly is it associated with?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Mayer-Rokitansky-Küster-Hauser (MRKH) syndrome', value: 'Congenital absence or atresia of the uterus (Müllerian agenesis), with or without upper vaginal agenesis, in a 46,XX female' },
          { label: 'Associated renal anomaly', value: 'Unilateral renal agenesis, in about 30% of cases' },
        ],
        findings: [
          'Caused by complete or partial failure of Müllerian duct development',
          'Patients have normal female external genitalia and gonads but absent or severely hypoplastic uterus and upper vagina',
          'MRI confirms the diagnosis and characterizes the degree of Müllerian development',
        ],
        pearl: 'Presents with primary amenorrhea despite normal secondary sexual characteristics.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/mayer-rokitansky-kuster-hauser-syndrome',
        tags: ['MRI', 'uterus', 'MRKH', 'Müllerian', 'congenital', 'renal-agenesis'],
      },
    },
  ]},

  // Moved from abdominal.js (abd-adrenal) — adrenal glands belong in GU, not Abdominal.
  { id: 'abd-adrenal', label: 'Adrenal Glands', cards: [
    {
      id: 'abd-adrenal-001',
      front: {
        question: 'What are the CT criteria for characterizing an adrenal incidentaloma as a lipid-rich adenoma?',
      },
      back: {
        questionType: 'define',
        parts: [
        { label: 'Unenhanced CT', value: 'Under 10 HU, highly specific for a lipid-rich adenoma.' },
        { label: 'Chemical shift MRI', value: 'Signal dropout on out-of-phase images, from intracellular lipid.' },
        { label: 'Over 10 HU on non-contrast CT', value: 'Proceed to washout calculation.' },
        ],
        findings: [
          'A threshold of 10 HU correctly classifies about 70% of adenomas. For indeterminate lesions (10-40 HU), the adrenal washout protocol uses enhanced CT at 1 and 15 minutes; absolute washout of 60% or more, or relative washout of 40% or more, indicates an adenoma.',
        ],
        pearl: 'A lesion over 4 cm without classic benign features should be resected.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/adrenal-adenoma',
        tags: ['ct', 'mri', 'adrenal', 'adenoma', 'incidentaloma'],
      },
    },
    {
      id: 'abd-adrenal-002',
      front: {
        question: 'What are the imaging features of pheochromocytoma?',
      },
      back: {
        questionType: 'define',
        parts: [
        { label: 'Imaging appearance', value: 'Typically large and heterogeneous, markedly T2 bright (the "light bulb" sign), with avid contrast enhancement.' },
        { label: '10% rules', value: [
            '10% bilateral',
            '10% malignant',
            '10% extra-adrenal (paraganglioma)',
            '10% in children',
            '10% familial',
          ] },
        ],
        findings: [
          'Pheochromocytomas arise from chromaffin cells of the adrenal medulla and produce catecholamines; on CT they are hypervascular and may show cystic or necrotic components. MIBG scintigraphy and 68Ga-DOTATATE PET are used for functional and metastatic evaluation.',
        ],
        pearl: 'Pheochromocytoma is associated with MEN-2, NF-1, VHL, and SDH mutations (Carney triad: GIST, pulmonary chondroma, and extra-adrenal pheochromocytoma), and should never be biopsied without alpha-blockade.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/phaeochromocytoma',
        tags: ['ct', 'mri', 'adrenal', 'pheochromocytoma', 'hypervascular'],
      },
    },
    {
      id: 'abd-adrenal-003',
      front: {
        question: 'What is the ACR incidentaloma workup algorithm for adrenal lesions?',
      },
      back: {
        questionType: 'define',
        parts: [
        { label: 'Under 10 HU on NECT', value: 'Lipid-rich adenoma; no further workup needed.' },
        { label: '10-40 HU', value: 'Washout CT (adenoma if absolute washout 60% or more, or relative washout 40% or more).' },
        { label: 'Over 4 cm', value: 'Resect regardless of other features.' },
        { label: 'Indeterminate', value: 'Follow with imaging at 6 and 12 months.' },
        ],
        findings: [
          'Adrenal incidentalomas are found in about 4% of CT scans. The priority is to exclude functioning tumors, with alpha-blockade first if pheochromocytoma is suspected, and malignancy; lesions that are growing, metabolically active, over 4 cm, or indeterminate on washout require resection. PET/CT is useful in known malignancy to characterize adrenal lesions.',
        ],
        pearl: 'Biochemical activity (pheochromocytoma, aldosteronoma, Cushing syndrome) should always be excluded before any intervention.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/adrenal-lesions-differential',
        tags: ['ct', 'adrenal', 'incidentaloma', 'management', 'washout'],
      },
    },
    {
      id: 'abd-adrenal-004',
      front: {
        question: 'Which primary tumors most commonly metastasize to the adrenal glands, and how are adrenal mets characterized?',
      },
      back: {
        questionType: 'define',
        parts: [
        { label: 'Most common primaries', value: [
            'Lung (most common)',
            'Breast',
            'Melanoma',
            'Renal cell carcinoma',
            'Colon',
          ] },
        { label: 'Characterization of adrenal metastases', value: 'Typically over 10 HU on NECT, with delayed washout (under 60% absolute, under 40% relative); may be bilateral.' },
        ],
        findings: [
          'Adrenal metastases are among the most common adrenal masses in patients with known malignancy and cannot be distinguished from adenomas by size or morphology alone; HU and washout characteristics are required. FDG-PET shows avid uptake in metastases but not in adenomas.',
        ],
        pearl: 'Bilateral adrenal metastases can cause adrenal insufficiency, so mets must be excluded in a patient with a known primary and bilateral adrenal masses.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/adrenal-metastases',
        tags: ['ct', 'adrenal', 'mets', 'malignancy', 'washout'],
      },
    },
    {
      id: 'abd-adrenal-005',
      front: {
        question: 'What is adrenocortical carcinoma (ACC), and what are its imaging features?',
      },
      back: {
        questionType: 'define',
        parts: [
        { label: 'Adrenocortical carcinoma (ACC)', value: 'A rare but aggressive adrenal tumor, accounting for under 2% of adrenal tumors, frequently functional (excess cortisol or androgens).' },
        { label: 'Imaging features', value: 'A large (over 4 cm), heterogeneous mass, often with necrosis, calcifications (30%), and local invasion, including possible IVC or renal vein invasion.' },
        ],
        findings: [
          'On CT, ACC may extend into the IVC as tumor thrombus. Unlike adenomas, ACCs lack intracellular lipid and show high HU values with poor washout; FDG uptake is high. Mitotane is the primary medical therapy.',
        ],
        pearl: 'A large adrenal mass over 4 cm with indeterminate features should raise suspicion for ACC and favors resection, since adenomas rarely calcify.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/adrenocortical-carcinoma',
        tags: ['ct', 'adrenal', 'carcinoma', 'malignancy', 'large'],
      },
    },
    {
      id: 'abd-adrenal-006',
      front: {
        question: 'An adrenal nodule washes out like an adenoma but measures 150 HU on the portal venous phase. Can you call it an adenoma?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Answer', value: 'No' },
          { label: 'Think of', value: 'A hypervascular metastasis (RCC, HCC) or a pheochromocytoma' },
        ],
        findings: [
          'These tumors can wash out quickly too. Enhancement over about 120 HU on arterial or portal venous images overrides any washout result.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/adrenal-washout',
      },
    },
    {
      id: 'abd-adrenal-007',
      front: {
        question: 'Bilateral adrenal masses: what do small ones and large ones each suggest?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Small', value: 'Adenomas' },
          { label: 'Large', value: 'Pheochromocytomas or metastases (lung cancer)' },
        ],
        findings: [
          'Adenomas are usually under 3 cm and uniform. The bigger an adrenal mass without bulk fat, the more likely it is malignant.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/adrenal-lesions-differential',
      },
    },
    {
      id: 'abd-adrenal-008',
      front: {
        question: 'One adrenal mass looks like two different tissues pressed together. Diagnosis, and the next step?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Diagnosis', value: 'Collision tumor (usually an adenoma plus a second tumor)' },
          { label: 'Next step', value: 'FDG PET or MRI' },
        ],
        findings: [
          'An adenoma should be small and uniform, so a mixed mass may hide a metastasis beside it. PET and MRI can usually show the two parts.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/adrenal-collision-tumour',
      },
    },
    {
      id: 'abd-adrenal-009',
      front: {
        question: 'Where does each adrenal vein drain?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Right', value: 'Directly into the IVC' },
          { label: 'Left', value: 'Into the left renal vein' },
        ],
        findings: [
          'Each gland has three arteries but a single main vein. The short right vein is the hard one to catheterize during adrenal venous sampling.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/adrenal-veins-1',
      },
    },
    {
      id: 'abd-adrenal-010',
      front: {
        question: 'A newborn has an adrenal mass on ultrasound. How do you tell hemorrhage from neuroblastoma?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Hemorrhage', 'Neuroblastoma'],
          rows: [
            { label: 'Echo', values: ['Usually anechoic, with no flow', 'Usually echogenic'] },
            { label: 'On follow-up', values: ['Shrinks', 'Doesn\'t shrink'] },
          ],
        },
        findings: [
          'Serial ultrasound is the next step, since it is cheap and needs no sedation. Hemorrhage follows a stressful birth, such as breech delivery, and favors the right side.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/adrenal-haemorrhage',
      },
    },
    {
      id: 'abd-adrenal-011',
      front: {
        question: 'A newborn with ambiguous genitalia has large adrenals with a wrinkled, brain-like surface. Diagnosis?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Diagnosis', value: 'Congenital adrenal hyperplasia (21-hydroxylase deficiency)' },
        ],
        findings: [
          'Low cortisol drives ACTH up, which enlarges both glands; a limb thicker than 4 mm is the usual cutoff. Affected boys present with salt wasting instead.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/congenital-adrenal-hyperplasia',
      },
    },
    {
      id: 'abd-adrenal-012',
      front: {
        question: 'Adrenal myelolipoma: does it make hormones, and when does it bleed?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Hormones', value: 'No, though about 5 to 10% occur alongside an endocrine disorder (CAH, Cushing, Conn)' },
          { label: 'Bleeding', value: 'When it is large (over 4 cm)' },
        ],
        findings: [
          'Bulk fat makes the diagnosis, and about a quarter contain calcification. A big one can bleed into the retroperitoneum.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/adrenal-myelolipoma',
      },
    },
    {
      id: 'abd-adrenal-013',
      front: {
        question: 'MEN 1 vs MEN 2A vs MEN 2B: which tumors does each include?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['MEN 1', 'MEN 2A', 'MEN 2B'],
          rows: [
            { label: 'Tumors', values: ['Parathyroid, pituitary, pancreas (gastrinoma)', 'Medullary thyroid cancer, pheochromocytoma, parathyroid', 'Medullary thyroid cancer, pheochromocytoma, mucosal neuromas with a marfanoid build'] },
          ],
        },
        findings: [
          'Count the letters: MEN 1 has three Ps, MEN 2A has one M and two Ps, and MEN 2B has two Ms and one P. An adrenal mass in MEN 2 is a pheochromocytoma.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/multiple-endocrine-neoplasia-syndromes',
      },
    },
    {
      id: 'abd-adrenal-014',
      front: {
        question: 'For a suspected pheochromocytoma, which is better, MIBG or octreotide, and why?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Better', value: 'MIBG' },
          { label: 'Why', value: 'Octreotide also collects in the kidneys, which can hide a tumor next to them' },
        ],
        findings: [
          'Chromaffin cells take up MIBG as if it were norepinephrine. Ga-68 DOTATATE PET is a newer, sensitive option for paragangliomas.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/mibg',
      },
    },
    {
      id: 'abd-adrenal-015',
      front: {
        question: 'Cushing disease vs Cushing syndrome: what is the difference?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Cushing disease', 'Cushing syndrome'],
          rows: [
            { label: 'Meaning', values: ['A pituitary adenoma making ACTH (about 75% of cortisol excess)', 'Excess cortisol from any cause: ectopic ACTH (small cell lung cancer), an adrenal adenoma, steroid use'] },
          ],
        },
        findings: [
          'Both adrenals enlarge when ACTH is high. A cortisol-making adrenal adenoma instead suppresses ACTH, so the other gland shrinks.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/cushing-syndrome',
      },
    },
  ]},

  // Moved from abdominal.js (abd-renal) — kidneys/ureters belong in GU, not Abdominal.
  { id: 'abd-renal', label: 'Kidneys & Ureters', cards: [
    {
      id: 'abd-renal-001',
      front: {
        question: 'What is the Bosniak classification of renal cysts, and which categories require surgical management?',
      },
      back: {
        questionType: 'findings',
        answer: 'Category III is managed with surgery or close surveillance, and category IV requires surgery.',
        terms: [
          { label: 'I', clarifier: 'Simple cyst, 0% malignancy; no follow-up' },
          { label: 'II', clarifier: 'Minimally complex, under 3% malignancy; no follow-up' },
          { label: 'IIF', clarifier: 'More complex; requires follow-up' },
          { label: 'III', clarifier: 'Indeterminate, about 50% malignancy; surgery or close follow-up' },
          { label: 'IV', clarifier: 'Clearly malignant, over 80% malignancy; surgery' },
        ],
        findings: [
          'Bosniak 2019 counts enhancement as a rise of 20 HU or more, and calcification alone no longer changes the class.',
          'III needs a thick (4 mm or more) or irregular enhancing wall or septum; IV needs an enhancing nodule.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/bosniak-classification-system-of-renal-cystic-masses',
        tags: ['ct', 'mri', 'kidney', 'bosniak', 'cyst'],
      },
    },
    {
      id: 'abd-renal-002',
      front: {
        question: 'What are the classic imaging features of renal cell carcinoma (RCC) by subtype?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Clear cell RCC', clarifier: 'most common (80%); hypervascular, enhancing heterogeneous mass, may contain macroscopic fat' },
          { label: 'Papillary RCC', clarifier: 'hypovascular, T2 dark, homogeneous' },
          { label: 'Chromophobe RCC', clarifier: 'homogeneous, moderate enhancement; may have a central scar like oncocytoma; linked to Birt-Hogg-Dubé' },
          { label: 'Medullary RCC', clarifier: 'infiltrative central mass in a young patient with sickle cell trait' },
        ],
        findings: [
          'RCC arises from renal tubular cells. Clear cell is the most common and most aggressive subtype, associated with VHL syndrome, and classically invades the renal vein and IVC as tumor thrombus. Papillary type is associated with hereditary papillary renal carcinoma syndrome.',
        ],
        pearl: 'VHL is associated with bilateral RCC, hemangioblastomas, and pheochromocytoma.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-cell-carcinoma-1',
        tags: ['ct', 'mri', 'kidney', 'rcc', 'mass'],
      },
    },
    {
      id: 'abd-renal-003',
      front: {
        question: 'What is angiomyolipoma (AML), and when must you treat it?',
      },
      back: {
        questionType: 'define',
        parts: [
        { label: 'AML', value: 'A benign renal hamartoma containing fat (under -10 HU on CT), smooth muscle, and blood vessels; associated with tuberous sclerosis (bilateral, multiple AMLs).' },
        { label: 'Treatment threshold', value: '4 cm or larger, due to risk of spontaneous hemorrhage (Wunderlich syndrome).' },
        ],
        findings: [
          'Classic AML diagnosis requires macroscopic fat on CT. Fat-poor AMLs are challenging to diagnose, since they can mimic papillary RCC (both T2 dark and homogeneous); DWI and chemical shift MRI may help. Tuberous sclerosis complex also causes SEGA, cardiac rhabdomyomas, and pulmonary LAM. Sporadic AMLs are common in middle-aged women.',
        ],
        pearl: 'About 30% of AMLs in tuberous sclerosis lack visible fat.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-angiomyolipoma',
        tags: ['ct', 'mri', 'kidney', 'aml', 'fat'],
      },
    },
    {
      id: 'abd-renal-004',
      front: {
        question: 'What is the classic imaging of renal vascular disease: renal artery stenosis and renal vein thrombosis?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
        columns: ['Renal artery stenosis', 'Renal vein thrombosis'],
        rows: [
          { label: 'Kidney size', values: ['Small kidney', 'Enlarged, swollen kidney'] },
          { label: 'Key findings', values: ['Delayed nephrogram, post-stenotic dilation, decreased perfusion', 'Perinephric stranding, thrombus in the renal vein extending to the IVC'] },
          { label: 'Classic variant', values: ['Fibromuscular dysplasia: "string of beads" appearance in young women', 'Often from nephrotic syndrome, hypercoagulable states, or RCC tumor thrombus extension'] },
        ],
        },
        findings: [
          'Renal artery stenosis from atherosclerosis is proximal and ostial, typically in older men, while fibromuscular dysplasia affects the mid-to-distal renal artery in young women with alternating stenoses and dilations on CT angiography.',
        ],
        pearl: 'IVC tumor thrombus is a classic finding in RCC.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-artery-stenosis',
        tags: ['ct', 'us', 'kidney', 'vascular', 'renal-artery-stenosis'],
      },
    },
    {
      id: 'abd-renal-005',
      front: {
        question: 'What are the hereditary renal tumor syndromes and their associated findings?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'VHL (Von Hippel-Lindau)', clarifier: 'bilateral clear cell RCC, hemangioblastomas (cerebellum/spinal cord), pheochromocytoma, pancreatic cysts/NETs, retinal angiomas' },
          { label: 'Tuberous sclerosis', clarifier: 'bilateral AMLs, LAM, SEGA, cardiac rhabdomyomas' },
          { label: 'HNPCC/Lynch syndrome', clarifier: 'also associated with urothelial carcinoma' },
          { label: 'Hereditary papillary RCC', clarifier: 'bilateral multifocal papillary RCC' },
        ],
        findings: [
          'These syndromes require bilateral, multifocal surveillance in younger patients. VHL is autosomal dominant, from loss of function of the VHL tumor suppressor gene, and renal cysts and RCCs may coexist. The pancreatic manifestations of VHL range from simple cysts to serous cystadenoma to neuroendocrine tumors.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/von-hippel-lindau-disease',
        tags: ['ct', 'kidney', 'genetics', 'vhl', 'syndrome'],
      },
    },
    {
      id: 'abd-renal-006',
      front: {
        question: 'What is hydronephrosis, and how do you distinguish obstructive from non-obstructive causes on imaging?',
      },
      back: {
        questionType: 'compare',
        parts: [
        { label: 'Hydronephrosis', value: 'A dilated collecting system.' },
        ],
        comparisonTable: {
        columns: ['Obstructive', 'Non-obstructive'],
        rows: [
          { label: 'Urothelium/nephrogram', values: ['Urothelial thickening, delayed nephrogram', 'Normal cortical enhancement'] },
          { label: 'Perinephric stranding', values: ['Present, around the ureter', 'Minimal'] },
          { label: 'Transition point', values: ['Visible', 'Absent'] },
          { label: 'Causes', values: ['Urolithiasis, UPJ obstruction, urothelial carcinoma, retroperitoneal fibrosis, pelvic malignancy', 'Reflux, pregnancy, post-obstructive'] },
        ],
        },
        findings: [
          'The key imaging task is identifying the level and cause of obstruction. CT urography with delayed excretory phase images best shows the transition point. Nuclear medicine diuretic renography (MAG3 or DTPA with furosemide) quantifies obstruction severity and differential renal function.',
        ],
        pearl: 'Retroperitoneal fibrosis can cause medial deviation of the ureters along with obstruction.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/hydronephrosis',
        tags: ['ct', 'us', 'kidney', 'hydronephrosis', 'obstruction'],
      },
    },
  ]},

  { id: 'gu-transplant', label: 'Renal Transplant', cards: [
    {
      id: 'gu-transplant-001',
      front: {
        question: 'Where is a transplant kidney placed and why is this surgically advantageous for imaging?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Placement', value: 'The extraperitoneal iliac fossa (right more common than left)' },
          { label: 'Why advantageous for imaging', value: 'The superficial location makes it ideal for ultrasound evaluation without requiring contrast or radiation' },
        ],
        findings: [
          'Anastomosed to the iliac vasculature (external iliac artery and vein); the ureter is implanted into the bladder (ureteral neocystostomy)',
          'Living donors have the renal artery anastomosed end-to-side; cadaveric donors may have a segment of donor aorta used for end-to-side anastomosis',
        ],
        pearl: 'Mild hydronephrosis on transplant ultrasound is normal (denervation, floppy ureter); do not overcall obstruction unless labs are abnormal.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-transplant',
        tags: ['ultrasound', 'kidney', 'transplant', 'anatomy'],
      },
    },
    {
      id: 'gu-transplant-002',
      front: {
        question: 'What are the fluid collection complications after renal transplant and their typical time courses?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Hematoma', clarifier: 'Immediate post-op to about 1 week' },
          { label: 'Urinoma', clarifier: 'About 1 to 2 weeks; fluid creatinine greater than serum creatinine' },
          { label: 'Abscess', clarifier: '3 to 4 weeks; peripheral enhancement, fever' },
          { label: 'Lymphocele', clarifier: '2 weeks to 6 months; medial to the graft, ipsilateral leg edema' },
        ],
        findings: [
          'Hematomas are complex and echogenic early, becoming more anechoic with time',
          'Lymphoceles are typically simple with few thin septations and are the most common cause of transplant hydronephrosis',
        ],
        pearl: 'Lymphocele fluid creatinine matches serum (unlike urinoma); do not drain a lymphocele since it recurs, treat with a sclerosing agent or unroofing instead.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-transplant-complications',
        tags: ['ultrasound', 'CT', 'kidney', 'transplant', 'complication', 'lymphocele'],
      },
    },
    {
      id: 'gu-transplant-003',
      front: {
        question: 'What is the most common vascular complication of renal transplant, what Doppler criteria suggest it, and how does renal vein thrombosis appear on Doppler?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Most common vascular complication', value: 'Renal artery stenosis (RAS)' },
          { label: 'Doppler criteria for RAS', value: 'Peak systolic velocity (PSV) over 200 to 300 cm/s, PSV ratio over 1.8 to 2.5x, and a tardus parvus waveform distal to the stenosis' },
          { label: 'Renal vein thrombosis on Doppler', value: 'Reversed diastolic arterial flow ("reverse M sign")' },
        ],
        findings: [
          'RAS typically develops at the anastomosis within weeks to months; the clinical buzzword is "refractory hypertension"',
          'Post-transplant renal vein thrombosis occurs in the first week',
          'AVF and pseudoaneurysm occur post-biopsy (AVF shows tissue vibration artifact and pulsatile venous flow; pseudoaneurysm shows the yin-yang sign)',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-transplant-complications-1',
        tags: ['ultrasound', 'Doppler', 'kidney', 'transplant', 'RAS', 'renal-vein-thrombosis'],
      },
    },
    {
      id: 'gu-transplant-004',
      front: {
        question: 'How do acute rejection, ATN, cyclosporin toxicity, and chronic rejection differ in timing and MAG-3 scintigraphy findings?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Timing', 'MAG-3 findings'],
          rows: [
            { label: 'Acute rejection', values: ['Week 1 to 3', 'Poor flow plus delayed uptake/excretion'] },
            { label: 'ATN', values: ['Week 1', 'Normal/mildly delayed flow, retained tracer (poor excretion)'] },
            { label: 'Cyclosporin toxicity', values: ['About 1 month', 'Similar to ATN'] },
            { label: 'Chronic rejection', values: ['Months', 'Poor flow and function throughout'] },
          ],
        },
        findings: [
          'All causes of parenchymal dysfunction elevate the resistive index (RI > 0.7) on ultrasound; RIs are not diagnostic of any specific etiology',
          'Biopsy is the gold standard for differentiating rejection from ATN and other causes',
        ],
        pearl: 'ATN "arrives but doesn\'t leave": preserved perfusion but poor excretion. Rejection shows both poor perfusion and poor function.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-transplant-rejection',
        tags: ['nuclear-medicine', 'ultrasound', 'kidney', 'transplant', 'rejection', 'ATN'],
      },
    },
    {
      id: 'gu-transplant-005',
      front: {
        question: 'What is post-transplant lymphoproliferative disorder (PTLD), and how does it appear on imaging?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Post-transplant lymphoproliferative disorder (PTLD)', value: 'B-cell lymphoma associated with EBV in immunosuppressed transplant recipients, most common in the first year post-transplant' },
          { label: 'Imaging appearance', value: 'An amorphous hypoechoic mass mimicking fluid on ultrasound, but with Doppler flow (unlike a fluid collection)' },
        ],
        findings: [
          'Can arise anywhere in the body; any new mass in any organ in a transplant patient should raise concern for PTLD',
          'EBV serology and rituximab use are associated with this diagnosis',
        ],
        pearl: 'Treatment is to reduce immunosuppression, the opposite of treatment for rejection.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/post-transplant-lymphoproliferative-disorder',
        tags: ['ultrasound', 'CT', 'kidney', 'transplant', 'PTLD', 'lymphoma', 'EBV'],
      },
    },
    {
      id: 'gu-transplant-006',
      front: {
        question: 'When does renal transplant artery thrombosis usually happen, and why?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Timing', value: 'Within hours to days of surgery (almost always in the first month)' },
          { label: 'Cause', value: 'Technical problems: kinking, torsion or clamp injury' },
        ],
        findings: [
          'Doppler shows no flow in the graft. Later on it is rare, unless severe rejection or a tight stenosis progresses to a clot.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-transplant-complications-1',
      },
    },
    {
      id: 'gu-transplant-007',
      front: {
        question: 'After a transplant biopsy: AV fistula vs pseudoaneurysm on Doppler, and which needs treatment?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['AV fistula', 'Pseudoaneurysm'],
          rows: [
            { label: 'Doppler', values: ['Fast, low-resistance feeding artery; pulsatile vein; tissue vibration artifact', 'Yin-yang swirl in a sac; to-and-fro flow in the neck'] },
            { label: 'Treatment', values: ['Usually none', 'Often, especially if over 2 cm or growing'] },
          ],
        },
        findings: [
          'AV fistulas follow about 20% of biopsies, and most are small and harmless. A pseudoaneurysm can rupture, so a large one is usually treated.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-arteriovenous-fistula',
      },
    },
    {
      id: 'gu-transplant-008',
      front: {
        question: 'BK virus in a renal transplant patient raises the risk of which cancer?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Cancer', value: 'Urothelial (transitional cell) carcinoma' },
        ],
        findings: [
          'The virus usually arrives with the donor kidney and reactivates under immunosuppression. It can also damage the graft and mimic rejection.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-transplant-complications-1',
      },
    },
    {
      id: 'gu-transplant-009',
      front: {
        question: 'True obstruction of a transplant kidney: where does it usually happen, and what causes it?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Site', value: 'Where the ureter joins the bladder (the neocystostomy)' },
          { label: 'Causes', value: 'Edema, scarring or a kink' },
        ],
        findings: [
          'Mild hydronephrosis alone is normal in a graft. Stones and clots are less common causes, even though grafts form stones more often than native kidneys.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-transplant-complications-1',
      },
    },
    {
      id: 'gu-transplant-010',
      front: {
        question: 'What is delayed graft function, and what predicts it best?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Definition', value: 'The graft needs dialysis in its first week' },
          { label: 'Best predictor', value: 'Cold ischemia time (how long the kidney was on ice)' },
        ],
        findings: [
          'Ischemia during harvest and storage causes ATN, the usual reason for delayed function. The longer the cold time, the worse the ATN.',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-transplant-complications-1',
      },
    },
  ]},
]