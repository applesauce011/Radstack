// ============================================================
// RadStack — Breast Radiology Deck
// ============================================================
// Naming convention: breast-[section]-[###]
// ============================================================

export const breastSubsections = [
  { id: 'breast-anatomy',        label: 'Anatomy & Technique',      cards: [
    {
      id: 'breast-anatomy-001',
      front: {
        question: 'What are the three anatomical zones of the breast on ultrasound, and what does each contain?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'Subcutaneous (premammary) zone', clarifier: 'skin, dermis, subcutaneous fat, superficial Cooper ligaments' },
            { label: 'Mammary zone', clarifier: 'ducts, TDLUs, fat, fibrous tissue, Cooper ligaments; the main functional compartment' },
            { label: 'Retromammary zone', clarifier: 'lies just superficial to the pectoralis muscle, contains mostly fat' },
          ],
          findings: [
            'Most breast pathology arises in the mammary zone, which contains the TDLUs and ducts.',
          ],
          pearl: 'Parenchymal fat is uniquely hypoechoic on ultrasound, unlike fat elsewhere in the body.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-anatomy',
          tags: ['ultrasound', 'anatomy', 'breast', 'TDLU'],
        },
    },
    {
      id: 'breast-anatomy-002',
      front: {
        question: 'What is the terminal ductal lobular unit (TDLU) and why is it clinically important?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'TDLU', value: 'The functional unit of the breast, comprising the terminal duct and its associated lobule.' },
          { label: 'Clinical importance', value: 'Most breast cancers, both ductal and lobular carcinoma, originate here.' },
          ],
          findings: [
            'The TDLU consists of a terminal ductule and the surrounding lobule of acini where milk is produced; understanding its anatomy underpins breast pathology.',
          ],
          pearl: 'The upper outer quadrant has the highest density of TDLUs, making it the most common location for breast cancer.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/terminal-ductal-lobular-unit',
          tags: ['anatomy', 'breast', 'TDLU', 'cancer'],
        },
    },
    {
      id: 'breast-anatomy-003',
      front: {
        question: 'What is the "posterior nipple line" and how is it used to assess mammographic adequacy?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Posterior nipple line', value: 'A line drawn from the nipple to the pectoralis muscle on the MLO, or to the film edge on the CC.' },
          { label: 'Use in assessing adequacy', value: 'The two views must be within 1 cm of each other for a technically adequate mammogram.' },
          ],
          findings: [
            'On the MLO, the posterior nipple line extends from the nipple perpendicular to the pectoralis muscle; on the CC, it extends from the nipple to the posterior film edge, ensuring comparable posterior tissue is included in both views.',
          ],
          pearl: 'On the MLO, the pectoralis muscle must be visible at least to the level of the nipple and should be convex anteriorly (relaxed).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/posterior-nipple-line',
          tags: ['mammography', 'technique', 'breast', 'quality'],
        },
    },
    {
      id: 'breast-anatomy-004',
      front: {
        question: 'What standard views are obtained on a screening mammogram, and which contains the most breast tissue?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Standard views', value: 'Craniocaudal (CC) and mediolateral oblique (MLO).' },
          { label: 'View with the most breast tissue', value: 'MLO.' },
          ],
          findings: [
            'The CC is a transaxial projection, and the MLO is angled 45 to 60 degrees paralleling the pectoralis muscle. The MLO captures the most breast tissue, including the axillary tail, though the superior-medial breast may be excluded; the CC complements this by imaging the medial breast.',
          ],
          pearl: 'The superior-medial breast (excluded on the MLO) and inferior posterior breast (excluded on the CC) are the two "danger zones" most commonly missed.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/mammography-views',
          tags: ['mammography', 'technique', 'breast', 'screening'],
        },
    },
    {
      id: 'breast-anatomy-005',
      front: {
        question: 'When is a lateral mammographic view (LM vs ML) preferred, and what is the "muffins rise, lead sinks" rule?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'When a true lateral view is preferred', value: 'To triangulate a finding seen on only one view, the MLO.' },
          { label: '"Muffins rise, lead sinks" rule', value: 'Medial lesions rise on a true lateral view; lateral lesions fall (sink).' },
          ],
          findings: [
            'If a lesion is seen only on the MLO and not the CC, a true lateral (ML) view is obtained; the lesion\'s movement relative to the MLO position indicates its location, since medial lesions are superior on the CC and rise on the true lateral, while lateral lesions are inferior and fall. For a one-view CC finding, rolled CC views are used instead.',
          ],
          pearl: 'The ML is preferred over the LM because about 70% of breast cancers are lateral, placing the lesion closer to the lateral detector.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lateral-view-mammography',
          tags: ['mammography', 'technique', 'breast', 'localization'],
        },
    },
    {
      id: 'breast-anatomy-006',
      front: {
        question: 'What special mammographic view is used to confirm suspected dermal calcifications, and how does it work?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Tangential view', value: 'A BB marker is placed over the calcifications, and the image is obtained with the BB in profile.' },
          { label: 'How it confirms location', value: 'Dermal calcifications are seen within the dermis on this view.' },
          ],
          findings: [
            'Dermal calcifications project over the breast on standard views and can mimic parenchymal grouped calcifications. Tomosynthesis can also identify dermal calcifications by demonstrating their superficial location.',
          ],
          pearl: 'Dermal calcifications show the "tattoo sign," maintaining the same position on both CC and MLO views, and favor skin folds, the axilla, and the cleavage, areas with high sweat gland density.',
          tags: ['mammography', 'technique', 'breast', 'calcifications'],
        },
    },
    {
      id: 'breast-anatomy-007',
      front: {
        question: 'What is a "rolled CC view" and for what purpose is it performed?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Rolled CC view', value: 'A CC view obtained with the breast rolled medially or laterally.' },
          { label: 'Purpose', value: 'To localize a lesion seen only on the CC view to the superior versus inferior breast.' },
          ],
          findings: [
            'When a finding is seen on the CC but not the MLO, rolled views help determine if the lesion is in the superior or inferior breast by observing how it moves. If the breast is rolled medially (RCCM), a superior lesion moves medially, and an inferior lesion moves laterally.',
          ],
          pearl: 'Superior tumors move in the direction of the roll; inferior tumors move opposite.',
          tags: ['mammography', 'technique', 'breast', 'localization'],
        },
    },
    {
      id: 'breast-anatomy-008',
      front: {
        question: 'What mammographic view is used when magnification views are obtained for calcifications, and why is no grid used?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Views used', value: 'CC and ML (true lateral).' },
          { label: 'Why no grid is used', value: 'The air-gap technique achieves scatter reduction instead.' },
          ],
          findings: [
            'Magnification mammography uses a small focal spot (0.1 mm) and the air-gap technique, which replaces the grid for scatter reduction. Standard mammograms always use a grid; magnification views do not.',
          ],
          pearl: 'The true lateral is used instead of the MLO because the 90-degree view is needed to detect milk of calcium layering into a "tea-cup" crescent shape.',
          tags: ['mammography', 'technique', 'breast', 'calcifications'],
        },
    },
    {
      id: 'breast-anatomy-009',
      front: {
        question: 'What is digital breast tomosynthesis (DBT) and what are its key advantages over standard 2D mammography?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'DBT', value: 'Acquires multiple low-dose images at different angles, reconstructed into quasi-3D slices that reduce overlapping tissue.' },
          { label: 'Key advantages', value: [
              'Decreases recall rate',
              'Increases cancer detection rate',
            ] },
          ],
          findings: [
            'Tomosynthesis reduces the problem of overlapping dense fibroglandular tissue that can obscure or mimic lesions on standard 2D mammography. It is particularly beneficial for detecting masses and architectural distortion and may reduce the need for additional spot compression views.',
          ],
          pearl: 'Architectural distortion can actually be less apparent on spot compression magnification views, since tomosynthesis is better suited for detecting it.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/digital-breast-tomosynthesis',
          tags: ['mammography', 'breast', 'tomosynthesis', 'technique'],
        },
    },
    {
      id: 'breast-anatomy-010',
      front: {
        question: 'What is the axillary node level classification and where do Rotter nodes fall?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Level I', value: 'Lateral to the pectoralis minor.' },
          { label: 'Level II', value: 'Deep (posterior) to the pectoralis minor.' },
          { label: 'Level III', value: 'Medial to, or above, the pectoralis minor.' },
          { label: 'Rotter nodes', value: 'Between the pectoralis major and minor; classified as Level II.' },
          ],
          findings: [
            'Axillary nodal levels are defined by their relationship to the pectoralis minor muscle; lymphatic drainage typically progresses stepwise from Level I to II to III to the thorax. For staging purposes, Levels I and II are treated similarly, and Level III and supraclavicular nodes are treated similarly.',
          ],
          pearl: 'Axillary node status is the single most important prognostic factor in breast cancer.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/axillary-lymph-nodes-1',
          tags: ['anatomy', 'breast', 'lymph nodes', 'staging'],
        },
    },
    {
      id: 'breast-anatomy-011',
      front: {
        question: 'What percentage of breast lymphatic drainage goes to the axilla versus the internal mammary nodes?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'To the axilla', value: 'Approximately 97%.' },
          { label: 'To the internal mammary nodes', value: 'Approximately 3%.' },
          ],
          findings: [
            'The overwhelming majority of breast lymphatic drainage flows to the axillary nodes, making axillary dissection and sentinel node biopsy the primary staging method. Internal mammary node metastases are uncommon and tend to occur with medially located tumors.',
          ],
          pearl: 'If internal mammary nodes can be seen on ultrasound, they are abnormal.',
          tags: ['anatomy', 'breast', 'lymph nodes', 'staging'],
        },
    },
    {
      id: 'breast-anatomy-012',
      front: {
        question: 'What are the standard breast MRI sequences, and what is the optimal timing for breast MRI in premenopausal women?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Standard sequences', value: 'T2-weighted, and pre- and post-contrast fat-saturated T1 dynamic sequences.' },
          { label: 'Optimal timing in premenopausal women', value: 'Days 7-14 of the menstrual cycle (follicular phase).' },
          ],
          findings: [
            'The primary sequence is dynamic fat-saturated post-contrast T1, enabling kinetic analysis; T2 helps identify benign features such as cysts or fibroadenoma. Fat saturation is critical because the breast is predominantly fat. Background parenchymal enhancement (BPE) is highest in the luteal phase (days 14-28), so scanning in the follicular phase minimizes background noise.',
          ],
          pearl: 'Tamoxifen decreases background parenchymal enhancement, and BPE peaks are typically posterior and upper outer quadrant.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-mri',
          tags: ['MRI', 'breast', 'technique', 'screening'],
        },
    },
  ]},

  { id: 'breast-birads',         label: 'BI-RADS & Reporting',      cards: [
    {
      id: 'breast-birads-001',
      front: {
        question: 'What are the BI-RADS assessment categories 0–6 and their associated malignancy risk?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: '0: Incomplete', clarifier: 'additional workup needed; never a final assessment on diagnostic mammography' },
            { label: '1: Negative', clarifier: '0% malignancy' },
            { label: '2: Benign', clarifier: '0% malignancy' },
            { label: '3: Probably benign', clarifier: '<2% malignancy; 6-month short-interval follow-up' },
            { label: '4: Suspicious', clarifier: '2-95% malignancy; tissue sampling required' },
            { label: '5: Highly suggestive of malignancy', clarifier: '>95% malignancy; tissue sampling required' },
            { label: '6: Known biopsy-proven malignancy', clarifier: '' },
          ],
          findings: [
            'BI-RADS 0 is for screening mammography requiring additional workup; it is never appropriate as a final assessment for diagnostic mammography. BI-RADS 4 and 5 require tissue sampling. BI-RADS 5 means a benign biopsy result would be "discordant" and prompt surgical excision.',
          ],
          pearl: 'You can never give BI-RADS 4 or 5 on a screening exam; those require a completed diagnostic workup first.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/bi-rads',
          tags: ['breast', 'BI-RADS', 'mammography', 'classification'],
        },
    },
    {
      id: 'breast-birads-002',
      front: {
        question: 'What are the three specific mammographic findings that support a BI-RADS 3 (probably benign) designation after complete diagnostic workup?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'Circumscribed solid mass with benign features', clarifier: 'oval, circumscribed on mammography, meets benign US criteria' },
            { label: 'Focal asymmetry with no ultrasound correlate', clarifier: 'on a baseline exam only' },
            { label: 'Grouped punctate round calcifications', clarifier: 'on a baseline exam only' },
          ],
          findings: [
            'All three must be assessed on a diagnostic, not screening, study. For a solid mass to be BI-RADS 3, it must be oval, circumscribed, and meet ultrasound criteria (wider-than-tall, circumscribed, not highly hypoechoic, no malignant features). BI-RADS 3 is generally reserved for baseline exams.',
          ],
          pearl: 'A developing asymmetry or any architectural distortion can never be called BI-RADS 3.',
          tags: ['breast', 'BI-RADS', 'mammography', 'classification'],
        },
    },
    {
      id: 'breast-birads-003',
      front: {
        question: 'Using the BI-RADS mammographic lexicon, what terms are used to describe mass shape, margin, and density?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Shape', value: [
              'Round',
              'Oval',
              'Irregular',
            ] },
          { label: 'Margin', value: [
              'Circumscribed',
              'Obscured',
              'Microlobulated',
              'Indistinct',
              'Spiculated',
            ] },
          { label: 'Density', value: [
              'Fat-containing',
              'Low',
              'Equal',
              'High',
            ] },
          ],
          findings: [
            'Margin is the most important feature for distinguishing benign from malignant masses; the mnemonic is COMIS. A circumscribed margin (at least 75% sharply defined) is reassuring, while spiculated margins are malignant until proven otherwise. Fat-containing circumscribed masses are always benign (BI-RADS 2). Most breast cancers are equal or high density.',
          ],
          pearl: 'Of all mammographic mass descriptors, margin is the single most reliable predictor of benign versus malignant.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-mass',
          tags: ['breast', 'BI-RADS', 'mammography', 'lexicon'],
        },
    },
    {
      id: 'breast-birads-004',
      front: {
        question: 'What terms does the BI-RADS ultrasound lexicon use to describe a mass that are unique compared to the mammographic lexicon?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'Orientation', clarifier: 'parallel (wider than tall, benign) vs not-parallel (taller than wide, suspicious)' },
            { label: 'Echo pattern', clarifier: 'anechoic, hypoechoic, isoechoic, hyperechoic, or complex' },
            { label: 'Posterior features', clarifier: 'enhancement, shadowing, or none' },
          ],
          findings: [
            'Echo patterns range from anechoic (cyst) to hyperechoic (lipoma, fat necrosis). Posterior enhancement is associated with fluid-containing or high cellular density lesions. Ultrasound margin terms (circumscribed, indistinct, angular, microlobulated, spiculated) parallel the mammographic lexicon and are not unique to ultrasound.',
          ],
          pearl: 'An "anti-parallel" mass with posterior shadowing and an echogenic halo is the classic ultrasound appearance of invasive ductal carcinoma.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-echotexture-bi-rads-categories-1',
          tags: ['breast', 'BI-RADS', 'ultrasound', 'lexicon'],
        },
    },
    {
      id: 'breast-birads-005',
      front: {
        question: 'How are the four fibroglandular density categories described in a mammographic report, and why does density matter?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'A', value: 'Almost entirely fatty.' },
          { label: 'B', value: 'Scattered fibroglandular densities.' },
          { label: 'C', value: 'Heterogeneously dense (may obscure masses).' },
          { label: 'D', value: 'Extremely dense (lowers sensitivity).' },
          { label: 'Why density matters', value: 'Dense tissue both masks cancers and is an independent risk factor; extremely dense breasts carry 5x the relative risk of breast cancer compared to fatty breasts.' },
          ],
          findings: [
            'Fibroglandular density must be reported in every mammography report. Bilateral interval increase in density is usually benign (hormonal effect, edema, pregnancy or lactation); a unilateral increase raises concern for lymphatic obstruction and possible malignancy.',
          ],
          pearl: 'A unilateral increase in breast density is a red flag for malignancy via lymphatic obstruction, while a bilateral increase is usually benign.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-composition',
          tags: ['breast', 'BI-RADS', 'mammography', 'density'],
        },
    },
    {
      id: 'breast-birads-006',
      front: {
        question: 'What are the BI-RADS MRI lexicon terms for mass margins, and which margin type is most predictive of malignancy?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'MRI margin terms', value: [
              'Circumscribed',
              'Irregular',
              'Spiculated',
            ] },
          { label: 'Most predictive of malignancy', value: 'Spiculated margin, with an 84-95% malignancy rate.' },
          ],
          findings: [
            'Unlike the mammographic lexicon, which uses "irregular" only for shape, the MRI lexicon uses "irregular" for both shape and margin. Evaluation of mass margins is the single MRI feature most predictive of malignancy.',
          ],
          pearl: '"Smooth" and "lobulated" are no longer MRI lexicon margin terms; expect them as distractors.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-imaging-reporting-and-data-system-bi-rads',
          tags: ['breast', 'BI-RADS', 'MRI', 'lexicon'],
        },
    },
    {
      id: 'breast-birads-007',
      front: {
        question: 'What are the MRI enhancement kinetic curve types, and which is most suspicious for malignancy?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Type I: persistent', value: 'Progressive increase in enhancement over time.' },
          { label: 'Type II: plateau', value: 'Enhancement levels off, varying within 10%.' },
          { label: 'Type III: washout', value: 'Greater than 10% decrease in signal in the delayed phase; the most suspicious pattern.' },
          ],
          findings: [
            'Enhancement kinetics are assessed in the early phase (first 2 minutes: slow, medium, or rapid) and the delayed phase. Type I is usually benign (PPV for malignancy is low, though about 9% of malignancies still show Type I). Type II has a PPV of 64-77% for malignancy, and Type III has a PPV of 87-92%.',
          ],
          pearl: 'Morphology always overrides kinetics: a spiculated mass with Type I kinetics is still suspicious and requires biopsy.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-mri-enhancement-curves',
          tags: ['breast', 'BI-RADS', 'MRI', 'kinetics'],
        },
    },
    {
      id: 'breast-birads-008',
      front: {
        question: 'What is non-mass enhancement (NME) on breast MRI, and which distribution patterns are most suspicious for DCIS?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Non-mass enhancement (NME)', value: 'Enhancement on breast MRI that is neither a mass nor a focus.' },
          { label: 'Patterns most suspicious for DCIS', value: 'Segmental and linear distributions with clumped internal enhancement.' },
          ],
          findings: [
            'NME distributions range from most to least suspicious: segmental (triangular, pointing toward the nipple), linear, regional, multiple regions, focal, and diffuse. Clumped internal enhancement (a cobblestone pattern) is the internal morphology most associated with DCIS, seen in 51% of DCIS cases, and segmental is the most common NME distribution in DCIS, seen in 42% of cases.',
          ],
          pearl: '"Reticular" and "dendritic" have been removed from the MRI lexicon and appear only as distractors.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/non-mass-enhancement-breast-mri',
          tags: ['breast', 'BI-RADS', 'MRI', 'DCIS', 'NME'],
        },
    },
    {
      id: 'breast-birads-009',
      front: {
        question: 'What does background parenchymal enhancement (BPE) mean on breast MRI, and how is it classified?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Background parenchymal enhancement (BPE)', value: 'Normal enhancement of breast parenchyma on contrast-enhanced MRI, assessed on the first post-contrast sequence.' },
          { label: 'Classification', value: [
              'None',
              'Minimal',
              'Mild',
              'Moderate',
              'Marked',
            ] },
          ],
          findings: [
            'BPE is an expected finding reflecting normal glandular tissue enhancement and is most prominent in the posterior upper outer quadrant during the luteal phase (days 14-28). High BPE can mimic or obscure pathological enhancement, so it is minimized by scanning in the follicular phase and is also reduced by tamoxifen therapy.',
          ],
          pearl: 'Tamoxifen decreases BPE acutely but can cause a rebound increase with longer use.',
          tags: ['breast', 'BI-RADS', 'MRI', 'BPE'],
        },
    },
    {
      id: 'breast-birads-010',
      front: {
        question: 'What is the definition and classification of a BI-RADS MRI "focus," and when can one be classified as BI-RADS 3?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Focus', value: 'A dot of enhancement under 5 mm without mass effect or a pre-contrast correlate, too small to characterize margins or internal enhancement.' },
          { label: 'When BI-RADS 3 is acceptable', value: 'A solitary, conspicuous focus with persistent (Type I) kinetics on a baseline exam.' },
          ],
          findings: [
            'Multiple bilateral foci are generally considered benign background parenchymal enhancement and classified as BI-RADS 2. If a focus shows any suspicious features, it should be described as a mass, regardless of its size, and worked up accordingly.',
          ],
          pearl: 'Any focus with suspicious features gets called a mass, even under 5 mm, which routes it to biopsy rather than BI-RADS 3.',
          tags: ['breast', 'BI-RADS', 'MRI', 'classification'],
        },
    },
    {
      id: 'breast-birads-011',
      front: {
        question: 'What is a "developing asymmetry" and what is its risk of malignancy at screening vs. diagnostic mammography?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Developing asymmetry', value: 'A focal asymmetry that is new or increasing in size.' },
          { label: 'Risk of malignancy at screening mammography', value: '~12.8%.' },
          { label: 'Risk of malignancy at diagnostic mammography', value: '~26.7%.' },
          ],
          findings: [
            'Workup involves spot compression views to confirm it is a true lesion and not a summation artifact, followed by targeted ultrasound. If confirmed and there is no sonographic correlate, stereotactic biopsy is still required because the risk exceeds 2%; MRI does not replace biopsy for a developing asymmetry.',
          ],
          pearl: 'A developing asymmetry is never classified as BI-RADS 3.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/asymmetry-mammography',
          tags: ['breast', 'mammography', 'asymmetry', 'malignancy'],
        },
    },
    {
      id: 'breast-birads-012',
      front: {
        question: 'What are the four types of mammographic asymmetry recognized in the BI-RADS lexicon and how do they differ?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'Asymmetry', clarifier: 'seen in one projection only, often overlapping tissue' },
            { label: 'Global asymmetry', clarifier: 'more than one quadrant, seen in two views; usually a normal variant' },
            { label: 'Focal asymmetry', clarifier: 'less than one quadrant, seen in two views, with concave borders and no mass' },
            { label: 'Developing asymmetry', clarifier: 'a new or growing focal asymmetry; the most concerning subtype' },
          ],
          findings: [
            'Developing asymmetry requires full workup regardless of appearance and is always BI-RADS 4 at minimum, requiring biopsy once confirmed as a true lesion. A focal asymmetry with no ultrasound correlate can be BI-RADS 3 on a baseline exam.',
          ],
          pearl: 'The core distinction is one view (asymmetry) versus two views with concave borders and no mass (focal asymmetry).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-asymmetry',
          tags: ['breast', 'BI-RADS', 'mammography', 'asymmetry'],
        },
    },
    {
      id: 'breast-birads-013',
      front: {
        question: 'Under what conditions can a biopsy result be considered "concordant" vs "discordant," and what action follows a discordant result?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Concordant', value: 'The pathology result makes sense with the imaging findings and BI-RADS category.' },
          { label: 'Discordant', value: 'A benign biopsy result in a BI-RADS 5 lesion, or pathology that does not explain the imaging.' },
          { label: 'Action following a discordant result', value: 'Surgical excision.' },
          ],
          findings: [
            'Radiologic-pathologic concordance is assessed after every image-guided biopsy. A BI-RADS 4 lesion with fibrocystic change on biopsy is concordant, since a benign result is acceptable there; a BI-RADS 5 lesion with a benign biopsy result is discordant because the imaging strongly suggested malignancy and the biopsy may have missed it.',
          ],
          pearl: 'MQSA requires an annual audit correlating biopsy results with BI-RADS assessments.',
          tags: ['breast', 'BI-RADS', 'biopsy', 'concordance'],
        },
    },
  ]},

  { id: 'breast-benign',         label: 'Benign Masses',            cards: [
    {
      id: 'breast-benign-001',
      front: {
        question: 'What are the classic imaging features of a simple cyst on ultrasound, and what is the appropriate BI-RADS assessment?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Classic features', value: [
              'Anechoic',
              'Round or oval',
              'Imperceptibly thin wall',
              'Posterior acoustic enhancement',
              'Circumscribed margins',
            ] },
          { label: 'BI-RADS assessment', value: '2 (benign), when all criteria are met.' },
          ],
          findings: [
            'Simple cysts are common, especially in perimenopausal women, and are associated with fibrocystic change. Aspiration is indicated only for pain or patient anxiety, not for size alone. Cysts recur about 70% of the time after aspiration, reduced to 15% if air is injected after aspiration.',
          ],
          pearl: 'A non-bloody aspirate can be discarded with no cytology needed; a bloody aspirate or residual mass requires cytology and clip placement.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/simple-breast-cyst',
          tags: ['breast', 'ultrasound', 'cyst', 'benign'],
        },
    },
    {
      id: 'breast-benign-002',
      front: {
        question: 'What is a complicated breast cyst and how does its management differ from a simple cyst?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Complicated cyst', value: 'A cyst with low-level internal echoes or layering debris, but otherwise meeting cyst criteria; carries <2% risk of malignancy.' },
          { label: 'Management if solitary', value: 'BI-RADS 3 (follow-up) on a baseline exam.' },
          { label: 'Management if multiple and bilateral', value: 'BI-RADS 2 (benign).' },
          ],
          findings: [
            'Complicated cysts may contain proteinaceous material, hemorrhage, or debris. If a complicated cyst cannot be reliably differentiated from a solid mass, aspiration or core biopsy is performed.',
          ],
          pearl: 'If the complicated cyst disappears on aspiration and the fluid is non-bloody, it is benign and no cytology is needed.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/complicated-breast-cyst',
          tags: ['breast', 'ultrasound', 'cyst', 'benign'],
        },
    },
    {
      id: 'breast-benign-003',
      front: {
        question: 'What is a complex cystic and solid breast mass on ultrasound, and what is its risk of malignancy?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Complex cystic and solid mass', value: 'A cyst with any solid feature: thick walls or septations, a solid nodule, or an internal mass.' },
          { label: 'Risk of malignancy', value: 'BI-RADS 4; approximately 36% are malignant on biopsy.' },
          ],
          findings: [
            'Malignancies in this category include DCIS, encapsulated papillary carcinoma, high-grade phyllodes, and invasive carcinoma with central necrosis (common in triple-negative breast cancer). Benign causes include papilloma, hematoma, abscess, fat necrosis, galactocele, and a cyst with debris. Biopsy should target the solid component.',
          ],
          pearl: 'Triple-negative breast cancer classically presents as a circumscribed complex cystic and solid mass; circumscribed margins should not provide false reassurance here.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/complex-cystic-and-solid-breast-mass',
          tags: ['breast', 'ultrasound', 'cyst', 'malignancy'],
        },
    },
    {
      id: 'breast-benign-004',
      front: {
        question: 'What are the classic imaging features of a fibroadenoma on ultrasound and mammography, and what MRI feature is highly specific for fibroadenoma?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Ultrasound', value: 'Oval, parallel, circumscribed, homogeneously hypoechoic.' },
          { label: 'Mammography', value: 'Oval, circumscribed, equal density.' },
          { label: 'Highly specific MRI feature', value: 'T2 bright with dark internal septations, giving over 95% PPV for fibroadenoma.' },
          ],
          findings: [
            'Fibroadenoma is the most common palpable breast mass in women under 35 and presents as a firm, mobile mass. Myxoid fibroadenomas are T2 hyperintense with progressive (Type I) enhancement. Hyalinizing fibroadenomas in older women show "popcorn" calcifications on mammography and may not enhance on MRI; a hyalinizing fibroadenoma with popcorn calcifications is definitively benign (BI-RADS 2).',
          ],
          pearl: 'Mucinous carcinoma is also T2 bright on MRI, so T2 brightness alone should not be mistaken for the fibroadenoma-specific dark-septation sign.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/fibroadenoma-of-the-breast',
          tags: ['breast', 'ultrasound', 'MRI', 'fibroadenoma', 'benign'],
        },
    },
    {
      id: 'breast-benign-005',
      front: {
        question: 'How do you differentiate a phyllodes tumor from a fibroadenoma on imaging?',
      },
      back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Fibroadenoma', 'Phyllodes tumor'],
          rows: [
            { label: 'Typical age', values: ['20s-30s', '40s-50s (about 10 years older)'] },
            { label: 'Growth', values: ['Slow', 'Rapid'] },
            { label: 'Echotexture', values: ['Homogeneous', 'Heterogeneous, possible cystic spaces'] },
            { label: 'Size', values: ['Usually smaller', 'Typically larger (>3 cm)'] },
          ],
          },
          findings: [
            'Both appear as circumscribed oval masses, and imaging cannot reliably distinguish them. About 25% of phyllodes tumors are malignant and metastasize hematogenously (lung, bone); sentinel node biopsy is not performed since lymphatic metastases are rare.',
          ],
          pearl: 'Imaging cannot distinguish benign from malignant phyllodes, so all phyllodes tumors require wide margin excision (>2 cm).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/phyllodes-tumour-1',
          tags: ['breast', 'ultrasound', 'phyllodes', 'fibroadenoma'],
        },
    },
    {
      id: 'breast-benign-006',
      front: {
        question: 'What is the classic mammographic appearance of a hamartoma (fibroadenolipoma), and why is it called "breast within a breast"?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Mammographic appearance', value: 'An oval mass with mixed fat and soft-tissue (fibroglandular) density, surrounded by a thin pseudocapsule.' },
          { label: 'Why "breast within a breast"', value: 'Because it contains the same elements (fat, glandular tissue, fibrous tissue) as normal breast tissue, just demarcated by a pseudocapsule.' },
          ],
          findings: [
            'The pseudocapsule appears as a thin radiopaque line separating internal fat from adjacent breast fat. On ultrasound it appears as a heterogeneous oval mass with a thin echogenic pseudocapsule and can be difficult to see since it blends into the background.',
          ],
          pearl: 'Breast cancer can rarely arise within a hamartoma, so any suspicious mass or calcifications within one should still be worked up.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-hamartoma',
          tags: ['breast', 'mammography', 'hamartoma', 'benign', 'fat-containing'],
        },
    },
    {
      id: 'breast-benign-007',
      front: {
        question: 'What is a galactocele, what is its pathognomonic mammographic feature, and in what clinical setting does it occur?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Galactocele', value: 'A cystic collection of inspissated milk, usually forming at cessation of lactation, classically in a subareolar location.' },
          { label: 'Pathognomonic feature', value: 'A fat-fluid level on mammography.' },
          { label: 'Clinical setting', value: 'A lactating or recently post-lactation woman.' },
          ],
          findings: [
            'Without a fat-fluid level, mammographic appearance is variable (mixed density or fat density); ultrasound appearance also varies depending on fat content. If fat density is confirmed on mammography, no further workup is needed even if the mass is palpable.',
          ],
          pearl: 'Aspirated fluid from a galactocele is characteristically milky.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/galactocele',
          tags: ['breast', 'mammography', 'galactocele', 'benign', 'fat-containing'],
        },
    },
    {
      id: 'breast-benign-008',
      front: {
        question: 'What are the five classic fat-containing breast masses, and which two are considered "pure fat" (radiolucent without soft tissue)?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Five fat-containing masses', value: [
              'Oil cyst / fat necrosis',
              'Hamartoma',
              'Galactocele',
              'Intramammary lymph node',
              'Lipoma',
            ] },
          { label: 'Pure fat density (radiolucent, no soft tissue)', value: [
              'Oil cyst',
              'Lipoma',
            ] },
          ],
          findings: [
            'All five fat-containing circumscribed masses are benign (BI-RADS 2). Oil cysts are lucent with possible peripheral "eggshell" calcification, while lipomas are radiolucent without calcification. Hamartomas contain mixed fat and soft tissue, galactoceles contain milk, and lymph nodes have a fatty hilum.',
          ],
          pearl: 'An enlarging lipoma warrants biopsy despite the generally benign category.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/fat-necrosis-of-the-breast',
          tags: ['breast', 'mammography', 'fat-containing', 'benign'],
        },
    },
    {
      id: 'breast-benign-009',
      front: {
        question: 'What is the mammographic and ultrasound appearance of an intramammary lymph node, and where are they most commonly located?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Mammography', value: 'A reniform mass with a central fatty hilum (lucent notch).' },
          { label: 'Ultrasound', value: 'A hypoechoic cortex with a central echogenic hilum and hilar vascularity.' },
          { label: 'Most common location', value: 'Upper outer quadrant.' },
          ],
          findings: [
            'Intramammary lymph nodes are normal structures, and the fatty hilum is the key diagnostic feature. On color Doppler, vessels course into the hilum. If the hilum is not visible, a full workup including spot compression and ultrasound is warranted.',
          ],
          pearl: 'On MRI, a reniform shape with an adjacent vessel and Type III (washout) kinetics is still a benign intramammary lymph node and should not be biopsied despite the suspicious-looking kinetics.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/intramammary-lymph-node',
          tags: ['breast', 'mammography', 'ultrasound', 'lymph node', 'benign'],
        },
    },
    {
      id: 'breast-benign-010',
      front: {
        question: 'What is pseudoangiomatous stromal hyperplasia (PASH), what are its imaging features, and how is it managed?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'PASH', value: 'A benign myofibroblastic proliferation with no malignant potential.' },
          { label: 'Imaging features', value: 'An oval or round, non-calcified mass with circumscribed or indistinct margins, typically 4-6 cm.' },
          { label: 'Management', value: 'Annual follow-up imaging (hormone-related, no excision required).' },
          ],
          findings: [
            'PASH is most common between ages 18-50. MRI shows high T2 slit-like spaces and Type I enhancement; the T2 slit-like spaces favor PASH over cancer. Growth and recurrence after excision are not uncommon, but it remains benign.',
          ],
          pearl: 'PASH is a benign entity despite its alarming-sounding name.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pseudoangiomatous-stromal-hyperplasia',
          tags: ['breast', 'PASH', 'benign', 'MRI', 'ultrasound'],
        },
    },
    {
      id: 'breast-benign-011',
      front: {
        question: 'What is a solitary intraductal papilloma, what is its classic presentation, and what is its mammographic appearance?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Solitary intraductal papilloma', value: 'A benign intraductal tumor in the subareolar region, within 1 cm of the nipple.' },
          { label: 'Classic presentation', value: 'Bloody or serosanguineous nipple discharge from a single duct.' },
          { label: 'Mammographic appearance', value: 'Often normal.' },
          ],
          findings: [
            'Solitary papillomas are the most common cause of pathologic (bloody, serous, or serosanguineous) nipple discharge and the most common intraductal mass lesion, occurring in women aged 30-50 in the large retroareolar ducts. On ultrasound, a papilloma appears as a hypoechoic mass within a dilated duct, and galactography shows a solitary filling defect.',
          ],
          pearl: 'After biopsy, excision is recommended given a roughly 5% malignant risk and upgrade rate; the five classic high-risk lesions requiring excision are radial scar, ADH, ALH, LCIS, and papilloma.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/intraductal-papilloma-of-breast',
          tags: ['breast', 'ultrasound', 'papilloma', 'nipple discharge'],
        },
    },
    {
      id: 'breast-benign-012',
      front: {
        question: 'What is the difference between solitary and multiple intraductal papillomas in terms of location, presentation, and malignant risk?',
      },
      back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Solitary papilloma', 'Multiple papillomas'],
          rows: [
            { label: 'Location', values: ['Central / subareolar', 'Peripheral'] },
            { label: 'Laterality', values: ['Unilateral', 'Often bilateral'] },
            { label: 'Presentation', values: ['Commonly causes bloody discharge', 'Rarely causes discharge'] },
            { label: 'Malignant risk', values: ['Moderate', 'Higher'] },
          ],
          },
          findings: [
            'Multiple papillomas tend to occur in younger patients and are distributed peripherally in the terminal duct system. Both solitary and multiple papillomas require excision after core biopsy.',
          ],
          pearl: '"Papillomatosis" (microscopic intraductal hyperplasia, a pathology-only diagnosis) should not be confused with multiple papillomas.',
          tags: ['breast', 'papilloma', 'nipple discharge', 'benign'],
        },
    },
    {
      id: 'breast-benign-013',
      front: {
        question: 'What are clustered microcysts on breast ultrasound, and how should they be classified?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Clustered microcysts', value: 'A cluster of several adjacent 2-5 mm cystic spaces with thin (<0.5 mm) septae and no solid component or internal vascularity.' },
          { label: 'Classification', value: 'BI-RADS 3.' },
          ],
          findings: [
            'Clustered microcysts result from apocrine metaplasia or fibrocystic change and may evolve into simple cysts over time. If any solid component or vascularity is present, BI-RADS 4 is appropriate instead.',
          ],
          pearl: 'The absence of a solid component or vascularity is what permits the BI-RADS 3 designation here.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/clustered-microcysts-breast',
          tags: ['breast', 'ultrasound', 'cyst', 'BI-RADS'],
        },
    },
    {
      id: 'breast-benign-014',
      front: {
        question: 'When can multiple bilateral circumscribed breast masses be safely classified as BI-RADS 2 on screening mammography?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Criteria for BI-RADS 2', value: [
              'At least 3 circumscribed masses',
              'At least one mass in each breast',
              'None with suspicious features',
              'None disproportionate in size, density, or margins',
              'None showing interval growth',
            ] },
          ],
          findings: [
            'Multiple bilateral circumscribed masses most commonly represent cysts or fibroadenomas, and the interval cancer rate in this scenario is only 0-0.14%, supporting a BI-RADS 2 assignment. The standard recommendation is not to ultrasound these unless one is palpable.',
          ],
          pearl: 'This rule requires bilateral masses; unilateral multiple masses do not qualify, and any mass among the group with suspicious or disproportionate features gets worked up separately.',
          tags: ['breast', 'BI-RADS', 'mammography', 'benign'],
        },
    },
    {
      id: 'breast-benign-015',
      front: {
        question: 'What is Mondor disease of the breast and how is it managed?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Mondor disease', value: 'Thrombosis of a superficial chest wall vein (thoracoepigastric or lateral thoracic), presenting as a tender palpable cord.' },
          { label: 'Management', value: 'NSAIDs and warm compresses; not anticoagulation.' },
          ],
          findings: [
            'On ultrasound, a non-compressible thrombosed superficial vein is seen. It is benign and self-limiting.',
          ],
          pearl: 'Unlike a deep venous thrombosis, Mondor disease does not require anticoagulation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/mondor-disease-breast',
          tags: ['breast', 'ultrasound', 'benign', 'Mondor'],
        },
    },
    {
      id: 'breast-benign-016',
      front: {
        question: 'What is a lactating adenoma, in what clinical setting does it occur, and does it require excision?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Lactating adenoma', value: 'A benign tumor of the pregnant or lactating breast, presenting as a mobile, possibly tender mass.' },
          { label: 'Clinical setting', value: 'Second or third trimester, or the postpartum period; the most common breast mass in pregnancy.' },
          { label: 'Excision required?', value: 'No; it regresses after cessation of lactation and can be managed conservatively after core biopsy confirms the diagnosis.' },
          ],
          findings: [
            'On imaging, lactating adenomas appear as large, circumscribed, oval, hypoechoic masses.',
          ],
          pearl: 'A fibroadenoma can also enlarge during pregnancy, but unlike a lactating adenoma, it does not regress after lactation ends.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lactating-adenoma',
          tags: ['breast', 'ultrasound', 'benign', 'pregnancy', 'lactation'],
        },
    },
    {
      id: 'breast-benign-017',
      front: {
        question: 'What are the ACR Appropriateness Criteria for breast pain, and when is imaging indicated?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Cyclical pain, any age', value: 'No imaging appropriate.' },
          { label: 'Non-cyclical pain, women under 40', value: 'Ultrasound (score 5, "may be appropriate").' },
          { label: 'Focal non-cyclical pain, women over 40', value: 'Mammography or ultrasound (score ~5-7).' },
          ],
          findings: [
            'Cyclical breast pain is almost always benign and is not an indication for imaging in any age group. Focal, non-cyclical pain may warrant evaluation, particularly in women over 40.',
          ],
          pearl: 'The negative predictive value of combined mammography and ultrasound for focal breast pain is approximately 100%; when cancer is found in this setting, it is usually incidental and located elsewhere in the breast.',
          tags: ['breast', 'ACR', 'appropriateness', 'pain'],
        },
    },
  ]},

  { id: 'breast-malignant',      label: 'Malignancy',               cards: [
    {
      id: 'breast-malignant-001',
      front: {
        question: 'What is the most common type of invasive breast cancer and what are its classic imaging features on mammography and ultrasound?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Most common invasive type', value: 'Invasive ductal carcinoma, NOS, accounting for 70-80% of invasive breast cancers.' },
          { label: 'Mammography', value: 'Irregular, high-density mass with spiculated margins, +/- pleomorphic calcifications.' },
          { label: 'Ultrasound', value: 'Irregular, anti-parallel (taller-than-wide), hypoechoic mass with posterior shadowing and an echogenic halo.' },
          ],
          findings: [
            'IDC NOS presents as a hard, non-mobile, painless mass clinically. The echogenic halo on ultrasound represents a desmoplastic reaction, and the combination of anti-parallel orientation, posterior shadowing, and echogenic halo on US is the classic triad.',
          ],
          pearl: 'IDC can present with virtually any imaging pattern (calcifications alone, architectural distortion, or asymmetry), so any new mass should be regarded with suspicion.',
          radiopaediaUrl: 'https://radiopaedia.org/cases/invasive-ductal-carcinoma-of-the-breast',
          tags: ['breast', 'IDC', 'malignancy', 'mammography', 'ultrasound'],
        },
    },
    {
      id: 'breast-malignant-002',
      front: {
        question: 'What is invasive lobular carcinoma (ILC) and why is it difficult to diagnose? What are its characteristic imaging findings?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'ILC', value: 'Invasive lobular carcinoma, 5-10% of breast cancer, spreading as single-file cells without a desmoplastic reaction.' },
          { label: 'Why it is difficult to diagnose', value: 'Loss of E-cadherin causes infiltration rather than mass formation, so it causes minimal distortion and can be missed on multiple mammograms (false-negative rate ~21%).' },
          { label: 'Mammography', value: '"Dark star" (architectural distortion without a central mass), "shrinking breast" sign.' },
          { label: 'Ultrasound', value: 'An ill-defined shadowing area without a discrete mass.' },
          ],
          findings: [
            'ILC is more often multifocal and bilateral than IDC (up to one-third bilateral). MRI is the most sensitive modality for ILC and for assessing its true extent.',
          ],
          pearl: 'ILC has a lower rate of axillary metastasis than IDC but metastasizes to unusual sites such as peritoneal surfaces and the GI tract.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/invasive-lobular-carcinoma-of-the-breast',
          tags: ['breast', 'ILC', 'malignancy', 'mammography', 'ultrasound'],
        },
    },
    {
      id: 'breast-malignant-003',
      front: {
        question: 'What is ductal carcinoma in situ (DCIS), how does it typically present on imaging, and what percentage of DCIS will have an invasive component on surgical excision?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'DCIS', value: 'Carcinoma confined within the duct (Stage 0).' },
          { label: 'Typical imaging presentation', value: 'Suspicious calcifications (most common); less often non-mass enhancement on MRI, asymmetry, or a mass.' },
          { label: 'Invasive component found at surgical excision', value: '~25% of DCIS diagnosed on core biopsy has an invasive component on surgical excision.' },
          ],
          findings: [
            'DCIS accounts for about 20% of new breast cancer diagnoses. Fine pleomorphic or fine linear branching calcifications in a segmental or linear distribution are the classic mammographic presentation, and MRI typically shows segmental NME with clumped enhancement. About 8% of DCIS presents as a mass without calcifications.',
          ],
          pearl: 'High-grade (comedo type) DCIS is more aggressive than other subtypes.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/ductal-carcinoma-in-situ',
          tags: ['breast', 'DCIS', 'malignancy', 'mammography', 'calcifications'],
        },
    },
    {
      id: 'breast-malignant-004',
      front: {
        question: 'What is tubular carcinoma, what is its key imaging feature, and with what other entity is it associated?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Tubular carcinoma', value: 'A low-grade IDC subtype, accounting for under 2% of invasive breast cancers, with a favorable prognosis.' },
          { label: 'Key imaging feature', value: 'A small spiculated mass, often under 1 cm, that may remain stable on multiple prior mammograms.' },
          { label: 'Associated entity', value: 'Radial scar; also associated with tubular carcinoma in the contralateral breast in 10-15% of cases.' },
          ],
          findings: [
            'Tubular carcinoma can remain stable for years on imaging, which underscores that any malignant-appearing finding must be fully evaluated regardless of stability.',
          ],
          pearl: 'Stability on serial mammograms does not exclude malignancy: a spiculated mass must be biopsied even if unchanged over time.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/tubular-carcinoma-of-the-breast',
          tags: ['breast', 'tubular carcinoma', 'malignancy', 'mammography'],
        },
    },
    {
      id: 'breast-malignant-005',
      front: {
        question: 'What are the imaging features of mucinous (colloid) carcinoma, and why can it mimic a benign lesion?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Imaging features', value: [
              'Circumscribed, round or oval mass',
              'T2 hyperintense on MRI (mucin content)',
              'Posterior acoustic enhancement on ultrasound',
            ] },
          { label: 'Why it can mimic a benign lesion', value: 'All three features (circumscribed margins, T2 brightness, posterior enhancement) are usually associated with benign entities such as a fibroadenoma or cyst.' },
          ],
          findings: [
            'Mucinous carcinoma accounts for about 2% of breast cancers and is more common in older women; abundant extracellular mucin is responsible for the T2 hyperintensity and posterior acoustic enhancement.',
          ],
          pearl: 'Mucinous (and medullary-type) carcinoma is the key exception to the rule that "T2 bright equals benign" on breast MRI.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/mucinous-carcinoma-of-the-breast',
          tags: ['breast', 'mucinous carcinoma', 'MRI', 'malignancy'],
        },
    },
    {
      id: 'breast-malignant-006',
      front: {
        question: 'What is medullary carcinoma of the breast, and what is its association with BRCA1?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Medullary carcinoma', value: 'An IDC subtype with well-circumscribed margins and triple-negative receptor status, more common in younger women, with favorable prognosis despite being high-grade.' },
          { label: 'BRCA1 association', value: 'Approximately 25% of medullary carcinomas are associated with BRCA1 mutations.' },
          ],
          findings: [
            'Medullary carcinoma presents as a circumscribed round or oval mass, another example of a circumscribed mass that is malignant. Axillary nodes can be large even without metastases due to a reactive lymph node response.',
          ],
          pearl: 'Medullary carcinoma is associated with the basal-like phenotype and is another "circumscribed mass equals malignancy" trap.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/medullary-carcinoma-of-the-breast',
          tags: ['breast', 'medullary carcinoma', 'BRCA1', 'malignancy'],
        },
    },
    {
      id: 'breast-malignant-007',
      front: {
        question: 'What is inflammatory breast cancer (IBC), what is its clinical and imaging presentation, and what is the required workup to confirm the diagnosis?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'IBC', value: 'Rapid-onset (1-3 months) red, swollen, hot breast with peau d\'orange skin changes from dermal lymphatic tumor emboli; often painless despite its dramatic appearance.' },
          { label: 'Mammographic presentation', value: 'Diffuse skin and trabecular thickening, without a classic focal palpable mass.' },
          { label: 'Required workup to confirm the diagnosis', value: 'Both tissue biopsy AND clinical evidence of inflammatory disease.' },
          ],
          findings: [
            'IBC is staged as T4d (not Stage 4) and is clinically staged based on skin and lymphatic involvement. Treatment is neoadjuvant chemotherapy first, then surgery; about 30% have distant metastases at presentation. IDC is the most common underlying histologic subtype.',
          ],
          pearl: 'IBC does not resolve completely with antibiotics (it may only partially improve), which helps distinguish it from mastitis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/inflammatory-breast-carcinoma',
          tags: ['breast', 'IBC', 'malignancy', 'mammography', 'staging'],
        },
    },
    {
      id: 'breast-malignant-008',
      front: {
        question: 'What is Paget disease of the nipple, and how does it differ from other causes of nipple skin changes?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Paget disease', value: 'Intraepidermal carcinoma (DCIS) of the nipple epidermis, presenting with eczematoid nipple changes (erythema, scaling, ulceration) that do not respond to topical therapy.' },
          { label: 'Distinguishing features', value: 'Associated with underlying high-grade DCIS in about 96% of cases, and a palpable mass is present in 50%; unlike most skin-involving breast cancers, Paget disease is NOT classified as T4.' },
          ],
          findings: [
            'Wedge skin biopsy is needed for any nipple-areolar skin change that does not resolve with topical treatment.',
          ],
          pearl: 'Normal nipple enhancement on contrast-enhanced MRI should not be mistaken for Paget disease.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/paget-disease-of-the-breast',
          tags: ['breast', 'Paget disease', 'DCIS', 'malignancy', 'nipple'],
        },
    },
    {
      id: 'breast-malignant-009',
      front: {
        question: 'What are the T-stage criteria for breast cancer and what clinical scenarios define T4?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'T1', clarifier: 'less than or equal to 2 cm' },
            { label: 'T2', clarifier: '2-5 cm' },
            { label: 'T3', clarifier: 'greater than 5 cm' },
            { label: 'T4', clarifier: 'any size with chest wall fixation (T4a), skin ulceration/satellite nodules (T4b), both (T4c), or inflammatory breast cancer (T4d)' },
          ],
          findings: [
            'Paget disease of the nipple is specifically excluded from T4 classification.',
          ],
          pearl: 'Axillary nodal status remains the single most important predictor of overall survival in breast cancer.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-cancer-staging',
          tags: ['breast', 'staging', 'malignancy', 'T-stage'],
        },
    },
    {
      id: 'breast-malignant-010',
      front: {
        question: 'What are the contraindications to breast-conserving therapy (lumpectomy + radiation)?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'Inflammatory cancer', clarifier: '' },
            { label: 'Multicentric disease', clarifier: 'tumors in different quadrants' },
            { label: 'Large tumor-to-breast size ratio', clarifier: '' },
            { label: 'Prior ipsilateral breast radiation', clarifier: '' },
            { label: 'Contraindication to radiation', clarifier: 'e.g., collagen vascular disease' },
          ],
          findings: [
            'Breast-conserving therapy combines lumpectomy with radiation. Multicentric disease is an absolute contraindication because adequate margins cannot be achieved, while multifocal disease (same quadrant, under 4-5 cm apart) is only a relative contraindication depending on the tumor-to-breast size ratio.',
          ],
          pearl: 'Positive margins after re-excision also ultimately lead to mastectomy.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-conserving-surgery-1',
          tags: ['breast', 'staging', 'malignancy', 'surgery'],
        },
    },
    {
      id: 'breast-malignant-011',
      front: {
        question: 'What is the difference between multifocal and multicentric breast cancer, and why does it matter for surgical management?',
      },
      back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Multifocal', 'Multicentric'],
          rows: [
            { label: 'Location', values: ['Same quadrant, <4-5 cm apart', 'Different quadrants'] },
            { label: 'Duct system', values: ['Likely the same duct system', 'Multiple separate duct systems'] },
            { label: 'Effect on breast conservation', values: ['May still be amenable to lumpectomy, depending on breast size', 'Contraindication; generally requires mastectomy'] },
          ],
          },
          findings: [
            'Synchronous bilateral breast cancer occurs in 2-3% of women on mammography and up to 6% by MRI, with higher rates seen in ILC and multicentric disease.',
          ],
          pearl: 'ILC is more often multifocal and bilateral than IDC.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/multifocal-breast-cancer-2',
          tags: ['breast', 'malignancy', 'staging', 'surgery'],
        },
    },
    {
      id: 'breast-malignant-012',
      front: {
        question: 'What is triple-negative breast cancer, and what are its key imaging features that can be misleading?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Triple-negative breast cancer', value: 'ER-, PR-, and HER2/neu-negative breast cancer.' },
          { label: 'Misleading imaging features', value: 'A circumscribed, oval, or round mass on mammography, and a complex cystic and solid mass on ultrasound, mimicking a benign lesion despite aggressive biology.' },
          ],
          findings: [
            'Triple-negative cancers can show deceptively "benign" imaging features: circumscribed margins, round or oval shape, and posterior acoustic enhancement. They account for the majority of breast cancers in BRCA1 mutation carriers and are associated with medullary and basal-like histotypes.',
          ],
          pearl: 'Triple-negative cancers may respond well to neoadjuvant chemotherapy, yet overall prognosis remains poor.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/triple-negative-breast-cancer',
          tags: ['breast', 'triple-negative', 'BRCA1', 'malignancy'],
        },
    },
    {
      id: 'breast-malignant-013',
      front: {
        question: 'What are the sonographic features suspicious for axillary lymph node metastasis, and what threshold cortical thickness suggests biopsy?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Suspicious sonographic features', value: [
              'Round shape',
              'Thickened cortex, greater than 3 mm (some use >2.3 mm)',
              'Eccentric cortical thickening',
              'Focal cortical bulge',
              'Hilar indentation or obliteration',
            ] },
          { label: 'Threshold prompting biopsy', value: 'Cortical thickness greater than 3 mm.' },
          ],
          findings: [
            'Axillary node status is the most important prognostic factor in breast cancer, and loss of the central fatty hilum is the most specific sonographic sign of metastasis. FNA is acceptable if a known breast cancer is present; core biopsy is preferred for an unknown primary.',
          ],
          pearl: 'Unilateral axillary adenopathy suggests ipsilateral breast cancer, while bilateral adenopathy suggests systemic disease such as lymphoma or collagen vascular disease.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/axillary-lymph-nodes-1',
          tags: ['breast', 'lymph nodes', 'ultrasound', 'staging'],
        },
    },
    {
      id: 'breast-malignant-014',
      front: {
        question: 'What are the high-risk breast lesions that require surgical excision after core needle biopsy, and why?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'ADH', clarifier: 'upstages to DCIS or IDC in up to ~20% of cases; considered "DCIS-lite" (same pathology, fewer than 2 ducts involved)' },
            { label: 'ALH', clarifier: 'increases lifetime breast cancer risk 4-6x' },
            { label: 'LCIS', clarifier: 'increases lifetime breast cancer risk 11x' },
            { label: 'Radial scar', clarifier: 'associated with DCIS or IDC in 10-30% of cases, including tubular carcinoma' },
            { label: 'Papilloma', clarifier: '~5% malignant risk' },
          ],
          findings: [
            'These five "high-risk" lesions are managed with surgical excision after core needle biopsy because of their significant upstage rates, meaning invasive cancer or DCIS is sometimes found only at surgical excision.',
          ],
          pearl: 'ADH has the highest upgrade rate of the five high-risk lesions.',
          tags: ['breast', 'high-risk lesions', 'ADH', 'LCIS', 'biopsy'],
        },
    },
    {
      id: 'breast-malignant-015',
      front: {
        question: 'What is a radial scar (complex sclerosing lesion) and how can it be differentiated from malignancy on imaging?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Radial scar', value: 'A benign proliferative lesion (complex sclerosing lesion) with stellate architecture mimicking cancer; despite the name, it has nothing to do with a post-surgical or post-traumatic scar.' },
          { label: 'Imaging appearance', value: 'Architectural distortion or a spiculated mass on mammography, often with central lucency.' },
          { label: 'How it is differentiated from malignancy', value: 'It cannot be reliably differentiated from IDC on imaging; biopsy is always required.' },
          ],
          findings: [
            'A radial scar represents central fibroelastosis with radiating ducts and lobules. Radial scars are associated with DCIS, IDC, and tubular carcinoma in 10-30% of cases.',
          ],
          pearl: 'Central lucency surrounded by radiating lines is the classic but unreliable sign; architectural distortion without a known surgical scar history should always be biopsied.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/radial-scar-1',
          tags: ['breast', 'radial scar', 'mammography', 'high-risk', 'architectural distortion'],
        },
    },
    {
      id: 'breast-malignant-016',
      front: {
        question: 'What is the role of MRI in the workup of a patient with newly diagnosed breast cancer?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'Extent of disease evaluation', clarifier: 'contralateral breast screening' },
            { label: 'Detection of additional ipsilateral foci / multifocality', clarifier: '' },
            { label: 'Evaluation of axillary nodes', clarifier: '' },
            { label: 'Detection of occult primary', clarifier: 'in known axillary metastases' },
            { label: 'Assessment of implants', clarifier: '' },
          ],
          findings: [
            'Breast MRI detects additional ipsilateral foci in 10-16% of patients and finds contralateral cancer in 3-5% not seen on mammography (versus 0.1-2% by mammography). It is essential when extent of disease is uncertain, when MRI-guided biopsy is needed, or for evaluating neoadjuvant treatment response.',
          ],
          pearl: 'The absence of MRI enhancement does not replace biopsy if a mammographic finding already warrants it.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-mri',
          tags: ['breast', 'MRI', 'staging', 'extent of disease'],
        },
    },
    {
      id: 'breast-malignant-017',
      front: {
        question: 'What is the classic mammographic appearance of architectural distortion (AD), how is it differentiated from summation artifact, and what diagnoses must be considered?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Classic appearance', value: 'Radiating lines converging to a central point without a visible mass.' },
          { label: 'Differentiation from summation artifact', value: 'Summation artifact has lines that do not radiate to a central point; they simply pass through each other.' },
          { label: 'Differential diagnosis', value: [
              'Invasive lobular carcinoma',
              'Invasive ductal carcinoma',
              'Radial scar',
              'Post-surgical scar',
            ] },
          ],
          findings: [
            'Architectural distortion is suspicious for malignancy until proven otherwise and must never be assigned BI-RADS 3; it should always be biopsied even without a US or MRI correlate. AD plus calcifications suggests IDC plus DCIS, while AD without calcifications is more likely ILC.',
          ],
          pearl: 'Surgical scars should decrease in density over time; any increasing density at a scar site warrants workup.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-architectural-distortion-1',
          tags: ['breast', 'mammography', 'architectural distortion', 'ILC'],
        },
    },
    {
      id: 'breast-malignant-018',
      front: {
        question: 'What is secondary angiosarcoma of the breast, what is its typical clinical presentation, and when does it occur?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Secondary angiosarcoma', value: 'A rare vascular malignancy, distinguished from the extremely rare primary angiosarcoma.' },
          { label: 'Typical clinical presentation', value: 'Red skin plaques or nodules, which can be confused with post-radiation skin thickening.' },
          { label: 'Timing', value: 'Approximately 6 years after breast conservation therapy plus radiation.' },
          ],
          findings: [
            'Post-radiation skin thickening is expected and common, which creates a diagnostic trap: angiosarcoma presents as skin reddening or nodules superimposed on this expected background.',
          ],
          pearl: 'New or increasing skin thickening or new skin lesions at the radiation site years later should prompt biopsy to exclude angiosarcoma.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-angiosarcoma',
          tags: ['breast', 'angiosarcoma', 'malignancy', 'post-radiation'],
        },
    },
    {
      id: 'breast-malignant-019',
      front: {
        question: 'What is the most common tumor to metastasize to the breast, and what is the typical imaging appearance of breast metastases?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Most common tumor to metastasize to the breast', value: 'Melanoma; renal cell carcinoma is also common.' },
          { label: 'Typical imaging appearance', value: 'Circumscribed, round masses (hematogenous spread), often multiple, without associated calcifications.' },
          ],
          findings: [
            'Breast metastases from extramammary primaries are rare and typically present as circumscribed round or oval masses. A solitary metastasis is actually more common than multiple metastases. Lymphoma can also secondarily involve the breast.',
          ],
          pearl: 'Multiple masses in a non-ductal distribution in a patient with a known extramammary cancer should raise suspicion for metastases rather than primary breast cancer.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/metastases-to-the-breast-1',
          tags: ['breast', 'metastasis', 'melanoma', 'malignancy'],
        },
    },
    {
      id: 'breast-malignant-020',
      front: {
        question: 'What is primary breast lymphoma and what are its key imaging features?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Primary breast lymphoma', value: 'A rare malignancy, almost always non-Hodgkin lymphoma (diffuse large B-cell type).' },
          { label: 'Key imaging features', value: 'A solitary hyperdense mass on mammography that appears cystic on ultrasound; IHC staining is required for confirmation.' },
          ],
          findings: [
            'Primary breast lymphoma is less common than secondary lymphoma, which more often presents as inflammatory thickening without a discrete mass. Primary lymphoma tends to be a solitary, larger, palpable mass.',
          ],
          pearl: 'Axillary adenopathy alone does not equal lymphoma, since many conditions can cause reactive adenopathy.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/primary-breast-lymphoma',
          tags: ['breast', 'lymphoma', 'malignancy', 'mammography'],
        },
    },
  ]},

  { id: 'breast-calcifications', label: 'Calcifications',           cards: [
    {
      id: 'breast-calcs-001',
      front: {
        question: 'What are the BI-RADS typically benign calcification morphologies?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'Skin', clarifier: 'may need a tangential view for confirmation' },
            { label: 'Vascular', clarifier: 'parallel linear "tram-track" deposits' },
            { label: 'Coarse / popcorn-like', clarifier: 'hyalinizing fibroadenoma' },
            { label: 'Large rod-like (secretory)', clarifier: 'follow ducts toward the nipple in postmenopausal women' },
            { label: 'Round', clarifier: '' },
            { label: 'Punctate', clarifier: '' },
            { label: 'Rim (eggshell)', clarifier: '' },
            { label: 'Dystrophic', clarifier: '' },
            { label: 'Milk of calcium', clarifier: 'layers on a true lateral view' },
            { label: 'Suture', clarifier: '' },
          ],
          findings: [
            'These morphologies are BI-RADS 2 when clearly identified. Any of these in a suspicious distribution, such as segmental or linear, may still require workup based on distribution.',
          ],
          pearl: 'Milk of calcium requires a true lateral view to confirm its characteristic layering.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-calcifications',
          tags: ['breast', 'calcifications', 'BI-RADS', 'mammography'],
        },
    },
    {
      id: 'breast-calcs-002',
      front: {
        question: 'What are the three suspicious calcification morphologies in the BI-RADS lexicon and which has the highest likelihood of malignancy?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'Amorphous', clarifier: 'PPV ~20%, lowest suspicion of the four' },
            { label: 'Coarse heterogeneous', clarifier: 'intermediate suspicion; countable with dull tips, >0.5 mm' },
            { label: 'Fine pleomorphic', clarifier: 'high suspicion; varies in shape and size, "dot-dash" appearance' },
            { label: 'Fine linear / fine linear branching', clarifier: 'highest suspicion; mimics ductal proliferation of DCIS' },
          ],
          findings: [
            'Fine linear branching calcifications have the highest likelihood of malignancy. Amorphous calcifications appear like powdered sugar. All suspicious morphologies require tissue biopsy.',
          ],
          pearl: 'Ranked from highest to lowest malignancy risk: fine linear branching, then fine pleomorphic, then coarse heterogeneous, then amorphous.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/suspicious-breast-calcifications',
          tags: ['breast', 'calcifications', 'BI-RADS', 'DCIS', 'mammography'],
        },
    },
    {
      id: 'breast-calcs-003',
      front: {
        question: 'What is milk of calcium and what is its pathognomonic mammographic appearance?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Milk of calcium', value: 'Free-floating calcium sediment in benign cysts, caused by a fluid-fluid level in a lobule (fibrocystic change).' },
          { label: 'Pathognomonic appearance', value: 'Fuzzy, amorphous, powdery deposits on the CC view that layer into a "tea-cup" (crescent) shape on the true lateral view; this change in morphology between views is pathognomonic.' },
          ],
          findings: [
            'Milk of calcium forms when calcium precipitates in the dependent portion of small benign cysts; the true lateral (ML) view is essential to show the curvilinear crescent at the bottom of the cysts.',
          ],
          pearl: 'If biopsied, milk of calcium requires polarized light to visualize, so "no calcifications seen on the biopsy specimen" is a known pitfall.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/milk-of-calcium-within-a-breast-cyst',
          tags: ['breast', 'calcifications', 'milk of calcium', 'mammography', 'benign'],
        },
    },
    {
      id: 'breast-calcs-004',
      front: {
        question: 'What is the significance of calcification distribution in assessing malignancy risk, and which distributions are most suspicious?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Significance', value: 'Distribution modifies the suspicion implied by calcification morphology, since most breast cancers originate in a single duct system.' },
          { label: 'Most to least suspicious distributions', value: [
              'Segmental',
              'Linear',
              'Grouped / clustered',
              'Regional',
              'Diffuse',
            ] },
          ],
          findings: [
            'Linear and segmental distributions suggest calcium within the ducts. Grouped calcifications (5 or more within 1 cm) increase suspicion compared to scattered deposits.',
          ],
          pearl: 'Even a typically benign morphology, such as round calcifications, in a segmental distribution warrants further evaluation; conversely, even a suspicious morphology in a diffuse bilateral distribution may be BI-RADS 3 on a baseline exam.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/suspicious-breast-calcifications',
          tags: ['breast', 'calcifications', 'distribution', 'mammography', 'BI-RADS'],
        },
    },
    {
      id: 'breast-calcs-005',
      front: {
        question: 'What are secretory (large rod-like) calcifications, in what clinical setting are they seen, and why should they not be confused with suspicious calcifications?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Secretory (large rod-like) calcifications', value: 'Large, rod-like (>0.5 mm), often bilateral, duct-oriented calcifications pointing toward the nipple, caused by plasma cell mastitis / secretory disease.' },
          { label: 'Clinical setting', value: 'Postmenopausal women, typically 10-20 years after menopause.' },
          { label: 'Why not to confuse with suspicious calcifications', value: 'They follow a ductal distribution like DCIS but are much larger and bilateral; they are benign (BI-RADS 2).' },
          ],
          findings: [
            'Involuted ducts calcify in this benign inflammatory secretory disease. The classic description is "cigar-shaped with a lucent center," or "dashes but no dots."',
          ],
          pearl: 'This diagnosis should not be made in premenopausal women.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/secretory-calcifications-1',
          tags: ['breast', 'calcifications', 'secretory', 'mammography', 'benign'],
        },
    },
    {
      id: 'breast-calcs-006',
      front: {
        question: 'When should ultrasound be used in the evaluation of breast calcifications?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'General rule', value: 'Ultrasound is not typically used to evaluate pure calcification findings.' },
          { label: 'Exception 1', value: 'A mass is associated with the calcifications (US helps assess extent of disease).' },
          { label: 'Exception 2', value: 'There is a palpable finding in the area of the calcifications.' },
          ],
          findings: [
            'Ultrasound cannot reliably characterize microcalcifications; they are too small and below the resolution of most equipment. The standard workup for suspicious calcifications is spot-compression magnification mammography followed by stereotactic biopsy if warranted.',
          ],
          pearl: 'Calcifications are biopsied stereotactically rather than under ultrasound guidance, since they are usually not visible on US.',
          tags: ['breast', 'calcifications', 'ultrasound', 'technique'],
        },
    },
    {
      id: 'breast-calcs-007',
      front: {
        question: 'What is the mammographic appearance of dermal calcifications and how are they confirmed?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Mammographic appearance', value: 'Lucent-centered punctate calcifications in skin folds, the axillae, or the cleavage.' },
          { label: 'How confirmed', value: '"Tattoo sign," staying in the same position on CC and MLO; confirmed definitively by a tangential view placing a BB over the lesion.' },
          ],
          findings: [
            'Dermal calcifications are associated with sweat glands and concentrate in areas of high apocrine gland density (skin folds, axilla, medial inferior breast), and can mimic grouped parenchymal calcifications.',
          ],
          pearl: 'A grouped pattern that mimics parenchymal calcifications should prompt a tangential view as the next best step to confirm dermal origin.',
          tags: ['breast', 'calcifications', 'skin', 'mammography', 'benign'],
        },
    },
    {
      id: 'breast-calcs-008',
      front: {
        question: 'What mammographic technique is used to biopsy calcifications, and what are the technical limitations of stereotactic biopsy?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Technique', value: 'Stereotactic (mammographic) biopsy using a vacuum-assisted device, which uses X-ray triangulation to target calcifications in three-dimensional space.' },
          { label: 'Technical limitation', value: 'The breast must compress to at least 2-3 cm (some sources say >=28 mm); if it compresses to under 20 mm, wire localization for surgical excision is performed instead.' },
          ],
          findings: [
            'Vacuum-assisted devices range from 10-11 gauge (12 samples) to 7-9 gauge (4 samples). A biopsy marker clip should be placed after sampling, and a specimen radiograph confirms calcification retrieval.',
          ],
          pearl: 'A specimen radiograph should always follow stereotactic biopsy to confirm calcification retrieval, and the stereotactic unit\'s QC localization test must be performed daily before patient exams.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/stereotactic-breast-biopsy',
          tags: ['breast', 'intervention', 'stereotactic biopsy', 'calcifications'],
        },
    },
    {
      id: 'breast-calcs-009',
      front: {
        question: 'What is the differential diagnosis for amorphous calcifications and coarse heterogeneous calcifications?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Amorphous calcifications: differential', value: [
              'Fibrocystic change (most common)',
              'Sclerosing adenosis',
              'Columnar cell change',
              'Low-grade DCIS',
            ] },
          { label: 'Coarse heterogeneous calcifications: differential', value: [
              'Fibroadenoma',
              'Papilloma',
              'Fibrocystic change',
              'Low-to-intermediate grade DCIS',
            ] },
          ],
          findings: [
            'Amorphous calcifications have a PPV of approximately 20% for malignancy and require biopsy in grouped, linear, or segmental distributions. Coarse heterogeneous calcifications may represent evolving dystrophic calcifications (in fibroadenoma or fat necrosis) or early calcifications of DCIS.',
          ],
          pearl: 'Both morphologies are BI-RADS 4 and require biopsy when seen in a suspicious distribution; distribution and comparison to prior studies are key for both.',
          tags: ['breast', 'calcifications', 'DDx', 'mammography', 'DCIS'],
        },
    },
    {
      id: 'breast-calcs-010',
      front: {
        question: 'What is flat epithelial atypia (FEA) and what does it typically present as on imaging?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Flat epithelial atypia (FEA)', value: 'Low-grade atypia of breast acini representing an early step in the ductal carcinogenesis pathway (normal to FEA to ADH to DCIS to IDC); found in 3-5% of core needle biopsies.' },
          { label: 'Typical imaging presentation', value: 'Grouped amorphous or punctate calcifications.' },
          ],
          findings: [
            'FEA represents the earliest recognizable atypical change in the columnar cells lining the TDLUs. Management after biopsy varies by institution between excision and surveillance.',
          ],
          pearl: 'FEA increases breast cancer risk about 3x the general population, somewhat less than ADH at 4-5x.',
          tags: ['breast', 'FEA', 'calcifications', 'high-risk', 'mammography'],
        },
    },
  ]},

  { id: 'breast-intervention',   label: 'Intervention & Staging',   cards: [
    {
      id: 'breast-int-001',
      front: {
        question: 'What are the indications for breast MRI screening, and what lifetime risk threshold qualifies for annual MRI?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Indications for annual MRI screening', value: [
              'BRCA1/BRCA2 mutation carriers',
              'Untested first-degree relatives of BRCA carriers',
              'Prior mantle/chest radiation with >=20 Gy at age <=30',
            ] },
          { label: 'Lifetime risk threshold', value: 'Greater than 20-25%.' },
          ],
          findings: [
            'Breast MRI is complementary to, not a replacement for, mammography in high-risk screening. MRI screening should begin at age 25-30, or 10 years before the age of the earliest affected first-degree relative, whichever is earlier. For prior chest radiation, screening begins 8 years after radiation but not before age 25.',
          ],
          pearl: 'Average-risk women, those with lifetime risk under 15%, should not undergo breast MRI screening.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-mri',
          tags: ['breast', 'MRI', 'screening', 'high-risk'],
        },
    },
    {
      id: 'breast-int-002',
      front: {
        question: 'Which risk model should be used to calculate lifetime breast cancer risk for determining MRI screening eligibility, and which model should NOT be used?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Models to use', value: 'Any family-history-based model: Tyrer-Cuzick (most comprehensive), Claus, BOADICEA, or BRCApro.' },
          { label: 'Model NOT to use', value: 'The Gail model, since it does not include family history beyond first-degree relatives or genetics.' },
          ],
          findings: [
            'MRI screening eligibility is based on lifetime risk over 20-25% calculated by a validated model that includes family history. Tyrer-Cuzick is considered the most comprehensive model but notably does not include breast density.',
          ],
          pearl: 'The Gail model was only validated in African American women for its original purpose, and all current risk models tend to underestimate lifetime risk.',
          tags: ['breast', 'risk assessment', 'MRI', 'screening'],
        },
    },
    {
      id: 'breast-int-003',
      front: {
        question: 'What is the BRCA1 vs BRCA2 distinction for breast cancer risk, and which chromosome does each map to?',
      },
      back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['BRCA1', 'BRCA2'],
          rows: [
            { label: 'Chromosome', values: ['17', '13'] },
            { label: 'Prevalence in women', values: ['More common', 'Less common'] },
            { label: 'Associated breast cancer type', values: ['Triple-negative / basal-like', 'ER-positive'] },
            { label: 'Lifetime breast cancer risk', values: ['~72%', '~69%'] },
            { label: 'Lifetime ovarian cancer risk', values: ['~44%', '~17%'] },
            { label: 'Male carrier breast cancer risk', values: ['Lower', 'Higher than BRCA1'] },
          ],
          },
          findings: [
            'Both genes also increase the risk of GI cancers, fallopian tube cancer, and pancreatic cancer.',
          ],
          pearl: 'Men with a BRCA2 mutation carry a higher breast cancer risk than men with a BRCA1 mutation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/brca',
          tags: ['breast', 'BRCA', 'genetics', 'risk', 'screening'],
        },
    },
    {
      id: 'breast-int-004',
      front: {
        question: 'What are the breast cancer risk associations for Cowden syndrome, Li-Fraumeni syndrome, and hereditary diffuse gastric cancer syndrome?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'Cowden syndrome (PTEN)', clarifier: 'breast cancer, follicular thyroid cancer, endometrial cancer, and Lhermitte-Duclos disease (cerebellar hamartoma)' },
            { label: 'Li-Fraumeni syndrome (TP53)', clarifier: 'breast cancer in the 30s-40s plus multiple malignancies of no specific type' },
            { label: 'Hereditary diffuse gastric cancer syndrome (CDH1)', clarifier: 'lobular breast cancer (~40%) plus diffuse gastric cancer (~70%)' },
          ],
          findings: [
            'Cowden syndrome causes hamartomas in multiple organs, with hallmark Lhermitte-Duclos disease (dysplastic gangliocytoma of the cerebellum) and facial mucocutaneous lesions. CDH1 mutations affect the E-cadherin gene, explaining the lobular subtype association in hereditary diffuse gastric cancer.',
          ],
          pearl: 'CDH1 mutation carriers are often offered prophylactic gastrectomy given the high diffuse gastric cancer risk.',
          tags: ['breast', 'genetics', 'Cowden syndrome', 'Li-Fraumeni', 'risk'],
        },
    },
    {
      id: 'breast-int-005',
      front: {
        question: 'What is the ACR Appropriateness Criteria workup for a symptomatic palpable breast mass in women of different age groups?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Women under 30', value: 'Ultrasound first (score 9).' },
          { label: 'Women 30-39', value: 'Both ultrasound and mammography are appropriate (score 8 each).' },
          { label: 'Women 40 and older', value: 'Mammography first (score 9), then ultrasound if the mammogram is suspicious or negative (score 9).' },
          ],
          findings: [
            'In women under 30, mammography is avoided as first-line due to dense breast tissue and radiation concerns. For women 40 and older, diagnostic mammography is the first-line modality.',
          ],
          pearl: 'Every palpable finding in a female eventually gets an ultrasound, but the first test ordered depends on age; the exception is a fat-containing lesion, which is definitively BI-RADS 2 on mammography and needs no ultrasound.',
          tags: ['breast', 'ACR', 'appropriateness', 'palpable', 'ultrasound'],
        },
    },
    {
      id: 'breast-int-006',
      front: {
        question: 'What is the technique for ultrasound-guided breast core biopsy, and what is the recommended needle gauge?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Technique', value: 'Needle kept parallel to the chest wall (to avoid pneumothorax); the lesion is placed on the far side of the ultrasound screen; the deeper portion of the lesion is biopsied first; 4-5 passes are typically performed.' },
          { label: 'Recommended needle gauge', value: '14-gauge, spring-loaded device.' },
          ],
          findings: [
            'Anesthetic should be placed up to but not into the lesion, especially for small lesions. For multiple lesions, the smaller one is biopsied first, since bleeding from the larger one may obscure it. For mixed cystic and solid lesions, the solid component is targeted.',
          ],
          pearl: 'If air injection obscures visualization of the lesion, the biopsy should be rescheduled rather than performed blind.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/ultrasound-guided-breast-biopsy',
          tags: ['breast', 'intervention', 'biopsy', 'ultrasound'],
        },
    },
    {
      id: 'breast-int-007',
      front: {
        question: 'What are the steps in cyst aspiration for a suspicious hypoechoic mass, and what action follows based on the aspirate?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'Non-bloody fluid, lesion disappears', clarifier: 'discard the fluid, no cytology needed' },
            { label: 'Bloody fluid, lesion disappears', clarifier: 'send for cytology and place a clip' },
            { label: 'Purulent fluid', clarifier: 'send for culture and sensitivity' },
            { label: 'Lesion does not disappear', clarifier: 'core biopsy of the residual solid mass' },
          ],
          findings: [
            'Cyst aspiration is indicated for anxiety, pain, or diagnostic uncertainty, not for size alone. Cysts recur about 70% of the time after aspiration, reduced to 15% if air is injected afterward.',
          ],
          pearl: 'Size alone is never an indication for cyst aspiration.',
          tags: ['breast', 'intervention', 'cyst aspiration', 'ultrasound'],
        },
    },
    {
      id: 'breast-int-008',
      front: {
        question: 'What is galactography (ductography) and what are its indications, contraindications, and findings for benign vs malignant causes of nipple discharge?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Technique', value: 'Contrast injected into the discharging duct via a 27-30 gauge blunt needle.' },
          { label: 'Indication', value: 'Spontaneous serous or bloody discharge from a single duct.' },
          { label: 'Papilloma finding', value: 'A solitary filling defect with duct dilation.' },
          { label: 'DCIS finding', value: 'Multiple intraductal filling defects.' },
          { label: 'Contraindications', value: [
              'Active infection',
              'Inability to express discharge',
              'Contrast allergy',
              'Prior nipple-areola surgery',
            ] },
          ],
          findings: [
            'Galactography is performed when the source duct can be cannulated. Ductal ectasia shows smooth dilation without filling defects. Contrast-enhanced MRI is an alternative when galactography cannot be performed.',
          ],
          pearl: 'Only enough contrast is injected to see the ductal opening.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/galactography',
          tags: ['breast', 'intervention', 'galactography', 'nipple discharge'],
        },
    },
    {
      id: 'breast-int-009',
      front: {
        question: 'What are the causes of nipple discharge, and what features make it most suspicious for malignancy?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Most suspicious features', value: 'Spontaneous, bloody or serous discharge from a single duct.' },
          { label: 'Benign features', value: 'Multi-duct, bilateral, milky, or green/yellow discharge.' },
          { label: 'Malignant causes', value: 'Papilloma (90%) and DCIS (10%).' },
          ],
          findings: [
            'The risk of malignancy increases directly with age (uncommon under 40, more common over 60). Milky discharge (galactorrhea) is not suspicious for cancer and may indicate a prolactinoma, thyroid disorder, or dopamine-antagonist medication. Ductal ectasia is the most common benign cause of discharge in postmenopausal women.',
          ],
          pearl: 'In a postmenopausal woman, single-duct discharge raises the differential of ductal ectasia (benign) versus DCIS.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-ductography-1',
          tags: ['breast', 'nipple discharge', 'papilloma', 'DCIS'],
        },
    },
    {
      id: 'breast-int-010',
      front: {
        question: 'What post-treatment imaging findings are expected after breast-conserving therapy (lumpectomy + radiation), and when should progressive changes raise concern for recurrence?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Expected findings', value: [
              'Skin and trabecular thickening, peaking on the first post-RT mammogram',
              'Fat necrosis / oil cysts',
              'A scar that should decrease in density over time',
            ] },
          { label: 'Findings that raise concern for recurrence', value: [
              'Any new or increasing density or mass in the scar',
              'New calcifications appearing around 4 years post-treatment (versus benign calcifications at around 2 years)',
            ] },
          ],
          findings: [
            'The first post-operative mammogram (6-12 months post-surgery) shows maximal scarring and distortion, and subsequent studies should show progressive improvement. Local recurrence occurs in 6-8% of patients after BCT with radiation, compared to 35% without radiation.',
          ],
          pearl: 'Residual calcifications near the lumpectomy bed correlate with a 60% local recurrence rate.',
          tags: ['breast', 'post-treatment', 'lumpectomy', 'radiation', 'recurrence'],
        },
    },
    {
      id: 'breast-int-011',
      front: {
        question: 'What are the ACR screening mammography guidelines by age and risk category, and when do major organizations recommend starting?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'ACR / SBI', clarifier: 'annual screening from age 40' },
            { label: 'ACS', clarifier: 'annual ages 45-54 (option to start at 40), biennial from age 55' },
            { label: 'USPSTF', clarifier: 'biennial ages 50-74 (updated 2024 guidance now starts at 40)' },
            { label: 'High-risk patients', clarifier: 'start at age 25-30, with mammography plus MRI' },
          ],
          findings: [
            'For exam purposes, the ACR/SBI recommendation of annual screening from age 40 is most commonly tested. Screening mammography detects 2-8 cancers per 1000 women screened, and tomosynthesis (DBT) is now the standard of care.',
          ],
          pearl: 'The USPSTF updated its guidelines in 2024 to recommend starting at age 40, aligning more closely with ACR.',
          tags: ['breast', 'screening', 'mammography', 'guidelines'],
        },
    },
    {
      id: 'breast-int-012',
      front: {
        question: 'What is sentinel lymph node biopsy (SLNB) in breast cancer, what is its sensitivity, and when is it NOT routinely performed?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'SLNB', value: 'Identifies the first draining axillary node using radioisotope, with or without blue dye.' },
          { label: 'Sensitivity', value: '93%.' },
          { label: 'When not routinely performed', value: 'For DCIS, since it is non-invasive, unless necrosis or microinvasion suggests possible invasion.' },
          ],
          findings: [
            'SLNB is the standard staging procedure for invasive breast cancer, replacing axillary dissection in node-negative patients. If the sentinel node is positive or cannot be identified, full axillary lymph node dissection (sensitivity 99%) is performed; SLNB fails in approximately 5% of cases.',
          ],
          pearl: 'SLNB is also not performed for phyllodes tumors, since lymphatic metastases from phyllodes are exceedingly rare.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lymphoscintigraphy',
          tags: ['breast', 'SLNB', 'staging', 'intervention'],
        },
    },
    {
      id: 'breast-int-013',
      front: {
        question: 'What is the MQSA (Mammography Quality Standards Act) and what performance metrics does it require?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'MQSA', value: 'A US FDA-mandated annual medical audit of mammography facilities.' },
          { label: 'Required metrics', value: [
              'Recall rate under 10%',
              'Cancer detection rate 2-8 per 1000',
              'PPV1 (positive screens) approximately 4-9%',
              '3 months of mammography training during residency',
              'Written lay reports provided to every patient',
            ] },
          ],
          findings: [
            'A recall rate above 10% indicates over-calling, while a recall rate under 5% may indicate under-calling. Facilities must correlate biopsy results with imaging findings for concordance.',
          ],
          pearl: 'A benign biopsy result cannot be accepted at face value for a BI-RADS 5 lesion; that combination is discordant and requires surgical excision.',
          tags: ['breast', 'MQSA', 'quality', 'mammography', 'guidelines'],
        },
    },
    {
      id: 'breast-int-014',
      front: {
        question: 'What are the staging workup imaging recommendations for newly diagnosed Stage I breast cancer?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Recommendation', value: 'No distant staging imaging (CT, MRI, PET, or bone scan) for asymptomatic Stage I disease; local staging with diagnostic mammography and axillary ultrasound is appropriate.' },
          ],
          findings: [
            'Current ACR Appropriateness Criteria state that systemic staging imaging is not indicated for Stage I (T1, N0) breast cancer in the absence of symptoms, since the yield of metastatic disease at this stage is too low to justify the cost and radiation.',
          ],
          pearl: 'Staging imaging such as CT chest/abdomen/pelvis, bone scan, or PET is reserved for Stage III/IV disease or symptomatic patients.',
          tags: ['breast', 'staging', 'ACR', 'breast cancer', 'guidelines'],
        },
    },
    {
      id: 'breast-int-015',
      front: {
        question: 'What is the imaging workup for male breast: when is mammography vs ultrasound the first-line study?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'Clinical gynecomastia / pseudogynecomastia, any age', clarifier: 'no imaging' },
            { label: 'Indeterminate palpable finding, under 25', clarifier: 'ultrasound first (score 8)' },
            { label: 'Indeterminate palpable finding, 25 and older', clarifier: 'mammography first (score 8), then ultrasound if indeterminate or suspicious' },
            { label: 'Highly suspicious physical exam', clarifier: 'mammography (score 9) plus ultrasound (score 8)' },
          ],
          findings: [
            'Male breast imaging differs from female imaging due to the rarity of breast cancer in men and the much higher prevalence of gynecomastia. Classic gynecomastia does not require imaging.',
          ],
          pearl: 'Features favoring cancer over gynecomastia include a position eccentric to the nipple, unilaterality, calcifications, and abnormal lymph nodes; male breast cancer averages age 70, is usually IDC-NOS, and is more often associated with BRCA2 than BRCA1.',
          tags: ['breast', 'male breast', 'gynecomastia', 'ACR', 'appropriateness'],
        },
    },
    {
      id: 'breast-int-016',
      front: {
        question: 'What are the estrogen-related risk factors for breast cancer?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'Early menarche', clarifier: '' },
            { label: 'Late menopause', clarifier: '' },
            { label: 'Late first pregnancy or nulliparity', clarifier: '' },
            { label: 'Obesity', clarifier: 'adipocyte aromatase activity' },
            { label: 'Alcohol use', clarifier: 'impaired estrogen breakdown' },
            { label: 'Hormone replacement therapy with estrogen', clarifier: '' },
          ],
          findings: [
            'Prolonged estrogen exposure is a major risk factor for breast cancer. Conversely, early first pregnancy and early menopause are protective, as are breastfeeding, exercise, and SERMs such as tamoxifen and raloxifene, which reduce ER-positive cancer incidence.',
          ],
          pearl: 'Combined estrogen-progestogen HRT carries a higher risk than estrogen-only HRT.',
          tags: ['breast', 'risk factors', 'estrogen', 'prevention'],
        },
    },
    {
      id: 'breast-int-017',
      front: {
        question: 'What are the screening mammography recommendations for transgender individuals?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Transgender women', value: 'Annual mammogram if over 50 years old AND prior or current estrogen plus progestogen therapy for 5 or more years, or if BMI is over 35.' },
          { label: 'Transgender men', value: 'Annual mammogram if breast tissue remains, even after reduction mammoplasty.' },
          ],
          findings: [
            'Transgender women using estrogen develop breast tissue and face elevated breast cancer risk with prolonged hormonal therapy; after 5 or more years of combined estrogen and progestogen, the risk approaches that of cisgender women. Transgender men who have had mastectomy have minimal residual breast tissue and very low risk.',
          ],
          pearl: 'Transgender individuals on estrogen alone for gender reassignment do not automatically qualify for screening.',
          tags: ['breast', 'screening', 'transgender', 'guidelines'],
        },
    },
    {
      id: 'breast-int-018',
      front: {
        question: 'What is a specimen radiograph in breast surgery and what findings mandate intraoperative communication with the surgeon?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Specimen radiograph', value: 'A radiograph of the excised breast specimen confirming removal of the target lesion or calcifications.' },
          { label: 'Finding mandating intraoperative communication', value: 'The mass or calcifications are at the specimen edge, which carries about an 80% positive margin rate, requiring an immediate call to the surgeon in the OR.' },
          ],
          findings: [
            'Specimen radiography is performed intraoperatively to confirm complete excision of the targeted lesion, verifying both that the lesion is present in the specimen and that it has adequate distance from the margins. If the lesion is at the margin, the surgeon can take additional tissue while still in the OR.',
          ],
          pearl: 'Residual calcifications near the lumpectomy bed on post-operative imaging correlate with a 60% local recurrence rate.',
          tags: ['breast', 'intervention', 'specimen radiograph', 'surgery'],
        },
    },
  ]},

  { id: 'breast-imaging-special', label: 'Implants & Male Breast',   cards: [
    {
      id: 'breast-special-001',
      front: {
        question: 'What are the two types of breast implants, and what is the key difference in terms of rupture evaluation?',
      },
      back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Saline', 'Silicone'],
          rows: [
            { label: 'Rupture detection', values: ['Obvious on mammography (collapsed implant)', 'Extracapsular detected on mammography; intracapsular requires MRI'] },
            { label: 'What happens to the leaked fill', values: ['Absorbed by the body (cosmetic concern only)', 'Remains as free silicone (snowstorm on US, linguine sign on MRI)'] },
          ],
          },
          findings: [
            'Silicone implants form a fibrous capsule that allows intracapsular rupture (silicone inside the capsule) or extracapsular rupture (silicone outside the capsule); intracapsular rupture cannot be detected on mammography. Implants are not a contraindication to core needle biopsy and do not increase cancer risk.',
          ],
          pearl: 'Isolated extracapsular rupture cannot occur; extracapsular rupture always implies intracapsular rupture, and MRI is the gold-standard modality for implant evaluation overall.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-implant-rupture',
          tags: ['breast', 'implants', 'MRI', 'mammography', 'rupture'],
        },
    },
    {
      id: 'breast-special-002',
      front: {
        question: 'What is the "linguine sign" on breast MRI and what does it indicate?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Linguine sign', value: 'Wavy curvilinear lines within a silicone implant on T2-weighted MRI, representing the collapsed implant shell floating in extruded silicone within the fibrous capsule.' },
          { label: 'What it indicates', value: 'Intracapsular silicone implant rupture.' },
          ],
          findings: [
            'The collapsed shell creates wavy lines resembling linguine pasta. The key differentiator from radial folds is that linguine sign lines do not connect to the periphery of the implant, while radial folds (normal in-foldings) always attach to the implant shell. The MRI sequence used is typically T2 fat-saturated or STIR.',
          ],
          pearl: 'Silicone seen in a lymph node alone, without a linguine sign, may represent gel bleed rather than true rupture.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/linguine-sign',
          tags: ['breast', 'implants', 'MRI', 'rupture', 'linguine sign'],
        },
    },
    {
      id: 'breast-special-003',
      front: {
        question: 'What is the "snowstorm" appearance on ultrasound and what does it indicate in the context of breast implants?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Snowstorm sign', value: 'A highly echogenic, noise-like pattern with no posterior shadowing on ultrasound, caused by reverberant echoes between free silicone droplets.' },
          { label: 'What it indicates', value: 'Extracapsular silicone rupture, or gel bleed into lymph nodes, when seen in the breast or axillary lymph nodes.' },
          ],
          findings: [
            'This sign can be seen in breast tissue (extracapsular rupture) or in axillary lymph nodes (silicone infiltration from rupture or gel bleed). Silicone in a lymph node alone does not confirm rupture, since gel bleed, silicone permeating through an intact shell, can also cause nodal silicone without rupture.',
          ],
          pearl: 'If silicone is found in a lymph node, MRI is recommended to evaluate for an underlying intracapsular rupture.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/snowstorm-sign-extracapsular-breast-implant-rupture-1',
          tags: ['breast', 'implants', 'ultrasound', 'silicone', 'rupture'],
        },
    },
    {
      id: 'breast-special-004',
      front: {
        question: 'What is the most common complication of breast implants and what are the risk factors?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Most common complication', value: 'Capsular contracture, fibrosis and contraction of the implant capsule; most common with subglandular silicone implants.' },
          { label: 'Most common risk factor for rupture', value: 'Age of the implant, not trauma; compression mammography rarely causes rupture.' },
          ],
          findings: [
            'The fibrous capsule that forms around all implants can contract, distorting the implant and causing pain. It is more common with subglandular (retromammary) than subpectoral (retropectoral) placement, and more common with silicone than saline. On mammography, capsular contracture appears as abnormal rounding or distortion of the implant contour compared to prior studies.',
          ],
          pearl: 'The body forms no fibrous capsule around a saline implant, so intracapsular rupture is not possible with saline.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/capsular-contracture',
          tags: ['breast', 'implants', 'complication', 'capsular contracture'],
        },
    },
    {
      id: 'breast-special-005',
      front: {
        question: 'What mammographic views are used when imaging breasts with implants?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Views used', value: '"Eklund" or implant-displaced (ID) views, in addition to standard CC and MLO: CCID and MLOID.' },
          { label: 'How performed', value: 'The implant is manually pushed posteriorly toward the chest wall while the breast parenchyma is pulled forward and compressed.' },
          ],
          findings: [
            'This technique allows better evaluation of the overlying parenchyma. Some parenchyma, especially tissue posterior to the implant, may still be difficult to image.',
          ],
          pearl: 'Implants are not a contraindication to mammography or biopsy.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/eklund-technique',
          tags: ['breast', 'implants', 'mammography', 'Eklund', 'technique'],
        },
    },
    {
      id: 'breast-special-006',
      front: {
        question: 'What is gynecomastia and what are the three mammographic patterns?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'Nodular', clarifier: 'most common; flame-shaped, posterior to nipple, tender, present under 1 year' },
            { label: 'Dendritic', clarifier: 'branching tree pattern; chronic, fibrotic, non-tender' },
            { label: 'Diffuse glandular', clarifier: 'entire breast dense; caused by estrogen therapy' },
          ],
          findings: [
            'Gynecomastia is non-neoplastic enlargement of male breast epithelium and stroma. It is physiologic in adolescent boys (~50%) and men over 65; between these ages it is pathologic, associated with spironolactone, psychiatric medications, marijuana, alcoholic cirrhosis, testicular cancer, and hormonal therapy.',
          ],
          pearl: 'Features that should raise concern for cancer instead of gynecomastia include a position eccentric to the nipple, unilaterality, calcifications, or a palpable mass without gynecomastia features.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gynaecomastia',
          tags: ['breast', 'male breast', 'gynecomastia', 'mammography'],
        },
    },
    {
      id: 'breast-special-007',
      front: {
        question: 'What is male breast cancer, who is at highest risk, and how does it typically present on imaging?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Male breast cancer', value: 'A rare cancer, averaging age 70 at diagnosis.' },
          { label: 'Highest risk', value: 'BRCA2 mutation (more common than BRCA1 in male breast cancer); other risk factors include Klinefelter syndrome, cirrhosis, chronic alcoholism, and exogenous estrogen.' },
          { label: 'Typical imaging presentation', value: 'An eccentric subareolar mass, usually IDC-NOS, with a mammographic appearance similar to female breast cancer.' },
          ],
          findings: [
            'About 1 in 4 males with breast cancer has a BRCA mutation, most commonly BRCA2. Calcifications are present in about 25% of cases but are typically fewer, coarser, and associated with a mass.',
          ],
          pearl: 'Men virtually never develop lobular carcinoma or fibroadenoma, since they lack lobules; Klinefelter syndrome is the only condition in men that approaches the risk threshold for screening mammography.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/male-breast-cancer',
          tags: ['breast', 'male breast', 'cancer', 'BRCA2', 'mammography'],
        },
    },
    {
      id: 'breast-special-008',
      front: {
        question: 'What post-surgical changes are expected on mammography and ultrasound after breast reduction (reduction mammoplasty) and mastopexy?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Expected post-surgical changes', value: [
              'Swirled appearance of the inferior breast on MLO (from the keyhole incision)',
              'Fat necrosis / oil cysts',
              'Isolated islands of breast tissue',
            ] },
          ],
          findings: [
            'Reduction mammoplasty removes breast tissue, while mastopexy is a breast lift involving skin removal only; both use the keyhole incision technique, producing the characteristic swirled appearance of the inferior breast parenchyma on the MLO view. These benign changes should not be mistaken for recurrence.',
          ],
          pearl: 'The swirled inferior breast appearance on MLO is an "Aunt Minnie" sign for prior reduction mammoplasty or mastopexy.',
          tags: ['breast', 'post-surgical', 'mammoplasty', 'fat necrosis'],
        },
    },
    {
      id: 'breast-special-009',
      front: {
        question: 'What is the "stepladder sign" on breast ultrasound and what does it indicate?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Stepladder sign', value: 'Horizontal echogenic lines on ultrasound, representing segments of the collapsed implant shell floating within intracapsular silicone, arranged like steps.' },
          { label: 'What it indicates', value: 'Intracapsular silicone implant rupture; the ultrasound equivalent of the MRI linguine sign.' },
          ],
          findings: [
            'In intracapsular silicone rupture, the elastomer implant shell fragments and collapses within the fibrous capsule, and the fragments appear as echogenic horizontal lines at different depths on ultrasound.',
          ],
          pearl: 'MRI remains more sensitive and specific than ultrasound for detecting intracapsular rupture.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/stepladder-sign-intracapsular-breast-implant-rupture',
          tags: ['breast', 'implants', 'ultrasound', 'rupture'],
        },
    },
    {
      id: 'breast-special-010',
      front: {
        question: 'What is breast implant-associated anaplastic large cell lymphoma (BIA-ALCL), and what is its classic presentation?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'BIA-ALCL', value: 'A rare T-cell lymphoma associated primarily with textured breast implants (much more rarely smooth implants), distinct from systemic ALCL.' },
          { label: 'Classic presentation', value: 'A peri-implant seroma or effusion occurring more than 12 months after implantation; it may also present as a residual fibrous capsule mass.' },
          ],
          findings: [
            'Any new peri-implant effusion developing more than 12 months after placement should raise concern for BIA-ALCL. It is usually indolent with a good prognosis if diagnosed early, while disease remains confined to the capsule.',
          ],
          pearl: 'The seroma fluid is tested with CD30 immunostaining, and treatment is total en-bloc capsulectomy with implant removal.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-implant-associated-anaplastic-large-cell-lymphoma',
          tags: ['breast', 'implants', 'lymphoma', 'BIA-ALCL'],
        },
    },
    {
      id: 'breast-special-011',
      front: {
        question: 'What is the sternalis muscle, how does it appear on mammography, and why is it clinically important?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Sternalis muscle', value: 'An accessory parasternal muscle present in about 5% of patients, typically unilateral, lying anterior to the pectoralis.' },
          { label: 'Mammographic appearance', value: 'A round or triangular posterior medial asymmetry seen only on the CC view, never on the MLO.' },
          { label: 'Clinical importance', value: 'Can mimic a mass, but its exclusive visibility on the CC view (and absence on MLO) confirms it as a normal variant, requiring no biopsy.' },
          ],
          findings: [
            'Correlation with prior studies showing the same asymmetry, or with CT/MRI confirming an accessory muscle, makes the diagnosis.',
          ],
          pearl: 'A triangular or round medial asymmetry on CC that disappears completely on MLO is the classic "Aunt Minnie" appearance of the sternalis muscle.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/sternalis-muscle',
          tags: ['breast', 'mammography', 'normal variant', 'anatomy'],
        },
    },
    {
      id: 'breast-special-012',
      front: {
        question: 'What are the imaging features of fat necrosis in the breast and how can it mimic malignancy?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Imaging features', value: [
              'Oil cyst (lucent, with eggshell calcification)',
              'Dystrophic calcifications',
              'Spiculated mass or architectural distortion',
              'Rim-enhancing mass on MRI',
            ] },
          { label: 'How it can mimic malignancy', value: 'Early fat necrosis presents as an irregular mass or architectural distortion, and on MRI shows rim enhancement, both of which can be indistinguishable from cancer at first glance.' },
          ],
          findings: [
            'Fat necrosis occurs after trauma, surgery, radiation, or spontaneously. Over time, it evolves from an irregular mass into oil cysts with peripheral eggshell calcification.',
          ],
          pearl: 'On MRI, fat necrosis demonstrates internal fat signal (T1 bright, dropping out on fat saturation), the key feature distinguishing its rim enhancement from true malignancy; a spiculated mass after surgery should prompt consideration of fat necrosis before cancer.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/fat-necrosis-of-the-breast',
          tags: ['breast', 'fat necrosis', 'MRI', 'mammography'],
        },
    },
  ]},

  { id: 'breast-inflammatory',   label: 'Inflammatory & Infectious', cards: [
    {
      id: 'breast-inflam-001',
      front: {
        question: 'What is mastitis, what organism most commonly causes it, and in what clinical setting is it most commonly seen?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Mastitis', value: 'Infection of the breast, most commonly caused by Staphylococcus aureus.' },
          { label: 'Most common clinical setting', value: 'Nursing or lactating mothers (lactational / puerperal mastitis); also seen in diabetic or immunocompromised patients and smokers.' },
          ],
          findings: [
            'Mastitis presents with breast pain, erythema, warmth, and induration, and is treated with antibiotics. Imaging is not typically performed unless symptoms persist after antibiotics or an abscess is suspected; mammography and ultrasound show focal or diffuse skin and trabecular thickening with breast edema.',
          ],
          pearl: 'Inflammatory breast cancer is the key differential: unlike mastitis, it is often painless and does not fully resolve with antibiotics, so a lack of response within 1-2 weeks should prompt skin biopsy to exclude IBC.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/mastitis',
          tags: ['breast', 'mastitis', 'infection', 'ultrasound'],
        },
    },
    {
      id: 'breast-inflam-002',
      front: {
        question: 'What are the sonographic features of a breast abscess and how is it managed?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Sonographic features', value: 'An oval or irregular heterogeneous complex mass with thick echogenic walls, indistinct margins, an echogenic halo, a hypervascular rim, and internal debris.' },
          { label: 'Management', value: 'Ultrasound-guided aspiration plus antibiotics, with the aspirate sent for culture.' },
          ],
          findings: [
            'Breast abscesses are most commonly subareolar in location and result from inadequately treated mastitis, usually due to Staph aureus. Surgical drainage is occasionally required for complex, multiloculated abscesses.',
          ],
          pearl: 'A purulent aspirate is sent for culture and sensitivity, not cytology.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-abscess',
          tags: ['breast', 'abscess', 'infection', 'ultrasound', 'intervention'],
        },
    },
    {
      id: 'breast-inflam-003',
      front: {
        question: 'What is idiopathic granulomatous mastitis and how does it present on imaging?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Idiopathic granulomatous mastitis', value: 'A rare chronic inflammatory condition in young, reproductive-age women with a history of prior lactation.' },
          { label: 'Mammography', value: 'Focal asymmetry or an irregular mass.' },
          { label: 'Ultrasound', value: 'Irregular, confluent hypoechoic masses with parallel orientation.' },
          { label: 'MRI', value: 'Segmental non-mass enhancement, mimicking breast cancer.' },
          ],
          findings: [
            'It is thought to be autoimmune or related to Corynebacterium infection, and pathology shows non-caseating granulomas; because imaging mimics breast cancer, biopsy is essential. The Corynebacterium-associated subtype tends to form fistulas.',
          ],
          pearl: 'Treatment is complex (steroids, methotrexate, antibiotics) with a prolonged course and frequent relapses.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/granulomatous-mastitis',
          tags: ['breast', 'granulomatous mastitis', 'inflammation', 'MRI'],
        },
    },
    {
      id: 'breast-inflam-004',
      front: {
        question: 'What is diabetic mastopathy and what are its characteristic imaging findings?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Diabetic mastopathy', value: 'Autoimmune stromal fibrosis occurring in patients with long-standing insulin-dependent diabetes.' },
          { label: 'Mammography', value: 'An ill-defined asymmetric density without calcifications.' },
          { label: 'Ultrasound', value: 'A hypoechoic mass with posterior shadowing, mimicking scirrhous carcinoma; biopsy is required.' },
          ],
          findings: [
            'Diabetic mastopathy results from an autoimmune reaction to matrix proteins altered by chronic hyperglycemia, presenting as a firm, sometimes painful, palpable mass that is often bilateral and subareolar. Core biopsy shows dense keloid-like fibrosis with lymphocytic infiltrate.',
          ],
          pearl: 'The posterior acoustic shadowing on ultrasound is due to dense stromal fibrosis and creates a convincing mimic of invasive ductal carcinoma, so biopsy is always required to exclude cancer.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/diabetic-mastopathy',
          tags: ['breast', 'diabetic mastopathy', 'ultrasound', 'benign'],
        },
    },
    {
      id: 'breast-inflam-005',
      front: {
        question: 'What is periductal mastitis (plasma cell mastitis) and what are its mammographic findings?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Periductal (plasma cell) mastitis', value: 'A benign inflammatory condition caused by irritating intraductal lipids from dilated ducts filled with fatty secretions.' },
          { label: 'Mammographic finding', value: 'Large, rod-like (secretory) calcifications pointing toward the nipple, seen in postmenopausal women.' },
          ],
          findings: [
            'These secretory calcifications are bilateral, follow ducts toward the nipple, and have a lucent center ("cigar-shaped with lucent center"); they are BI-RADS 2.',
          ],
          pearl: 'These large, bilateral secretory calcifications should not be confused with the fine linear branching calcifications of DCIS.',
          tags: ['breast', 'mastitis', 'calcifications', 'mammography', 'benign'],
        },
    },
    {
      id: 'breast-inflam-006',
      front: {
        question: 'How do you differentiate inflammatory breast cancer (IBC) from locally advanced breast cancer (LABC) clinically and radiologically?',
      },
      back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Inflammatory breast cancer (IBC)', 'Locally advanced breast cancer (LABC)'],
          rows: [
            { label: 'Onset', values: ['Rapid, under 3 months', 'Prolonged'] },
            { label: 'Typical age', values: ['Mid 50s', 'Mid 60s'] },
            { label: 'Metastases at presentation', values: ['~30%', '~10%'] },
            { label: 'Staging', values: ['T4d', 'Varies by size/extent'] },
            { label: 'Palpable mass', values: ['Often no discrete mass', 'Has a palpable mass'] },
          ],
          },
          findings: [
            'Both IBC and LABC present with locally advanced disease and may appear similar on mammography (skin thickening, dense breast). IBC is defined by dermal lymphatic invasion causing rapid inflammatory changes, while LABC represents direct tumor growth without dermal lymphatic involvement.',
          ],
          pearl: 'Skin biopsy confirming dermal lymphatic tumor emboli, together with clinical inflammatory signs, is the defining criterion for IBC; both entities are treated with mastectomy after neoadjuvant therapy.',
          tags: ['breast', 'IBC', 'LABC', 'malignancy', 'staging'],
        },
    },
    {
      id: 'breast-inflam-007',
      front: {
        question: 'What is ductal ectasia and in what clinical setting does it occur?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Ductal ectasia', value: 'Benign dilation of the subareolar ducts, representing involuted and ectatic major ducts as a normal aging change.' },
          { label: 'Clinical setting', value: 'Postmenopausal women; the most common benign cause of nipple discharge in this population.' },
          ],
          findings: [
            'It can produce green/yellow or occasionally bloody nipple discharge. On mammography it appears as tubular densities in the subareolar region, and ultrasound shows dilated anechoic or hypoechoic ductal structures. Galactography shows dilated ducts near the subareola with progressive tapering.',
          ],
          pearl: 'Ductal ectasia carries no malignant potential and is related to periductal mastitis, since both involve ectatic ducts.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/mammary-duct-ectasia',
          tags: ['breast', 'ductal ectasia', 'nipple discharge', 'benign'],
        },
    },
  ]},

  { id: 'breast-special2',       label: 'Normal Variants & Special Topics', cards: [
    {
      id: 'breast-sv-001',
      front: {
        question: 'What is Poland syndrome and how does it affect breast imaging?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Poland syndrome', value: 'Congenital unilateral absence of the pectoralis major muscle with associated ipsilateral breast hypoplasia or aplasia, rib anomalies, and often hand/finger anomalies (syndactyly).' },
          { label: 'Effect on breast imaging', value: 'The absent pectoralis creates a characteristic asymmetry on mammography: lack of the pectoralis shadow and sparse fibroglandular tissue on the affected side.' },
          ],
          findings: [
            'In women, the absent or hypoplastic breast is the most obvious finding. Reconstructive surgery is typically offered.',
          ],
          pearl: 'Poland syndrome carries no increased malignancy risk.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/poland-syndrome',
          tags: ['breast', 'Poland syndrome', 'congenital', 'anatomy', 'mammography'],
        },
    },
    {
      id: 'breast-sv-002',
      front: {
        question: 'Where does accessory breast tissue most commonly occur and how does it appear on mammography?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Most common location', value: 'The axilla, along the embryologic milk streak (mammary ridge).' },
          { label: 'Second most common location', value: 'The inframammary fold.' },
          { label: 'Mammographic appearance', value: 'Fibroglandular density projecting into the axilla on the MLO view.' },
          ],
          findings: [
            'Accessory breast tissue (polymastia) occurs along the embryologic mammary ridge extending from axilla to groin. Axillary accessory breast tissue can mimic axillary lymphadenopathy on clinical exam and undergoes the same physiological changes as normal breast tissue, including enlargement during pregnancy and lactation.',
          ],
          pearl: 'Accessory breast tissue can develop any breast pathology, including cancer; accessory nipples (polythelia) occur in about 2% of neonates along the same milk streak.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/accessory-breast-tissue',
          tags: ['breast', 'accessory breast', 'normal variant', 'mammography'],
        },
    },
    {
      id: 'breast-sv-003',
      front: {
        question: 'What are the expected mammographic changes throughout the menstrual cycle and how does this affect interpretation?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'Follicular phase (days 7-14)', clarifier: 'lowest density, best image quality (estrogen dominates, duct elongation)' },
            { label: 'Luteal phase (days 14-28)', clarifier: 'increased density; BPE and breast tenderness peak around days 27-30 (progesterone causes lobular proliferation)' },
            { label: 'Perimenopausal', clarifier: 'shortening of the follicular phase leads to relatively more progesterone, increasing pain and cyst formation' },
          ],
          findings: [
            'Mammography and MRI should ideally be performed in the follicular phase for optimal sensitivity.',
          ],
          pearl: 'HRT, especially combined estrogen-progestogen therapy, increases density and may cause fibroadenomas to grow.',
          tags: ['breast', 'physiology', 'menstrual cycle', 'MRI', 'mammography'],
        },
    },
    {
      id: 'breast-sv-004',
      front: {
        question: 'What imaging approach is recommended for a breast mass in a pregnant or lactating patient?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'Ultrasound', clarifier: 'first-line modality' },
            { label: 'Mammography', clarifier: 'can be performed if clinically indicated; radiation dose is low with abdominal shielding' },
            { label: 'MRI', clarifier: 'can be used without gadolinium' },
            { label: 'Biopsy', clarifier: 'safe, but carries a risk of milk fistula' },
          ],
          findings: [
            'Pregnancy and lactation cause a significant increase in breast density, especially in the third trimester, making mammography less sensitive and giving ultrasound higher sensitivity than mammography in lactating patients. Gadolinium crosses the placenta and is generally avoided in pregnancy.',
          ],
          pearl: 'If biopsy is performed during active lactation, ceasing breastfeeding before and after the procedure reduces the risk of milk fistula.',
          tags: ['breast', 'pregnancy', 'lactation', 'ultrasound', 'technique'],
        },
    },
    {
      id: 'breast-sv-005',
      front: {
        question: 'What is sclerosing adenosis, what does it look like on mammography, and why is it important?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Sclerosing adenosis', value: 'Benign lobular hyperplasia with associated fibrosis distorting glandular elements.' },
          { label: 'Mammographic appearance', value: 'Microcalcifications (amorphous or punctate), or a mass / architectural distortion.' },
          { label: 'Why it is important', value: 'It is a mimic of DCIS on imaging and a histologic finding associated with ADH upgrade at biopsy.' },
          ],
          findings: [
            'Sclerosing adenosis does not in itself carry significant malignant risk, but can be a background in which ADH or carcinoma arises; on histology, the distorted lobular architecture can be confused with IDC. It may be associated with radial scars.',
          ],
          pearl: 'If a core biopsy shows sclerosing adenosis alone with no atypia, 6-month follow-up imaging is the usual management.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/sclerosing-adenosis',
          tags: ['breast', 'sclerosing adenosis', 'calcifications', 'benign'],
        },
    },
    {
      id: 'breast-sv-006',
      front: {
        question: 'What is fibrocystic change, what are its imaging manifestations, and is it a risk factor for breast cancer?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Fibrocystic change', value: 'Essentially a normal variation of breast physiology in premenopausal women, including cysts, apocrine metaplasia, and mild stromal proliferation.' },
          { label: 'Imaging manifestations', value: 'Non-specific: cysts (simple or complicated), punctate or amorphous calcifications, and increased density.' },
          { label: 'Risk factor status', value: 'Fibrocystic change itself is NOT a risk factor for breast cancer; only its associated atypical forms (ADH, ALH) increase cancer risk.' },
          ],
          findings: [
            'It presents clinically as cyclical breast pain, often with palpable lumpiness. The diagnosis is never made on imaging alone.',
          ],
          pearl: 'Non-proliferative fibrocystic change carries no increased breast cancer risk, so histology is required to exclude atypia rather than relying on imaging alone.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/fibrocystic-change-of-the-breast',
          tags: ['breast', 'fibrocystic change', 'benign', 'mammography'],
        },
    },
    {
      id: 'breast-sv-007',
      front: {
        question: 'What are the key ultrasound features that differentiate a benign from a malignant solid breast mass, and what is the most specific US feature of malignancy?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Most specific malignant feature', value: 'Spiculated margins.' },
          { label: 'Second most specific malignant feature', value: 'Non-parallel (taller-than-wide) orientation.' },
          { label: 'Benign features', value: [
              'Circumscribed margins',
              'Parallel orientation',
              'Oval shape',
              'Hyperechogenicity',
            ] },
          ],
          findings: [
            'A single malignant feature makes a lesion at minimum BI-RADS 4. A width-to-height ratio greater than 1.4 suggests a benign lesion.',
          ],
          pearl: 'Posterior acoustic features (enhancement versus shadowing) and lesion size are indeterminate features and should not be used alone to differentiate benign from malignant.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-ultrasound',
          tags: ['breast', 'ultrasound', 'BI-RADS', 'malignancy'],
        },
    },
    {
      id: 'breast-sv-008',
      front: {
        question: 'What is the subcapsular line sign and keyhole/teardrop sign on breast MRI in the context of silicone implants?',
      },
      back: {
          questionType: 'findings',
          terms: [
            { label: 'Subcapsular line sign', clarifier: 'a thin layer of silicone between the implant shell and fibrous capsule' },
            { label: 'Keyhole / teardrop sign', clarifier: 'focal outpouching of silicone through the shell into the space between shell and capsule' },
          ],
          findings: [
            'Both signs indicate intracapsular silicone rupture but are less classic than the linguine sign. The subcapsular line represents early silicone leakage interposed between the implant wall and fibrous capsule; the keyhole/teardrop sign appears as a rounded silicone outpouching through a focal shell tear.',
          ],
          pearl: 'Radial folds (normal infoldings) always contact the periphery of the implant, which distinguishes them from these rupture signs, which do not.',
          tags: ['breast', 'implants', 'MRI', 'rupture'],
        },
    },
    {
      id: 'breast-sv-009',
      front: {
        question: 'What is the classic appearance of neurofibromatosis type 1 (NF1) on breast mammography?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Classic mammographic appearance', value: 'Multiple bilateral cutaneous masses outlined by air, representing cutaneous neurofibromas.' },
          { label: 'Breast cancer risk', value: 'NF1 confers a moderate increased risk of breast cancer.' },
          ],
          findings: [
            'NF1 (autosomal dominant) also features café au lait spots and Lisch nodules. Annual mammography, with or without MRI, is recommended given the moderate-risk classification.',
          ],
          pearl: 'Steatocystoma multiplex is the key differential: it shows innumerable fat-density, rather than soft-tissue-density, bilateral subcutaneous masses.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/neurofibromatosis-type-1',
          tags: ['breast', 'NF1', 'mammography', 'skin', 'normal variant'],
        },
    },
    {
      id: 'breast-sv-010',
      front: {
        question: 'What is steatocystoma multiplex and how does it appear on breast mammography?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Steatocystoma multiplex', value: 'A rare autosomal dominant condition of multiple intradermal cysts containing sebum.' },
          { label: 'Mammographic appearance', value: 'Innumerable fat-density subcutaneous masses bilaterally, an "Aunt Minnie" appearance.' },
          ],
          findings: [
            'Steatocystoma multiplex involves the sebaceous glands and can affect any skin surface; these masses are entirely benign.',
          ],
          pearl: 'The key finding is fat density (lucent), which distinguishes these masses from the soft-tissue-density neurofibromas of NF1; steatocystoma is associated with hamartomas in some cases.',
          tags: ['breast', 'steatocystoma', 'mammography', 'normal variant', 'benign'],
        },
    },
    {
      id: 'breast-sv-011',
      front: {
        question: 'What is a "second-look ultrasound" in the context of breast MRI and how often does it find a correlating lesion?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Second-look ultrasound', value: 'Targeted ultrasound performed to find an MRI correlate for a lesion seen only on MRI, allowing ultrasound-guided biopsy instead of MRI-guided biopsy.' },
          { label: 'Correlating lesion found', value: 'Approximately 56-57% of MRI-detected lesions.' },
          ],
          findings: [
            'It is performed by the radiologist with direct knowledge of the MRI findings (location, depth, quadrant). Masses and larger lesions are more likely to have a sonographic correlate than NME or small lesions.',
          ],
          pearl: 'Finding a correlate avoids the costlier, more time-sensitive MRI-guided biopsy in over half of cases.',
          tags: ['breast', 'MRI', 'ultrasound', 'second-look', 'biopsy'],
        },
    },
    {
      id: 'breast-sv-012',
      front: {
        question: 'What is pre-operative lesion localization and what are the options, including the advantages of radioactive seed localization over wire localization?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Localization options', value: [
              'Wire localization',
              'Radioactive seed (I-125)',
              'Magnetic seed',
              'Radar localization',
            ] },
          { label: 'Advantages of radioactive seed over wire', value: [
              'Can be placed up to 5 days before surgery',
              'More flexibility for radiologist approach and surgeon incision planning',
              'No external wire: better cosmesis and no migration risk',
            ] },
          ],
          findings: [
            'Pre-operative localization marks a non-palpable lesion for surgical excision. Traditional wire localization is placed the morning of surgery and requires a specific surgical incision path.',
          ],
          pearl: 'A radioactive seed cannot be placed under MRI guidance; bracketing with two or more wires or seeds marks the extent of a large lesion, and a specimen radiograph is always required to confirm retrieval.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/breast-lesion-localisation',
          tags: ['breast', 'intervention', 'localization', 'wire', 'radioactive seed'],
        },
    },
    {
      id: 'breast-sv-013',
      front: {
        question: 'What are MRI indications specific to breast implant evaluation and what sequences are used?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Indications', value: [
              'Suspected implant rupture, especially intracapsular silicone',
              'Prior inconclusive mammography or ultrasound',
              'Evaluation of peri-implant fluid collections',
            ] },
          { label: 'Sequences used', value: 'T2-weighted fat-saturated (silicone-sensitive), silicone-only, and silicone-suppression sequences; no gadolinium for implant evaluation.' },
          ],
          findings: [
            'The T2-weighted fat-saturated (STIR) sequence maximizes silicone signal while suppressing fat. Silicone-only sequences can selectively highlight silicone to confirm extracapsular silicone in lymph nodes or parenchyma.',
          ],
          pearl: 'If cancer screening is also needed in a patient with implants, a standard contrast-enhanced breast MRI protocol is performed in addition to the implant-specific sequences.',
          tags: ['breast', 'implants', 'MRI', 'technique'],
        },
    },
    {
      id: 'breast-sv-014',
      front: {
        question: 'What is the "accordion effect" in the context of biopsy marker clips, and what mammographic view is obtained after clip placement?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Accordion effect', value: 'Migration of a biopsy marker clip away from the biopsy site, occurring because clip deployment happens in the compressed breast, which then expands post-compression.' },
          { label: 'Mammographic view obtained after clip placement', value: 'An orthogonal view, the perpendicular view not used for the biopsy, to assess for clip migration.' },
          ],
          findings: [
            'Marker clips are placed in the biopsy cavity to mark the sampled site for future wire or seed localization. Clip migration is most problematic with stereotactic biopsy.',
          ],
          pearl: 'A migrated clip must be accounted for at surgery, since it is critical for subsequent wire or seed localization.',
          tags: ['breast', 'intervention', 'biopsy', 'clip', 'mammography'],
        },
    },
    {
      id: 'breast-sv-015',
      front: {
        question: 'What is the radiation dose in a standard two-view bilateral screening mammogram and what is the MQSA phantom dose limit?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Typical screening mammogram dose', value: 'Approximately 2 mGy per view, about 8 mGy for a bilateral two-view (four-view) study.' },
          { label: 'MQSA phantom dose limit', value: 'Under 3 mGy per image, for a standard phantom of 50% glandularity and 4.2 cm thickness.' },
          ],
          findings: [
            'The MQSA dose limit applies to the phantom, not directly to patients; there are no patient dose limits in MQSA. Dense breasts require more radiation and may exceed 3 mGy per view in actual patients, which is acceptable.',
          ],
          pearl: 'Digital mammography uses higher beam quality (kVp), reducing dose compared to screen-film, while DBT may deliver a slightly higher dose than 2D digital mammography per exam but provides superior information.',
          tags: ['breast', 'mammography', 'radiation dose', 'MQSA', 'physics'],
        },
    },
    {
      id: 'breast-sv-016',
      front: {
        question: 'What is harmonic imaging in breast ultrasound and what are the advantages and limitations compared to conventional B-mode?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Harmonic imaging', value: 'Uses the second harmonic frequency (2x the transmitted frequency) to generate images.' },
          { label: 'Advantages', value: [
              'Less artifact',
              'Better lesion conspicuity',
              'Simpler cysts appear cleaner',
            ] },
          { label: 'Limitation', value: 'Compound imaging (a related technique) can obscure posterior acoustic features, such as the shadowing of ILC.' },
          ],
          findings: [
            'Tissue harmonic imaging reduces noise and surface reverberation artifacts, making cysts appear more anechoic and lesions more conspicuous.',
          ],
          pearl: 'Because compound imaging can suppress posterior acoustic shadowing, radiologists should stay aware of post-processing settings when evaluating for shadowing lesions such as ILC.',
          tags: ['breast', 'ultrasound', 'technique', 'harmonic imaging'],
        },
    },
  ]},

  { id: 'breast-pathways',       label: 'Pathways & Next Steps',    cards: [
    {
      id: 'breast-path-001',
      front: {
        question: 'A screening mammogram shows a new round, circumscribed, isodense mass. What is the appropriate next step?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Assessment', value: 'BI-RADS 0; a screening study can never be given BI-RADS 4 or 5, regardless of how suspicious the finding appears.' },
          { label: 'Next step', value: 'Recall for diagnostic workup, including spot compression views and targeted ultrasound.' },
          ],
          findings: [
            'If ultrasound shows a simple cyst, the mass can be downgraded to BI-RADS 2. If a mass with benign features is confirmed instead, it may receive BI-RADS 3.',
          ],
          pearl: 'On a screening exam, only BI-RADS 0, 1, or 2 are valid final assessments; any finding needing more workup is BI-RADS 0.',
          tags: ['breast', 'BI-RADS', 'screening', 'mammography', 'pathway'],
        },
    },
    {
      id: 'breast-path-002',
      front: {
        question: 'A 45-year-old woman on her first mammogram has a focal asymmetry that persists on spot compression. Ultrasound shows no correlate. What is the appropriate management?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Assessment', value: 'BI-RADS 3 (probably benign), since this is a focal asymmetry with no ultrasound correlate on a baseline exam, carrying under 1% risk of malignancy.' },
          { label: 'Management', value: 'Short-interval follow-up at 6 months.' },
          ],
          findings: [
            'If stable at 6-month and 12-month follow-up, the interval can be extended to annual; 2-3 years of stability allows reclassification as BI-RADS 2.',
          ],
          pearl: 'This designation requires a baseline exam with a completed full diagnostic workup; a palpable finding generally is not given BI-RADS 3, and a developing asymmetry is never BI-RADS 3.',
          tags: ['breast', 'BI-RADS', 'asymmetry', 'pathway', 'mammography'],
        },
    },
    {
      id: 'breast-path-003',
      front: {
        question: 'A 32-year-old woman presents with a palpable breast lump. Ultrasound shows an oval, parallel, circumscribed, homogeneously hypoechoic mass. What is the management?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Assessment', value: 'BI-RADS 3 (probably benign), consistent with fibroadenoma.' },
          { label: 'Management', value: 'Short-interval follow-up at 6 months (some practices advocate core biopsy instead, given palpability).' },
          { label: 'Additional consideration', value: 'Mammography is not required in women under 30, but should be considered in the 30-39 age group.' },
          ],
          findings: [
            'The described features are classic for a fibroadenoma. A mass meeting strict BI-RADS 3 ultrasound criteria (oval, parallel, circumscribed, not highly hypoechoic, with an echogenic capsule) has a false-negative rate of only 0.5%.',
          ],
          pearl: 'Palpability in this age group is why some practices favor core biopsy (BI-RADS 4A) over BI-RADS 3 for a definitive diagnosis and patient reassurance.',
          tags: ['breast', 'fibroadenoma', 'ultrasound', 'BI-RADS', 'pathway'],
        },
    },
    {
      id: 'breast-path-004',
      front: {
        question: 'A 55-year-old woman has a spiculated mass on mammography. Core biopsy returns fibrocystic change. What is the next step?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Assessment', value: 'Discordant result: fibrocystic change does not explain a spiculated mass, which carries over 95% probability of malignancy as a BI-RADS 5 finding.' },
          { label: 'Recommendation', value: 'Surgical excision.' },
          ],
          findings: [
            'Radiologic-pathologic concordance requires that the biopsy result explains the imaging finding. If the original biopsy had targeted the correct lesion, the discordant result still mandates re-excision.',
          ],
          pearl: 'A BI-RADS 4 lesion with a benign biopsy result may be concordant if the benign finding could plausibly explain the imaging, unlike a BI-RADS 5 lesion, which is always discordant with a benign result.',
          tags: ['breast', 'concordance', 'biopsy', 'pathway', 'BI-RADS'],
        },
    },
    {
      id: 'breast-path-005',
      front: {
        question: 'What is the appropriate next imaging step for a woman with known breast cancer and negative axillary ultrasound who is considering breast-conserving therapy?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Next imaging step', value: 'Breast MRI for extent-of-disease evaluation, to detect multifocal/multicentric disease and assess the contralateral breast.' },
          ],
          findings: [
            'Breast MRI changes surgical management in approximately 10-16% of patients by detecting additional ipsilateral foci, and in 3-5% by finding contralateral cancer not seen on mammography (versus 0.1-2% by mammography alone). MRI can also assess pectoralis invasion and is the most accurate modality for tumor size.',
          ],
          pearl: 'MRI has false positives, so a negative MRI does not replace biopsy for a suspicious mammographic finding, and additional MRI-detected lesions require biopsy before mastectomy.',
          tags: ['breast', 'MRI', 'staging', 'pathway', 'extent of disease'],
        },
    },
    {
      id: 'breast-path-006',
      front: {
        question: 'A 50-year-old woman presents with bloody nipple discharge. Mammogram and ultrasound are negative. What is the next step?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Next step', value: 'MRI (or galactography) for further evaluation of pathologic nipple discharge, given the risk of papilloma or DCIS.' },
          ],
          findings: [
            'MRI is increasingly preferred over galactography since it is non-invasive, shows the entire ductal system, and can identify enhancing intraductal masses. Galactography remains an option when MRI is unavailable, and if a lesion is identified, biopsy or surgical excision is recommended.',
          ],
          pearl: 'MRI is never first-line for nipple discharge (mammography and ultrasound come first by age) and is not indicated for physiologic, milky, or bilateral discharge.',
          tags: ['breast', 'nipple discharge', 'MRI', 'galactography', 'pathway'],
        },
    },
    {
      id: 'breast-path-007',
      front: {
        question: 'What is the appropriate initial imaging workup for a woman under age 30 with a new breast lump?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'First-line study', value: 'Ultrasound (score 9).' },
          { label: 'Escalation path', value: 'Mammography is added only if ultrasound is suspicious for cancer, or if the clinical finding is striking despite a negative ultrasound; MRI is not appropriate for initial evaluation.' },
          ],
          findings: [
            'In women under 30, dense breast tissue reduces mammographic sensitivity and radiation concerns are greater, making ultrasound the most sensitive modality for this age group. If ultrasound is negative and the clinical finding is not alarming, clinical follow-up is appropriate instead.',
          ],
          pearl: 'MRI is never first-line for a palpable mass in any age group; fibroadenoma is the most common palpable mass in this demographic.',
          tags: ['breast', 'ACR', 'appropriateness', 'palpable', 'ultrasound', 'pathway'],
        },
    },
    {
      id: 'breast-path-008',
      front: {
        question: 'What is the appropriate management of a biopsy-proven fibroadenoma with atypia (ADH found within or adjacent to a fibroadenoma) on core biopsy?',
        hint: 'Think about upgrade rates',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Management', value: 'Surgical excision.' },
          { label: 'Why', value: 'ADH on core biopsy has a significant upstage rate (~20%) to DCIS or IDC at surgical excision, and this risk applies whether ADH is found alone or within/adjacent to a fibroadenoma.' },
          ],
          findings: [
            'ADH is considered a "DCIS-lite" lesion: the same histology as DCIS but involving fewer than 2 ducts. When ADH is found within or adjacent to a fibroadenoma, the concern is that a higher-grade lesion may have been sampled incompletely.',
          ],
          pearl: 'All five high-risk lesions (ADH, ALH, LCIS, radial scar, papilloma) found on core biopsy warrant excision, and ADH has the highest upstage rate among them.',
          tags: ['breast', 'ADH', 'biopsy', 'high-risk', 'pathway'],
        },
    },
    {
      id: 'breast-path-009',
      front: {
        question: 'A 62-year-old postmenopausal woman is found to have a solitary axillary lymph node mass with no palpable or mammographic breast primary. What is the next best step?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Next best step', value: 'Breast MRI.' },
          { label: 'Why', value: 'MRI is the best modality to detect an occult breast primary in a patient with axillary metastases and no identifiable primary on mammography or ultrasound, succeeding in about 70% of cases.' },
          ],
          findings: [
            'Finding the primary enables breast-conserving therapy; without MRI, mastectomy is typically required. Biopsy of the axillary node is needed to confirm metastatic carcinoma and establish estrogen receptor status.',
          ],
          pearl: 'If MRI is also negative, management proceeds to mastectomy versus axillary dissection plus whole-breast irradiation.',
          tags: ['breast', 'MRI', 'occult primary', 'staging', 'pathway'],
        },
    },
    {
      id: 'breast-path-010',
      front: {
        question: 'What is the workup when a skin thickening is identified on mammography in the absence of a focal mass?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Bilateral skin thickening', value: 'Usually benign or systemic in origin (CHF, renal failure, liver failure).' },
          { label: 'Unilateral skin thickening', value: 'More concerning; requires clinical correlation and consideration of inflammatory breast cancer, prior radiation, mastitis, or lymphatic obstruction.' },
          ],
          findings: [
            'Bilateral skin thickening suggests a systemic cause such as fluid overload from CHF, renal failure, or hepatic disease causing hypoalbuminemia. Radiation therapy usually produces unilateral skin thickening that peaks on the first post-RT mammogram and then regresses.',
          ],
          pearl: 'Unilateral skin thickening that worsens rather than improves after radiation should raise concern for recurrence or IBC, since IBC does not fully resolve with antibiotics.',
          tags: ['breast', 'skin thickening', 'mammography', 'IBC', 'pathway'],
        },
    },
    {
      id: 'breast-path-011',
      front: {
        question: 'What is the appropriate surveillance imaging after breast-conserving therapy (lumpectomy + radiation)?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Protocol', value: 'Diagnostic mammography at 6-12 months post-surgery (the first post-operative mammogram), then annual diagnostic mammography of the treated breast and annual screening mammography of the contralateral breast.' },
          ],
          findings: [
            'The first post-operative mammogram establishes the baseline appearance of the treated breast at maximum distortion, and all subsequent mammograms are compared to this baseline. Local recurrence occurs in 6-8% of patients and peaks at approximately 4 years post-treatment.',
          ],
          pearl: 'MRI may be added as an adjunct if the mammogram is limited by dense tissue or implants; early recurrence (under 3 years) tends to occur at the original tumor bed, while later recurrence may represent a new primary elsewhere.',
          tags: ['breast', 'post-treatment', 'surveillance', 'lumpectomy', 'pathway'],
        },
    },
    {
      id: 'breast-path-012',
      front: {
        question: 'What is the "camel nose" sign on mammography and what does it represent?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Camel nose sign', value: 'A technical positioning artifact on the MLO view in which the breast has not been adequately pulled "up and out" by the technologist, creating a double-hump appearance at the inferior breast.' },
          { label: 'What it represents', value: 'Inadequate positioning, requiring a repeat view (BI-RADS 0 for the technical repeat).' },
          ],
          findings: [
            'The sign occurs when the inferior breast folds on itself during MLO positioning, usually from not using the proper "sweep up and out" technique. This reduces the amount of inferior breast tissue included and may obscure pathology.',
          ],
          pearl: 'Motion blur is another technical artifact that similarly requires a repeat view, from inadequate compression or patient motion.',
          tags: ['breast', 'mammography', 'technique', 'artifact', 'BI-RADS'],
        },
    },
    {
      id: 'breast-path-013',
      front: {
        question: 'When is MRI-guided biopsy required vs. when can ultrasound-guided biopsy be used for an MRI-detected lesion?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Step 1', value: 'Perform a thorough second-look targeted ultrasound; a correlate is found in 56-57% of cases.' },
          { label: 'If a correlate is found', value: 'Ultrasound-guided biopsy (preferred: simpler, faster, cheaper).' },
          { label: 'If no correlate is found', value: 'MRI-guided biopsy is required (needs gadolinium, is time-sensitive, uses a 9-11 gauge vacuum-assisted device, and always places a marker clip post-biopsy).' },
          ],
          findings: [
            'MRI-guided biopsy is the gold standard for MRI-only lesions but is expensive and technically demanding; for it, the lesion must be targeted before contrast washout obscures it, and a lateral approach is preferred to maximize access to posterior tissue.',
          ],
          pearl: 'The post-biopsy marker clip confirms sampling occurred at the correct location.',
          tags: ['breast', 'MRI', 'biopsy', 'intervention', 'pathway'],
        },
    },
    {
      id: 'breast-path-014',
      front: {
        question: 'What is the recommended surveillance protocol for a patient with LCIS found on core needle biopsy?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Standard management', value: 'Increased surveillance: clinical breast exam every 6 months, annual mammography, with or without annual breast MRI if lifetime risk exceeds 20%.' },
          { label: 'Exception', value: 'Pleomorphic LCIS, or cases where clinical or imaging concern remains, may warrant surgical excision instead.' },
          ],
          findings: [
            'LCIS is classically occult on imaging and usually found incidentally at biopsy. It confers an 11x increased lifetime risk of breast cancer but is not itself an obligate cancer precursor; classic LCIS is generally managed with surveillance plus chemoprevention (tamoxifen or raloxifene).',
          ],
          pearl: 'LCIS can progress to ILC or IDC, though this is not obligatory; the risk is about 1-2% per year.',
          tags: ['breast', 'LCIS', 'high-risk', 'pathway', 'surveillance'],
        },
    },
    {
      id: 'breast-path-015',
      front: {
        question: 'What is the imaging approach to a patient presenting with a hot, swollen, red breast that partially responds to antibiotics over 2 weeks?',
      },
      back: {
          questionType: 'define',
          parts: [
          { label: 'Key principle', value: 'Partial response to antibiotics does NOT exclude IBC; IBC can partially improve with antibiotics but does not fully resolve, unlike mastitis.' },
          { label: 'Required action', value: 'Skin punch biopsy to confirm or exclude IBC; breast MRI may assist in identifying the primary lesion.' },
          ],
          findings: [
            'Inflammatory breast cancer is the most important diagnosis to exclude in a red, swollen breast. Any breast infection that incompletely resolves after 1-2 weeks of antibiotics warrants skin punch biopsy.',
          ],
          pearl: 'Skin punch biopsy confirms dermal lymphatic tumor emboli; remember that IBC is staged T4d regardless of tumor size.',
          tags: ['breast', 'IBC', 'mastitis', 'pathway', 'biopsy'],
        },
    },
  ]},
]