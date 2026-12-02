// ============================================================
// RadStack: Nuclear Medicine Deck
// ============================================================
// Naming convention: nucs-[section]-[###]
// ============================================================

export const nucsSubsections = [
  { id: 'nucs-physics',   label: 'Radiopharmacy & Physics',   cards: [
    {
      id: 'nucs-physics-001',
      front: {
        question: 'What is the mechanism by which F-18 FDG is trapped intracellularly, and why does this enable PET imaging of tumors?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Mechanism of FDG trapping', value: 'FDG is phosphorylated by hexokinase to FDG-6-phosphate, which cannot undergo further glycolysis and remains trapped intracellularly' },
          { label: 'Why this enables PET imaging of tumors', value: 'Tumors overexpress GLUT transporters and hexokinase due to the Warburg effect, causing preferential FDG accumulation relative to normal tissue' },
        ],
        findings: [
          'FDG enters cells via GLUT1 and GLUT3 transporters, competing with glucose',
        ],
        pearl: 'Glucose itself can escape because normal cells have glucose-6-phosphatase; most tumors lack this enzyme.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/fluorodeoxyglucose',
        tags: ['PET', 'nuclear medicine', 'physics', 'FDG', 'tumor'],
      },
    },
    {
      id: 'nucs-physics-002',
      front: {
        question: 'What are the physical properties of F-18 (half-life, production method, photon energy) relevant to PET/CT?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Half-life', value: '110 minutes' },
          { label: 'Production method', value: 'Cyclotron' },
          { label: 'Photon energy', value: 'Positron emitter; the emitted positron annihilates with an electron, producing two 511 keV annihilation photons' },
        ],
        findings: [
          'The two 511 keV photons are emitted at 180° and detected in coincidence by the PET ring detector',
        ],
        pearl: 'The 110-minute half-life is short enough to limit patient dose, but long enough to allow transport from cyclotron to imaging center.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/f-18-fluorodeoxyglucose',
        tags: ['PET', 'nuclear medicine', 'physics', 'F-18', 'radiopharmacy'],
      },
    },
    {
      id: 'nucs-physics-003',
      front: {
        question: 'What is the standardized uptake value (SUV), and what is the traditional threshold for malignancy on FDG PET?',
        hint: 'Consider the formula and its limitations.',
      },
      back: {
        questionType: 'threshold',
        answer: 'SUV = (ROI activity × body weight) / administered activity.',
        rule: { pre: 'Traditional malignancy threshold:', value: 'SUV > 2.5', post: 'but SUV alone is never sufficient to diagnose or exclude cancer.' },
        pearl: 'Multiple factors affect SUV: high blood glucose lowers it (competition for uptake), while obesity artificially raises it.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/standardised-uptake-value',
        tags: ['PET', 'nuclear medicine', 'SUV', 'FDG', 'oncology'],
      },
    },
    {
      id: 'nucs-physics-004',
      front: {
        question: 'What is the minimum lesion size detectable by FDG PET, and why does partial volume averaging affect small lesions?',
      },
      back: {
        questionType: 'threshold',
        rule: { pre: 'PET reliably detects lesions down to about', value: '6 mm', post: '; below this, measured activity is averaged with surrounding lower-activity tissue (partial volume averaging), artificially lowering the measured SUV.' },
        pearl: 'For small lesions, use SUVmax (the single hottest voxel) instead of average SUV, since it is more accurate.',
        tags: ['PET', 'nuclear medicine', 'physics', 'SUV', 'partial volume'],
      },
    },
    {
      id: 'nucs-physics-005',
      front: {
        question: 'Why does a metallic pacemaker appear artifactually hot on attenuation-corrected PET images, and what is the solution?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Why it appears falsely hot', value: 'Dense metal causes beam hardening on the CT; the attenuation-correction algorithm overcorrects that region, creating falsely increased activity' },
          { label: 'Solution', value: 'Review the uncorrected (source) PET images, which do not show this artifact, whenever a focus looks suspiciously tied to a metallic implant' },
        ],
        tags: ['PET', 'nuclear medicine', 'artifact', 'attenuation correction', 'physics'],
      },
    },
    {
      id: 'nucs-physics-006',
      front: {
        question: 'What are the properties of Tc-99m that make it ideal for nuclear medicine imaging?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Properties of Tc-99m', value: ['Generator-produced (eluted from Mo-99)', '140 keV gamma photon', '6-hour half-life', 'Pure gamma emitter (no beta particles)', 'Cheap and readily available'] },
        ],
        findings: [
          'Generator production makes it independent of cyclotron access',
          '140 keV is high enough to exit the body but low enough for effective collimation',
          'The 6-hour half-life is practical for imaging while minimizing patient dose',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/cases/technetium-99m-decay',
        tags: ['nuclear medicine', 'Tc-99m', 'radiopharmacy', 'physics', 'SPECT'],
      },
    },
    {
      id: 'nucs-physics-007',
      front: {
        question: 'What are the properties of Thallium-201 (Tl-201), and why has it largely been replaced by Tc-99m agents for myocardial perfusion?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Properties of Tl-201', value: ['Cyclotron-produced', '73-hour half-life', '69–81 keV characteristic X-rays'] },
          { label: 'Why largely replaced by Tc-99m agents', value: ['Long half-life, high radiation dose', 'Low photon energy, more attenuation artifact', 'Poorer image quality'] },
        ],
        findings: [
          'Acts as a potassium analog, entering cells via the Na/K-ATPase pump, with uptake proportional to myocardial perfusion',
          'Its major advantage is redistribution, allowing viability assessment without PET',
        ],
        pearl: 'Still used for viability assessment at centers without PET access.',
        tags: ['nuclear medicine', 'thallium', 'cardiac', 'radiopharmacy', 'SPECT'],
      },
    },
    {
      id: 'nucs-physics-008',
      front: {
        question: 'What is "brown fat" uptake on FDG PET, where does it occur, and how can it be minimized?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'What it is', value: 'Brown fat (BAT) takes up FDG due to its high metabolic activity' },
          { label: 'Where it occurs', value: ['Neck', 'Supraclavicular regions', 'Mediastinum', 'Paraspinal regions'] },
          { label: 'How to minimize', value: ['Warm room before imaging', 'Benzodiazepines', 'Beta-blockers'] },
        ],
        findings: [
          'Bilateral, symmetric distribution and fat density on CT help distinguish it from pathologic lymphadenopathy',
        ],
        tags: ['PET', 'FDG', 'artifact', 'brown fat', 'nuclear medicine'],
      },
    },
    {
      id: 'nucs-physics-009',
      front: {
        question: 'What is the effect of high blood glucose and insulin administration on FDG PET, and why?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Effect'],
          rows: [
            { label: 'High glucose (>150–200 mg/dL)', values: ['Falsely low SUV, since glucose competes with FDG for the same transporters'] },
            { label: 'Insulin administration', values: ['Drives FDG into muscle via GLUT4 → diffuse muscle uptake, non-diagnostic scan'] },
          ],
        },
        pearl: 'Never give insulin before a PET scan.',
        tags: ['PET', 'FDG', 'artifact', 'glucose', 'nuclear medicine'],
      },
    },
    {
      id: 'nucs-physics-010',
      front: {
        question: 'What is the SI unit for radioactivity, and how does it relate to the older Curie unit used in nuclear medicine?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'SI unit for radioactivity', value: 'Becquerel (Bq), defined as 1 disintegration per second' },
          { label: 'Relation to the Curie (Ci)', value: '1 Ci = 3.7 × 10¹⁰ Bq' },
        ],
        findings: [
          'The Curie is still commonly used clinically for dosing, with typical doses in the millicurie (mCi) range',
          '1 Gy = 100 rad (absorbed dose); 1 Sv = 100 rem (effective dose)',
        ],
        tags: ['nuclear medicine', 'physics', 'radiation units', 'radiopharmacy'],
      },
    },
  ]},

  { id: 'nucs-pet',       label: 'Oncology PET/CT',           cards: [
    {
      id: 'nucs-pet-001',
      front: {
        question: 'What is the normal biodistribution of FDG on PET/CT, and which structures should always demonstrate uptake?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Brain', clarifier: 'Highest uptake (obligate glucose metabolism), always hot' },
          { label: 'Myocardium', clarifier: 'Variable, suppressed by fasting or a high-fat/low-carb diet' },
          { label: 'Liver, spleen, GI tract, salivary glands, blood pool, testes', clarifier: 'Normal physiologic uptake' },
          { label: 'Renal collecting system / bladder', clarifier: 'Excretion pathway' },
        ],
        pearl: 'Physiologic ovarian uptake occurs during ovulation and menstruation in premenopausal women, and is absent after menopause.',
        tags: ['PET', 'FDG', 'biodistribution', 'nuclear medicine', 'oncology'],
      },
    },
    {
      id: 'nucs-pet-002',
      front: {
        question: 'List the tumors that are typically PET-cold (FDG non-avid) and those that are FDG-avid despite being benign.',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['PET-cold tumors', 'FDG-avid benign conditions'],
          rows: [
            { label: 'Examples', values: [['BAC/adenocarcinoma in situ', 'Carcinoid', 'RCC', 'Mucinous tumors', 'Prostate cancer', 'Peritoneal implants'], ['Infection', 'Inflammation', 'Ovaries (follicular)', 'Muscles', 'Brown fat']] },
          ],
        },
        pearl: 'Low-grade/well-differentiated tumors lack sufficient hexokinase/GLUT upregulation; infectious and inflammatory cells are highly glycolytic and can rival or exceed malignant uptake.',
        tags: ['PET', 'FDG', 'oncology', 'false negative', 'false positive'],
      },
    },
    {
      id: 'nucs-pet-003',
      front: {
        question: 'What is the role of PET/CT in initial staging of lung cancer, and why must PET-positive mediastinal nodes be confirmed histologically?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Role in initial staging', value: 'Detects distant metastases in about 10% of lung cancer patients with an otherwise negative CT workup, evaluating both local tumor extent and distant disease in a single exam' },
          { label: 'Why PET-positive mediastinal nodes need histologic confirmation', value: 'PET is sensitive but not specific (granulomatous disease causes false positives), so mediastinoscopy confirmation is required before denying potentially curative surgery' },
        ],
        findings: [
          'Denying potentially curative surgery based on PET alone risks missing a surgical candidate',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/lung-cancer-staging-iaslc-8th-edition',
        tags: ['PET', 'lung cancer', 'staging', 'mediastinum', 'oncology'],
      },
    },
    {
      id: 'nucs-pet-004',
      front: {
        question: 'What size threshold applies to solitary pulmonary nodule evaluation by PET, and what does FDG non-avidity in an SPN suggest?',
      },
      back: {
        questionType: 'threshold',
        answer: 'FDG non-avidity in a solitary pulmonary nodule favors a benign or low-grade process; short-term CT follow-up is reasonable, though low-grade malignancies (adenocarcinoma, carcinoid) can be falsely negative.',
        rule: { pre: 'PET is reliable for solitary pulmonary nodules', value: '≥ 5–8 mm', post: 'below this, partial volume averaging makes characterization unreliable.' },
        pearl: 'An FDG-avid SPN favors biopsy or resection; active granulomatous disease (e.g. TB, histoplasmosis) is the classic false positive.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/solitary-pulmonary-nodule',
        tags: ['PET', 'SPN', 'lung', 'oncology', 'nuclear medicine'],
      },
    },
    {
      id: 'nucs-pet-005',
      front: {
        question: 'What is the primary role of PET/CT in esophageal cancer, and how is treatment response assessed?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Primary role of PET/CT', value: 'Identify stage IV disease (distant metastases) and exclude surgical candidates' },
          { label: 'How treatment response is assessed', value: 'A ≥30% decrease in FDG avidity after neoadjuvant therapy suggests a favorable prognosis' },
        ],
        findings: [
          'Local tumor staging is better assessed by endoscopic ultrasound, not PET',
        ],
        tags: ['PET', 'esophageal cancer', 'staging', 'oncology', 'treatment response'],
      },
    },
    {
      id: 'nucs-pet-006',
      front: {
        question: 'Why does hepatocellular carcinoma (HCC) have limited FDG avidity on PET, and what are the PET limitations for RCC and bladder cancer?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['PET limitation'],
          rows: [
            { label: 'HCC', values: ['Only about 50% PET-detected; retains relatively high glucose-6-phosphatase activity, which dephosphorylates FDG and lets it escape the cell'] },
            { label: 'RCC', values: ['Also only about 50% FDG-avid'] },
            { label: 'Bladder cancer', values: ['High urinary FDG excretion obscures bladder/ureteral lesions'] },
          ],
        },
        pearl: 'HCC, RCC, prostate cancer, mucinous tumors, and carcinoid are the classic commonly PET-cold cancers.',
        tags: ['PET', 'HCC', 'RCC', 'FDG', 'false negative'],
      },
    },
    {
      id: 'nucs-pet-007',
      front: {
        question: 'What is the optimal timing of PET/CT after chemotherapy and after radiation therapy, and why?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Wait time'],
          rows: [
            { label: 'After chemotherapy', values: ['2–3 weeks'] },
            { label: 'After radiation', values: ['8–12 weeks'] },
          ],
        },
        pearl: 'Too early risks a false negative from tumor "stunning" (chemo) or a false positive from treatment-related inflammation (radiation).',
        tags: ['PET', 'treatment response', 'oncology', 'timing', 'nuclear medicine'],
      },
    },
    {
      id: 'nucs-pet-008',
      front: {
        question: 'What are the physiologic causes of FDG uptake in the female pelvis, and how do you differentiate physiologic from pathologic endometrial/ovarian uptake?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Premenopausal (physiologic)', 'Postmenopausal'],
          rows: [
            { label: 'Endometrium', values: ['Diffuse FDG during menstruation (days 1–4)', 'Any uptake is suspicious (workup with ultrasound)'] },
            { label: 'Ovary', values: ['Focal FDG at ovulation (~day 14)', 'Any uptake is suspicious (workup with ultrasound)'] },
          ],
        },
        pearl: 'The key distinguishing feature for endometrial uptake is diffuse (physiologic) versus focal (pathologic).',
        tags: ['PET', 'gynecology', 'false positive', 'FDG', 'pelvis'],
      },
    },
    {
      id: 'nucs-pet-009',
      front: {
        question: 'What is the flare phenomenon on bone scan and FDG PET after cancer treatment, and how do you distinguish it from true disease progression?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Flare phenomenon', value: 'Increased radiotracer uptake in treated bone metastases from healing bone turnover, occurring 2 weeks to 3 months after chemotherapy' },
          { label: 'How to distinguish from true progression', value: 'On plain film, the lesions become more sclerotic (not lytic), and the uptake regresses by 6 months' },
        ],
        findings: [
          'Occurs on both bone scan (reparative osteoblastic activity) and FDG PET (inflammatory infiltration in responding lesions)',
          'Represents healing, not progression',
        ],
        tags: ['bone scan', 'flare phenomenon', 'oncology', 'treatment response', 'nuclear medicine'],
      },
    },
    {
      id: 'nucs-pet-010',
      front: {
        question: 'For which cancers does FDG PET play a limited role, and which alternative PET tracers are available for prostate cancer staging?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Cancers where FDG PET has a limited role', value: ['Prostate cancer', 'RCC', 'HCC', 'Mucinous tumors', 'Carcinoid', 'Other well-differentiated tumors'] },
          { label: 'Alternative PET tracers for prostate cancer', value: ['F-18 PSMA-PET (most sensitive for recurrence/staging)', 'C-11 choline'] },
        ],
        findings: [
          'Most prostate cancer relies on fatty acid rather than glucose metabolism, making FDG-PET insensitive, so it is reserved for aggressive castration-resistant disease with bone metastases',
        ],
        pearl: 'PSMA-PET is now preferred over FDG for staging and recurrence detection in prostate cancer.',
        tags: ['PET', 'prostate cancer', 'PSMA', 'FDG', 'oncology'],
      },
    },
  ]},

  { id: 'nucs-thyroid',   label: 'Thyroid & Parathyroid',     cards: [
    {
      id: 'nucs-thyroid-001',
      front: {
        question: 'Compare I-123 and I-131 for thyroid imaging: half-life, photon energy, production method, and clinical indications.',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['I-123', 'I-131'],
          rows: [
            { label: 'Half-life', values: ['13 hours', '8 days'] },
            { label: 'Emission', values: ['159 keV gamma only', '364 keV gamma + beta particles'] },
            { label: 'Production', values: ['Cyclotron', 'Fission (reactor)'] },
            { label: 'Use', values: ['Imaging / uptake', 'Therapy (thyroid cancer, Graves, goiter)'] },
          ],
        },
        pearl: 'I-131 is contraindicated in pregnancy.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/iodine-131-2',
        tags: ['thyroid', 'nuclear medicine', 'iodine', 'therapy', 'SPECT'],
      },
    },
    {
      id: 'nucs-thyroid-002',
      front: {
        question: 'How does Tc-99m pertechnetate differ from iodine in thyroid imaging, and when is it preferred over I-123?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'When pertechnetate is preferred over I-123', value: ['Recent IV iodinated contrast', 'IV administration is needed', 'A quick study is required'] },
        ],
        comparisonTable: {
          columns: ['Tc-99m pertechnetate', 'Iodine (I-123)'],
          rows: [
            { label: 'Thyroid handling', values: ['Trapped via the sodium-iodide symporter, but NOT organified', 'Trapped AND organified into thyroid hormone'] },
            { label: 'Salivary gland uptake', values: ['Prominently seen', 'Not seen'] },
          ],
        },
        radiopaediaUrl: 'https://radiopaedia.org/articles/thyroid-scintigraphy',
        tags: ['thyroid', 'nuclear medicine', 'pertechnetate', 'Tc-99m', 'SPECT'],
      },
    },
    {
      id: 'nucs-thyroid-003',
      front: {
        question: 'What is a discordant thyroid nodule, and why is biopsy recommended?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Discordant thyroid nodule', value: 'Hot on Tc-99m pertechnetate but cold on I-123: it can trap but cannot organify iodine, suggesting loss of thyroid differentiation' },
          { label: 'Why biopsy is recommended', value: 'This pattern can indicate malignancy' },
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/thyroid-nodule',
        tags: ['thyroid', 'nuclear medicine', 'discordant nodule', 'malignancy', 'SPECT'],
      },
    },
    {
      id: 'nucs-thyroid-004',
      front: {
        question: 'What is the classic scintigraphic appearance of Graves disease, and what are the normal iodine uptake values at 6 and 24 hours?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Classic appearance of Graves disease', value: 'Diffusely enlarged thyroid with homogeneously increased uptake bilaterally, often with a prominent pyramidal lobe; both 6-hour and 24-hour uptake are elevated' },
          { label: 'Normal iodine uptake values', value: ['6 hours: 6 to 18%', '24 hours: 10 to 30%'] },
        ],
        findings: [
          'Graves disease typically shows 24h uptake > 35 to 50%',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/graves-disease',
        tags: ['thyroid', 'Graves disease', 'nuclear medicine', 'hyperthyroidism', 'I-123'],
      },
    },
    {
      id: 'nucs-thyroid-005',
      front: {
        question: 'What is the classic appearance of subacute thyroiditis on thyroid scan, and how does it differ from Graves disease clinically and on imaging?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Subacute thyroiditis', 'Graves disease'],
          rows: [
            { label: 'Uptake', values: ['Diffusely low/absent (24h uptake < 5%)', 'Diffusely HIGH'] },
            { label: 'Thyroid gland', values: ['Painful', 'Painless'] },
          ],
        },
        pearl: 'Distinguishing them prevents inappropriate I-131 therapy in thyroiditis: low uptake means do NOT treat with I-131.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/subacute-thyroiditis',
        tags: ['thyroid', 'thyroiditis', 'nuclear medicine', 'hyperthyroidism', 'SPECT'],
      },
    },
    {
      id: 'nucs-thyroid-006',
      front: {
        question: 'What patient preparation is required before I-123 or I-131 thyroid imaging, and why must iodinated contrast be avoided?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Required preparation', value: 'TSH must be non-suppressed: stop thyroid hormone for 4 weeks, or give 2 IM injections of recombinant TSH (rTSH)' },
          { label: 'Why iodinated contrast must be avoided', value: 'Contrast blocks thyroid iodine uptake, so wait 1 month after IV contrast before radioiodine imaging' },
        ],
        findings: [
          'Goal TSH > 30 mIU/mL for I-131 therapy',
          'rTSH (Thyrogen) avoids the hypothyroid symptoms of stopping thyroid hormone',
        ],
        tags: ['thyroid', 'nuclear medicine', 'iodine', 'preparation', 'I-131'],
      },
    },
    {
      id: 'nucs-thyroid-007',
      front: {
        question: 'What are the I-131 dosing guidelines for post-thyroidectomy thyroid cancer ablation based on risk stratification?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['I-131 dose'],
          rows: [
            { label: 'Low-risk (tumor <1.5 cm, no capsule invasion)', values: ['≤ 30 mCi'] },
            { label: 'High-risk', values: ['100–200 mCi'] },
            { label: 'Functioning lung/skeletal metastases', values: ['> 200 mCi'] },
          ],
        },
        pearl: 'Limit whole-body retention to 80 mCi at 48 hours to avoid pulmonary fibrosis.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/iodine-131-2',
        tags: ['thyroid cancer', 'I-131', 'therapy', 'nuclear medicine', 'dosing'],
      },
    },
    {
      id: 'nucs-thyroid-008',
      front: {
        question: 'What are the breastfeeding restrictions after I-131, I-123, and Tc-99m administration?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Resume breastfeeding'],
          rows: [
            { label: 'I-131 (ablative dose)', values: ['Never: stop permanently for the current child'] },
            { label: 'I-123', values: ['2–3 days after'] },
            { label: 'Tc-99m', values: ['12–24 hours after'] },
          ],
        },
        tags: ['thyroid', 'I-131', 'breastfeeding', 'nuclear medicine', 'radiation safety'],
      },
    },
    {
      id: 'nucs-thyroid-009',
      front: {
        question: 'What is the mechanism of Tc-99m sestamibi localization in parathyroid adenomas, and what is the dual-phase technique?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Mechanism of localization', value: 'Tc-99m sestamibi localizes to mitochondria; parathyroid adenomas have high mitochondrial density and blood flow, giving avid early uptake that persists on delayed images (3 hours) after normal thyroid tissue washes out' },
          { label: 'Dual-phase technique', value: 'Early images show both thyroid and adenoma; delayed images show the thyroid washed out while the adenoma persists' },
        ],
        findings: [
          'SPECT/CT improves precise localization for presurgical planning',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/parathyroid-glands',
        tags: ['parathyroid', 'sestamibi', 'nuclear medicine', 'adenoma', 'SPECT'],
      },
    },
    {
      id: 'nucs-thyroid-010',
      front: {
        question: 'What is the dual-tracer parathyroid technique, and what are the false positives and false negatives for parathyroid sestamibi scanning?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Dual-tracer technique', value: 'Image with Tc-99m sestamibi (or Tl-201), which shows both thyroid and parathyroid, then subtract an I-123 or pertechnetate image (thyroid only); the residual activity is the parathyroid' },
          { label: 'False positives', value: ['Thyroid nodules', 'Head/neck cancers', 'Lymphadenopathy'] },
          { label: 'False negatives', value: ['Small adenomas', '4-gland hyperplasia'] },
        ],
        pearl: 'Motion artifact is a major limitation of subtraction imaging.',
        tags: ['parathyroid', 'sestamibi', 'subtraction', 'nuclear medicine', 'hyperparathyroidism'],
      },
    },
    {
      id: 'nucs-thyroid-011',
      front: {
        question: 'What is the approximate malignancy risk of a cold thyroid nodule on nuclear scan, and what is the most common cause of a cold nodule?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Malignancy risk of a cold nodule', value: 'About 20%' },
          { label: 'Most common cause of a cold nodule', value: 'Benign colloid cyst (70 to 75%)' },
        ],
        findings: [
          'Thyroid cancer is almost always cold',
          'A warm/hot nodule is almost always a benign autonomous adenoma (oblique views or biopsy if indeterminate)',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/thyroid-nodule',
        tags: ['thyroid', 'cold nodule', 'nuclear medicine', 'malignancy', 'SPECT'],
      },
    },
  ]},

  { id: 'nucs-bone',      label: 'Bone Scintigraphy',         cards: [
    {
      id: 'nucs-bone-001',
      front: {
        question: 'What is the mechanism of Tc-99m MDP localization in bone, what is the critical organ, and what dose is typically administered?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Mechanism of localization', value: 'Chemisorption in the mineral (hydroxyapatite) phase of bone, proportional to osteoblastic activity and blood flow' },
          { label: 'Critical organ', value: 'Bladder' },
          { label: 'Typical dose', value: '20 mCi, imaging at 2 to 4 hours' },
        ],
        findings: [
          'Patients should void before imaging to remove bladder activity that can obscure pelvic lesions',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/bone-scintigraphy',
        tags: ['bone scan', 'Tc-99m', 'MDP', 'nuclear medicine', 'SPECT'],
      },
    },
    {
      id: 'nucs-bone-002',
      front: {
        question: 'What are the three phases of a bone scan, and what does each phase evaluate? When is each phase specifically useful?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Timing', 'Evaluates'],
          rows: [
            { label: 'Phase 1 (flow/angiogram)', values: ['First few seconds', 'Blood flow'] },
            { label: 'Phase 2 (blood pool)', values: ['5 minutes', 'Extracellular distribution'] },
            { label: 'Phase 3 (delayed/skeletal)', values: ['2 to 4 hours', 'Osteoblastic activity'] },
          ],
        },
        findings: [
          'Hot on all three phases: osteomyelitis, fracture, or tumor',
          'Cellulitis: hot on phases 1 to 2 only, cold on the delayed phase',
          'Septic arthritis: three-phase hot on BOTH sides of the joint',
          'Shin splints: delayed phase hot only, in a linear pattern',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/bone-scintigraphy',
        tags: ['bone scan', 'three phase', 'osteomyelitis', 'nuclear medicine', 'SPECT'],
      },
    },
    {
      id: 'nucs-bone-003',
      front: {
        question: 'What is a superscan, what are its causes, and how do you distinguish a metastatic superscan from a metabolic superscan?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Metastatic superscan', 'Metabolic superscan'],
          rows: [
            { label: 'Distribution', values: ['Axial skeleton + proximal humeri/femora (breast, prostate)', 'Entire long bones + hot skull (hyperparathyroidism, renal osteodystrophy)'] },
          ],
        },
        pearl: 'A superscan shows diffusely increased skeletal uptake with absent renal visualization, since essentially all the tracer goes to bone. The metabolic pattern (especially hyperparathyroidism) is the more common exam answer.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/superscan',
        tags: ['bone scan', 'superscan', 'metastases', 'nuclear medicine', 'hyperparathyroidism'],
      },
    },
    {
      id: 'nucs-bone-004',
      front: {
        question: 'Which cancers commonly produce false-negative bone scans, and why?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Cancers producing false-negative bone scans', value: ['Multiple myeloma', 'RCC', 'Thyroid carcinoma', 'Aggressive anaplastic tumors', 'Neuroblastoma', 'Lymphoma'] },
          { label: 'Why', value: 'These cause purely lytic/marrow-replacing lesions with minimal osteoblastic response' },
        ],
        findings: [
          'Multiple myeloma is the classic example: entirely lytic lesions without osteoblastic response',
          'F-18 FDG PET/CT is superior for detecting marrow-replacing disease',
        ],
        pearl: 'A single photopenic lesion in a patient with a known malignancy is about 80% malignant.',
        tags: ['bone scan', 'false negative', 'metastases', 'myeloma', 'nuclear medicine'],
      },
    },
    {
      id: 'nucs-bone-005',
      front: {
        question: 'What is the Honda sign on bone scan, and what does it represent?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Honda sign', value: 'H-shaped uptake in the sacrum on bone scan, representing bilateral sacral insufficiency fractures' },
        ],
        findings: [
          'Classic in elderly osteoporotic women or after pelvic radiation',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/sacral-insufficiency-fracture',
        tags: ['bone scan', 'sacral insufficiency fracture', 'Honda sign', 'nuclear medicine', 'osteoporosis'],
      },
    },
    {
      id: 'nucs-bone-006',
      front: {
        question: 'What is the double density sign on bone scan, and what is its differential diagnosis?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Double density sign', value: 'Focal intense uptake (a nidus) within a larger area of moderately increased uptake (hyperemia), most commonly osteoid osteoma' },
          { label: 'Differential diagnosis', value: ['Brodie abscess', 'Stress fracture (less likely)'] },
        ],
        pearl: 'A normal bone scan effectively excludes osteoid osteoma.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/osteoid-osteoma',
        tags: ['bone scan', 'osteoid osteoma', 'double density sign', 'nuclear medicine', 'SPECT'],
      },
    },
    {
      id: 'nucs-bone-007',
      front: {
        question: 'What bone scan patterns in a cancer patient suggest HIGH probability of bone metastases?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Solitary sternal lesion + breast cancer', clarifier: 'About 80% malignant' },
          { label: 'Multifocal nonadjacent rib uptake', clarifier: 'Suspicious for metastases' },
          { label: 'Single photopenic lesion (neuroblastoma, RCC, thyroid cancer)', clarifier: 'About 80% malignant' },
          { label: 'Randomly distributed multifocal lesions', clarifier: 'Suspicious for metastases' },
        ],
        pearl: 'A single rib lesion is only about 10% likely to be malignant (trauma is more common); adjacent rib lesions are almost always traumatic.',
        tags: ['bone scan', 'metastases', 'oncology', 'nuclear medicine', 'breast cancer'],
      },
    },
    {
      id: 'nucs-bone-008',
      front: {
        question: 'What is the bone scan appearance of Paget disease, and what complication should be suspected if a focal cold lesion develops within pagetoid bone?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Bone scan appearance', value: 'Markedly increased uptake in an enlarged bone (skull, femur, pelvis, vertebral body)' },
          { label: 'Complication suggested by a focal cold lesion', value: 'Malignant degeneration to osteosarcoma' },
        ],
        findings: [
          'The sclerotic (burned-out) phase may show subsiding bone scan activity',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/pagets-disease-of-bone',
        tags: ['bone scan', 'Paget disease', 'nuclear medicine', 'osteosarcoma', 'SPECT'],
      },
    },
    {
      id: 'nucs-bone-009',
      front: {
        question: 'How does complex regional pain syndrome (CRPS/RSD) appear on three-phase bone scan, and how does it differ in children vs. adults?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Adults', 'Children'],
          rows: [
            { label: 'Pattern', values: ['Increased uptake on all three phases + diffuse periarticular uptake on delayed images, often the entire extremity', 'Decreased uptake (opposite pattern)'] },
          ],
        },
        pearl: 'About 1/3 of adult CRPS cases have a normal bone scan.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/complex-regional-pain-syndrome',
        tags: ['bone scan', 'CRPS', 'reflex sympathetic dystrophy', 'nuclear medicine', 'three phase'],
      },
    },
    {
      id: 'nucs-bone-010',
      front: {
        question: 'How is the bone scan used to evaluate a painful hip or knee prosthesis, and what patterns suggest loosening vs. infection?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'Normal post-op activity window', value: 'Surrounds the prosthesis for up to 12 months (cemented) or 24 months (cementless)' },
        ],
        comparisonTable: {
          columns: ['Pattern'],
          rows: [
            { label: 'Loosening', values: ['Focal activity at the lesser trochanter and distal tip, after the normal post-op window'] },
            { label: 'Infection', values: ['Diffuse activity surrounding the prosthesis'] },
          ],
        },
        findings: [
          'A combined In-111 WBC + Tc-99m sulfur colloid scan differentiates infection from aseptic loosening',
        ],
        tags: ['bone scan', 'prosthesis', 'osteomyelitis', 'loosening', 'nuclear medicine'],
      },
    },
    {
      id: 'nucs-bone-011',
      front: {
        question: 'What is the bone scan appearance of avascular necrosis (AVN) in early vs. late disease?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Early AVN', 'Late (hyperemic/reparative) AVN'],
          rows: [
            { label: 'Appearance', values: ['Cold (photopenic), absent perfusion', 'Increased uptake surrounding the necrotic area; SPECT often shows a rim of uptake with central photopenia (revascularization from the periphery inward)'] },
          ],
        },
        pearl: 'MRI is more sensitive and specific than bone scan for early AVN; SPECT is best for the hips.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/avascular-necrosis',
        tags: ['bone scan', 'AVN', 'avascular necrosis', 'nuclear medicine', 'SPECT'],
      },
    },
    {
      id: 'nucs-bone-012',
      front: {
        question: 'What bone scan finding is characteristic of hypertrophic pulmonary osteoarthropathy (HPO), and what is its most common cause?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Characteristic bone scan finding', value: 'Parallel "tramline" increased uptake along the cortex of long bones (diaphyseal periosteal reaction)' },
          { label: 'Most common cause', value: 'Lung cancer' },
        ],
        findings: [
          'Also seen with lung metastases, mesothelioma, and bronchiectasis',
          'Clinical triad: periosteal reaction, arthritis/arthralgia, and digital clubbing',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/hypertrophic-osteoarthropathy',
        tags: ['bone scan', 'HPO', 'lung cancer', 'periosteal', 'nuclear medicine'],
      },
    },
  ]},

  { id: 'nucs-cardiac',   label: 'Cardiac Nuclear',           cards: [
    {
      id: 'nucs-cardiac-001',
      front: {
        question: 'What radiotracers are used for myocardial perfusion SPECT, and what are the key differences between Tc-99m sestamibi/tetrofosmin and thallium-201?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Tc-99m sestamibi/tetrofosmin', 'Tl-201'],
          rows: [
            { label: 'Redistribution', values: ['None, fixed in mitochondria, passive diffusion', 'Yes, potassium analog via Na/K-ATPase'] },
            { label: 'Injections needed', values: ['Two (stress and rest)', 'One possible (uses redistribution)'] },
            { label: 'Image quality', values: ['Superior (higher photon energy, less attenuation)', 'Lower'] },
          ],
        },
        pearl: 'Tetrofosmin clears the liver faster than sestamibi, allowing earlier imaging. Tc-99m agents are generally preferred for image quality and dose.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/technetium-99m-agents',
        tags: ['cardiac', 'nuclear medicine', 'SPECT', 'sestamibi', 'thallium'],
      },
    },
    {
      id: 'nucs-cardiac-002',
      front: {
        question: 'What is a reversible perfusion defect on myocardial SPECT, and how do you distinguish ischemia, scar, and hibernating myocardium?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Finding'],
          rows: [
            { label: 'Ischemia', values: ['Reversible defect: abnormal at stress, normal at rest'] },
            { label: 'Scar', values: ['Fixed defect + abnormal wall motion on gated SPECT + no FDG uptake (matched)'] },
            { label: 'Hibernating myocardium', values: ['Fixed defect + reduced wall motion + increased FDG uptake (mismatch), viable'] },
          ],
        },
        pearl: 'Mismatch (perfusion defect with preserved FDG) means hibernating, so revascularize. Match (perfusion defect, no FDG) means scar, so don\'t revascularize. Stunned myocardium is normal rest perfusion with reduced function after an ischemic episode.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/hibernating-myocardium',
        tags: ['cardiac', 'nuclear medicine', 'SPECT', 'ischemia', 'hibernation'],
      },
    },
    {
      id: 'nucs-cardiac-003',
      front: {
        question: 'What is the gold standard for assessing myocardial viability, and how does the FDG PET mismatch pattern guide clinical decisions?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'Gold standard for myocardial viability', value: 'F-18 FDG PET' },
        ],
        comparisonTable: {
          columns: ['Pattern', 'Clinical decision'],
          rows: [
            { label: 'Mismatch (perfusion defect, preserved FDG uptake)', values: ['Hibernating, viable myocardium', 'Revascularize'] },
            { label: 'Match (perfusion defect, no FDG uptake)', values: ['Scar', 'Revascularization will not improve function'] },
          ],
        },
        findings: [
          'Patients are given oral/IV glucose before imaging to stimulate insulin release and suppress fatty-acid metabolism, ensuring normal myocardium also takes up FDG',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/myocardial-perfusion-and-viability',
        tags: ['cardiac', 'nuclear medicine', 'PET', 'viability', 'hibernating myocardium'],
      },
    },
    {
      id: 'nucs-cardiac-004',
      front: {
        question: 'What are the pharmacologic stress agents used in nuclear cardiology, and when is each indicated?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Mechanism', 'Indicated when'],
          rows: [
            { label: 'Vasodilators (adenosine, dipyridamole, regadenoson)', values: ['Cause coronary hyperemia, unmasking relative perfusion deficits; preferred first-line', 'Most patients'] },
            { label: 'Dobutamine (adrenergic)', values: ['Increases heart rate and contractility, raising oxygen demand', 'Vasodilators contraindicated (reactive airway disease, adenosine-sensitive arrhythmias)'] },
          ],
        },
        pearl: 'Regadenoson is a selective adenosine A2A receptor agonist with fewer bronchospasm side effects than adenosine/dipyridamole. Rubidium-82 PET always requires pharmacologic stress, since its half-life (76 sec) is too short for exercise.',
        tags: ['cardiac', 'nuclear medicine', 'pharmacologic stress', 'SPECT', 'regadenoson'],
      },
    },
    {
      id: 'nucs-cardiac-005',
      front: {
        question: 'What is transient ischemic dilation (TID) of the left ventricle on nuclear stress imaging, and what does it indicate?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Transient ischemic dilation (TID)', value: 'Apparent left ventricular dilation on stress images compared to rest, without a focal perfusion defect' },
          { label: 'What it indicates', value: 'Diffuse subendocardial ischemia from left main or multi-vessel coronary artery disease, a high-risk finding' },
        ],
        findings: [
          'Reduced subendocardial perfusion on stress makes the LV cavity appear larger',
          'Diffuse balanced ischemia can produce TID even when the scan otherwise looks "normal"',
        ],
        tags: ['cardiac', 'nuclear medicine', 'SPECT', 'TID', 'ischemia'],
      },
    },
    {
      id: 'nucs-cardiac-006',
      front: {
        question: 'How is breast attenuation artifact differentiated from a true anterior wall perfusion defect on myocardial SPECT?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Breast attenuation artifact', 'True scar'],
          rows: [
            { label: 'Wall motion (gated SPECT)', values: ['Normal', 'Abnormal, hypokinetic or akinetic'] },
            { label: 'Rubidium-82 PET', values: ['Defect normalizes (less attenuation)', 'Defect persists'] },
          ],
        },
        pearl: 'Both can present as a fixed anterior wall perfusion defect on sestamibi SPECT in women. Gated wall motion (or PET) is what tells them apart.',
        tags: ['cardiac', 'nuclear medicine', 'SPECT', 'attenuation artifact', 'breast'],
      },
    },
    {
      id: 'nucs-cardiac-007',
      front: {
        question: 'What are the properties of Rubidium-82 for cardiac PET perfusion, and why must pharmacologic stress always be used?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Properties of Rubidium-82', value: ['Generator-produced (from Sr-82)', 'Half-life 76 seconds', 'Potassium analog'] },
          { label: 'Why pharmacologic stress is mandatory', value: 'The half-life is far too short for an exercise protocol' },
        ],
        findings: [
          'Allows quantitative measurement of absolute myocardial blood flow (mL/min/g)',
          'Superior sensitivity/specificity versus SPECT, and rest/stress imaging can be done rapidly on the same day',
        ],
        tags: ['cardiac', 'nuclear medicine', 'PET', 'rubidium-82', 'stress imaging'],
      },
    },
    {
      id: 'nucs-cardiac-008',
      front: {
        question: 'How is FDG PET used in the diagnosis of cardiac sarcoidosis, and what dietary preparation is required?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'How FDG PET is used', value: 'Active sarcoid granulomas still take up glucose despite dietary suppression, producing focal or patchy FDG uptake in the myocardium' },
          { label: 'Dietary preparation required', value: 'High-fat, low-carbohydrate diet for 24 hours, plus a 12-hour fast beforehand, to suppress physiologic myocardial glucose uptake' },
        ],
        findings: [
          'Mismatch (a perfusion defect with FDG uptake) indicates active inflammation/sarcoid',
          'Diffuse (rather than focal/patchy) uptake suggests incomplete dietary suppression, an artifact rather than sarcoid',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/cardiac-sarcoidosis',
        tags: ['cardiac', 'nuclear medicine', 'PET', 'sarcoidosis', 'FDG'],
      },
    },
    {
      id: 'nucs-cardiac-009',
      front: {
        question: 'What is the increased lung uptake sign on thallium or sestamibi myocardial perfusion scan, and what does it indicate?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Increased lung uptake sign', value: 'Indicates elevated pulmonary capillary wedge pressure from stress-induced LV dysfunction, suggesting left main or multivessel coronary artery disease' },
        ],
        findings: [
          'Associated with worse prognosis',
          'A lung-to-heart activity ratio > 0.45 for thallium on exercise is considered abnormal',
        ],
        tags: ['cardiac', 'nuclear medicine', 'SPECT', 'lung uptake', 'ischemia'],
      },
    },
    {
      id: 'nucs-cardiac-010',
      front: {
        question: 'What are the SPECT findings in stunned myocardium, and how does it differ from hibernating myocardium?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Stunned myocardium', 'Hibernating myocardium'],
          rows: [
            { label: 'Perfusion at rest', values: ['Normal or near-normal', 'Reduced'] },
            { label: 'Wall motion', values: ['Abnormal (after acute ischemia/reperfusion)', 'Abnormal'] },
            { label: 'FDG', values: ['Not needed to diagnose', 'Mismatch (preserved); confirms viability'] },
            { label: 'Course', values: ['Resolves spontaneously over days to weeks', 'Needs revascularization'] },
          ],
        },
        tags: ['cardiac', 'nuclear medicine', 'SPECT', 'stunned myocardium', 'hibernation'],
      },
    },
  ]},

  { id: 'nucs-pulm',      label: 'Pulmonary Scintigraphy',    cards: [
    {
      id: 'nucs-pulm-001',
      front: {
        question: 'What are the ventilation and perfusion radiotracers used for V/Q scanning, and what is the mechanism of Tc-99m MAA in lung perfusion?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Perfusion tracer', value: 'Tc-99m MAA (macroaggregated albumin)' },
          { label: 'Ventilation tracers', value: ['Xenon-133 gas', 'Tc-99m DTPA aerosol'] },
          { label: 'Mechanism of Tc-99m MAA', value: 'Given IV, with particles embolizing in pulmonary capillaries proportional to blood flow' },
        ],
        findings: [
          'Normal dose: 500,000 particles; critical organ is the lung',
          'Biologic half-life about 4 hours as particles fragment and are cleared by the reticuloendothelial system',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/vq-scan-2',
        tags: ['pulmonary', 'V/Q scan', 'nuclear medicine', 'PE', 'Tc-99m MAA'],
      },
    },
    {
      id: 'nucs-pulm-002',
      front: {
        question: 'According to PIOPED II criteria, what V/Q patterns represent high, intermediate, and low/very low probability for PE?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Pattern'],
          rows: [
            { label: 'High probability', values: ['≥2 large segmental mismatched perfusion defects with normal chest X-ray (specificity 97%)'] },
            { label: 'Intermediate', values: ['1 large mismatched defect, or a triple matched lower lobe defect'] },
            { label: 'Low', values: ['Single large/moderate matched defect, or > 3 small segmental defects'] },
            { label: 'Very low', values: ['Nonsegmental defects, or stripe sign'] },
          ],
        },
        pearl: 'A mismatched defect (absent perfusion, preserved ventilation) is the classic PE pattern. A normal perfusion scan excludes PE and makes the ventilation study unnecessary.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/modified-pioped-ii-criteria-for-diagnosis-of-pulmonary-embolus',
        tags: ['pulmonary', 'V/Q scan', 'PE', 'PIOPED', 'nuclear medicine'],
      },
    },
    {
      id: 'nucs-pulm-003',
      front: {
        question: 'When should V/Q scan be preferred over CTPA for PE diagnosis in pregnancy, and what are the comparative radiation doses?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['V/Q scan', 'CTPA'],
          rows: [
            { label: 'Breast dose', values: ['< 1.5 mGy', '10 to 70 mGy'] },
            { label: 'Fetal dose', values: ['0.5 to 1.1 mGy', '0.01 to 0.66 mGy'] },
          ],
        },
        pearl: 'V/Q is preferred in pregnancy (lower breast dose) when the chest X-ray is normal, there is no asthma/COPD, and lower extremity ultrasound is negative. Fetal doses are comparable between the two, and both are well below the 100 mSv teratogenic threshold.',
        tags: ['pulmonary', 'V/Q scan', 'PE', 'pregnancy', 'radiation dose'],
      },
    },
    {
      id: 'nucs-pulm-004',
      front: {
        question: 'What does it mean to see tracer in the thyroid, stomach, or brain on a V/Q perfusion scan?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Thyroid or stomach uptake', value: 'Free Tc-99m pertechnetate (a labeling impurity) or a right-to-left intracardiac shunt' },
          { label: 'Brain uptake', value: 'Required before calling a right-to-left shunt (confirms the diagnosis)' },
        ],
        findings: [
          'Free pertechnetate preferentially concentrates in thyroid and gastric mucosa as a quality-control issue',
          'When a shunt is known or suspected, MAA particles are reduced to 100,000 (dose is kept the same, not reduced)',
        ],
        tags: ['V/Q scan', 'right-to-left shunt', 'nuclear medicine', 'pulmonary', 'artifact'],
      },
    },
    {
      id: 'nucs-pulm-005',
      front: {
        question: 'Compare Xenon-133 and Tc-99m DTPA aerosol for ventilation imaging: advantages, disadvantages, and imaging sequence.',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Xenon-133', 'Tc-99m DTPA aerosol'],
          rows: [
            { label: 'Form', values: ['Gas', 'Aerosol'] },
            { label: 'Views', values: ['Single (posterior), limited by low 81 keV energy', 'Multiple projections'] },
            { label: 'Dynamic imaging', values: ['Wash-in/washout possible, shows air trapping', 'Not possible'] },
            { label: 'Other', values: ['Requires negative pressure room; soluble in fat, so liver uptake in fatty liver', 'Swallowed activity seen in GI tract'] },
          ],
        },
        pearl: 'Both ventilation tracers are imaged before the perfusion scan, to avoid "shine-through" from the higher-activity perfusion study.',
        tags: ['pulmonary', 'V/Q scan', 'ventilation', 'xenon', 'nuclear medicine'],
      },
    },
  ]},

  { id: 'nucs-gi',        label: 'GI & Hepatobiliary',        cards: [
    {
      id: 'nucs-gi-001',
      front: {
        question: 'What is a HIDA scan, what are the Tc-99m IDA tracers used, and how does elevated bilirubin affect tracer choice?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'HIDA scan', value: 'Hepatobiliary scintigraphy using a Tc-99m IDA (iminodiacetic acid) analog to evaluate hepatocyte uptake and biliary excretion' },
        ],
        comparisonTable: {
          columns: ['Works up to bilirubin', 'Hepatic uptake'],
          rows: [
            { label: 'Disofenin', values: ['20 mg/dL', '90%'] },
            { label: 'Mebrofenin', values: ['30 mg/dL', '98%'] },
          ],
        },
        findings: [
          'Critical organ for HIDA is the gallbladder wall',
        ],
        pearl: 'Elevated renal (rather than hepatic) activity on HIDA suggests high bilirubin: IDA analogs are excreted into bile without conjugation, mirroring bilirubin handling, so as hepatocyte uptake competes with elevated bilirubin, more tracer is renally excreted.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/tc99m-ida-iminodiacetic-acidanalogues',
        tags: ['hepatobiliary', 'HIDA', 'nuclear medicine', 'bilirubin', 'gallbladder'],
      },
    },
    {
      id: 'nucs-gi-002',
      front: {
        question: 'What is the HIDA pattern for acute cholecystitis, and how does morphine augmentation help?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'HIDA pattern for acute cholecystitis', value: 'No gallbladder visualization at 4 hours (or 1 hour after morphine), with normal bile duct and bowel activity' },
          { label: 'How morphine augmentation helps', value: 'Constricts the sphincter of Oddi, increasing biliary pressure and forcing bile into the gallbladder if the cystic duct is patent; persistent non-visualization after morphine (0.04 mg/kg IV) is positive for acute cholecystitis' },
        ],
        findings: [
          'Gallbladder ejection fraction < 30 to 35% indicates chronic cholecystitis/biliary dyskinesia instead',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/cholescintigraphy',
        tags: ['hepatobiliary', 'HIDA', 'cholecystitis', 'nuclear medicine', 'morphine'],
      },
    },
    {
      id: 'nucs-gi-003',
      front: {
        question: 'What is the HIDA scan interpretation for hepatocyte dysfunction vs. common bile duct obstruction?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Bowel activity', 'Blood pool activity', 'Mechanism'],
          rows: [
            { label: 'Hepatocyte dysfunction (hepatitis)', values: ['Absent', 'Persistent (tracer not extracted)', 'Hepatocytes cannot extract tracer from blood'] },
            { label: 'CBD obstruction', values: ['Absent', 'Clears normally', 'Liver extracts tracer normally but cannot excrete into the obstructed duct'] },
          ],
        },
        pearl: 'Normal gallbladder visualization with no bowel activity points instead to sphincter of Oddi dysfunction causing the CBD obstruction.',
        tags: ['hepatobiliary', 'HIDA', 'obstruction', 'hepatitis', 'nuclear medicine'],
      },
    },
    {
      id: 'nucs-gi-004',
      front: {
        question: 'What is the patient preparation for a HIDA scan, and what is the role of CCK (cholecystokinin)?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Patient preparation', value: 'NPO for 6 hours, but the patient must have eaten within the prior 24 hours' },
          { label: 'Role of CCK', value: 'If NPO for more than 24 hours, give CCK first (0.02 mcg/kg slow infusion) to empty the gallbladder before the tracer, preventing a false positive for cholecystitis from a full, non-contracting gallbladder' },
        ],
        findings: [
          'Never give CCK and morphine within 30 minutes of each other',
          'Gallbladder ejection fraction (GBEF) < 30 to 35% after CCK indicates chronic cholecystitis/biliary dyskinesia',
        ],
        tags: ['hepatobiliary', 'HIDA', 'CCK', 'preparation', 'nuclear medicine'],
      },
    },
    {
      id: 'nucs-gi-005',
      front: {
        question: 'What radiotracer is used for Meckel scan, and what medications can improve sensitivity?',
      },
      back: {
        questionType: 'findings',
        answer: 'Tracer: Tc-99m pertechnetate, which concentrates in gastric mucosa, including ectopic gastric mucosa within a Meckel diverticulum.',
        terms: [
          { label: 'Pentagastrin', clarifier: 'Increases uptake' },
          { label: 'H2 blockers/cimetidine', clarifier: 'Blocks secretion, reducing washout (most commonly used sensitizer)' },
          { label: 'Glucagon', clarifier: 'Reduces peristalsis, reducing washout' },
        ],
        findings: [
          'Perform only when the patient is NOT actively bleeding (use a tagged RBC scan instead)',
        ],
        pearl: 'A positive scan shows focal right lower quadrant activity appearing simultaneously with gastric activity. Only diverticula containing ectopic gastric mucosa (about 10 to 60%) are seen, and these are the ones most likely to bleed.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/meckel-diverticulum-3',
        tags: ['GI', 'Meckel diverticulum', 'nuclear medicine', 'pertechnetate', 'Tc-99m'],
      },
    },
    {
      id: 'nucs-gi-006',
      front: {
        question: 'What tracer is used for GI bleeding scintigraphy, what bleeding rate can it detect, and how does interpretation work?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Tracer', value: 'Tc-99m labeled RBCs (in vitro labeling, 95% efficiency)' },
          { label: 'Minimum detectable bleeding rate', value: '0.05 to 0.1 mL/min (versus 1 mL/min for angiography and 0.35 mL/min for CTA)' },
          { label: 'How interpretation works', value: 'A positive study shows focal activity that moves or changes shape over time due to bowel peristalsis; fixed activity is not an active bleed' },
        ],
        findings: [
          'In vitro labeling (mixing blood with stannous chloride, then Tc-99m) gives far higher efficiency than in vivo methods',
          'Sulfur colloid alternative: faster, no prep, but its vascular half-life of 2 to 3 minutes causes false negatives for intermittent bleeding',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/scintigraphy-performed-with-tc-99m-labeled-rbcs',
        tags: ['GI', 'GI bleeding', 'tagged RBC', 'nuclear medicine', 'Tc-99m'],
      },
    },
    {
      id: 'nucs-gi-007',
      front: {
        question: 'What is the gastric emptying scan protocol, and what constitutes abnormal (delayed) gastric emptying?',
      },
      back: {
        questionType: 'threshold',
        answer: 'Standard meal: Tc-99m sulfur colloid in scrambled egg whites, toast, jam, and water, with images at 0, 1, 2, and 4 hours. Patient must fast 6 hours beforehand.',
        rule: { pre: 'Delayed emptying (gastroparesis) if residual activity at 4 hours is', value: '> 10%' },
        pearl: 'Liquid gastric emptying uses Tc-99m DTPA in water instead, with a shorter time course.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/gastric-emptying-study',
        tags: ['GI', 'gastric emptying', 'nuclear medicine', 'gastroparesis', 'Tc-99m'],
      },
    },
    {
      id: 'nucs-gi-008',
      front: {
        question: 'What is the sulfur colloid liver-spleen scan, what does "colloid shift" indicate, and what is its association with Budd-Chiari?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Sulfur colloid liver-spleen scan', value: 'Sulfur colloid is taken up by reticuloendothelial cells: Kupffer cells in the liver, and RES in the spleen and bone marrow' },
          { label: 'What "colloid shift" indicates', value: 'Increased spleen and bone marrow uptake relative to liver, indicating liver dysfunction/cirrhosis' },
          { label: 'Association with Budd-Chiari', value: 'Increased caudate lobe uptake, because its separate hepatic vein drains directly to the IVC and is spared from venous obstruction' },
        ],
        findings: [
          'Normally 80 to 90% of sulfur colloid goes to liver Kupffer cells; cirrhosis redistributes this to spleen and bone marrow',
          'Focal nodular hyperplasia (FNH) is the only hepatic lesion that hyperconcentrates sulfur colloid',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/tc-99m-sulfur-colloid-4',
        tags: ['liver', 'sulfur colloid', 'nuclear medicine', 'cirrhosis', 'Budd-Chiari'],
      },
    },
  ]},

  { id: 'nucs-renal',     label: 'Renal Scintigraphy',        cards: [
    {
      id: 'nucs-renal-001',
      front: {
        question: 'Compare Tc-99m MAG3 and Tc-99m DTPA as renal tracers: mechanism, what they measure, and clinical preference.',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Mechanism', 'Measures', 'Preference'],
          rows: [
            { label: 'DTPA', values: ['Glomerular filtration (extraction fraction ~20%, identical to inulin)', 'GFR', 'Suboptimal images in poor renal function'] },
            { label: 'MAG3', values: ['Tubular secretion by proximal tubules (>50% extraction)', 'Effective renal plasma flow (ERPF)', 'Preferred in renal insufficiency, better image quality'] },
          ],
        },
        pearl: 'Both are excreted into urine; critical organ is the bladder for both. Image a transplant kidney anteriorly, not posteriorly.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-imaging-in-nuclear-medicine',
        tags: ['renal', 'nuclear medicine', 'MAG3', 'DTPA', 'renogram'],
      },
    },
    {
      id: 'nucs-renal-002',
      front: {
        question: 'Describe the three phases of a normal renogram and the key timing parameters.',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Timing'],
          rows: [
            { label: 'Phase 1: flow', values: ['Sharp upslope; kidneys seen 2 to 5 sec after aorta'] },
            { label: 'Phase 2: cortical', values: ['Peaks at 3 to 5 min (time to peak = Tmax)'] },
            { label: 'Phase 3: clearance', values: ['Rapid excretion; half-time normally 8 to 12 min'] },
          ],
        },
        pearl: 'Normal split function is 45 to 55% per kidney. A 20-minute/peak ratio < 0.3 indicates normal cortical transit. Delayed Tmax or cortical retention suggests dysfunction; delayed clearance suggests obstruction.',
        tags: ['renal', 'nuclear medicine', 'renogram', 'MAG3', 'split function'],
      },
    },
    {
      id: 'nucs-renal-003',
      front: {
        question: 'How does the Lasix renogram differentiate obstruction from nonobstructive hydronephrosis, and what are the clearance thresholds?',
      },
      back: {
        questionType: 'threshold',
        answer: 'After 20 minutes of imaging, give Lasix (40 mg IV) and measure the post-Lasix clearance half-time.',
        rule: { pre: 'Non-obstructed:', value: '< 10 min', post: '. Indeterminate (reservoir effect from a dilated pelvis): 10 to 20 min. Obstructed: > 20 min.' },
        pearl: 'False positives (appearing obstructed when not) occur with dehydration, poor renal function (reduced diuretic response), or a very distended bladder (a Foley catheter resolves this).',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-imaging-in-nuclear-medicine',
        tags: ['renal', 'nuclear medicine', 'Lasix renogram', 'obstruction', 'hydronephrosis'],
      },
    },
    {
      id: 'nucs-renal-004',
      front: {
        question: 'How does the ACE inhibitor renogram diagnose renovascular hypertension, and how does the pattern differ with MAG3 vs. DTPA?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Post-captopril pattern in RAS kidney'],
          rows: [
            { label: 'DTPA (GFR marker)', values: ['Decreased uptake and flow (GFR drops)'] },
            { label: 'MAG3 (secretion marker)', values: ['Marked tracer retention with delayed washout (secretion preserved but reduced urine flow)'] },
          ],
        },
        pearl: 'A positive study shows one kidney worsening post-captopril; bilateral worsening is not RAS (consider dehydration instead). Stop ACE inhibitors 48 hours to 1 week before the test. Mechanism: the stenotic kidney normally compensates via angiotensin II-mediated efferent arteriole constriction to maintain GFR, and ACE inhibition blocks this compensation.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/tc-99m-mag3',
        tags: ['renal', 'nuclear medicine', 'ACE inhibitor', 'renovascular hypertension', 'MAG3'],
      },
    },
    {
      id: 'nucs-renal-005',
      front: {
        question: 'What is Tc-99m DMSA used for, and what patterns indicate acute pyelonephritis vs. renal scarring?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'What Tc-99m DMSA is used for', value: 'A cortical imaging agent used in children to detect pyelonephritis or scarring; it binds to proximal tubules, allowing anatomic cortical imaging (SPECT), rather than being excreted like other renal tracers' },
          { label: 'Patterns indicating pyelonephritis or scarring', value: ['Focal defect', 'Multifocal defects', 'Diffusely decreased uptake'] },
        ],
        findings: [
          'A normal DMSA effectively excludes acute pyelonephritis',
          'It is the most sensitive test for acute pyelonephritis in children and for cortical scarring from recurrent infections',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/tc-99m-dmsa',
        tags: ['renal', 'nuclear medicine', 'DMSA', 'pyelonephritis', 'pediatric'],
      },
    },
    {
      id: 'nucs-renal-006',
      front: {
        question: 'What are the renogram findings that distinguish acute tubular necrosis (ATN) from acute rejection in a renal transplant?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Timing', 'Perfusion', 'Function'],
          rows: [
            { label: 'ATN', values: ['Days 1 to 4 post-transplant', 'Normal', 'Poor, cortical retention + decreased urine excretion'] },
            { label: 'Acute rejection', values: ['Weeks to 3 months', 'Decreased', 'Marked cortical retention'] },
            { label: 'Hyperacute rejection', values: ['Immediate', 'Absent (vascular thrombosis)', 'N/A'] },
          ],
        },
        pearl: 'Cyclosporin nephrotoxicity mimics ATN but occurs later, after ATN should have resolved. Urine leak appears as progressive activity outside the urinary tract.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/renal-transplant-scintigraphy',
        tags: ['renal', 'nuclear medicine', 'transplant', 'ATN', 'rejection'],
      },
    },
  ]},

  { id: 'nucs-neuro',     label: 'Neuro SPECT/PET',           cards: [
    {
      id: 'nucs-neuro-001',
      front: {
        question: 'Compare Tc-99m HMPAO and Tc-99m ECD for brain SPECT: similarities, key differences, and preferred indication for each.',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'Similarities', value: ['Lipophilic, cross the blood-brain barrier', 'Distribute proportional to cerebral blood flow (CBF)', 'Accumulate in gray matter'] },
        ],
        comparisonTable: {
          columns: ['Tc-99m HMPAO', 'Tc-99m ECD'],
          rows: [
            { label: 'Key difference', values: ['Faster washout; luxury perfusion (increased flow despite dead cells) can cause false uptake in subacute infarct', 'Slower blood pool clearance; only viable cells retain it (requires enzymatic modification), more specific for infarct characterization'] },
            { label: 'Preferred indication', values: ['Ictal SPECT (can be prepared and injected rapidly)', 'Infarct characterization (specificity for viable tissue)'] },
          ],
        },
        pearl: 'Tc-99m DTPA does not cross the blood-brain barrier, so it has only angiographic use (e.g. brain death planar imaging).',
        radiopaediaUrl: 'https://radiopaedia.org/articles/radiotracers-for-spect-brain-imaging',
        tags: ['neuro', 'SPECT', 'HMPAO', 'ECD', 'nuclear medicine'],
      },
    },
    {
      id: 'nucs-neuro-002',
      front: {
        question: 'What is the FDG PET pattern of Alzheimer disease, and how does it differ from Lewy body dementia, Pick disease, and Huntington disease?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['FDG PET hypometabolism pattern'],
          rows: [
            { label: 'Alzheimer disease', values: ['Posterior temporal, parietal, posterior cingulate (bilateral); spares sensorimotor cortex, occipital cortex, and deep nuclei'] },
            { label: 'Lewy body dementia', values: ['Same as Alzheimer, plus occipital involvement'] },
            { label: 'Pick disease (FTD)', values: ['Frontal and anterior temporal'] },
            { label: 'Huntington disease', values: ['Basal ganglia'] },
          ],
        },
        pearl: 'Multi-infarct dementia instead shows multiple asymmetric foci of hypometabolism, reflecting discrete infarcts rather than a neurodegenerative pattern.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/dementia',
        tags: ['neuro', 'PET', 'dementia', 'Alzheimer', 'nuclear medicine'],
      },
    },
    {
      id: 'nucs-neuro-003',
      front: {
        question: 'What is DaTscan (I-123 ioflupane), what does it detect, and how does it distinguish Parkinson disease from essential tremor?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'DaTscan (I-123 ioflupane)', value: 'A cocaine analog that binds presynaptic dopamine transporters (DaT) in the striatum' },
        ],
        comparisonTable: {
          columns: ['Normal', 'Parkinson disease', 'Essential tremor'],
          rows: [
            { label: 'DaTscan appearance', values: ['Comma-shaped uptake in caudate and putamen, bilaterally', 'Asymmetric reduced uptake, loss of comma shape (putamen affected early)', 'Normal'] },
          ],
        },
        pearl: 'DaTscan cannot distinguish Parkinson disease from other Parkinsonian syndromes (MSA, PSP, DLB), since they share the same presynaptic dopaminergic loss.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/ioflupane-i-123',
        tags: ['neuro', 'SPECT', 'DaTscan', 'Parkinson', 'nuclear medicine'],
      },
    },
    {
      id: 'nucs-neuro-004',
      front: {
        question: 'How is nuclear medicine used in seizure localization, and what is the difference between ictal and interictal imaging?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Timing', 'Tracer', 'Seizure focus appears'],
          rows: [
            { label: 'Ictal imaging', values: ['Tracer injected during or within 30 seconds of the seizure', 'SPECT (HMPAO/ECD)', 'HOT (increased perfusion)'] },
            { label: 'Interictal imaging', values: ['Between seizures', 'FDG PET', 'COLD (hypometabolism)'] },
          ],
        },
        findings: [
          'Temporal lobe is the most common site for complex partial seizures',
          'For extratemporal seizures, ictal SPECT is the most sensitive technique',
          'Ictal PET is not feasible, since FDG uptake is too slow to capture a seizure in real time',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/epilepsy',
        tags: ['neuro', 'SPECT', 'seizure', 'epilepsy', 'nuclear medicine'],
      },
    },
    {
      id: 'nucs-neuro-005',
      front: {
        question: 'What is the "empty light bulb sign" on brain perfusion SPECT and the "hot nose sign," and what do they indicate?',
      },
      back: {
        questionType: 'findings',
        terms: [
          { label: 'Empty light bulb sign', clarifier: 'Absent intracranial tracer uptake with retained scalp/extracranial activity; indicates brain death, since elevated ICP prevents tracer entry into the cranial vault' },
          { label: 'Hot nose sign', clarifier: 'Increased collateral flow through external carotid branches to the maxillary region; a secondary sign of brain death, NOT sufficient alone to diagnose it' },
        ],
        findings: [
          'Common carotid artery activity must be seen to confirm adequate tracer delivery and a valid study',
          'Tc-99m DTPA or pertechnetate is used for planar imaging, HMPAO or ECD for SPECT',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/brain-death-2',
        tags: ['neuro', 'brain death', 'SPECT', 'nuclear medicine', 'ICP'],
      },
    },
    {
      id: 'nucs-neuro-006',
      front: {
        question: 'What is crossed cerebellar diaschisis, and in what clinical settings is it encountered?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Crossed cerebellar diaschisis', value: 'Decreased metabolism/perfusion in the cerebellar hemisphere contralateral to a supratentorial lesion, due to interruption of corticopontine-cerebellar pathways' },
          { label: 'Clinical settings', value: ['Tumors', 'Stroke', 'Trauma'] },
        ],
        findings: [
          'Reflects transneuronal functional depression, not a primary cerebellar lesion, so it should not be mistaken for one',
        ],
        tags: ['neuro', 'PET', 'diaschisis', 'cerebellum', 'nuclear medicine'],
      },
    },
    {
      id: 'nucs-neuro-007',
      front: {
        question: 'How is Tl-201 SPECT used to differentiate CNS lymphoma from toxoplasmosis, and what are the gallium-67 findings for each?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Tl-201', 'Ga-67'],
          rows: [
            { label: 'CNS lymphoma', values: ['Hot (viable tumor)', 'Hot'] },
            { label: 'Toxoplasmosis', values: ['Cold (no viable tumor cells)', 'Hot'] },
          ],
        },
        pearl: 'Tl-201 is the actual differentiating tracer here, since both entities are gallium-avid and ring-enhancing lesions in immunocompromised patients are otherwise radiographically indistinguishable.',
        tags: ['neuro', 'SPECT', 'lymphoma', 'toxoplasmosis', 'thallium'],
      },
    },
  ]},

  { id: 'nucs-infection',  label: 'Infection & Inflammation', cards: [
    {
      id: 'nucs-infection-001',
      front: {
        question: 'What are the properties of Gallium-67, its normal distribution, and what is the panda sign?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Ga-67 properties', value: 'Cyclotron-produced, half-life 78 hours, decays by electron capture with 4 photopeaks (93, 184, 296, 388 keV); binds transferrin' },
          { label: 'Normal distribution', value: ['Nasopharynx', 'Lacrimal and salivary glands', 'Liver (majority)', 'Colon', 'Bone marrow'] },
          { label: 'Panda sign', value: 'Uptake in the lacrimal, parotid, and nasopharyngeal regions, forming a panda-like facial pattern; classic for sarcoidosis (paired with the lambda sign of bilateral hilar adenopathy)' },
        ],
        findings: [
          'Persistent renal uptake beyond 24 hours is always abnormal',
          'Largely replaced by FDG PET for oncology, but remains first-line for spinal osteomyelitis/discitis',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/gallium-67-scan',
        tags: ['infection', 'gallium', 'nuclear medicine', 'sarcoidosis', 'SPECT'],
      },
    },
    {
      id: 'nucs-infection-002',
      front: {
        question: 'Compare In-111 WBC and Tc-99m HMPAO WBC for infection imaging: advantages, disadvantages, and preferred clinical scenarios.',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['In-111 WBC', 'Tc-99m HMPAO WBC'],
          rows: [
            { label: 'Half-life / timing', values: ['67 hours; allows delayed 24-hour imaging', 'Shorter; allows earlier imaging, lower dose, preferred in children'] },
            { label: 'Background activity', values: ['No bowel/renal background, best for abdominal infection', 'Bowel/renal activity limits abdominal evaluation'] },
            { label: 'Spinal osteomyelitis', values: ['Avoid; marrow uptake obscures the signal, use gallium instead', 'Not the preferred agent either; gallium remains preferred'] },
          ],
        },
        findings: [
          'Both distribute normally as spleen > liver > bone marrow',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/indium-111-oxine-labelled-white-blood-cell-scan',
        tags: ['infection', 'WBC scan', 'indium', 'nuclear medicine', 'osteomyelitis'],
      },
    },
    {
      id: 'nucs-infection-003',
      front: {
        question: 'How does the combined WBC + Tc-99m sulfur colloid marrow scan evaluate osteomyelitis in the setting of a prosthesis or prior fracture?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Pattern'],
          rows: [
            { label: 'Discordant (WBC hot, colloid cold)', values: ['Osteomyelitis, since the marrow is replaced by infected WBCs'] },
            { label: 'Concordant (both hot or both cold)', values: ['Normal marrow or an aseptic process (e.g. loosening)'] },
          ],
        },
        pearl: 'Essential for evaluating a prosthesis, where bone scan alone is non-specific.',
        tags: ['infection', 'osteomyelitis', 'WBC scan', 'sulfur colloid', 'nuclear medicine'],
      },
    },
    {
      id: 'nucs-infection-004',
      front: {
        question: 'What is I-123 MIBG, what tumors does it image, and what thyroid protection is required?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'I-123 MIBG', value: 'Meta-iodobenzylguanidine, a norepinephrine analog taken up by sympathetic adrenergic chromaffin cells' },
          { label: 'Tumors imaged', value: ['Pheochromocytoma (adults)', 'Neuroblastoma (children)'] },
          { label: 'Thyroid protection required', value: 'Block with Lugol\'s solution (potassium iodide) before administration, to prevent thyroid uptake of free radioiodine' },
        ],
        findings: [
          'I-131 MIBG is used therapeutically for neuroblastoma',
          'Other neuroendocrine tumors (carcinoid, medullary thyroid carcinoma, paraganglioma) also concentrate MIBG to a lesser extent',
          'Normal distribution includes salivary glands, heart, liver, kidneys, and bladder',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/mibg',
        tags: ['neuroendocrine', 'MIBG', 'pheochromocytoma', 'nuclear medicine', 'neuroblastoma'],
      },
    },
    {
      id: 'nucs-infection-005',
      front: {
        question: 'What is In-111 pentetreotide (Octreoscan), what tumors does it detect, and which neuroendocrine tumor has LOW sensitivity?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Octreoscan (In-111 pentetreotide)', value: 'In-111 labeled octreotide, a somatostatin analog that binds somatostatin receptors on neuroendocrine (APUD) tumors' },
          { label: 'Tumors detected', value: ['Carcinoid', 'Gastrinoma', 'VIPoma'] },
          { label: 'Tumor with low sensitivity', value: 'Insulinoma (often lacks somatostatin receptors)' },
        ],
        findings: [
          'Normal: intense renal and splenic uptake',
          'Largely superseded by Ga-68 DOTATATE PET, which has superior sensitivity and resolution',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/octreotide-scintigraphy',
        tags: ['neuroendocrine', 'Octreoscan', 'carcinoid', 'nuclear medicine', 'SPECT'],
      },
    },
    {
      id: 'nucs-infection-006',
      front: {
        question: 'What is the Ga-67/Tl-201 combination used for in immunocompromised patients, and what are the classic patterns for Kaposi sarcoma, TB, and lymphoma?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'Clinical use', value: 'Differentiates AIDS-related CNS or pulmonary lesions (Kaposi sarcoma, TB, lymphoma) in immunocompromised patients when imaging alone cannot' },
        ],
        comparisonTable: {
          columns: ['Tl-201', 'Ga-67'],
          rows: [
            { label: 'Kaposi sarcoma (KaT)', values: ['Hot', 'Negative'] },
            { label: 'Tuberculosis (TuG)', values: ['Negative', 'Hot'] },
            { label: 'Lymphoma', values: ['Hot', 'Hot'] },
          ],
        },
        pearl: 'Mnemonic: KaT = Kaposi = Thallium-hot/Gallium-negative. TuG = TB = Gallium-hot/Thallium-negative.',
        tags: ['infection', 'gallium', 'thallium', 'AIDS', 'nuclear medicine'],
      },
    },
  ]},

  { id: 'nucs-other',     label: 'Other Studies & Physics',   cards: [
    {
      id: 'nucs-other-001',
      front: {
        question: 'What is radionuclide cystography (RNC), how does it compare to VCUG, and how is vesicoureteral reflux graded?',
      },
      back: {
        questionType: 'compare',
        parts: [
          { label: 'Radionuclide cystography (RNC)', value: 'Tracer instilled retrograde into a catheterized bladder, to detect vesicoureteral reflux (VUR) in children' },
        ],
        comparisonTable: {
          columns: ['RNC', 'VCUG'],
          rows: [
            { label: 'Sensitivity', values: ['Most sensitive test for VUR (continuous detection catches intermittent reflux)', 'Less sensitive (pulsed fluoroscopy)'] },
            { label: 'Radiation dose', values: ['Lower', 'Higher'] },
          ],
        },
        findings: [
          'Grade I: reflux to the ureter only',
          'Grade II: reflux to the pelvicalyceal system',
          'Grade III: severe reflux with a tortuous ureter and/or dilated intrarenal collecting system',
        ],
        pearl: 'RNC is typically used for follow-up after an initial VCUG establishes the diagnosis.',
        radiopaediaUrl: 'https://radiopaedia.org/articles/vesicoureteric-reflux',
        tags: ['renal', 'pediatric', 'VUR', 'nuclear medicine', 'cystography'],
      },
    },
    {
      id: 'nucs-other-002',
      front: {
        question: 'What is the role of quantitative lung perfusion before pneumonectomy, and how is it used to predict post-operative lung function?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Role before pneumonectomy', value: 'Calculates the percentage of total lung perfusion contributed by each lung, to predict residual pulmonary function after resection' },
          { label: 'Predicted post-op FEV1 formula', value: 'Current FEV1 × fraction of perfusion from the remaining lung' },
        ],
        findings: [
          'Post-op predicted FEV1 > 800 mL or > 40% predicted is generally considered acceptable for surgery',
          'Quantitative V/Q cannot be performed with Tc-99m DTPA aerosol, since its distribution is flow-dependent; use Xe-133 or MAA perfusion instead',
        ],
        tags: ['pulmonary', 'nuclear medicine', 'lung function', 'pneumonectomy', 'quantitative'],
      },
    },
    {
      id: 'nucs-other-003',
      front: {
        question: 'What is the reappearing liver sign on HIDA scan, and what is a bile leak pattern?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Bile leak pattern', value: 'Activity accumulates outside the biliary tract on delayed images (e.g. right paracolic gutter, pelvis)' },
          { label: 'Reappearing liver sign', value: 'Bile tracks superiorly into the perihepatic space and coats the liver surface, mimicking a re-increase in liver activity after the liver had already cleared into bowel' },
        ],
        findings: [
          'Occurs after surgery or trauma causing bile duct injury',
          'Check the right paracolic gutter and pelvis on delayed HIDA images for leaked activity',
        ],
        tags: ['hepatobiliary', 'HIDA', 'bile leak', 'nuclear medicine', 'post-surgical'],
      },
    },
    {
      id: 'nucs-other-004',
      front: {
        question: 'What are the key differences between I-123 and I-131 MIBG, and when is I-131 MIBG used therapeutically?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['I-123 MIBG', 'I-131 MIBG'],
          rows: [
            { label: 'Properties', values: ['13-hour half-life, 159 keV gamma, cyclotron-produced', '8-day half-life, beta emitter, fission-produced'] },
            { label: 'Use', values: ['Diagnostic imaging (better image quality, lower dose)', 'Therapy (neuroblastoma; also metastatic pheochromocytoma)'] },
          ],
        },
        findings: [
          'Thyroid blocking with Lugol\'s solution/KI applies to both, started 24 to 48 hours before and continued 10 to 14 days after I-131 MIBG therapy',
        ],
        tags: ['neuroendocrine', 'MIBG', 'therapy', 'neuroblastoma', 'nuclear medicine'],
      },
    },
    {
      id: 'nucs-other-005',
      front: {
        question: 'What is the sentinel lymph node biopsy (SLNB) nuclear medicine technique, and what radiotracer is used?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Tracer', value: 'Tc-99m sulfur colloid (or Tc-99m albumin colloid), injected peritumorally' },
          { label: 'Technique', value: 'Lymphoscintigraphy maps the first-draining (sentinel) lymph node basin; an intraoperative gamma probe then identifies the hot node(s)' },
        ],
        findings: [
          'Used for breast cancer and melanoma staging',
          'A negative sentinel node reliably predicts a negative regional nodal basin, avoiding complete axillary dissection',
        ],
        tags: ['nuclear medicine', 'sentinel node', 'breast cancer', 'lymphoscintigraphy', 'SLNB'],
      },
    },
    {
      id: 'nucs-other-006',
      front: {
        question: 'What are the common causes of diffuse pulmonary uptake on Ga-67 scan, and what are causes of diffuse pulmonary uptake on Tc-99m sulfur colloid scan?',
      },
      back: {
        questionType: 'compare',
        comparisonTable: {
          columns: ['Causes of diffuse pulmonary uptake'],
          rows: [
            { label: 'Ga-67', values: [['PCP', 'Sarcoidosis', 'Idiopathic pulmonary fibrosis', 'Lymphangitic carcinomatosis', 'Miliary TB', 'Fungal infection']] },
            { label: 'Tc-99m sulfur colloid ("colloid lung")', values: [['Cirrhosis (most common)', 'COPD with superinfection', 'Langerhans cell histiocytosis', 'High serum aluminum']] },
          ],
        },
        findings: [
          'Ga-67 diffuse lung uptake is always abnormal in adults',
          'Sulfur colloid lung uptake occurs when reticuloendothelial dysfunction or lung injury allows particles to lodge in pulmonary capillaries',
        ],
        tags: ['nuclear medicine', 'gallium', 'sulfur colloid', 'pulmonary', 'sarcoidosis'],
      },
    },
    {
      id: 'nucs-other-007',
      front: {
        question: 'What are the key properties and clinical indications for Ga-68 DOTATATE PET/CT?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Ga-68 DOTATATE PET/CT', value: 'PET-based somatostatin receptor imaging, using a somatostatin analog (targeting sstr2) labeled with Ga-68' },
          { label: 'Indications', value: ['Staging/restaging of well-differentiated neuroendocrine tumors (carcinoid, pancreatic NET)', 'Paraganglioma, pheochromocytoma'] },
        ],
        findings: [
          'Far superior sensitivity and spatial resolution compared to In-111 Octreoscan',
          'Now the gold standard for NET staging and for assessing eligibility for Lu-177 DOTATATE peptide receptor radionuclide therapy (PRRT)',
        ],
        radiopaediaUrl: 'https://radiopaedia.org/articles/gallium-68-dotatate',
        tags: ['PET', 'neuroendocrine', 'DOTATATE', 'nuclear medicine', 'carcinoid'],
      },
    },
    {
      id: 'nucs-other-008',
      front: {
        question: 'What is thyroid stunning, and how does it affect I-131 therapy planning for thyroid cancer?',
      },
      back: {
        questionType: 'define',
        parts: [
          { label: 'Thyroid stunning', value: 'A diagnostic I-131 (or I-123) dose temporarily reduces iodine uptake in remaining thyroid tissue and metastases, lowering uptake of the subsequent therapeutic I-131 dose' },
          { label: 'Effect on I-131 therapy planning', value: 'Minimize by using I-123 for the pre-therapy scan (lower stunning effect), or by proceeding directly to therapy without a pre-therapy scan in low-risk patients' },
        ],
        findings: [
          'Goal TSH > 30 mIU/mL maximizes therapeutic uptake',
        ],
        tags: ['thyroid', 'nuclear medicine', 'I-131', 'therapy', 'stunning'],
      },
    },
  ]},
]