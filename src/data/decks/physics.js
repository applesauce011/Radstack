// ============================================================
// RadStack — Imaging Physics Deck
// ============================================================
// Naming convention: physics-[section]-[###]
// ============================================================

export const physicsSubsections = [
  // ──────────────────────────────────────────────────────────
  // CONTRAST MEDIA
  // ──────────────────────────────────────────────────────────
  {
    id: 'physics-contrast',
    label: 'Contrast Media',
    cards: [
      {
        id: 'physics-contrast-001',
        front: {
          question: 'A patient with a prior moderate allergic-type contrast reaction requires an urgent CT with IV contrast. What premedication regimen is appropriate, and what is the minimum time required for it to be effective?',
          hint: 'IV steroids have a specific minimum lead time.',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Emergent premedication regimen', value: 'Hydrocortisone 200 mg IV at 5 hours and 1 hour before contrast, plus diphenhydramine 50 mg IV 1 hour prior.' },
          { label: 'Minimum effective lead time', value: '4 hours; IV steroids given sooner than this have not been shown to reduce reaction risk.' },
          ],
          findings: [
            'For elective cases, oral prednisone 50 mg at 13, 7, and 1 hour pre-procedure is used instead. Premedication reduces but does not eliminate reaction risk; prior severe allergic-type reactions are a relative contraindication to re-exposure.',
          ],
          pearl: 'A repeat reaction is most likely to mirror the prior reaction in severity, but may be worse or milder.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/iodinated-contrast-media-adverse-reactions',
          tags: ['contrast', 'allergy', 'premedication', 'safety', 'iodinated'],
        },
      },
      {
        id: 'physics-contrast-002',
        front: {
          question: 'What are the three severity classifications of acute contrast reactions, and which category requires immediate medical management?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Three severity classifications', value: [
              'Mild: self-limited, no treatment needed',
              'Moderate: not immediately life-threatening, may require treatment',
              'Severe: life-threatening, requires immediate treatment',
            ] },
          { label: 'Category requiring immediate medical management', value: 'Severe reactions: anaphylaxis, laryngeal edema with stridor, severe bronchospasm with hypoxia, cardiovascular collapse.' },
          ],
          findings: [
            'Mild reactions include transient flushing, nausea, urticaria, and rhinorrhea. Moderate reactions include bronchospasm, severe urticaria, facial/tongue swelling without dyspnea, and vasovagal reactions requiring treatment.',
          ],
          pearl: 'Bronchospasm with hypoxia is severe and warrants epinephrine.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/iodinated-contrast-media-adverse-reactions',
          tags: ['contrast', 'allergy', 'anaphylaxis', 'safety', 'iodinated'],
        },
      },
      {
        id: 'physics-contrast-003',
        front: {
          question: 'A patient in the scanner develops hypotension and bradycardia after IV contrast injection. What is the diagnosis and first-line treatment?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Vasovagal reaction: a non-allergic (physiochemotoxic) reaction characterized by bradycardia plus hypotension.' },
          { label: 'First-line treatment', value: 'Legs elevated/Trendelenburg position, IV fluids, and atropine 0.5 mg IV if poorly responsive (up to 3 mg total).' },
          ],
          pearl: 'Bradycardia + hypotension = vasovagal (non-allergic); tachycardia + hypotension = anaphylaxis (allergic), which is instead treated with epinephrine.',
          tags: ['contrast', 'vasovagal', 'anaphylaxis', 'safety', 'treatment'],
        },
      },
      {
        id: 'physics-contrast-004',
        front: {
          question: 'What is the treatment for severe allergic-type contrast reaction with anaphylaxis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Treatment for severe allergic-type reaction with anaphylaxis', value: [
              'Epinephrine IM 1:1,000, 0.3 mL (0.3 mg) -- preferred in most settings',
              'Or epinephrine IV 1:10,000, 1 mL (0.1 mg), for existing IV access',
              'Plus oxygen, IV fluids, Trendelenburg position',
              'May repeat epinephrine up to 1 mg total',
            ] },
          ],
          findings: [
            'Anaphylaxis presents with hypotension and tachycardia (distinguishing it from vasovagal reactions, which have bradycardia), along with diffuse erythema, urticaria, bronchospasm, or angioedema.',
          ],
          pearl: 'IV epinephrine concentration (1:10,000) is 10x more dilute than IM (1:1,000); do not confuse the two.',
          tags: ['contrast', 'anaphylaxis', 'epinephrine', 'treatment', 'emergency'],
        },
      },
      {
        id: 'physics-contrast-005',
        front: {
          question: 'A patient with a shellfish allergy is referred for contrast-enhanced CT. Does this increase their risk of an iodinated contrast reaction compared to other allergies?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Does shellfish allergy increase contrast reaction risk?', value: 'No. Shellfish or seafood allergy does not confer greater risk of an iodinated contrast reaction than any other allergy; this is a historical myth, since shellfish allergy is caused by proteins (tropomyosin), not iodine.' },
          ],
          findings: [
            'Having any allergy (food, drug, or environmental) is a mild risk factor for contrast reactions, but shellfish allergy is not a specific risk factor beyond this baseline.',
          ],
          pearl: 'Asthma IS a specific, more significant risk factor for allergic-type contrast reactions.',
          tags: ['contrast', 'allergy', 'iodinated', 'safety', 'risk'],
        },
      },
      {
        id: 'physics-contrast-006',
        front: {
          question: 'What eGFR threshold is most commonly used to stratify risk for contrast-induced nephropathy (CIN) with IV iodinated contrast?',
        },
        back: {
          questionType: 'threshold',
          rule: {
            pre: 'eGFR',
            value: '< 30 mL/min/1.73m²',
            post: 'is the most commonly used threshold for high risk of contrast-induced nephropathy (CIN) with IV iodinated contrast.',
          },
          findings: [
            'At eGFR >= 45, IV iodinated contrast is not an independent risk factor for AKI. At eGFR 30-44, CIN is exceptionally rare. At eGFR < 30, careful risk-benefit assessment is required. Patients with end-stage renal disease on chronic dialysis can generally receive standard contrast doses, with attention to volume status.',
          ],
          pearl: 'Gadolinium-based contrast agents are not known to cause CIN.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/contrast-induced-nephropathy',
          tags: ['contrast', 'nephropathy', 'CIN', 'iodinated', 'renal'],
        },
      },
      {
        id: 'physics-contrast-007',
        front: {
          question: 'A diabetic patient on metformin requires IV contrast for an urgent CT. When should metformin be withheld, and for how long after contrast?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'When to withhold metformin', value: 'Patients with normal renal function: no need to withhold. Patients with multiple comorbidities: withhold at the time of contrast.' },
          { label: 'How long to withhold after contrast', value: '48 hours.' },
          ],
          findings: [
            'Metformin itself is not nephrotoxic, but if contrast causes AKI (PC-AKI), metformin can accumulate and rarely cause lactic acidosis. Withholding applies to patients with multiple comorbidities, not just those with abnormal renal function.',
          ],
          pearl: 'Metformin does NOT need to be withheld before gadolinium-based contrast.',
          tags: ['contrast', 'metformin', 'iodinated', 'renal', 'safety'],
        },
      },
      {
        id: 'physics-contrast-008',
        front: {
          question: 'What is the effect of iodinated contrast on radioactive iodine (I-131) thyroid therapy, and what timing is recommended?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Effect on I-131 thyroid therapy', value: 'Iodinated contrast reduces thyroid I-131 uptake by ~50% for up to one week, by saturating the iodine pool and competing with radioiodine uptake.' },
          { label: 'Recommended timing', value: 'Avoid iodinated contrast for one month prior to planned I-131 therapy, to allow iodine washout.' },
          ],
          tags: ['contrast', 'thyroid', 'iodinated', 'nuclear medicine', 'I-131'],
        },
      },
      {
        id: 'physics-contrast-009',
        front: {
          question: 'Is iodinated contrast safe to administer during pregnancy? What about gadolinium?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Iodinated contrast', 'Gadolinium'],
          rows: [
            { label: 'Safety in pregnancy', values: ['Acceptable if medically necessary; no confirmed teratogenicity, though placental crossing occurs', 'Should NOT be given; accumulates in amniotic fluid indefinitely'] },
            { label: 'Key concern', values: ['Informed consent recommended', 'Risk of free gadolinium ion dissociation'] },
          ],
          },
          tags: ['contrast', 'pregnancy', 'gadolinium', 'iodinated', 'safety'],
        },
      },
      {
        id: 'physics-contrast-010',
        front: {
          question: 'A breastfeeding mother receives gadolinium contrast. What counseling should she receive about breastfeeding after the examination?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Counseling for a breastfeeding mother after gadolinium', value: 'Breastfeeding can safely continue without interruption; less than 0.04% of the maternal dose enters breast milk, and of that only 1% is absorbed by the infant GI tract, for a total infant dose of ~0.0004% of the maternal dose.' },
          ],
          findings: [
            'The plasma half-life of gadolinium contrast is ~2 hours. The ACR and major bodies support continued breastfeeding without a mandatory pump-and-dump period, though mothers who are concerned may choose to abstain for 24 hours.',
          ],
          pearl: 'The same reasoning applies to iodinated contrast: less than 0.01% is absorbed by the infant.',
          tags: ['contrast', 'gadolinium', 'breastfeeding', 'safety', 'MRI'],
        },
      },
      {
        id: 'physics-contrast-011',
        front: {
          question: 'What is nephrogenic systemic fibrosis (NSF), and which patients are at highest risk?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Nephrogenic systemic fibrosis (NSF)', value: 'Diffuse fibrosis of skin, subcutaneous tissue, and visceral organs caused by gadolinium exposure in patients with severely reduced renal function.' },
          { label: 'Highest-risk patients', value: 'eGFR < 30 mL/min/1.73m² or acute kidney injury.' },
          ],
          findings: [
            'NSF risk ranges from 1-7% after a single gadolinium exposure in patients with ESRD. Free gadolinium ion dissociation from the chelate, in the setting of slow renal clearance, is believed to trigger the fibrotic reaction. Group I agents (gadodiamide, gadopentetate dimeglumine, gadoversetamide) carry the highest risk.',
          ],
          pearl: 'Only one confirmed case of NSF has been reported with eGFR > 30.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/nephrogenic-systemic-fibrosis',
          tags: ['gadolinium', 'NSF', 'renal', 'MRI', 'contrast'],
        },
      },
      {
        id: 'physics-contrast-012',
        front: {
          question: 'What is the most serious complication of IV contrast extravasation, and when should surgical consultation be obtained?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most serious complication of IV contrast extravasation', value: 'Compartment syndrome.' },
          { label: 'When to obtain surgical consultation', value: 'Progressive swelling/pain, altered tissue perfusion, change in sensation or strength, skin ulceration, or blistering.' },
          ],
          findings: [
            'Iodinated contrast is toxic to soft tissue and skin; the use of automatic injectors increases risk of large-volume extravasation. Elevation of the extremity is recommended, though without strong evidence; there is no evidence favoring warm vs. cold compresses.',
          ],
          tags: ['contrast', 'extravasation', 'iodinated', 'complication', 'safety'],
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // X-RAY & FLUOROSCOPY PHYSICS
  // ──────────────────────────────────────────────────────────
  {
    id: 'physics-xray',
    label: 'X-Ray & Fluoroscopy',
    cards: [
      {
        id: 'physics-xray-001',
        front: {
          question: 'What two mechanisms generate X-rays in a standard radiographic tube, and what is the approximate proportion of each?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Bremsstrahlung (braking radiation)', clarifier: '~90%; a spectrum of energies from electrons deflected by the tungsten nuclear field' },
            { label: 'Characteristic radiation', clarifier: '~10%; fixed energy, from an ejected K-shell electron being replaced' },
          ],
          findings: [
            'Tungsten\'s K-edge is 70 keV, so characteristic X-rays are produced only when kV exceeds 70 kVp.',
          ],
          pearl: '99% of electron energy becomes heat; only 1% becomes X-rays.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/x-ray-production-2',
          tags: ['XR', 'physics', 'x-ray generation', 'bremsstrahlung', 'characteristic radiation'],
        },
      },
      {
        id: 'physics-xray-002',
        front: {
          question: 'What is the effect of increasing kVp by 15% on X-ray photon output and patient dose (when using automatic exposure control)?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Effect of a 15% kVp increase on photon output', value: 'Doubles photon output (+100%), since X-ray production is proportional to (kV)^2.' },
          { label: 'Effect on patient dose with AEC', value: 'AEC halves the mAs to maintain receptor dose, so the net effect is: same image density, lower patient dose, and lower image contrast (more Compton scatter at higher energies).' },
          ],
          pearl: 'This is the basis of the "15% rule" in radiographic technique.',
          tags: ['XR', 'kVp', 'mAs', 'dose', 'contrast', 'physics'],
        },
      },
      {
        id: 'physics-xray-003',
        front: {
          question: 'What are the three types of X-ray interactions with matter, and which dominates in soft tissue at diagnostic radiography energies?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Coherent (Rayleigh) scatter', clarifier: '<5%, no dose contribution; negligible in diagnostic imaging' },
            { label: 'Compton scatter', clarifier: 'dominates at >25 keV in soft tissue; proportional to electron density/energy, main source of image noise/fog' },
            { label: 'Photoelectric effect', clarifier: 'dominates at <25 keV in soft tissue; proportional to Z^3/E^3, absorbs the photon completely, produces contrast between tissues of different atomic number' },
          ],
          pearl: 'Photoelectric absorption means all photon energy is deposited locally, so it contributes more dose per interaction.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/photoelectric-effect',
          tags: ['XR', 'physics', 'Compton', 'photoelectric', 'attenuation'],
        },
      },
      {
        id: 'physics-xray-004',
        front: {
          question: 'What is the half-value layer (HVL), and what are the typical HVL values for mammography, standard radiography, and CT?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Half-value layer (HVL)', value: 'The thickness of material that attenuates 50% of the incident beam, measured in aluminum.' },
          { label: 'Typical HVL values', value: [
              'Mammography: 0.3 mm Al',
              'Standard radiography: 3 mm Al',
              'CT: 8-9 mm Al',
            ] },
          ],
          findings: [
            'A higher HVL means a more penetrating (harder) beam with more high-energy photons. State regulations require radiographic beam quality of HVL > 2.5 mm Al at 80 kVp.',
          ],
          pearl: 'Mammography uses a much softer beam (lower kV, Mo target), hence its very low HVL.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/half-value-layer',
          tags: ['XR', 'HVL', 'beam quality', 'mammography', 'CT', 'physics'],
        },
      },
      {
        id: 'physics-xray-005',
        front: {
          question: 'What is the heel effect, what causes it, and how is it used advantageously in mammography?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Heel effect', value: 'Reduced X-ray intensity at the anode side of the beam, from self-attenuation within the anode.' },
          { label: 'Main cause', value: 'The anode angle (~15°): a smaller angle produces a more pronounced heel effect, since X-rays produced deeper in the anode must travel through more anode material.' },
          { label: 'Use in mammography', value: 'The cathode (high-intensity side) is directed toward the chest wall, where breast tissue is thickest, to improve image uniformity.' },
          ],
          pearl: 'Mnemonic: Anode toward nipple, Cathode toward chest wall.',
          tags: ['XR', 'heel effect', 'mammography', 'anode', 'physics'],
        },
      },
      {
        id: 'physics-xray-006',
        front: {
          question: 'What is the Bucky factor, and what is its typical value in radiography?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Bucky factor', value: 'The ratio of incident radiation to transmitted radiation through a grid, representing the relative increase in dose required when using a grid.' },
          { label: 'Typical value', value: '5-10 (e.g., mAs increases from 40 to 200).' },
          ],
          findings: [
            'Grids reduce scatter reaching the detector, improving contrast, but absorb some primary radiation (~30%) and all scatter, so mAs must be increased proportionally to maintain image density. A grid ratio of 8-12:1 is typical.',
          ],
          pearl: 'Grids are not used for extremity radiography, because bone has high Z (less scatter) and the part is not very thick.',
          tags: ['XR', 'grid', 'Bucky factor', 'scatter', 'dose', 'physics'],
        },
      },
      {
        id: 'physics-xray-007',
        front: {
          question: 'What are the three types of digital X-ray detectors, and what material is used in each?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Photostimulable phosphor (CR)', clarifier: 'barium fluorohalide (BaFBr), read out by a red laser emitting blue light' },
            { label: 'Scintillator (indirect flat panel, DR)', clarifier: 'cesium iodide (CsI); converts X-rays to light, then a photodiode converts light to charge' },
            { label: 'Photoconductor (direct flat panel, DR)', clarifier: 'selenium (Se); converts X-rays directly to charge, with no light intermediate' },
          ],
          findings: [
            'Light spreading in indirect DR limits resolution. Direct DR gives better resolution but poorer X-ray absorption (selenium K-edge is only 13 keV). CsI has a K-edge of ~35 keV, making it a good absorber at diagnostic energies.',
          ],
          pearl: 'Selenium is used in digital mammography.',
          tags: ['XR', 'digital detector', 'CR', 'DR', 'physics'],
        },
      },
      {
        id: 'physics-xray-008',
        front: {
          question: 'What three factors cause image blur (reduced resolution) in radiography, and which does NOT affect image contrast?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Focal spot blur', clarifier: 'increases with larger focal spot size and shorter source-to-object or longer object-to-detector distance' },
            { label: 'Motion blur', clarifier: 'related to exposure time; reduced by shorter exposure times' },
            { label: 'Receptor blur', clarifier: 'from intensifying screen thickness; faster (thicker) screens blur more' },
          ],
          findings: [
            'None of these three blur sources affect image contrast; contrast is determined by subject contrast (kV, tissue differences, scatter) and detector contrast, which are independent of resolution.',
          ],
          pearl: 'Collimation is unique among technique factors in that it improves image quality AND reduces dose at the same time.',
          tags: ['XR', 'resolution', 'blur', 'image quality', 'physics'],
        },
      },
      {
        id: 'physics-xray-009',
        front: {
          question: 'In fluoroscopy, what is the federal regulatory dose rate limit, and what happens when high-dose mode is activated?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Federal regulatory dose rate limit', value: 'Standard limit: 100 mGy/min entrance air kerma.' },
          { label: 'Effect of high-dose mode', value: 'Raises the limit to 200 mGy/min, and requires an audible/visual alarm.' },
          ],
          findings: [
            'Fluoroscopy operates at 1-5 mA (typically 3 mA), producing ~0.01 microGy/frame, about 500x less than a single chest X-ray. The low dose per frame is offset by the long acquisition times possible in complex procedures. Skin dose rate during continuous fluoroscopy is 10-30 mGy/min.',
          ],
          pearl: 'At 200 mGy/min in high-dose mode, 2 Gy can be delivered in 10 minutes, which approaches skin injury thresholds.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/fluoroscopy',
          tags: ['fluoroscopy', 'dose', 'radiation safety', 'physics', 'XR'],
        },
      },
      {
        id: 'physics-xray-010',
        front: {
          question: 'How does electronic magnification in fluoroscopy affect patient dose, and by how much?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Effect on patient dose', value: 'Halving the field of view (e.g., 10 cm to 5 cm) increases patient entrance air kerma by a factor of 4, as the AEC compensates for the dimmer image on the output phosphor.' },
          ],
          findings: [
            'When FOV is reduced by half, the image intensifier output becomes 4x dimmer from the smaller input area, and the AEC responds by increasing X-ray output 4-fold to restore brightness. Reducing FOV from 10 cm to 7 cm (a factor of ~1.4) doubles patient entrance kerma.',
          ],
          pearl: 'Magnification mammography increases dose by a similar mechanism; dose-spreading technique can reduce maximum skin dose in fluoroscopy.',
          tags: ['fluoroscopy', 'magnification', 'dose', 'physics', 'AEC'],
        },
      },
      {
        id: 'physics-xray-011',
        front: {
          question: 'What is the linear attenuation coefficient (µ), and what does the equation N = N₀ × e^(−µt) describe?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Linear attenuation coefficient (mu)', value: 'The fraction of photons removed per unit thickness of material (units: cm^-1).' },
          { label: 'What the equation N = N0 x e^(-mu*t) describes', value: 'Exponential attenuation: N is the transmitted photon count, N0 the incident photon count, and t the thickness; for mu < 0.1/cm, mu approximates the fraction of photons that interact.' },
          ],
          findings: [
            'The mass attenuation coefficient (mu/rho) is independent of density, allowing comparison between materials. HVL = 0.693/mu.',
          ],
          pearl: 'Because attenuation is exponential, doubling material thickness does not halve transmission twice; each successive layer removes fewer photons. Example: mu = 0.5/cm gives e^(-0.5) = 61% transmitted through 1 cm.',
          tags: ['XR', 'attenuation', 'physics', 'HVL', 'beam'],
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // MAMMOGRAPHY PHYSICS
  // ──────────────────────────────────────────────────────────
  {
    id: 'physics-mammo',
    label: 'Mammography Physics',
    cards: [
      {
        id: 'physics-mammo-001',
        front: {
          question: 'What target/filter combination is standard in mammography, and what characteristic X-ray energies does it produce?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Standard target/filter combination', value: 'Molybdenum (Mo) target with Mo filter.' },
          { label: 'Characteristic X-ray energies produced', value: '17 keV and 19 keV (average energy ~17 keV).' },
          ],
          findings: [
            'Mo has a K-edge of 20 keV; the Mo filter transmits the characteristic X-rays at 17 and 19 keV while attenuating lower energy (non-imaging) and higher energy (contrast-reducing) photons. For thicker/denser breasts, a rhodium (Rh) filter shifts the spectrum to higher energies, and an Rh target/Rh filter is used for the thickest breasts.',
          ],
          pearl: 'This average mammographic energy (~17 keV) is much lower than conventional radiography, maximizing photoelectric contrast between tissues.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/filters',
          tags: ['mammography', 'physics', 'molybdenum', 'target', 'X-ray'],
        },
      },
      {
        id: 'physics-mammo-002',
        front: {
          question: 'What is the federal regulatory limit for average glandular dose (AGD) in mammography, and what is typical?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Federal regulatory limit (MQSA)', value: 'Average glandular dose (AGD) < 3 mGy per view per breast.' },
          { label: 'Typical AGD', value: '~1.5-1.8 mGy per view (digital slightly lower).' },
          ],
          findings: [
            'AGD is the standard dose metric for mammography because glandular tissue is the radiosensitive component. Weekly MQSA phantom testing requires AGD < 3 mGy with a grid, or < 1 mGy without.',
          ],
          pearl: 'MQSA and the fluoroscopy 100/200 mGy/min limits are the only two federal dose regulations.',
          tags: ['mammography', 'dose', 'MQSA', 'AGD', 'radiation safety'],
        },
      },
      {
        id: 'physics-mammo-003',
        front: {
          question: 'What are the key technical parameters that distinguish mammography from standard radiography?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Lower kV', clarifier: '~25 kV, vs ~70-120 kV in standard radiography' },
            { label: 'Smaller focal spot', clarifier: '0.3 mm contact, 0.1 mm magnification' },
            { label: 'Longer exposure time', clarifier: '~1 s vs ~50 ms' },
            { label: 'Higher mAs', clarifier: '~100 mAs' },
            { label: 'Lower grid ratio', clarifier: '5:1' },
            { label: 'Higher receptor dose', clarifier: '~200 microGy vs ~5 microGy in standard radiography' },
            { label: 'Single-emulsion film', clarifier: '' },
          ],
          findings: [
            'Mammography uses low kV to maximize photoelectric interactions, enhancing contrast between soft tissue structures of similar density, at the cost of much higher dose and longer exposure times. Breast compression reduces scatter, dose, motion blur, and tissue overlap. The heel effect is also exploited, with the cathode directed toward the chest wall.',
          ],
          tags: ['mammography', 'physics', 'technique', 'dose', 'kV'],
        },
      },
      {
        id: 'physics-mammo-004',
        front: {
          question: 'In magnification mammography, what is the magnification factor given SID = 65 cm and SOD = 35 cm, and what are the key technique changes vs. contact mammography?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Magnification factor (SID = 65 cm, SOD = 35 cm)', value: 'Magnification = SID/SOD = 65/35 = 1.85x.' },
          { label: 'Key technique changes vs. contact mammography', value: [
              '0.1 mm focal spot (mandatory, to prevent excessive focal spot blur at this magnification)',
              'No grid, since the air gap reduces scatter instead',
              '25 mA current',
              '3 second exposure, ~70 mAs total',
            ] },
          ],
          findings: [
            'Magnification mammography improves visualization of microcalcifications and lesion margins; dose is higher than contact mammography due to the magnification geometry and longer exposure.',
          ],
          pearl: 'Positioning too far gives excessive exposure time; too close gives focal spot blur.',
          tags: ['mammography', 'magnification', 'physics', 'focal spot', 'technique'],
        },
      },
      {
        id: 'physics-mammo-005',
        front: {
          question: 'What is the smallest visible microcalcification in digital mammography, and what monitor resolution is required?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Smallest visible microcalcification', value: '~150 microm (digital mammography pixel size is ~80 microm).' },
          { label: 'Required monitor resolution', value: '5 megapixel (~3,000 x 4,000 pixels, 24 MB at 2 bytes/pixel).' },
          ],
          findings: [
            'The smallest detectable microcalcifications are larger than the pixel size due to system MTF and noise. Dedicated high-resolution 5-megapixel monitors are required by MQSA for interpretation; standard 2-megapixel diagnostic monitors are insufficient.',
          ],
          tags: ['mammography', 'digital', 'resolution', 'physics', 'MQSA'],
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // CT PHYSICS
  // ──────────────────────────────────────────────────────────
  {
    id: 'physics-ct',
    label: 'CT Physics',
    cards: [
      {
        id: 'physics-ct-001',
        front: {
          question: 'What is a Hounsfield unit (HU), and what are the HU values for air, water, fat, soft tissue, and bone?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Hounsfield unit (HU)', value: 'HU = 1000 x (mu_tissue - mu_water) / mu_water, a normalized measure of linear attenuation relative to water.' },
          { label: 'Typical HU values', value: [
              'Air: -1000 HU',
              'Fat: -50 to -100 HU',
              'Water: 0 HU',
              'Soft tissue: ~30-60 HU',
              'Bone: 400-1000 HU',
            ] },
          ],
          findings: [
            '10 HU equals a 1% difference in contrast from water. A material with twice the attenuation of water measures 1000 HU. HU values are scanner-dependent to some degree, but the anchors (air = -1000, water = 0) are fixed.',
          ],
          pearl: 'Gray and white matter differ by only ~5 HU (0.5%), making unenhanced brain CT contrast highly dependent on technique.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hounsfield-unit',
          tags: ['CT', 'Hounsfield', 'physics', 'attenuation', 'density'],
        },
      },
      {
        id: 'physics-ct-002',
        front: {
          question: 'What is the CTDI (CT Dose Index), and how is CTDIvol calculated from CTDIw and pitch?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'CTDI (CT Dose Index)', value: 'The average phantom dose for one axial rotation. CTDIw = 2/3 CTDIp + 1/3 CTDIc.' },
          { label: 'CTDIvol from CTDIw and pitch', value: 'CTDIvol = CTDIw / pitch.' },
          ],
          findings: [
            'CTDI is measured using 16 cm (head) and 32 cm (body) phantoms; the 16 cm phantom always shows higher dose. Pitch < 1 (overlapping slices) increases CTDIvol; pitch > 1 decreases it. CTDIvol is independent of scan length.',
          ],
          pearl: 'Reference CTDIvol limits: adult head 75 mGy (16 cm phantom), adult abdomen 25 mGy (32 cm phantom), pediatric abdomen 20 mGy (16 cm phantom).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/ct-dose-index',
          tags: ['CT', 'CTDI', 'dose', 'physics', 'dosimetry'],
        },
      },
      {
        id: 'physics-ct-003',
        front: {
          question: 'What is the Dose Length Product (DLP), and how is it used to estimate effective dose?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Dose Length Product (DLP)', value: 'DLP = CTDIvol x scan length (mGy*cm); it accounts for scan length, making it more useful than CTDIvol alone for estimating total radiation risk.' },
          { label: 'Estimating effective dose from DLP', value: 'Effective dose (mSv) = DLP x a body-part conversion factor: chest 0.019 mSv/mGy*cm, abdomen 0.017, head 0.0023.' },
          ],
          findings: [
            'Conversion factors vary by body region due to different radiosensitive organ densities. Example: an abdominal CT with DLP 900 mGy*cm gives an effective dose of 900 x 0.017 = 15.3 mSv.',
          ],
          pearl: 'Chest has a higher conversion factor than abdomen due to the radiosensitive breast and lung tissue; the neck factor is 0.0054.',
          tags: ['CT', 'DLP', 'effective dose', 'dosimetry', 'physics'],
        },
      },
      {
        id: 'physics-ct-004',
        front: {
          question: 'What are typical effective radiation doses for common CT examinations, and how do they compare to background radiation?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Typical effective doses', value: [
              'Head CT: ~2 mSv',
              'Chest CT: ~7 mSv',
              'Abdomen CT: ~8 mSv',
              'Pelvis CT: ~6 mSv',
            ] },
          { label: 'Comparison to background radiation', value: 'Background radiation is ~3 mSv/year, so a head CT is roughly 2 years of background exposure.' },
          ],
          findings: [
            'A chest CT delivers roughly 70 times the dose of a PA chest radiograph (0.1 mSv). These figures are estimates; actual doses depend on patient size, protocol, and scanner. CT accounts for ~50% of medical radiation exposure despite being only ~15% of imaging studies.',
          ],
          pearl: 'For comparison: mammography ~0.4 mSv, barium enema ~8 mSv, lumbar spine XR ~1.5 mSv.',
          tags: ['CT', 'dose', 'effective dose', 'radiation safety', 'dosimetry'],
        },
      },
      {
        id: 'physics-ct-005',
        front: {
          question: 'How does pitch affect image quality and radiation dose in helical CT?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'Pitch definition', value: 'Table movement per rotation divided by beam collimation.' },
          ],
          comparisonTable: {
          columns: ['Pitch < 1 (overscan)', 'Pitch > 1 (underscan)'],
          rows: [
            { label: 'Acquisition', values: ['Overlapping', 'Gaps'] },
            { label: 'Dose', values: ['Increased', 'Decreased'] },
            { label: 'Image quality', values: ['Increased (more data per location)', 'Decreased SNR, possible artifacts'] },
          ],
          },
          findings: [
            'At pitch = 1, the table moves exactly one beam width per rotation, with no overlap or gap. Higher pitch is used to reduce dose or scan a large area quickly (e.g., trauma); lower pitch improves volumetric sampling.',
          ],
          pearl: 'Because CTDIvol = CTDIw/pitch, a pitch of 2 halves the dose and a pitch of 0.5 doubles it.',
          tags: ['CT', 'pitch', 'dose', 'helical', 'physics'],
        },
      },
      {
        id: 'physics-ct-006',
        front: {
          question: 'What are the main CT artifacts and their causes?',
          hint: 'Think about metal, motion, beam hardening, and reconstruction geometry.',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Beam hardening', clarifier: 'dark bands between dense structures (e.g., posterior fossa streaks, between the shoulders), from preferential absorption of lower-energy photons' },
            { label: 'Ring artifact', clarifier: 'detector malfunction' },
            { label: 'Metal artifact', clarifier: 'streaks from high-density implants, from photon starvation and beam hardening' },
            { label: 'Partial volume averaging', clarifier: 'structures smaller than the slice thickness average with adjacent tissue, giving falsely low attenuation' },
            { label: 'Motion', clarifier: 'blurring or misregistration' },
            { label: 'Helical interpolation', clarifier: 'artifacts from the reconstruction geometry' },
          ],
          pearl: 'MARS (metal artifact reduction software) is used to reduce metal artifact.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/ct-artifacts',
          tags: ['CT', 'artifacts', 'beam hardening', 'metal', 'physics'],
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // RADIATION DOSIMETRY & SAFETY
  // ──────────────────────────────────────────────────────────
  {
    id: 'physics-dosimetry',
    label: 'Radiation Dosimetry & Safety',
    cards: [
      {
        id: 'physics-dosimetry-001',
        front: {
          question: 'Define exposure, absorbed dose, equivalent dose, and effective dose, and give the SI unit for each.',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Exposure', clarifier: 'Coulombs/kg; charge liberated per mass of air' },
            { label: 'Absorbed dose', clarifier: 'Gray, Gy = J/kg; energy deposited per unit mass' },
            { label: 'Equivalent dose', clarifier: 'Sievert, Sv; absorbed dose x radiation weighting factor (Wr)' },
            { label: 'Effective dose', clarifier: 'Sievert, Sv; equivalent dose x tissue weighting factor (Wt), summed over all organs' },
          ],
          findings: [
            'For diagnostic X-rays, Wr = 1, so Gray = Sievert. Effective dose accounts for differential organ radiosensitivity (Wt = 0.12 for marrow, colon, lung, breast; Wt = 0.01 for bone, brain, skin) and is the quantity used for population risk estimates.',
          ],
          pearl: 'High-LET radiation (alpha) has Wr = 20. Also: 1 Gy = 100 rad; 1 Sv = 100 rem; 1 Bq = 1 disintegration/sec; 1 Ci = 3.7x10^10 Bq.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/effective-dose',
          tags: ['dosimetry', 'effective dose', 'Sievert', 'Gray', 'radiation safety'],
        },
      },
      {
        id: 'physics-dosimetry-002',
        front: {
          question: 'What are the occupational dose limits for radiation workers, and how do they compare to limits for the general public and pregnant workers?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Radiation worker (effective dose)', clarifier: '50 mSv/year' },
            { label: 'Radiation worker (eyes)', clarifier: '150 mSv/year' },
            { label: 'Radiation worker (all other organs)', clarifier: '500 mSv/year' },
            { label: 'General public', clarifier: '1 mSv/year' },
            { label: 'Pregnant worker (fetus)', clarifier: '0.5 mSv/month, ~5 mSv/pregnancy total' },
          ],
          findings: [
            'The occupational limit of 50 mSv/year is based on ALARA (as low as reasonably achievable). The lower public limit reflects the lack of occupational benefit.',
          ],
          pearl: 'The fetal dose limit (5 mSv/pregnancy) is actually higher than the 1 mSv/year public limit, reflecting different risk assumptions. A lead apron attenuates measured dose by a factor of 20.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/radiation-dose-limits',
          tags: ['dosimetry', 'dose limits', 'radiation safety', 'occupational', 'pregnancy'],
        },
      },
      {
        id: 'physics-dosimetry-003',
        front: {
          question: 'What is the average annual background radiation dose in the United States, and what is the largest contributor?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Average annual background radiation (US)', value: '~3 mSv/year, excluding medical exposure.' },
          { label: 'Largest contributor', value: 'Radon (~55% of background); an alpha emitter with a 3-day half-life, whose parent radionuclide is radium (half-life 1,600 years).' },
          ],
          findings: [
            'Background radiation sources include radon, cosmic rays, terrestrial radiation, and internal radioactivity. Radon is a decay product of uranium/radium in soil and accumulates in poorly ventilated buildings; despite its short physical half-life, its biological impact is significant because it decays by alpha emission directly in lung tissue.',
          ],
          pearl: 'Radon causes ~20,000 lung cancer deaths per year in the US; the radiation weighting factor for alpha particles is 20.',
          tags: ['dosimetry', 'background radiation', 'radon', 'radiation safety', 'nuclear medicine'],
        },
      },
      {
        id: 'physics-dosimetry-004',
        front: {
          question: 'What is the inverse square law, and how does it apply to radiation protection in fluoroscopy?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Inverse square law', value: 'Intensity is proportional to 1/distance^2; doubling distance reduces intensity to 1/4.' },
          { label: 'Application in fluoroscopy', value: 'Increasing source-to-skin distance decreases patient entrance dose; the operator stands as far as practical to minimize scatter exposure.' },
          ],
          findings: [
            'The inverse square law applies to point sources in air. For operators, scatter dose falls off rapidly with distance; at 1 m from the patient, scatter is <0.1% of the patient dose. This underlies the time-distance-shielding principles of radiation protection.',
          ],
          pearl: 'In magnification fluoroscopy, decreasing source-to-skin distance (tube closer) increases patient skin dose.',
          tags: ['dosimetry', 'inverse square law', 'fluoroscopy', 'radiation protection', 'physics'],
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // RADIATION BIOLOGY
  // ──────────────────────────────────────────────────────────
  {
    id: 'physics-radiobiology',
    label: 'Radiation Biology',
    cards: [
      {
        id: 'physics-radiobiology-001',
        front: {
          question: 'What is the difference between deterministic and stochastic radiation effects? Give an example of each.',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Deterministic', 'Stochastic'],
          rows: [
            { label: 'Threshold', values: ['Yes; severity increases with dose above threshold', 'No; probability (not severity) increases with dose'] },
            { label: 'Example', values: ['Cataract, skin erythema, sterility', 'Radiation-induced cancer, heritable mutations'] },
          ],
          },
          findings: [
            'Below a deterministic threshold, the probability of the effect is zero; above it, severity increases. Stochastic effects have no safe threshold under the linear-no-threshold (LNT) model, so any dose carries some small probability of cancer induction.',
          ],
          pearl: 'The LNT model is most accurate for solid tumors (latency up to 25 years); the linear-quadratic model better fits leukemia risk (latency 5-7 years).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/stochastic-effects',
          tags: ['radiation biology', 'deterministic', 'stochastic', 'physics', 'safety'],
        },
      },
      {
        id: 'physics-radiobiology-002',
        front: {
          question: 'What are the threshold doses and timescales for the major deterministic skin effects from radiation exposure?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Transient early erythema', clarifier: '2 Gy, days 1-2' },
            { label: 'Robust (main) erythema', clarifier: '6 Gy, 10-14 days' },
            { label: 'Temporary epilation', clarifier: '3 Gy, ~3 weeks' },
            { label: 'Permanent epilation', clarifier: '7 Gy' },
            { label: 'Moist desquamation', clarifier: '15 Gy, ~4 weeks' },
            { label: 'Vascular damage', clarifier: '>20 Gy' },
            { label: 'Ulceration/necrosis', clarifier: 'a late effect' },
          ],
          findings: [
            'These thresholds are clinically important for interventional radiology procedures with long fluoroscopy times.',
          ],
          pearl: 'The posterior pole of the lens is most sensitive; cataract formation can occur with as little as 2 Gy, and high-LET radiation (neutrons, alpha particles) is much more effective at inducing cataracts. The earliest biomarker of radiation exposure is a lymphocyte decrease at 0.5 Gy.',
          tags: ['radiation biology', 'skin dose', 'deterministic', 'fluoroscopy', 'safety'],
        },
      },
      {
        id: 'physics-radiobiology-003',
        front: {
          question: 'What are the LD 50/60, LD 50/5, and LD 50/2 doses in whole-body radiation exposure, and what organ system failure causes each?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'LD 50/60 (3-4 Gy)', clarifier: 'hematopoietic failure (bone marrow)' },
            { label: 'LD 50/5 (10 Gy)', clarifier: 'GI syndrome (bowel mucosal denudation; small bowel most sensitive)' },
            { label: 'LD 50/2 (100 Gy)', clarifier: 'cerebrovascular syndrome' },
          ],
          findings: [
            'LD 50/X means the dose lethal to 50% of the population within X days. The hematopoietic syndrome is the most clinically relevant at diagnostic imaging exposures (accidental high-dose); the GI syndrome results from stripping of intestinal mucosa; cerebrovascular syndrome from massive doses causes rapid death from brain edema and vascular collapse.',
          ],
          pearl: 'Radiosensitivity ranking: lymphocytes/marrow > GI > CNS.',
          tags: ['radiation biology', 'LD50', 'whole body radiation', 'hematopoietic', 'physics'],
        },
      },
      {
        id: 'physics-radiobiology-004',
        front: {
          question: 'What is the estimated cancer risk from acute radiation exposure, and what is the risk of leukemia specifically?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Cancer risk from acute radiation exposure', value: '~8%/Gy, from atomic bomb survivor data (chronic exposure, e.g., in radiation workers, carries about half this risk, ~4%/Gy).' },
          { label: 'Leukemia risk specifically', value: '~1%/Sv for an acute dose, with a shorter latency (5-7 years) than solid tumors (up to 25 years).' },
          ],
          findings: [
            'The most radiosensitive tissue in the body is the thyroid gland; Marshall Islanders exposed to nuclear weapon fallout developed thyroid tumors. Dial painters who licked radium brushes developed bone sarcomas.',
          ],
          pearl: 'The doubling dose for heritable mutation is ~1 Gy.',
          tags: ['radiation biology', 'cancer risk', 'stochastic', 'leukemia', 'physics'],
        },
      },
      {
        id: 'physics-radiobiology-005',
        front: {
          question: 'What are the radiation effects on the fetus at different gestational ages, and what dose limit applies to pregnant radiation workers?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Weeks 0-2', clarifier: 'all-or-nothing (abortion or no effect)' },
            { label: 'Weeks 2-6', clarifier: 'congenital malformations' },
            { label: 'Weeks 8-15', clarifier: 'mental retardation (40%/Sv), childhood cancer, reduced head diameter; the most sensitive CNS period' },
            { label: 'Weeks 15-25', clarifier: 'mental retardation (10%/Sv)' },
          ],
          findings: [
            'The most radiosensitive period overall is the embryonic period (weeks 2-8), when organogenesis occurs. The fetal dose limit for pregnant radiation workers is 0.5 mSv/month (5 mSv/pregnancy).',
          ],
          pearl: 'Effects described are for significant exposures (~2 Gy); diagnostic imaging doses are far below these thresholds. A lead apron reduces externally measured scatter dose to the fetus by a factor of 20.',
          tags: ['radiation biology', 'fetal dose', 'pregnancy', 'radiation safety', 'physics'],
        },
      },
      {
        id: 'physics-radiobiology-006',
        front: {
          question: 'What are Ataxia Telangiectasia and Xeroderma Pigmentosum, and how do they relate to radiation sensitivity?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Ataxia Telangiectasia', 'Xeroderma Pigmentosum'],
          rows: [
            { label: 'Defect', values: ['Autosomal recessive ATM gene mutation; impaired DNA double-strand break repair', 'Impaired DNA nucleotide excision repair'] },
            { label: 'Radiation sensitivity', values: ['Increased sensitivity to X-rays (ionizing radiation)', 'Increased sensitivity to UV light; NORMAL ionizing radiation repair'] },
          ],
          },
          findings: [
            'AT patients have a defective ATM kinase, critical for recognizing and repairing ionizing radiation-induced double-strand breaks. XP patients cannot repair UV-induced pyrimidine dimers. AT is also associated with cerebellar ataxia, telangiectasias, immunodeficiency, and markedly increased lymphoma/leukemia risk.',
          ],
          pearl: 'Key distinction: AT is radiosensitive, XP is photosensitive. Free radicals mediate the majority of radiation-induced DNA damage.',
          tags: ['radiation biology', 'DNA repair', 'ataxia telangiectasia', 'radiosensitivity', 'physics'],
        },
      },
      {
        id: 'physics-radiobiology-007',
        front: {
          question: 'What is the linear no-threshold (LNT) model, and what dose-response model is used for leukemia risk?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Linear no-threshold (LNT)', 'Linear-quadratic (L-Q)'],
          rows: [
            { label: 'Used for', values: ['Solid tumor risk estimation', 'Leukemia risk estimation'] },
            { label: 'Dose-response', values: ['Cancer risk increases linearly with dose, with no safe threshold', 'Risk increases steeply at intermediate doses (faster than linear)'] },
            { label: 'Latency', values: ['Up to 25 years', '5-7 years'] },
          ],
          },
          findings: [
            'The LNT model underpins all radiation protection regulations and individual dose risk counseling; it assumes that even single-photon interactions may initiate carcinogenesis. The L-Q model for leukemia reflects different biology, since leukemia may require multiple cellular events.',
          ],
          pearl: 'LNT is considered conservative and may overestimate low-dose risk. The risk of a heritable effect is 0.2%/Sv.',
          tags: ['radiation biology', 'LNT', 'risk model', 'stochastic', 'cancer'],
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // MRI PHYSICS
  // ──────────────────────────────────────────────────────────
  {
    id: 'physics-mri',
    label: 'MRI Physics',
    cards: [
      {
        id: 'physics-mri-001',
        front: {
          question: 'What pulse sequence parameters determine T1 weighting versus T2 weighting on MRI?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'T1-weighted', clarifier: 'short TR, short TE; fat bright, water dark' },
            { label: 'T2-weighted', clarifier: 'long TR, long TE; water bright, fat intermediate' },
            { label: 'Proton density', clarifier: 'long TR, short TE; highest SNR, lowest contrast' },
          ],
          findings: [
            'T1 contrast depends on TR: a short TR means tissues with short T1 (fat, subacute blood) have more longitudinal recovery between pulses, giving higher signal. T2 contrast depends on TE: a long TE means only tissues with long T2 (water, CSF, edema) retain signal.',
          ],
          pearl: 'Mnemonic: Water is bright on T2; fat is bright on T1. Gray-white matter differ by only 0.5% at 1.5T, so T1 weighting exploits their different relaxation times.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/mri-pulse-sequences',
          tags: ['MRI', 'T1', 'T2', 'TR', 'TE', 'physics'],
        },
      },
      {
        id: 'physics-mri-002',
        front: {
          question: 'What is T1 relaxation (longitudinal relaxation) and T2 relaxation (transverse relaxation)?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['T1 relaxation (longitudinal)', 'T2 relaxation (transverse)'],
          rows: [
            { label: 'Definition', values: ['Time for longitudinal magnetization to recover to 63% of equilibrium after an RF pulse', 'Time for transverse magnetization to decay to 37% of its initial value'] },
            { label: 'Mechanism', values: ['Spin-lattice relaxation (energy exchange with the lattice)', 'Spin-spin relaxation (loss of phase coherence)'] },
          ],
          },
          findings: [
            'After an RF pulse flips spins into the transverse plane, longitudinal recovery (T1) and transverse decay (T2) occur simultaneously. T2* includes both T2 decay and dephasing from magnetic field inhomogeneities; gradient echo sequences are T2*-sensitive, while spin echo refocuses T2* with a 180° pulse to yield true T2.',
          ],
          pearl: 'T2* is shorter than T2 because of field inhomogeneities. Water has both a long T1 and a long T2.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/t1-relaxation',
          tags: ['MRI', 'T1', 'T2', 'relaxation', 'physics'],
        },
      },
      {
        id: 'physics-mri-003',
        front: {
          question: 'What factors affect signal-to-noise ratio (SNR) in MRI?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Voxel volume', clarifier: 'larger voxels improve SNR but reduce resolution' },
            { label: 'NEX (number of excitations)', clarifier: 'SNR improves with the square root of NEX, but scan time increases linearly' },
            { label: 'Field strength (B)', clarifier: 'higher field strength improves SNR roughly linearly' },
            { label: 'Receiver bandwidth', clarifier: 'wider bandwidth reduces SNR, but speeds acquisition and reduces chemical shift artifact' },
          ],
          findings: [
            'Voxel volume = FOV^2/matrix x slice thickness. SNR is proportional to signal intensity x voxel volume x sqrt(NEX) / sqrt(bandwidth) x field strength.',
          ],
          pearl: 'Doubling NEX only gives sqrt(2) times the SNR, at the cost of double the scan time.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/signal-to-noise-ratio-mri',
          tags: ['MRI', 'SNR', 'physics', 'field strength', 'voxel'],
        },
      },
      {
        id: 'physics-mri-004',
        front: {
          question: 'What MRI safety hazard is caused by quenching, and what is the fringe field limit?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Hazard caused by quenching', value: 'Superconducting coils lose superconductivity, causing rapid helium release that displaces oxygen in the room, creating an asphyxiation risk requiring immediate evacuation.' },
          { label: 'Fringe field limit', value: '5 Gauss (0.5 mT): the boundary of the controlled access area.' },
          ],
          findings: [
            'Quenching can be triggered by liquid helium failure, mechanical shock, or a deliberate emergency magnet shutdown. The 5 Gauss line is where pacemakers may malfunction and ferromagnetic objects become dangerous.',
          ],
          pearl: 'The FDA also regulates static fields >4T, time-varying fields causing severe discomfort, RF deposition causing >1°C core temperature rise, and acoustic noise >140 dB.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/mri-safety',
          tags: ['MRI', 'safety', 'quenching', 'fringe field', 'physics'],
        },
      },
      {
        id: 'physics-mri-005',
        front: {
          question: 'What is SAR (specific absorption rate) in MRI, and what factors increase it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'SAR (specific absorption rate)', value: 'RF power absorbed per unit mass (W/kg); the key safety parameter for RF heating.' },
          { label: 'Factors that increase SAR', value: [
              'More images per unit time',
              'Higher flip angles',
              'Shorter TR',
              'Higher field strength',
              'Larger patient size',
              'Certain RF waveforms and coil types',
            ] },
          ],
          findings: [
            'Conductive loops (crossed patient arms, ECG leads, unconnected surface coils) concentrate RF energy and cause focal burns. Metal implants can also heat significantly.',
          ],
          pearl: 'SAR is reduced by decreasing flip angle, increasing TR, or using parallel imaging. The FDA regulatory trigger is a >1°C core body temperature rise.',
          tags: ['MRI', 'SAR', 'RF heating', 'safety', 'physics'],
        },
      },
      {
        id: 'physics-mri-006',
        front: {
          question: 'What causes MRI acoustic noise, and what parameter governs the FDA oversight threshold?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Cause of MRI acoustic noise', value: 'Vibration of gradient coils (which perform spatial encoding) from rapidly applied gradient magnetic fields, via the Lorentz force.' },
          { label: 'FDA oversight threshold', value: '>140 dB.' },
          ],
          findings: [
            'MRI noise can exceed 130 dB, equivalent to a jet engine, and hearing protection is required. Rapidly switching gradients can also cause peripheral nerve stimulation through induced electric fields in body tissue, which is also FDA regulated.',
          ],
          pearl: 'The noise comes from the gradient system, not the RF system.',
          tags: ['MRI', 'acoustic noise', 'gradient', 'safety', 'physics'],
        },
      },
      {
        id: 'physics-mri-007',
        front: {
          question: 'At what gestational age is MRI considered safe, and is gadolinium contraindicated in pregnancy?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Gestational age at which MRI is safe', value: 'Any stage of pregnancy; no controlled studies show harm, though careful risk-benefit consideration is used, particularly in the first trimester.' },
          { label: 'Gadolinium contraindication', value: 'Contraindicated throughout pregnancy, since it crosses the placenta, accumulates in amniotic fluid, and the free gadolinium ion may remain there indefinitely with unknown consequences.' },
          ],
          pearl: 'MRI uses no ionizing radiation, so it is preferred over CT in pregnancy when possible.',
          tags: ['MRI', 'pregnancy', 'gadolinium', 'safety', 'physics'],
        },
      },
      {
        id: 'physics-mri-008',
        front: {
          question: 'What common MRI artifacts arise from chemical shift, susceptibility, and motion, and how is each mitigated?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Chemical shift', clarifier: 'dark band at fat-water interfaces in the frequency-encode direction, from the fat/water resonance frequency difference (~3.5 ppm, ~220 Hz at 1.5T); mitigated with fat suppression or a wider bandwidth' },
            { label: 'Susceptibility', clarifier: 'signal void around metal or air; mitigated with spin echo instead of GRE, or metal artifact reduction software (MARS)' },
            { label: 'Motion', clarifier: 'ghosting in the phase-encode direction; mitigated with breath-hold, cardiac gating, or saturation bands' },
          ],
          findings: [
            'GRE sequences are highly susceptibility-sensitive (no 180° refocusing), making them ideal for detecting hemorrhage (blooming) but problematic near metal.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/mri-artifacts',
          tags: ['MRI', 'artifacts', 'chemical shift', 'susceptibility', 'physics'],
        },
      },
      {
        id: 'physics-mri-009',
        front: {
          question: 'What is k-space in MRI, and how does the center vs. periphery of k-space relate to image contrast and resolution?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'K-space', value: 'The raw data matrix in the spatial frequency domain (Fourier space); each point contains global image information, and the Fourier transform converts k-space to image space.' },
          ],
          comparisonTable: {
          columns: ['Center of k-space', 'Periphery of k-space'],
          rows: [
            { label: 'Spatial frequencies', values: ['Low', 'High'] },
            { label: 'Determines', values: ['Image contrast and overall brightness', 'Image detail, edges, and resolution'] },
          ],
          },
          findings: [
            'In fast spin echo (TSE/FSE), different k-space lines are filled at different echo times; the echo time at which the center of k-space is filled (effective TE) determines image contrast. Parallel imaging (GRAPPA, SENSE) undersamples k-space to speed acquisition.',
          ],
          pearl: 'A corrupted k-space center causes severe contrast loss.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/k-space',
          tags: ['MRI', 'k-space', 'Fourier', 'physics', 'resolution'],
        },
      },
      {
        id: 'physics-mri-010',
        front: {
          question: 'What are the common MRI pulse sequences and their key clinical applications?',
          hint: 'Think SE, GRE, FSE/TSE, STIR, FLAIR, EPI, GRE.',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'SE/FSE', clarifier: 'the standard T1/T2 workhorse' },
            { label: 'GRE (T2*)', clarifier: 'hemorrhage detection, liver iron, BOLD fMRI' },
            { label: 'STIR', clarifier: 'fat suppression (fluid bright, fat dark); insensitive to B1 inhomogeneity, works at any field strength' },
            { label: 'FLAIR', clarifier: 'CSF-suppressed T2; periventricular lesions, subarachnoid hemorrhage' },
            { label: 'DWI (EPI)', clarifier: 'acute stroke, abscess, cellularity' },
            { label: 'SSFP (balanced GRE)', clarifier: 'cardiac cine, bright blood' },
          ],
          findings: [
            'STIR suppresses fat by nulling it at its T1 null point using an inversion recovery pulse. FLAIR uses a long TI to null CSF T1 signal, leaving edematous brain tissue bright while suppressing CSF. DWI detects restriction of water motion; cytotoxic edema in acute stroke appears bright on DWI and dark on ADC within minutes.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/mri-pulse-sequences',
          tags: ['MRI', 'pulse sequences', 'STIR', 'FLAIR', 'DWI', 'physics'],
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // ULTRASOUND PHYSICS
  // ──────────────────────────────────────────────────────────
  {
    id: 'physics-ultrasound',
    label: 'Ultrasound Physics',
    cards: [
      {
        id: 'physics-us-001',
        front: {
          question: 'What is the speed of sound in soft tissue, and how do frequency, wavelength, and velocity relate?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Speed of sound in soft tissue', value: '~1540 m/s (assumed constant by ultrasound machines for distance calculation).' },
          { label: 'Relationship of frequency, wavelength, and velocity', value: 'v = f x lambda. Higher frequency gives shorter wavelength: better resolution but less penetration.' },
          ],
          findings: [
            'Speed varies by tissue (bone ~4000 m/s, air ~330 m/s); speed mismatches cause refraction artifacts. Unlike electromagnetic radiation, sound requires a medium and travels faster in denser materials. Example: for a 5 MHz transducer, lambda = 1540/5,000,000 = 0.31 mm.',
          ],
          pearl: 'Shallow structures use high frequency (10-15 MHz); deep structures use low frequency (2-5 MHz).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/ultrasound-physics',
          tags: ['ultrasound', 'frequency', 'wavelength', 'physics', 'resolution'],
        },
      },
      {
        id: 'physics-us-002',
        front: {
          question: 'What is axial resolution in ultrasound, how is it calculated, and how does it compare to lateral resolution?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'Axial resolution', value: 'Axial resolution = SPL/2 (spatial pulse length/2). Since SPL ~ 2 x lambda, axial resolution ~ lambda.' },
          ],
          comparisonTable: {
          columns: ['Axial resolution', 'Lateral resolution'],
          rows: [
            { label: 'Determined by', values: ['Pulse duration (shorter pulses, from damping the transducer, improve it)', 'Beam width'] },
            { label: 'Varies with depth?', values: ['No', 'Yes, worsens with depth'] },
            { label: 'Relative quality', values: ['Better', '~4x worse than axial; improves with focusing'] },
          ],
          },
          findings: [
            'Example values: at 4 MHz, axial resolution is ~0.5 mm; at 8 MHz, ~0.25 mm.',
          ],
          pearl: 'Higher frequency improves both axial and lateral resolution.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/axial-resolution-ultrasound',
          tags: ['ultrasound', 'resolution', 'axial', 'lateral', 'physics'],
        },
      },
      {
        id: 'physics-us-003',
        front: {
          question: 'What is tissue attenuation in ultrasound, and how is it calculated for a 4 MHz transducer imaging at 10 cm depth?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Tissue attenuation', value: '~0.5 dB/cm/MHz; it is frequency-dependent, so higher frequency transducers attenuate more rapidly.' },
          { label: 'Calculation for 4 MHz at 10 cm depth', value: '0.5 x 4 x 10 = 20 dB one-way; round-trip attenuation = 40 dB.' },
          ],
          findings: [
            'This is why high-frequency transducers (7-15 MHz) are used for superficial structures and lower frequencies (2-5 MHz) for deeper organs.',
          ],
          pearl: 'Time-gain compensation (TGC) electronically amplifies returning echoes from deeper structures to compensate for this depth-dependent attenuation, as a post-processing step that does not affect acoustic output (MI or TI).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/attenuation-ultrasound',
          tags: ['ultrasound', 'attenuation', 'frequency', 'TGC', 'physics'],
        },
      },
      {
        id: 'physics-us-004',
        front: {
          question: 'What is the Thermal Index (TI) and Mechanical Index (MI) in ultrasound, and at what thresholds does risk-benefit analysis apply?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Thermal Index (TI)', clarifier: 'the maximum temperature rise in tissue from US energy; risk-benefit analysis applies above TI > 1.0' },
            { label: 'Mechanical Index (MI)', clarifier: 'the likelihood of cavitation (peak rarefactional pressure / sqrt(frequency)); risk-benefit analysis applies above MI > 0.5' },
          ],
          findings: [
            'Cavitation (bubble formation) is more likely at high pressure (high MI) and low frequency. Stable cavitation is persistent microbubble oscillation; transient cavitation is a violent, more damaging collapse.',
          ],
          pearl: 'No biological effects have been observed below 1 W/cm2 spatial peak temporal average intensity. TGC and grayscale mapping do NOT affect TI or MI, since they are post-processing.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/thermal-index',
          tags: ['ultrasound', 'TI', 'MI', 'safety', 'cavitation', 'physics'],
        },
      },
      {
        id: 'physics-us-005',
        front: {
          question: 'What factors affect the acoustic output index (TI and MI) in ultrasound, and which do NOT?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Factors that AFFECT TI/MI (and acoustic output)', value: [
              'Frame rate',
              'Transmit power',
              'Frequency',
            ] },
          { label: 'Factors that do NOT affect TI/MI', value: [
              'Time-gain compensation (TGC)',
              'Grayscale mapping',
            ] },
          ],
          findings: [
            'Increasing frame rate requires more pulses per second, increasing average power output. Transmit power directly scales acoustic intensity, and frequency affects MI directly (it is in the denominator as sqrt(frequency)). TGC and grayscale mapping are post-processing steps that do not change the transmitted pulse or patient dose.',
          ],
          pearl: 'To reduce fetal ultrasound dose: decrease transmit power, decrease frame rate (dwell time), and use pulsed-wave Doppler sparingly.',
          tags: ['ultrasound', 'TI', 'MI', 'acoustic output', 'physics', 'safety'],
        },
      },
      {
        id: 'physics-us-006',
        front: {
          question: 'What is pulse repetition frequency (PRF) in ultrasound, and how does it limit maximum imaging depth?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Pulse repetition frequency (PRF)', value: 'The number of pulses emitted per second.' },
          { label: 'How it limits maximum imaging depth', value: 'Between pulses, the transducer listens for returning echoes; increasing PRF shortens this listening window, so max depth = 1540 / (2 x PRF). A typical PRF of ~4 kHz gives a max depth of ~19 cm.' },
          ],
          findings: [
            'PRF = frame rate x lines per frame.',
          ],
          pearl: 'Color Doppler uses high PRF and requires a tradeoff between depth, frame rate, and aliasing, since aliasing occurs when velocity exceeds the Nyquist limit (PRF/2).',
          tags: ['ultrasound', 'PRF', 'depth', 'Doppler', 'physics'],
        },
      },
      {
        id: 'physics-us-007',
        front: {
          question: 'What are the main ultrasound artifacts and their mechanisms?',
          hint: 'Think reverberation, shadowing, enhancement, side lobe, mirror image, refraction.',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Posterior acoustic shadowing', clarifier: 'a dense object (stone, bone) attenuates the beam; a key sign of calcification' },
            { label: 'Posterior acoustic enhancement', clarifier: 'a fluid-filled structure (cyst, bladder) attenuates less, giving a bright posterior rim; confirms a cystic structure' },
            { label: 'Reverberation', clarifier: 'multiple reflections between parallel interfaces (ring-down from pleural air, comet tail from metal)' },
            { label: 'Mirror image', clarifier: 'a reflective curved surface duplicates a structure, classically at the diaphragm' },
            { label: 'Side lobe', clarifier: 'off-axis energy, e.g. causing pseudosludge in the gallbladder' },
            { label: 'Refraction', clarifier: 'a speed difference bends the beam, per Snell\'s law' },
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/ultrasound-artifacts',
          tags: ['ultrasound', 'artifacts', 'shadowing', 'enhancement', 'reverberation', 'physics'],
        },
      },
      {
        id: 'physics-us-008',
        front: {
          question: 'What is the Doppler effect in ultrasound, and what is the Doppler equation?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Doppler effect', value: 'The frequency shift that occurs when the sound source and reflector are in relative motion.' },
          { label: 'Doppler equation', value: 'Delta-f = 2 x f0 x v x cos(theta) / c, where f0 is the transmitted frequency, v is velocity, theta is the angle between the beam and flow, and c is the speed of sound (1540 m/s).' },
          ],
          findings: [
            'The cosine term makes Doppler angle-dependent: at 0° (beam parallel to flow), cos(theta) = 1 for maximum sensitivity; at 90° (beam perpendicular to flow), cos(theta) = 0 for no Doppler signal. The optimal angle is 30-60°.',
          ],
          pearl: 'Aliasing occurs when the Doppler shift exceeds the Nyquist limit (PRF/2); CW Doppler has no aliasing but no range resolution, while PW Doppler has range resolution but can alias.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/doppler-shift',
          tags: ['ultrasound', 'Doppler', 'velocity', 'aliasing', 'physics'],
        },
      },
      {
        id: 'physics-us-009',
        front: {
          question: 'What is the near field (Fresnel zone) vs. far field (Fraunhofer zone) in ultrasound, and what determines near field length?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'Near field length', value: 'r^2 / lambda = r^2 x f / c, where r is transducer radius.' },
          ],
          comparisonTable: {
          columns: ['Near field (Fresnel zone)', 'Far field (Fraunhofer zone)'],
          rows: [
            { label: 'Beam behavior', values: ['Organized beam', 'Beam diverges'] },
            { label: 'Imaging quality', values: ['Good; most clinical imaging occurs here', 'Degrades: limited resolution and sensitivity'] },
          ],
          },
          findings: [
            'Near field length increases with transducer radius (quadratically) and frequency (linearly). Focusing concentrates the beam at a specific depth within the near field, improving lateral resolution at that depth at the expense of resolution at other depths.',
          ],
          pearl: 'Focusing only works within the near field.',
          tags: ['ultrasound', 'near field', 'Fresnel', 'Fraunhofer', 'physics'],
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // NUCLEAR MEDICINE PHYSICS
  // ──────────────────────────────────────────────────────────
  {
    id: 'physics-nucs',
    label: 'Nuclear Medicine Physics',
    cards: [
      {
        id: 'physics-nucs-001',
        front: {
          question: 'Define isobar, isotope, and isotone, and give an example of each.',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Isobars', clarifier: 'same atomic mass (A), different Z; e.g. I-131 and Xe-131' },
            { label: 'Isotopes', clarifier: 'same atomic number (Z, same element), different mass' },
            { label: 'Isotones', clarifier: 'same number of neutrons (N)' },
          ],
          findings: [
            'Atomic notation: A/Z X_N, where A = atomic mass (Z + N), Z = protons, N = neutrons. Radioactive decay changes the neutron-to-proton ratio to achieve stability; isobars become each other through beta decay (Z changes, A unchanged).',
          ],
          pearl: 'Mnemonic: IsotoPes = same Protons; IsotoNes = same Neutrons; Isobars = same mass (A).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/isotope',
          tags: ['nuclear medicine', 'physics', 'isotope', 'isobar', 'radioactivity'],
        },
      },
      {
        id: 'physics-nucs-002',
        front: {
          question: 'What type of radioactive decay occurs with neutron excess vs. proton excess, and what happens to atomic number (Z) in each?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Neutron excess', 'Proton excess'],
          rows: [
            { label: 'Decay mode', values: ['Beta-minus decay', 'Beta-plus decay or electron capture'] },
            { label: 'Mechanism', values: ['A neutron converts to a proton', 'A proton converts to a neutron'] },
            { label: 'Effect on Z', values: ['Increases by 1', 'Decreases by 1'] },
            { label: 'Mass number', values: ['Unchanged', 'Unchanged'] },
          ],
          },
          findings: [
            'Beta-minus decay: n -> p + e- + antineutrino; reactor-produced isotopes are neutron-rich. Beta-plus decay: p -> n + e+ + neutrino; the positron annihilates with an electron, producing two 511 keV gamma rays, the basis of PET imaging. Electron capture produces the same net result as beta-plus but emits a characteristic X-ray or Auger electron instead of a positron.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/beta-decay',
          tags: ['nuclear medicine', 'radioactive decay', 'beta decay', 'PET', 'physics'],
        },
      },
      {
        id: 'physics-nucs-003',
        front: {
          question: 'Which radionuclides decay by electron capture, and what is a useful mnemonic?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Radionuclides decaying by electron capture', value: 'Ga-67, In-111, I-123, and Tl-201; all four are cyclotron-produced.' },
          { label: 'Mnemonic', value: '"GIIT" (Gallium, Indium, Iodine, Thallium).' },
          ],
          findings: [
            'Electron capture competes with beta-plus decay in proton-rich nuclei: an inner-shell (usually K-shell) electron is captured by the nucleus, converting a proton to a neutron, and the resulting K-shell vacancy is filled by an outer electron, emitting a characteristic X-ray or Auger electron.',
          ],
          pearl: 'The net effect is identical to beta-plus decay (Z decreases by 1, N increases by 1, mass unchanged), but no positron is emitted.',
          tags: ['nuclear medicine', 'electron capture', 'Ga-67', 'Tl-201', 'physics'],
        },
      },
      {
        id: 'physics-nucs-004',
        front: {
          question: 'What is alpha decay, and what are the changes in atomic mass, proton number, and neutron number?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Alpha decay', value: 'Emission of an alpha particle, a helium nucleus (2 protons + 2 neutrons).' },
          { label: 'Changes to A, Z, and N', value: 'Atomic mass (A) decreases by 4, atomic number (Z) decreases by 2, and neutron number (N) decreases by 2.' },
          ],
          findings: [
            'Alpha particles are large, highly charged, and have high LET, causing dense ionization over a short path length; they are stopped by a sheet of paper or a few centimeters of air, but are hazardous when internalized.',
          ],
          pearl: 'Ra-223 (Xofigo) is a therapeutic alpha emitter used for prostate cancer bone metastases; alpha has the highest radiation weighting factor, Wr = 20.',
          tags: ['nuclear medicine', 'alpha decay', 'radioactive decay', 'physics', 'LET'],
        },
      },
      {
        id: 'physics-nucs-005',
        front: {
          question: 'What is the effective half-life of a radionuclide in a tissue, and how is it calculated from physical and biological half-lives?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Effective half-life', value: 'The half-life of a radionuclide accounting for both radioactive decay and biological clearance; it is always shorter than either component.' },
          { label: 'Calculation', value: '1/T_eff = 1/T_phys + 1/T_biol, so T_eff = (T_phys x T_biol) / (T_phys + T_biol). Example: for I-131, T_phys = 8 days and T_biol = 80 days, giving T_eff = (8x80)/(8+80) = 7.3 days.' },
          ],
          findings: [
            'This is the clinically relevant measure for internal dosimetry in nuclear medicine therapy. Cumulative activity = 1.44 x f x A0 x T_eff.',
          ],
          pearl: 'The shorter of the two half-lives dominates, pulling T_eff closer to it.',
          tags: ['nuclear medicine', 'effective half-life', 'dosimetry', 'physics', 'I-131'],
        },
      },
      {
        id: 'physics-nucs-006',
        front: {
          question: 'What does the quality control of a nuclear medicine dose calibrator involve, and what radionuclides are used for each QC test?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Constancy', clarifier: 'tested daily, using Cs-137 (30-year half-life, stable enough for this test)' },
            { label: 'Linearity', clarifier: 'tested quarterly, using Tc-99m decay (short half-life allows measurement across a 5-log activity range)' },
            { label: 'Accuracy', clarifier: 'tested annually, using a NIST-traceable calibrated reference source' },
          ],
          findings: [
            'The dose calibrator measures radioactivity before patient injection. The imaging system (gamma camera) has a separate QC test: uniformity, tested daily with Co-57.',
          ],
          pearl: 'Mnemonic: C-L-A = Constant / Linear / Accurate.',
          tags: ['nuclear medicine', 'quality control', 'dose calibrator', 'Tc-99m', 'physics'],
        },
      },
      {
        id: 'physics-nucs-007',
        front: {
          question: 'What is the system resolution formula for a gamma camera, and what is the difference between intrinsic and collimator resolution?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'System resolution formula', value: 'R = sqrt(Ri^2 + Rc^2); system resolution is always worse than either component alone.' },
          { label: 'Intrinsic vs collimator resolution', value: 'Intrinsic resolution (Ri, ~3-4 mm) is the resolution of the camera (crystal and electronics) without the collimator. Collimator resolution (Rc) is the resolution of the collimator alone, and depends on collimator design.' },
          ],
          findings: [
            'Parallel-hole collimators are used for most imaging; pinhole collimators are used for small organs (thyroid), providing magnification.',
          ],
          pearl: 'The collimator dominates system resolution (Rc >> Ri) and is the biggest determinant of the sensitivity-vs-resolution tradeoff; LEHR (low energy high resolution) gives the best resolution at the cost of sensitivity, while LEAP (low energy all-purpose) is a common alternative.',
          tags: ['nuclear medicine', 'gamma camera', 'resolution', 'collimator', 'physics'],
        },
      },
      {
        id: 'physics-nucs-008',
        front: {
          question: 'A nuclear medicine patient is administered Tc-99m labeled agent. How does Tc-99m decay, and what is its photon energy and half-life?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Decay mode', value: 'Isomeric transition, emitting a 140 keV gamma photon.' },
          { label: 'Photon energy', value: '140 keV, near-ideal for gamma camera detection.' },
          { label: 'Physical half-life', value: '6 hours.' },
          ],
          findings: [
            'Tc-99m has no beta emission, making it the ideal nuclear medicine imaging radionuclide. It is produced from Mo-99 (half-life 67 hours) via a generator, with Mo-99 decaying to Tc-99m by beta-minus decay; the generator is "milked" every 24 hours.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/cases/technetium-99m-decay',
          tags: ['nuclear medicine', 'Tc-99m', 'gamma camera', 'physics', 'generator'],
        },
      },
      {
        id: 'physics-nucs-009',
        front: {
          question: 'What is the key difference between SPECT and PET imaging in terms of physics and image acquisition?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['SPECT', 'PET'],
          rows: [
            { label: 'Emitter type', values: ['Single gamma emitters', 'Beta-plus emitters'] },
            { label: 'Detection', values: ['Rotating gamma camera with a mechanical collimator', 'Two 511 keV annihilation photons detected in electronic coincidence (no collimator needed)'] },
            { label: 'Sensitivity/resolution', values: ['Lower', '~100x more sensitive than SPECT'] },
            { label: 'Example tracers', values: ['Tc-99m (6 hr), Tl-201, Ga-67 (longer-lived)', 'F-18 (110 min), C-11 (20 min), N-13 (10 min), O-15 (2 min; cyclotron-produced, short-lived)'] },
          ],
          },
          findings: [
            'PET detects coincident 511 keV photons emitted 180° apart within a timing window (~6-12 ns); this electronic collimation replaces mechanical collimation.',
          ],
          pearl: 'FDG-PET exploits glucose metabolism for imaging.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/positron-emission-tomography',
          tags: ['nuclear medicine', 'PET', 'SPECT', 'physics', 'coincidence'],
        },
      },
      {
        id: 'physics-nucs-010',
        front: {
          question: 'What is radioactive decay kinetics? If a sample starts at 1000 MBq of Tc-99m, how much remains after 18 hours?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Radioactive decay kinetics', value: 'Activity at time t: A_t = A0 x e^(-lambda*t), where lambda = 0.693/T(1/2); each half-life reduces activity by 50%.' },
          { label: 'Remaining activity after 18 hours (1000 MBq Tc-99m, T1/2 = 6 hr)', value: '18 hours is 3 half-lives, so A = 1000 x (1/2)^3 = 125 MBq.' },
          ],
          findings: [
            'After 1 half-life: 500 MBq; after 2: 250 MBq; after 3: 125 MBq.',
          ],
          pearl: 'The Becquerel (Bq) = 1 disintegration/second; 1 Curie = 3.7x10^10 Bq = 37 GBq.',
          tags: ['nuclear medicine', 'decay', 'half-life', 'Tc-99m', 'physics'],
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // IMAGE QUALITY & STATISTICS
  // ──────────────────────────────────────────────────────────
  {
    id: 'physics-stats',
    label: 'Image Quality & Statistics',
    cards: [
      {
        id: 'physics-stats-001',
        front: {
          question: 'Define sensitivity and specificity, and give the formulas for each.',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Sensitivity', clarifier: 'TP/(TP+FN); the true positive rate, the ability to correctly identify disease' },
            { label: 'Specificity', clarifier: 'TN/(TN+FP); the true negative rate, the ability to correctly identify absence of disease' },
          ],
          findings: [
            'A sensitive test rarely misses disease (few false negatives), good for screening. A specific test rarely over-calls disease (few false positives), good for confirmation.',
          ],
          pearl: 'Mnemonic: SnNout (a Sensitive test, if Negative, rules Out disease); SpPin (a Specific test, if Positive, rules In disease).',
          tags: ['statistics', 'sensitivity', 'specificity', 'image quality', 'physics'],
        },
      },
      {
        id: 'physics-stats-002',
        front: {
          question: 'What is a ROC curve, and what does the area under the ROC curve (AUC) represent?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'ROC (receiver operator characteristic) curve', value: 'A plot of true positive rate (sensitivity) vs. false positive rate (1 - specificity) across all decision thresholds.' },
          { label: 'What AUC represents', value: 'Overall diagnostic accuracy: AUC = 1.0 is a perfect test, AUC = 0.5 is no better than chance.' },
          ],
          findings: [
            'Each point on the ROC curve represents a different decision threshold; moving the threshold toward more "positive" calls increases sensitivity but decreases specificity. The optimal operating point balances the clinical costs of false positives vs. false negatives.',
          ],
          pearl: 'AUC is the most commonly used single measure to compare the performance of different imaging tests.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/receiver-operating-characteristic-curve',
          tags: ['statistics', 'ROC', 'AUC', 'sensitivity', 'specificity'],
        },
      },
      {
        id: 'physics-stats-003',
        front: {
          question: 'What are positive predictive value (PPV) and negative predictive value (NPV), and how does disease prevalence affect them?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Positive predictive value (PPV)', clarifier: 'TP/(TP+FP); probability that a positive test truly has disease' },
            { label: 'Negative predictive value (NPV)', clarifier: 'TN/(TN+FN); probability that a negative test truly does not have disease' },
          ],
          findings: [
            'Unlike sensitivity and specificity, which are intrinsic (population-independent) test properties, PPV and NPV depend heavily on pre-test probability (prevalence). In a low-prevalence population, even a very specific test will have low PPV; in a high-prevalence population, even a moderately sensitive test will have high PPV. Bayes\' theorem formally links these relationships.',
          ],
          pearl: 'Increasing prevalence increases PPV and decreases NPV; decreasing prevalence decreases PPV (the screening dilemma) and increases NPV.',
          tags: ['statistics', 'PPV', 'NPV', 'prevalence', 'Bayesian'],
        },
      },
      {
        id: 'physics-stats-004',
        front: {
          question: 'What are the four components of image quality in radiology, and which imaging parameter is unique in both improving image quality AND reducing dose simultaneously?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Four components of image quality', value: [
              'Contrast',
              'Resolution (spatial)',
              'Noise (SNR)',
              'Artifacts',
            ] },
          { label: 'Parameter unique in improving quality AND reducing dose', value: 'Collimation: it simultaneously increases contrast (by reducing scatter) and decreases dose (by reducing irradiated volume), the only imaging parameter that improves both.' },
          ],
          findings: [
            'In general, improving image quality (e.g., higher mAs for SNR, smaller voxels for resolution) increases dose. Increasing kV decreases contrast (more Compton scatter) but also decreases dose when using AEC. Grids improve contrast but increase dose (Bucky factor). Faster screens reduce dose but increase blur.',
          ],
          pearl: 'Understanding these tradeoffs is fundamental to dose optimization (ALARA).',
          tags: ['image quality', 'contrast', 'resolution', 'dose', 'physics'],
        },
      },
    ],
  },
]