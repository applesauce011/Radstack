// ============================================================
// RadStack — Cardiac Radiology Deck
// ============================================================
// Naming convention: cardiac-[section]-[###]
// ============================================================

export const cardiacSubsections = [
  {
    id: 'cardiac-anatomy',
    label: 'Cardiac Anatomy & Physiology',
    cards: [
      {
        id: 'cardiac-anatomy-001',
        front: {
          question: 'Which cardiac chamber is defined anatomically by the moderator band?',
          hint: 'Think right-sided structure',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Chamber defined by the moderator band', value: 'Right ventricle (RV).' },
          ],
          findings: [
            'The moderator band is a muscular trabeculation that crosses from the interventricular septum to the anterior papillary muscle of the RV. It is the key anatomic landmark distinguishing the RV from the LV on CT and MRI, especially when trying to identify ventricular morphology in congenital heart disease.',
          ],
          pearl: 'Chordae tendinae inserting on the septum is also RV-specific; LV papillary muscles insert on the lateral/posterior walls.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/moderator-band',
          tags: ['MRI', 'CT', 'cardiac anatomy', 'right ventricle', 'congenital'],
        },
      },
      {
        id: 'cardiac-anatomy-002',
        front: {
          question: 'What is the crista terminalis and why is it clinically significant?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'What it is', value: 'A muscular ridge on the posterior wall of the right atrium, running from the SVC to the IVC entrance, separating the trabeculated appendage from the smooth-walled sinus venarum.' },
          { label: 'Why it is clinically significant', value: 'It is a normal structure that can be mistaken for a right atrial thrombus, mass, or vegetation on imaging, particularly on CT or echocardiography.' },
          ],
          pearl: 'Classic exam trap: do not call it a clot.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/crista-terminalis',
          tags: ['CT', 'MRI', 'cardiac anatomy', 'right atrium', 'normal variant'],
        },
      },
      {
        id: 'cardiac-anatomy-003',
        front: {
          question: 'What is the Eustachian valve and what is the Chiari network?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Eustachian valve', value: 'A smooth, flap-like valve at the IVC-RA junction, often visible on IVC-grams.' },
          { label: 'Chiari network', value: 'A more trabeculated, fenestrated, network-like variant of the same structure.' },
          ],
          findings: [
            'Both are remnants of the right valve of the sinus venosus.',
          ],
          pearl: 'Both are benign normal variants that can mimic intracardiac pathology; neither is thrombus.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/eustachian-valve',
          tags: ['CT', 'cardiac anatomy', 'right atrium', 'normal variant', 'IVC'],
        },
      },
      {
        id: 'cardiac-anatomy-004',
        front: {
          question: 'What is the coronary sinus, where does it run, and where does it drain?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'What it is', value: 'The main draining vein of the myocardium, receiving venous drainage from most of the cardiac muscle via the great, middle, and small cardiac veins.' },
          { label: 'Where it runs', value: 'In the posterior atrioventricular groove, on the posterior heart surface.' },
          { label: 'Where it drains', value: 'Into the right atrium, near the tricuspid valve.' },
          ],
          findings: [
            'It is visible on the 2-chamber cardiac MRI view and is the target vessel for left ventricular pacing leads in cardiac resynchronization therapy (CRT).',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/coronary-sinus',
          tags: ['MRI', 'CT', 'cardiac anatomy', 'coronary veins', 'anatomy'],
        },
      },
      {
        id: 'cardiac-anatomy-005',
        front: {
          question: 'What are the radiographic signs of left atrial enlargement on CXR?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Double density sign', clarifier: 'direct sign; right border of the enlarged LA visible through the right atrium' },
            { label: 'Carina splaying >90°', clarifier: 'indirect sign' },
            { label: 'Walking man sign', clarifier: 'on lateral view, from posterior displacement of the left main stem bronchus, forming an upside-down V' },
            { label: 'Posterior esophageal displacement', clarifier: 'seen on barium swallow' },
          ],
          pearl: 'The most common cause of left atrial enlargement is mitral valve disease.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/left-atrial-enlargement',
          tags: ['XR', 'cardiac anatomy', 'left atrium', 'mitral valve', 'CXR signs'],
        },
      },
      {
        id: 'cardiac-anatomy-006',
        front: {
          question: 'How does right ventricular enlargement differ from left ventricular enlargement in its radiographic appearance on CXR?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Right ventricular enlargement', 'Left ventricular enlargement'],
          rows: [
            { label: 'Apex displacement', values: ['Leftward only', 'Leftward AND inferior'] },
            { label: 'Lateral CXR', values: ['Fills the retrosternal clear space', 'No retrosternal filling'] },
          ],
          },
          findings: [
            'The RV is the most anterior cardiac chamber, so its enlargement opacifies the retrosternal space on lateral CXR rather than displacing the apex inferiorly.',
          ],
          tags: ['XR', 'cardiac anatomy', 'right ventricle', 'left ventricle', 'CXR signs'],
        },
      },
      {
        id: 'cardiac-anatomy-007',
        front: {
          question: 'What is lipomatous hypertrophy of the interatrial septum and how does it appear on imaging?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'What it is', value: 'Fat deposition exceeding 2 cm in the interatrial septum.' },
          { label: 'Imaging appearance', value: [
              'Dumbbell/bilobed morphology that spares the fossa ovalis',
              'T1 bright',
              'Drops out on fat-sat',
              'Can be PET hot (FDG-avid brown fat)',
            ] },
          ],
          findings: [
            'It is associated with obesity and advanced age, and is usually asymptomatic but can rarely cause supraventricular arrhythmia.',
          ],
          pearl: 'A true lipoma is rare, encapsulated and does NOT spare the fossa ovalis. Multiple lipomas suggest tuberous sclerosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lipomatous-hypertrophy-of-the-interatrial-septum',
          tags: ['CT', 'MRI', 'PET', 'cardiac anatomy', 'interatrial septum', 'fat'],
        },
      },
      {
        id: 'cardiac-anatomy-008',
        front: {
          question: 'What determines coronary dominance and what is the most common pattern?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'What determines dominance', value: 'Which vessel gives rise to the posterior descending artery (PDA) and the posterior LV branches.' },
          { label: 'Most common pattern', value: 'Right dominant (~85%): the RCA gives rise to both the PDA and the posterior left ventricular branches.' },
          ],
          findings: [
            'In left-dominant anatomy (~8%), the left circumflex supplies both. Co-dominance (~7%) occurs when the PDA arises from the RCA and the posterior LV branches arise from the LCx.',
          ],
          pearl: 'The RCA perfuses the SA node in 60% and the AV node in 90% of people, so dominance affects the territory at risk during coronary occlusion.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/coronary-artery-dominance',
          tags: ['CT', 'cardiac anatomy', 'coronary arteries', 'anatomy'],
        },
      },
      {
        id: 'cardiac-anatomy-009',
        front: {
          question: 'What are the standard cardiac MRI views, and which view best assesses the LVOT?',
          hint: 'Think about naming by the chambers visible',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Standard cardiac MRI views', value: [
              '2-chamber (LV and LA; best for mitral valve and coronary sinus identification)',
              '3-chamber / apical long axis (LV, LA, aortic root, LVOT)',
              '4-chamber (all four chambers)',
              'Short axis (standard for perfusion and viability)',
            ] },
          { label: 'Best view for the LVOT', value: 'The 3-chamber (apical long axis) view, ideal for aortic regurgitation/stenosis assessment.' },
          ],
          tags: ['MRI', 'cardiac anatomy', 'cardiac MRI', 'LVOT', 'technique'],
        },
      },
      {
        id: 'cardiac-anatomy-010',
        front: {
          question: 'What is the cardiothoracic ratio, and above what value suggests cardiomegaly on PA CXR?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Cardiothoracic ratio (CTR)', value: 'Cardiac width divided by thoracic inner diameter, measured on a PA (not AP) chest radiograph.' },
          { label: 'Threshold for cardiomegaly', value: 'CTR ≥ 0.55.' },
          ],
          findings: [
            'Common causes of an enlarged cardiac silhouette include dilated cardiomyopathy, valvular regurgitation, pericardial effusion, and high-output states.',
          ],
          pearl: 'HCM does NOT typically enlarge the external cardiac contour, despite causing myocardial hypertrophy.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cardiothoracic-ratio',
          tags: ['XR', 'cardiac anatomy', 'cardiomegaly', 'measurement', 'CXR'],
        },
      },
      {
        id: 'cardiac-anatomy-011',
        front: {
          question: 'Three features tell the morphologic right ventricle from the left. What are they?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Right ventricle', 'Left ventricle'],
          rows: [
            { label: 'Septal attachments', values: ['Tricuspid chordae attach to the septum', 'Mitral papillary muscles never attach to the septum'] },
            { label: 'Inflow vs outflow valve', values: ['Separated by muscle (crista supraventricularis)', 'Mitral and aortic valves touch'] },
            { label: 'Trabeculation', values: ['Coarse, with a moderator band', 'Fine, no moderator band'] },
          ],
          },
          findings: [
            'Ventricles are named by their structure, not their position.',
            'This matters in congenitally corrected transposition, where the morphologic RV sits on the left.',
          ],
        },
      },
      {
        id: 'cardiac-anatomy-012',
        front: {
          question: 'The cardiac silhouette is abnormally small. What three causes should you think of?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Addison disease', clarifier: '' },
            { label: 'Cachexia', clarifier: '' },
            { label: 'Constrictive pericarditis', clarifier: '' },
          ],
          findings: [
            'Addison disease (low blood volume) and cachexia (lost muscle) truly shrink the heart.',
            'In constriction, a stiff pericardium limits filling, so heart failure comes with a normal or small heart.',
          ],
        },
      },
    ],
  },
  {
    id: 'cardiac-coronary',
    label: 'Coronary Artery Disease & CT Angiography',
    cards: [
      {
        id: 'cardiac-coronary-001',
        front: {
          question: 'What are the two ideal patient populations for coronary CT angiography (CCTA)?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Low-risk or atypical chest pain', clarifier: 'to exclude CAD and avoid stress test/catheterization' },
            { label: 'Suspected aberrant coronary anatomy', clarifier: '' },
          ],
          findings: [
            'A negative CCTA has excellent negative predictive value for obstructive CAD, allowing safe discharge of low-risk chest pain patients. CCTA is also the gold standard for evaluating coronary anomalies (course, origin, termination). It is not ideal for patients with high heart rates, irregular rhythms, or severe calcification (which causes blooming artifact).',
          ],
          pearl: 'A heart rate under 60 bpm is preferred for CCTA image quality.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/coronary-ct-angiography',
          tags: ['CT', 'coronary arteries', 'CCTA', 'coronary CTA', 'technique'],
        },
      },
      {
        id: 'cardiac-coronary-002',
        front: {
          question: 'What is the difference between prospective and retrospective ECG gating for coronary CT, and when is each used?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Prospective gating', 'Retrospective gating'],
          rows: [
            { label: 'Acquisition', values: ['"Step and shoot", triggered by the R-wave, axial', 'Continuous throughout the cardiac cycle, helical'] },
            { label: 'Radiation dose', values: ['Lower', 'Higher (low pitch)'] },
            { label: 'Functional imaging', values: ['Not possible', 'Enables EF and wall motion assessment'] },
            { label: 'When used', values: ['First-line when heart rate is controlled', 'Fallback when beta-blockade fails and HR is too high'] },
          ],
          },
          pearl: 'Beta-blockers given to lower heart rate are contraindicated in 2nd/3rd degree heart block, not 1st degree.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cardiac-ct-prospective-acquisition',
          tags: ['CT', 'coronary arteries', 'CCTA', 'technique', 'radiation dose'],
        },
      },
      {
        id: 'cardiac-coronary-003',
        front: {
          question: 'What are the contraindications to nitroglycerin given before coronary CTA?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Hypotension', clarifier: 'SBP under 100 mmHg' },
            { label: 'Severe aortic stenosis', clarifier: '' },
            { label: 'Hypertrophic obstructive cardiomyopathy (HOCM)', clarifier: '' },
            { label: 'Phosphodiesterase inhibitor use', clarifier: 'sildenafil/tadalafil' },
          ],
          findings: [
            'Nitroglycerin is given sublingually before CCTA to dilate the coronary arteries for better visualization. Contraindications relate to its vasodilatory effects: hypotension worsens with further vasodilation; severe AS or HOCM are at risk for hemodynamic collapse when afterload is reduced; PDE5 inhibitors cause synergistic hypotension through cGMP accumulation.',
          ],
          pearl: 'Beta-blockers given for heart-rate control are separately contraindicated in 2nd/3rd degree AV block and acute cocaine use.',
          tags: ['CT', 'coronary arteries', 'CCTA', 'pharmacology', 'contraindications'],
        },
      },
      {
        id: 'cardiac-coronary-004',
        front: {
          question: 'What is the most common and most dangerous coronary artery anomaly?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common and most dangerous coronary anomaly', value: 'Anomalous origin of the left coronary artery (LCA) from the right coronary sinus, with an interarterial course between the aorta and pulmonary artery.' },
          ],
          findings: [
            'This malignant coronary anomaly is the second most common cause of sudden cardiac death in young patients (after HCM). The vessel can be compressed during exercise when the aorta and pulmonary artery expand.',
          ],
          pearl: 'Anomalous LCA from the right sinus always requires repair; anomalous RCA from the left sinus requires repair only if symptomatic, since an interarterial course is what makes the anomaly malignant.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/anomalous-aortic-origin-of-coronary-artery',
          tags: ['CT', 'coronary arteries', 'coronary anomaly', 'sudden death', 'congenital'],
        },
      },
      {
        id: 'cardiac-coronary-005',
        front: {
          question: 'What is ALCAPA and what is the "steal syndrome" associated with it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'ALCAPA', value: 'Anomalous Left Coronary Artery from the Pulmonary Artery.' },
          { label: '"Steal" syndrome', value: 'As pulmonary pressure drops postnatally, blood flows retrograde (backward) in the LCA into the low-pressure PA instead of antegrade to the myocardium.' },
          ],
          findings: [
            'ALCAPA has two presentations: infantile type (presents with CHF and dilated cardiomyopathy as pulmonary resistance falls and steal worsens) and adult type (survives via collaterals, still at risk of sudden death).',
          ],
          pearl: 'Classic boards clue: "retrograde flow in the LCA" = ALCAPA.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/anomalous-left-coronary-artery-from-the-pulmonary-artery',
          tags: ['CT', 'coronary arteries', 'coronary anomaly', 'ALCAPA', 'congenital'],
        },
      },
      {
        id: 'cardiac-coronary-006',
        front: {
          question: 'What is myocardial bridging and what is its significance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Myocardial bridging', value: 'Intramyocardial course of a coronary artery, usually the mid-LAD, rather than along the epicardial surface.' },
          { label: 'Significance', value: 'May cause ischemia due to systolic compression of the bridged segment, and complicates CABG planning.' },
          ],
          findings: [
            'It is detectable on CCTA as the coronary artery dipping below the myocardial surface.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/myocardial-bridging',
          tags: ['CT', 'coronary arteries', 'myocardial bridging', 'LAD', 'ischemia'],
        },
      },
      {
        id: 'cardiac-coronary-007',
        front: {
          question: 'What defines a coronary artery aneurysm, and what is the most common cause in adults vs. children?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Definition', value: 'Diameter more than 1.5x the normal adjacent lumen.' },
          { label: 'Most common cause in adults', value: 'Atherosclerosis.' },
          { label: 'Most common cause in children', value: 'Kawasaki disease, which spontaneously resolves in ~50% of cases.' },
          ],
          findings: [
            'Coronary artery aneurysms can be fusiform or saccular. In adults, other causes include vasculitides and iatrogenic injury (post-catheterization). Giant aneurysms (>8 mm) are less likely to resolve.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/coronary-artery-aneurysm',
          tags: ['CT', 'coronary arteries', 'aneurysm', 'Kawasaki', 'atherosclerosis'],
        },
      },
      {
        id: 'cardiac-coronary-008',
        front: {
          question: 'What is a coronary artery fistula, what is the typical anatomy, and what complication is it associated with?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'What it is', value: 'An abnormal connection between a coronary artery and a cardiac chamber or great vessel.' },
          { label: 'Typical anatomy', value: 'Usually the RCA draining into a right-sided chamber (right atrium or right ventricle).' },
          { label: 'Associated complication', value: 'Coronary artery aneurysm formation.' },
          ],
          findings: [
            'Coronary fistulae are usually congenital but can be iatrogenic (post-cardiac surgery or catheterization). Large fistulae cause volume overload and may lead to massive coronary dilation.',
          ],
          pearl: 'Massive coronary dilation on CTA should raise this diagnosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/coronary-artery-fistula',
          tags: ['CT', 'coronary arteries', 'fistula', 'congenital', 'vascular'],
        },
      },
      {
        id: 'cardiac-coronary-009',
        front: {
          question: 'On CCTA, what are the 17 LV myocardial segments, and which three coronary arteries supply them?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: '17-segment model', value: 'Apical (4 segments), mid (6 segments), basal (6 segments), and apex (1 segment).' },
          { label: 'Coronary supply', value: [
              'LAD: anterior wall, septum, and apex',
              'RCA: inferior wall',
              'LCx: lateral wall',
            ] },
          ],
          findings: [
            'The 17-segment model is used for standardized reporting of perfusion and viability. Short axis images are reconstructed from apex through apical, mid, and basal levels. Overlap exists between territories, especially at the apex.',
          ],
          pearl: 'The apical cap is LAD territory; this model is used for perfusion defect localization.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cardiac-segmentation-model-1',
          tags: ['CT', 'MRI', 'coronary arteries', 'anatomy', 'nuclear medicine', 'perfusion'],
        },
      },
      {
        id: 'cardiac-coronary-010',
        front: {
          question: 'What is the "bovine arch" variant, and what is its incidence?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Bovine arch variant', value: 'The brachiocephalic artery and left common carotid artery share a common origin, making it appear there are only two arch branches instead of three.' },
          { label: 'Incidence', value: '~20-25% of the population; the most common aortic arch branching variant.' },
          ],
          findings: [
            'The normal aortic arch has three branches: brachiocephalic trunk, left common carotid, and left subclavian.',
          ],
          pearl: 'It is usually asymptomatic and an incidental finding with no clinical significance.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/bovine-arch',
          tags: ['CT', 'coronary arteries', 'aortic arch', 'normal variant', 'anatomy'],
        },
      },
      {
        id: 'cardiac-coronary-011',
        front: {
          question: 'Which coronary artery arises from each of the three aortic cusps?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Right cusp', value: 'RCA' },
          { label: 'Left cusp', value: 'Left main' },
          { label: 'Non-coronary (posterior) cusp', value: 'None' },
          ],
          findings: [
            'The non-coronary cusp is the posterior one, lying next to the interatrial septum.',
            'Right cusp gives the RCA, left cusp gives the left main.',
          ],
        },
      },
      {
        id: 'cardiac-coronary-012',
        front: {
          question: 'How often does the RCA supply the SA node, and the AV node?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'SA node', value: '~60%' },
          { label: 'AV node', value: '~90%' },
          ],
          pearl: 'This is why heart block goes with inferior (RCA) MI.',
        },
      },
      {
        id: 'cardiac-coronary-013',
        front: {
          question: 'Two coronaries arise from the wrong sinus and run between the aorta and PA. Which one is always repaired?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Left coronary from the right sinus', value: 'Always repair' },
          { label: 'Right coronary from the left sinus', value: 'Repair only if symptomatic' },
          ],
          findings: [
            'The left supplies far more myocardium, so compressing it is more dangerous.',
          ],
        },
      },
      {
        id: 'cardiac-coronary-014',
        front: {
          question: 'What stenosis defines each CAD-RADS category?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Stenosis'],
          rows: [
            { label: '0', values: ['None'] },
            { label: '1', values: ['1-24%'] },
            { label: '2', values: ['25-49%'] },
            { label: '3', values: ['50-69%'] },
            { label: '4', values: ['70-99%, or left main 50% or more'] },
            { label: '5', values: ['Occluded'] },
          ],
          },
          findings: [
            '50% or more is obstructive and needs further testing.',
          ],
        },
      },
      {
        id: 'cardiac-coronary-015',
        front: {
          question: 'Which CT features mark a coronary plaque as high risk?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Low attenuation', clarifier: 'under 30 HU' },
            { label: 'Napkin-ring sign', clarifier: 'dark core, brighter rim' },
            { label: 'Positive remodeling', clarifier: 'vessel bulges outward at the plaque' },
            { label: 'Spotty calcification', clarifier: '' },
          ],
          findings: [
            'These features mark a lipid-rich necrotic core that is prone to rupture.',
            'Two or more earn the CAD-RADS "HRP" modifier.',
          ],
        },
      },
    ],
  },
  {
    id: 'cardiac-nuclear',
    label: 'Nuclear Cardiology',
    cards: [
      {
        id: 'cardiac-nuclear-001',
        front: {
          question: 'What radiotracers are used for myocardial perfusion SPECT, and which is most commonly used?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Tracers used', value: [
              'Tc-99m sestamibi (Cardiolite)',
              'Tc-99m tetrofosmin (Myoview)',
              'Thallium-201',
              'PET: rubidium-82 and N-13 ammonia',
            ] },
          { label: 'Most commonly used', value: 'The Tc-99m agents (sestamibi and tetrofosmin).' },
          ],
          findings: [
            'Tc-99m labeled agents are preferred due to generator availability, shorter half-life (6 hours), higher photon energy (140 keV), and superior image quality vs. thallium. Sestamibi binds mitochondrial membranes; tetrofosmin has faster hepatobiliary clearance allowing earlier imaging. Thallium-201 (t1/2 = 73 hours) is less commonly used but unique for redistribution/viability imaging.',
          ],
          pearl: 'Key distinction: Tc-99m agents do NOT redistribute, but thallium DOES.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/technetium-99m-agents',
          tags: ['nuclear medicine', 'SPECT', 'myocardial perfusion', 'Tc-99m', 'thallium'],
        },
      },
      {
        id: 'cardiac-nuclear-002',
        front: {
          question: 'How does thallium-201 redistribution work, and what does it indicate?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'How redistribution works', value: 'Thallium behaves as a potassium analog (active transport via Na-K ATPase). Over 3-4 hours, simultaneous cellular washout and re-extraction from the blood pool allow viable but ischemic cells to normalize an initial stress defect.' },
          { label: 'What it indicates', value: 'A stress defect that normalizes on delayed images = viable ischemic myocardium. A fixed defect that persists on both stress and delayed images = scar.' },
          ],
          pearl: 'This is the basis for thallium viability imaging.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/thallium-201-scintigraphy',
          tags: ['nuclear medicine', 'SPECT', 'thallium', 'viability', 'ischemia'],
        },
      },
      {
        id: 'cardiac-nuclear-003',
        front: {
          question: 'What is the gold standard for evaluating myocardial viability, and how does it work?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Gold standard for viability', value: 'F-18 FDG PET.' },
          { label: 'How it works', value: 'Ischemic but viable myocardium cannot metabolize fatty acids efficiently and instead relies on anaerobic glucose metabolism, leading to increased FDG uptake relative to normal myocardium; scar has no viable cells and does not take up FDG.' },
          ],
          findings: [
            'The classic viability pattern: a perfusion defect with FDG uptake (mismatch) = hibernating myocardium. A matched defect on both perfusion and FDG = scar.',
          ],
          pearl: 'The patient must be glucose-loaded before the study.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/myocardial-perfusion-and-viability',
          tags: ['PET', 'nuclear medicine', 'FDG', 'viability', 'hibernating myocardium'],
        },
      },
      {
        id: 'cardiac-nuclear-004',
        front: {
          question: 'Distinguish between stunned, hibernating, and infarcted myocardium on perfusion and FDG imaging.',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Stunned', 'Hibernating', 'Infarcted/scar'],
          rows: [
            { label: 'Perfusion', values: ['Normal', 'Fixed defect', 'Fixed defect'] },
            { label: 'Contractility', values: ['Decreased', 'Decreased', 'Decreased'] },
            { label: 'FDG uptake', values: ['Normal', 'Increased (mismatch)', 'Absent (match)'] },
            { label: 'Course', values: ['Recovers spontaneously (post-acute injury)', 'Chronic ischemia; recovers with revascularization', 'Does not recover'] },
          ],
          },
          tags: ['nuclear medicine', 'PET', 'SPECT', 'viability', 'myocardial infarction'],
        },
      },
      {
        id: 'cardiac-nuclear-005',
        front: {
          question: 'What is transient ischemic dilation (TID) on myocardial perfusion imaging and what does it indicate?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Transient ischemic dilation (TID)', value: 'Apparent dilation of the LV cavity on stress images compared to rest, caused by diffuse subendocardial ischemia thinning the LV walls during stress.' },
          { label: 'What it indicates', value: 'Severe multivessel CAD or left main disease, even without a focal perfusion defect.' },
          ],
          pearl: 'TID is a marker of severe, extensive CAD and carries a worse prognosis even when no focal defect is visible.',
          tags: ['nuclear medicine', 'SPECT', 'myocardial perfusion', 'ischemia', 'multivessel CAD'],
        },
      },
      {
        id: 'cardiac-nuclear-006',
        front: {
          question: 'What pharmacologic stress agents are used in cardiac nuclear imaging, and when is each preferred?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Dipyridamole', clarifier: 'vasodilator; indirectly inhibits adenosine deaminase' },
            { label: 'Adenosine', clarifier: 'vasodilator; acts directly, very short half-life, no reversal agent needed' },
            { label: 'Regadenoson', clarifier: 'vasodilator; selective A2A receptor agonist, fixed dose, 2-3 min half-life, reversed by aminophylline' },
            { label: 'Dobutamine', clarifier: 'beta-1 agonist; used when a vasodilator is contraindicated (severe asthma, COPD, recent caffeine)' },
          ],
          findings: [
            'Vasodilators work by increasing coronary blood flow 3-5x; stenosed vessels cannot dilate, creating relative perfusion defects, so they are preferred for perfusion imaging. Dobutamine increases O2 demand and is used for wall motion assessment instead.',
          ],
          pearl: 'Caffeine must be held for at least 12 hours before vasodilator stress, since it blocks the adenosine receptor.',
          tags: ['nuclear medicine', 'pharmacology', 'stress testing', 'adenosine', 'dobutamine'],
        },
      },
      {
        id: 'cardiac-nuclear-007',
        front: {
          question: 'What is the target heart rate for exercise stress in nuclear cardiology, and what is a contraindication to exercise stress?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Target heart rate', value: '85% of maximal predicted heart rate (220 minus age); the study is diagnostic only if this is achieved.' },
          { label: 'Contraindications to exercise stress', value: [
              'Acute MI within 48 hours',
              'Unstable angina',
              'Acute aortic dissection',
              'Acute PE',
              'Severe symptomatic aortic stenosis',
              'Decompensated heart failure',
            ] },
          ],
          findings: [
            'The Bruce or modified Bruce treadmill protocol is standard. LBBB is a relative indication to use pharmacologic rather than exercise stress, because exercise can cause false-positive reversible septal perfusion defects in patients with LBBB.',
          ],
          pearl: 'Caffeine and theophylline block dipyridamole/adenosine and must be held before pharmacologic vasodilator stress.',
          tags: ['nuclear medicine', 'stress testing', 'exercise', 'LBBB', 'technique'],
        },
      },
      {
        id: 'cardiac-nuclear-008',
        front: {
          question: 'What is a MUGA scan, and what does it measure?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'MUGA scan', value: 'Multi-gated acquisition (equilibrium radionuclide angiography, E-RNA): Tc-99m labeled RBCs in equilibrium, with ECG-gated planar imaging.' },
          { label: 'What it measures', value: 'LVEF and wall motion. ECG gating divides the cardiac cycle into frames, allowing LVEF = (EDC - ESC)/(EDC - background).' },
          ],
          findings: [
            'It provides accurate, reproducible EF measurements and is used for monitoring cardiotoxicity from chemotherapy (e.g., doxorubicin). It has largely been replaced by echo and gated SPECT but remains the gold standard for serial LVEF measurement.',
          ],
          pearl: 'MUGA cannot assess myocardial perfusion.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cardiac-blood-pool-scan',
          tags: ['nuclear medicine', 'MUGA', 'LVEF', 'Tc-99m', 'cardiac function'],
        },
      },
      {
        id: 'cardiac-nuclear-009',
        front: {
          question: 'How is Tc-99m pyrophosphate (bone scan tracer) used in cardiac imaging, and what does Grade 2 or 3 uptake indicate?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'How it is used', value: 'Tc-99m pyrophosphate (and other Tc-99m bisphosphonates: DPD, HMDP) selectively accumulate in transthyretin (ATTR) amyloid deposits in the myocardium, by a mechanism that is poorly understood, and are used to diagnose cardiac amyloidosis.' },
          { label: 'What Grade 2 or 3 uptake indicates', value: 'Grade 2 (myocardial uptake equal to rib) or Grade 3 (myocardial uptake greater than rib) is nearly 100% specific for ATTR amyloid, once AL (light-chain) amyloid is excluded by serum/urine electrophoresis.' },
          ],
          pearl: 'This distinguishes ATTR from AL amyloid, since AL amyloid shows little to no tracer uptake.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cardiac-amyloidosis',
          tags: ['nuclear medicine', 'amyloidosis', 'ATTR', 'Tc-99m', 'cardiomyopathy'],
        },
      },
      {
        id: 'cardiac-nuclear-010',
        front: {
          question: 'How is FDG PET used to diagnose cardiac sarcoidosis, and what patient preparation is required?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'How FDG PET diagnoses cardiac sarcoidosis', value: 'Focal or patchy FDG uptake in the myocardium, with or without a corresponding perfusion defect, indicates inflammation.' },
          { label: 'Required patient preparation', value: 'A high-fat, low-carbohydrate diet for 24 hours plus a fast of 12 hours or more before FDG injection.' },
          ],
          findings: [
            'Normal myocardium preferentially metabolizes fatty acids, but if glucose is available it will take up FDG, causing a false positive. The fat-loading protocol suppresses this physiologic myocardial FDG uptake so that only inflamed areas, which must use glucose, remain FDG-avid.',
          ],
          pearl: 'A focal FDG defect with a corresponding perfusion defect suggests active fibrosis; perfusion is often normal early in the disease.',
          tags: ['PET', 'FDG', 'sarcoidosis', 'nuclear medicine', 'cardiomyopathy'],
        },
      },
      {
        id: 'cardiac-nuclear-011',
        front: {
          question: 'What is the role of FDG PET/CT in prosthetic valve endocarditis, and how does it compare to leukocyte scintigraphy?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['FDG PET/CT', 'Leukocyte scintigraphy (SPECT)'],
          rows: [
            { label: 'Accuracy for prosthetic valve endocarditis', values: ['Accurate; also identifies systemic septic emboli', 'More specific, but lower sensitivity'] },
            { label: 'Accuracy for native valve endocarditis', values: ['Less reliable', 'Not the comparison strength'] },
            { label: 'Limitation', values: ['Can be combined with CT angiography for improved sensitivity', 'Limited by weak signal and lower resolution'] },
          ],
          },
          pearl: 'FDG PET is preferred for complex cases such as post-surgical patients or device infections.',
          tags: ['PET', 'FDG', 'endocarditis', 'nuclear medicine', 'prosthetic valve'],
        },
      },
    ],
  },
  {
    id: 'cardiac-mri',
    label: 'Cardiac MRI Technique & Sequences',
    cards: [
      {
        id: 'cardiac-mri-001',
        front: {
          question: 'What is late gadolinium enhancement (LGE) on cardiac MRI, and what is the critical distinction between ischemic and non-ischemic patterns?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'What LGE is', value: 'An inversion-recovery technique, performed 10-15 minutes after gadolinium injection, that nulls normal myocardium; pathologic tissue (infarct, inflammation, fibrosis) washes out contrast more slowly and appears bright.' },
          ],
          comparisonTable: {
          columns: ['Ischemic pattern', 'Non-ischemic pattern'],
          rows: [
            { label: 'Location', values: ['Starts subendocardially, extends toward epicardium (subendocardial-to-transmural)', 'Midwall or epicardial'] },
            { label: 'Distribution', values: ['Follows a coronary vascular territory', 'Patchy/multifocal, NOT in a coronary distribution'] },
            { label: 'Example causes', values: ['Myocardial infarction', 'Myocarditis, sarcoidosis, other cardiomyopathies'] },
          ],
          },
          pearl: '"Bright is dead" on LGE; this ischemic-vs-non-ischemic distinction is the core branch point in cardiac MRI interpretation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/late-gadolinium-enhancement-2',
          tags: ['MRI', 'LGE', 'cardiac MRI', 'ischemic heart disease', 'cardiomyopathy'],
        },
      },
      {
        id: 'cardiac-mri-002',
        front: {
          question: 'What is microvascular obstruction (MVO) on cardiac MRI and what is its significance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Microvascular obstruction (MVO)', value: 'Islands of dark signal within a zone of LGE, representing capillary destruction ("no-reflow") that prevents gadolinium delivery to the infarct core even after epicardial reperfusion.' },
          { label: 'Significance', value: 'Indicates poor prognosis and lack of functional recovery; it is an independent predictor of death and adverse LV remodeling.' },
          ],
          findings: [
            'MVO is best seen on first-pass perfusion imaging (~25 seconds) and is an acute/subacute finding, resolving over time as scar forms.',
          ],
          pearl: 'MVO is NOT seen in chronic infarcts, only acute/subacute MI.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/microvascular-obstruction',
          tags: ['MRI', 'LGE', 'cardiac MRI', 'myocardial infarction', 'prognosis'],
        },
      },
      {
        id: 'cardiac-mri-003',
        front: {
          question: 'How does cardiac MRI distinguish acute from chronic myocardial infarction?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Acute MI', 'Chronic MI'],
          rows: [
            { label: 'T2 signal', values: ['Bright (edema)', 'Dark (scar, no edema)'] },
            { label: 'LGE', values: ['Present', 'Present'] },
            { label: 'Wall thickness', values: ['Normal', 'Thinned, if transmural'] },
            { label: 'MVO', values: ['Possible', 'Absent'] },
          ],
          },
          findings: [
            'The area of T2 signal minus the area of LGE represents salvageable myocardium (myocardium at risk minus necrosis).',
          ],
          tags: ['MRI', 'LGE', 'cardiac MRI', 'myocardial infarction', 'edema'],
        },
      },
      {
        id: 'cardiac-mri-004',
        front: {
          question: 'What is myocardial viability grading on LGE cardiac MRI, and at what transmural extent is functional recovery unlikely?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Under 25% transmural LGE', value: 'Likely to improve with revascularization.' },
          { label: '25-50% transmural LGE', value: 'Uncertain functional recovery.' },
          { label: 'Over 50% transmural LGE', value: 'Unlikely to recover function.' },
          ],
          findings: [
            'LGE extent is assessed as the percentage of transmural thickness involved by infarct scar; this is the key metric used to decide whether revascularization will improve LV function.',
          ],
          pearl: 'This grading guides PCI/CABG decision-making.',
          tags: ['MRI', 'LGE', 'cardiac MRI', 'viability', 'revascularization'],
        },
      },
      {
        id: 'cardiac-mri-005',
        front: {
          question: 'What is the timing of complications after acute myocardial infarction?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Myocardial (free wall) rupture', clarifier: 'within 3-5 days; 50% within 3 days' },
            { label: 'Pseudoaneurysm', clarifier: '3-7 days' },
            { label: 'Papillary muscle rupture', clarifier: '2-7 days; causes acute mitral regurgitation, can be rapidly fatal' },
            { label: 'Dressler syndrome', clarifier: '4-6 weeks; autoimmune pericarditis' },
            { label: 'True ventricular aneurysm', clarifier: 'months; requires remodeling' },
          ],
          findings: [
            'Free wall rupture occurs early when the infarcted wall is softest. A pseudoaneurysm forms when rupture is contained by pericardium/clot.',
          ],
          tags: ['MRI', 'cardiac MRI', 'myocardial infarction', 'complications', 'timing'],
        },
      },
      {
        id: 'cardiac-mri-006',
        front: {
          question: 'What is the difference between a true ventricular aneurysm and a pseudoaneurysm after MI?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['True aneurysm', 'Pseudoaneurysm'],
          rows: [
            { label: 'Neck', values: ['Wide mouth (wider than the body)', 'Narrow neck (narrower than the body)'] },
            { label: 'Myocardium', values: ['Intact', 'NOT intact; contained rupture by pericardium/adhesions'] },
            { label: 'Typical location', values: ['Anterior-lateral', 'Posterior-lateral'] },
            { label: 'Rupture risk', values: ['Low', 'High'] },
          ],
          },
          findings: [
            'True aneurysms are bulges of infarcted but intact myocardium that form over weeks to months as the thinning myocardium remodels. Pseudoaneurysms form acutely when the myocardium ruptures and the pericardium contains the hematoma.',
          ],
          pearl: 'A neck narrower than the body is the key distinguishing feature of a pseudoaneurysm, reflecting the actual rupture point.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/left-ventricular-aneurysm',
          tags: ['MRI', 'CT', 'cardiac MRI', 'myocardial infarction', 'aneurysm'],
        },
      },
      {
        id: 'cardiac-mri-007',
        front: {
          question: 'What is the classic LGE pattern of myocarditis and how does it differ from ischemic disease?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Myocarditis', 'Ischemic disease'],
          rows: [
            { label: 'LGE location', values: ['Epicardial or midwall, preferentially the lateral free wall', 'Subendocardial'] },
            { label: 'Distribution', values: ['Non-coronary', 'Follows a coronary territory'] },
          ],
          },
          findings: [
            'Myocarditis (often viral, e.g., coxsackie B) causes inflammation beginning in the outer myocardium rather than the subendocardium, with elevated T2 signal in the affected area from acute edema. The Lake Louise criteria use T2 ratio, early gadolinium enhancement ratio, and LGE to diagnose myocarditis.',
          ],
          pearl: 'The most common cause of myocarditis is viral infection (Coxsackievirus).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/myocarditis',
          tags: ['MRI', 'LGE', 'myocarditis', 'cardiomyopathy', 'non-ischemic'],
        },
      },
      {
        id: 'cardiac-mri-008',
        front: {
          question: 'What is velocity-encoded cine MRI (VENC/phase-contrast imaging) used for in cardiac imaging?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Velocity-encoded cine MRI (VENC/phase-contrast)', value: 'Encodes the velocity of moving protons as a phase shift in the MR signal, quantifying blood flow velocity and volume across cardiac valves and great vessels.' },
          { label: 'Clinical uses', value: [
              'Grading aortic stenosis/regurgitation (peak velocity, regurgitant fraction)',
              'Shunt quantification (Qp:Qs) in congenital heart disease',
            ] },
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/phase-contrast-imaging',
          tags: ['MRI', 'cardiac MRI', 'valvular disease', 'technique', 'flow quantification'],
        },
      },
      {
        id: 'cardiac-mri-009',
        front: {
          question: 'What are the contraindications to cardiac MRI?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'ICDs', clarifier: '' },
            { label: 'Non-MRI-conditional pacemakers', clarifier: '' },
            { label: 'Cochlear implants', clarifier: 'contain magnets susceptible to repositioning' },
            { label: 'Intracranial shrapnel/ferromagnetic foreign bodies', clarifier: 'risk movement near vital structures' },
          ],
          findings: [
            'Active implantable electronic devices are traditionally contraindicated due to programming interference, heating, and device movement. Modern MRI-conditional pacemakers may be acceptable with specific protocols.',
          ],
          pearl: 'Most coronary and vascular stents are safe after a short waiting period.',
          tags: ['MRI', 'cardiac MRI', 'contraindications', 'safety', 'pacemaker'],
        },
      },
      {
        id: 'cardiac-mri-010',
        front: {
          question: 'Diffuse subendocardial LGE that ignores coronary territories. Differential?',
        },
        back: {
          questionType: 'differential',
          ranked: [
            { label: 'Amyloidosis', clarifier: 'myocardium hard to null' },
            { label: 'Hypereosinophilic (Loeffler) syndrome', clarifier: 'with ventricular thrombus' },
            { label: 'Systemic sclerosis', clarifier: '' },
            { label: 'Heart transplant', clarifier: '' },
          ],
          pearl: 'An infarct follows one coronary territory. Diffuse, circumferential subendocardial LGE points to an infiltrative or systemic cause, and amyloid is the classic one.',
        },
      },
      {
        id: 'cardiac-mri-011',
        front: {
          question: 'LGE at the LV apex that spares the subendocardium, in a patient from Latin America. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Chagas cardiomyopathy' },
          ],
          findings: [
            'The subendocardium is spared, so it is not an LAD infarct.',
          ],
        },
      },
    ],
  },
  {
    id: 'cardiac-ischemic',
    label: 'Ischemic Heart Disease',
    cards: [
      {
        id: 'cardiac-ischemic-001',
        front: {
          question: 'In what direction does the wave front of myocardial necrosis progress during an acute MI?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Direction of the necrosis wave front', value: 'From subendocardium toward subepicardium (inside-out progression).' },
          ],
          findings: [
            'The subendocardium is most vulnerable to ischemia because it is furthest from the epicardial coronary supply and has the highest wall stress. Coronary occlusion initiates necrosis at the subendocardium, which progresses outward (transmurally) over time; the subepicardium is typically spared in early ischemia.',
          ],
          pearl: 'LGE follows this same subendocardial-to-transmural pattern; early reperfusion limits transmural extension.',
          tags: ['MRI', 'ischemic heart disease', 'myocardial infarction', 'pathophysiology'],
        },
      },
      {
        id: 'cardiac-ischemic-002',
        front: {
          question: 'Why is stress imaging performed for CAD evaluation, and what is the key physiologic principle?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Why stress imaging is performed', value: 'Coronary autoregulation can maintain normal resting perfusion even with more than 85% stenosis, so resting studies can miss hemodynamically significant disease.' },
          { label: 'Key physiologic principle', value: 'Stress (exercise or pharmacologic) increases myocardial demand, unmasking the hemodynamic significance of a stenosis: normally perfused myocardium dilates further, but the stenotic territory cannot increase flow proportionally, creating a relative perfusion defect.' },
          ],
          findings: [
            'Even a 45% stenosis can become hemodynamically significant under maximal stress.',
          ],
          pearl: 'Inotropic stress (dobutamine) assesses wall motion; vasodilator stress (adenosine) assesses perfusion.',
          tags: ['nuclear medicine', 'ischemic heart disease', 'CAD', 'stress testing', 'physiology'],
        },
      },
      {
        id: 'cardiac-ischemic-003',
        front: {
          question: 'What is isolated right upper lobe pulmonary edema, and what cardiac condition is it associated with?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Isolated right upper lobe pulmonary edema', value: 'Asymmetric, right-upper-lobe-predominant pulmonary edema, distinct from the bilateral or dependent edema typical of other causes.' },
          { label: 'Associated cardiac condition', value: 'Mitral regurgitation (MR): the regurgitant jet is often directed toward the right upper pulmonary vein, causing this preferential distribution.' },
          ],
          pearl: 'This is a classic board fact used to distinguish MR from other causes of pulmonary edema.',
          tags: ['XR', 'ischemic heart disease', 'mitral regurgitation', 'pulmonary edema', 'CXR signs'],
        },
      },
    ],
  },
  {
    id: 'cardiac-cardiomyopathy',
    label: 'Non-Ischemic Cardiomyopathy',
    cards: [
      {
        id: 'cardiac-cardiomyopathy-001',
        front: {
          question: 'What defines dilated cardiomyopathy on cardiac MRI, and what LGE patterns differentiate ischemic from idiopathic causes?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'What defines DCM', value: 'LV end-diastolic diameter over 55 mm plus reduced ejection fraction.' },
          ],
          comparisonTable: {
          columns: ['Ischemic DCM', 'Idiopathic DCM'],
          rows: [
            { label: 'LGE pattern', values: ['Subendocardial-to-transmural', 'None, or linear midwall'] },
            { label: 'Distribution', values: ['Coronary territory', 'Non-coronary'] },
          ],
          },
          findings: [
            'Causes of non-ischemic DCM include alcohol, doxorubicin, cyclosporine, Chagas disease, viral myocarditis, and idiopathic.',
          ],
          pearl: 'DCM is often associated with secondary mitral regurgitation from annular dilation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/dilated-cardiomyopathy',
          tags: ['MRI', 'LGE', 'dilated cardiomyopathy', 'cardiomyopathy', 'non-ischemic'],
        },
      },
      {
        id: 'cardiac-cardiomyopathy-002',
        front: {
          question: 'What is the most common cause of restrictive cardiomyopathy, and what are the MRI findings of cardiac amyloidosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common cause of restrictive cardiomyopathy', value: 'Amyloidosis.' },
          { label: 'MRI findings of cardiac amyloidosis', value: [
              'Concentric LV wall thickening',
              'Biatrial enlargement',
              'Difficulty nulling the myocardium (a long inversion time, ~350 ms, is needed)',
              'Global subendocardial circumferential LGE',
            ] },
          ],
          findings: [
            'Amyloid deposits in the myocardium cause stiff, non-compliant ventricles with abnormal diastolic function. Amyloid alters gadolinium kinetics, so a very long TI is needed to null the myocardium, and sometimes the blood pool appears darker than the myocardium.',
            'Other restrictive causes: hemochromatosis and endocardial fibroelastosis.',
          ],
          pearl: 'Cardiac amyloidosis carries a poor prognosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cardiac-amyloidosis',
          tags: ['MRI', 'LGE', 'amyloidosis', 'restrictive cardiomyopathy', 'cardiomyopathy'],
        },
      },
      {
        id: 'cardiac-cardiomyopathy-003',
        front: {
          question: 'What is hypertrophic cardiomyopathy (HCM), and what is the most important complication?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Hypertrophic cardiomyopathy (HCM)', value: 'Abnormal myofibril disarray causing asymmetric septal hypertrophy with diastolic dysfunction.' },
          { label: 'Most important complication', value: 'Sudden cardiac death; HCM is the #1 cause of sudden death in young athletes.' },
          ],
          findings: [
            'The obstructive subtype, HOCM, involves dynamic LVOT obstruction: Venturi forces pull the anterior mitral leaflet into the LVOT during systole (systolic anterior motion, SAM). Patchy midwall LGE of the hypertrophied segments is itself an independent risk factor for sudden death.',
          ],
          pearl: 'HCM does NOT enlarge the external cardiac contour on CXR, unlike most other causes of cardiomegaly.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hypertrophic-cardiomyopathy',
          tags: ['MRI', 'LGE', 'HCM', 'cardiomyopathy', 'sudden death'],
        },
      },
      {
        id: 'cardiac-cardiomyopathy-004',
        front: {
          question: 'What is arrhythmogenic right ventricular cardiomyopathy (ARVC) and what are the key imaging features?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Arrhythmogenic right ventricular cardiomyopathy (ARVC)', value: 'A genetic cardiomyopathy with progressive fibrofatty replacement of RV myocardium, causing arrhythmia and sudden death.' },
          { label: 'Key imaging features', value: [
              'Dilated RV with reduced ejection fraction and wall motion abnormalities',
              'Fibrofatty wall replacement: T1 bright, suppresses on fat-sat',
              'Normal LV',
            ] },
          ],
          findings: [
            'Diagnosis uses major/minor Task Force criteria. LBBB-morphology VT is the classic EKG finding, and sudden death can occur in young athletes.',
          ],
          pearl: 'Fat-sat sequences are essential to confirm fat infiltration in the RV wall.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/arrhythmogenic-right-ventricular-cardiomyopathy',
          tags: ['MRI', 'ARVC', 'cardiomyopathy', 'right ventricle', 'sudden death'],
        },
      },
      {
        id: 'cardiac-cardiomyopathy-005',
        front: {
          question: 'What is Takotsubo cardiomyopathy and what are its key imaging features?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Takotsubo cardiomyopathy', value: 'A transient stress cardiomyopathy, typically in post-menopausal women after emotional or physical stress, that mimics ACS ("broken heart syndrome").' },
          { label: 'Key imaging features', value: [
              'LV apical ballooning (dyskinesia) with preserved or hyperdynamic basal function',
              'No obstructive coronary artery disease',
              'NO late gadolinium enhancement',
            ] },
          ],
          findings: [
            'The absent LGE distinguishes Takotsubo from infarct. It is reversible, with LV function recovering within days to weeks.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/takotsubo-cardiomyopathy',
          tags: ['MRI', 'CT', 'takotsubo', 'cardiomyopathy', 'stress cardiomyopathy'],
        },
      },
      {
        id: 'cardiac-cardiomyopathy-006',
        front: {
          question: 'What is the LGE pattern of cardiac sarcoidosis, and how does it differ from HCM?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Cardiac sarcoidosis', 'HCM'],
          rows: [
            { label: 'LGE location', values: ['Mid and epicardial layers, often the basal septum', 'Patchy midwall, in the hypertrophied segments'] },
            { label: 'Distribution', values: ['Non-coronary; can involve non-hypertrophied regions too', 'Confined to hypertrophied segments'] },
            { label: 'T2 signal', values: ['Bright in active inflammation', 'No edema'] },
          ],
          },
          findings: [
            'Cardiac sarcoidosis involves granulomatous infiltration of the myocardium. Focal wall thickening from granulomas can mimic HCM. The RV and papillary muscles are rarely affected, and associated systemic sarcoid (lung/nodes) is usually present.',
          ],
          pearl: 'Cardiac sarcoidosis is associated with arrhythmia and sudden death.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cardiac-sarcoidosis',
          tags: ['MRI', 'LGE', 'sarcoidosis', 'cardiomyopathy', 'non-ischemic'],
        },
      },
      {
        id: 'cardiac-cardiomyopathy-007',
        front: {
          question: 'What is left ventricular non-compaction (LVNC) and how is it diagnosed on MRI?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Left ventricular non-compaction (LVNC)', value: 'A congenital cardiomyopathy, from arrested embryonic myocardial compaction, with excessive LV trabeculations and deep intertrabecular recesses, giving the LV a spongy appearance.' },
          { label: 'MRI diagnostic criterion', value: 'A ratio of non-compacted (trabecular) to compacted myocardium over 2.3:1, measured at end-diastole in the short-axis view.' },
          ],
          findings: [
            'Patients develop heart failure, arrhythmias, and thromboembolic events. LGE may be present.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/left-ventricular-non-compaction',
          tags: ['MRI', 'LVNC', 'cardiomyopathy', 'congenital', 'non-compaction'],
        },
      },
      {
        id: 'cardiac-cardiomyopathy-008',
        front: {
          question: 'What is constrictive pericarditis, and how is it distinguished from restrictive cardiomyopathy on imaging?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Constrictive pericarditis', 'Restrictive cardiomyopathy'],
          rows: [
            { label: 'Pericardium', values: ['Thickened >4 mm; calcification over the AV groove is diagnostic', 'Normal'] },
            { label: 'SSFP MRI cine', values: ['Diastolic septal bounce (sigmoidization), most pronounced on inspiration (ventricular interdependence)', 'No septal bounce'] },
            { label: 'Underlying process', values: ['Pericardial disease (CABG/radiation most common now, also viral pericarditis)', 'Myocardial process (e.g., amyloid)'] },
          ],
          },
          pearl: 'The septal bounce is the key distinguishing imaging feature between the two.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/constrictive-pericarditis',
          tags: ['CT', 'MRI', 'constrictive pericarditis', 'pericardial disease', 'cardiomyopathy'],
        },
      },
      {
        id: 'cardiac-cardiomyopathy-009',
        front: {
          question: 'What is Loeffler endocarditis (eosinophilic cardiomyopathy) and what is its classic imaging finding?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Loeffler endocarditis (eosinophilic cardiomyopathy)', value: 'Eosinophilic infiltration of the myocardium leading to endomyocardial fibrosis and thrombus formation.' },
          { label: 'Classic imaging finding', value: 'Bilateral ventricular thrombus, the pathognomonic finding on cardiac MRI.' },
          ],
          findings: [
            'On cardiac MRI, thrombus appears as a non-enhancing filling defect; a long TI is needed to demonstrate it on LGE imaging.',
          ],
          pearl: 'Thrombus does NOT enhance on MRI, which is the key distinguisher from tumor.',
          tags: ['MRI', 'eosinophilic cardiomyopathy', 'Loeffler', 'thrombus', 'cardiomyopathy'],
        },
      },
      {
        id: 'cardiac-cardiomyopathy-010',
        front: {
          question: 'What are the LGE patterns associated with muscular dystrophies (Duchenne and Becker) on cardiac MRI?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'LGE pattern in Duchenne/Becker muscular dystrophy', value: 'Midwall LGE in both ventricles, from biventricular myocardial replacement with connective tissue and fat, associated with dilated cardiomyopathy.' },
          ],
          findings: [
            'Duchenne (severe, presents ~5 years old) and Becker (milder) are X-linked neuromuscular conditions caused by dystrophin gene mutations. The posterolateral LV free wall is affected earliest, and dilated cardiomyopathy eventually develops in most patients; cardiac MRI is used for monitoring.',
          ],
          tags: ['MRI', 'LGE', 'muscular dystrophy', 'Duchenne', 'dilated cardiomyopathy'],
        },
      },
      {
        id: 'cardiac-cardiomyopathy-011',
        front: {
          question: 'Which HCM variant gives a spade-shaped LV cavity?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Variant', value: 'Apical HCM' },
          ],
          findings: [
            'The thickening is confined to the apex, squeezing the cavity tip into a spade.',
            'Classic in Japanese patients, with giant inverted T waves on ECG.',
          ],
        },
      },
      {
        id: 'cardiac-cardiomyopathy-012',
        front: {
          question: 'What LV wall thickness defines HCM?',
        },
        back: {
          questionType: 'threshold',
          rule: { pre: 'End-diastolic LV wall thickness of', value: '≥ 15 mm' },
          pearl: '30 mm or more is a major sudden death risk factor and supports ICD placement.',
        },
      },
    ],
  },
  {
    id: 'cardiac-valves',
    label: 'Valvular Heart Disease',
    cards: [
      {
        id: 'cardiac-valves-001',
        front: {
          question: 'What are the three forms of aortic stenosis, which is most common, and which syndromes are associated with supravalvular and bicuspid types?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Three forms of aortic stenosis', value: [
              'Valvular',
              'Subvalvular',
              'Supravalvular',
            ] },
          { label: 'Most common', value: 'Valvular (90%): bicuspid aortic valve, degenerative calcification, or rheumatic disease.' },
          { label: 'Associated syndromes', value: [
              'Supravalvular AS: Williams syndrome',
              'Bicuspid aortic valve: Turner syndrome and coarctation of the aorta',
            ] },
          ],
          findings: [
            'Aortic dilation above the stenosis is due to the post-stenotic jet phenomenon.',
          ],
          pearl: 'The most common complication of bicuspid aortic valve is stenosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/aortic-stenosis',
          tags: ['CT', 'MRI', 'aortic stenosis', 'valvular disease', 'congenital'],
        },
      },
      {
        id: 'cardiac-valves-002',
        front: {
          question: 'What is the most common congenital heart defect in adults, and what are its imaging-relevant associations?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common congenital heart defect in adults', value: 'Bicuspid aortic valve (~2% of the population).' },
          { label: 'Imaging-relevant associations', value: [
              'Aortic aneurysm, with risk independent of stenosis severity',
              'Turner syndrome',
              'Coarctation of the aorta',
              'Cystic medial necrosis',
              'Autosomal dominant polycystic kidney disease',
            ] },
          ],
          pearl: 'Because stenosis typically develops late in life, bicuspid valve disease can create the clinical impression of being "less common" than it actually is.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/bicuspid-aortic-valve',
          tags: ['CT', 'MRI', 'bicuspid aortic valve', 'valvular disease', 'aortic aneurysm'],
        },
      },
      {
        id: 'cardiac-valves-003',
        front: {
          question: 'What is the most common cause of mitral stenosis, and what are the CXR findings?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common cause of mitral stenosis', value: 'Rheumatic heart disease.' },
          { label: 'CXR findings', value: [
              'Left atrial enlargement (double density sign, splayed carina)',
              'NORMAL overall cardiac silhouette size',
            ] },
          ],
          findings: [
            'Mitral stenosis causes chronic left atrial and pulmonary venous hypertension; because the stenosis limits LV inflow, the LV is small-normal and the global cardiac silhouette is not enlarged. On barium swallow, the dilated LA displaces the esophagus posteriorly.',
          ],
          pearl: 'Ortner syndrome, hoarseness from LA compression of the left recurrent laryngeal nerve, is a classic associated finding.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/mitral-stenosis',
          tags: ['XR', 'CT', 'mitral stenosis', 'valvular disease', 'rheumatic heart disease'],
        },
      },
      {
        id: 'cardiac-valves-004',
        front: {
          question: 'What is Ortner syndrome (cardiovocal hoarseness)?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Ortner syndrome (cardiovocal hoarseness)', value: 'Hoarseness caused by compression of the left recurrent laryngeal nerve by an enlarged left atrium, classically in mitral stenosis.' },
          ],
          findings: [
            'The left recurrent laryngeal nerve loops under the aortic arch and runs close to the left atrium, so massive left atrial enlargement can compress it.',
          ],
          pearl: 'It can occur with any cause of left atrial or pulmonary artery enlargement, including pulmonary hypertension and cardiac tumors, not only mitral stenosis.',
          tags: ['XR', 'CT', 'valvular disease', 'mitral stenosis', 'hoarseness'],
        },
      },
      {
        id: 'cardiac-valves-005',
        front: {
          question: 'What is the most common cause of tricuspid regurgitation in adults, and what distinguishes it from other causes?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common cause of TR in adults', value: 'Pulmonary arterial hypertension (PAH): the relatively weak tricuspid annulus dilates from elevated RV pressure.' },
          { label: 'Other causes', value: [
              'Endocarditis, especially in IV drug use (vegetations preferentially affect the tricuspid valve)',
              'Carcinoid syndrome (serotonin degrades the right-sided tricuspid and pulmonic valves)',
            ] },
          { label: 'What distinguishes TR on imaging', value: 'TR causes RV dilation, NOT RV hypertrophy.' },
          ],
          pearl: 'Left-sided valve disease from carcinoid implies a primary bronchial carcinoid or a right-to-left shunt, since vasoactive substances are normally inactivated in the lungs.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/tricuspid-regurgitation',
          tags: ['CT', 'MRI', 'tricuspid regurgitation', 'valvular disease', 'carcinoid'],
        },
      },
      {
        id: 'cardiac-valves-006',
        front: {
          question: 'What is Ebstein anomaly and what is its classic CXR appearance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Ebstein anomaly', value: 'Apical displacement of the tricuspid valve (septal and posterior leaflets) into the RV, creating a large "atrialized" portion of the RV, with resulting enlarged RA, reduced/atrialized RV, and tricuspid regurgitation.' },
          { label: 'Classic CXR appearance', value: 'A massive "box-shaped" heart.' },
          ],
          findings: [
            'Associated with maternal lithium use, though most cases are sporadic. An ASD or PFO is usually present.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/ebstein-anomaly',
          tags: ['XR', 'CT', 'Ebstein anomaly', 'congenital', 'tricuspid valve'],
        },
      },
      {
        id: 'cardiac-valves-007',
        front: {
          question: 'Which valves are most commonly affected by rheumatic heart disease, and what is the underlying immunologic mechanism?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Valves most commonly affected', value: 'Mitral (most common) and aortic valves.' },
          { label: 'Underlying immunologic mechanism', value: 'An immune-mediated response to Group A beta-hemolytic Streptococcus, causing cross-reactive antibodies (molecular mimicry) that target valve tissue.' },
          ],
          findings: [
            'Stenosis, rather than pure regurgitation, is more typical of rheumatic involvement. Multivalvular disease should always raise the possibility of rheumatic fever; concurrent aortic and mitral disease strongly suggests a rheumatic etiology.',
          ],
          tags: ['CT', 'valvular disease', 'rheumatic heart disease', 'mitral valve', 'aortic valve'],
        },
      },
      {
        id: 'cardiac-valves-008',
        front: {
          question: 'On lateral CXR, how do you localize prosthetic heart valves?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Aortic valve', clarifier: 'centered on a line from the sternal/diaphragmatic junction to the carina' },
            { label: 'Mitral valve', clarifier: 'most posterior' },
            { label: 'Tricuspid valve', clarifier: 'anterior and to the right of the mitral valve' },
            { label: 'Pulmonic valve', clarifier: 'most superior and leftward' },
          ],
          findings: [
            'The lateral view is the most useful for this. Atrioventricular valves (mitral and tricuspid) are open in diastole.',
          ],
          tags: ['XR', 'valvular disease', 'prosthetic valve', 'cardiac anatomy', 'CXR technique'],
        },
      },
      {
        id: 'cardiac-valves-009',
        front: {
          question: 'What is pulmonary regurgitation in the context of repaired tetralogy of Fallot, and how is cardiac MRI used to guide management?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Pulmonary regurgitation after TOF repair', value: 'The primary long-term complication of TOF repair: disruption of the pulmonary valve during RVOT reconstruction leads to chronic pulmonary regurgitation and progressive RV dilation.' },
          { label: 'How cardiac MRI guides management', value: 'It quantifies regurgitant fraction and RV volumes to time pulmonary valve replacement, ideally before RV end-diastolic volume reaches ~150 mL.' },
          ],
          findings: [
            'If RV end-diastolic volume reaches this threshold before valve replacement, the RV often does not return to normal size post-repair.',
          ],
          tags: ['MRI', 'TOF', 'pulmonary regurgitation', 'congenital', 'post-surgical'],
        },
      },
      {
        id: 'cardiac-valves-010',
        front: {
          question: 'What is pulmonary stenosis associated with Noonan syndrome, and what is peripheral pulmonary stenosis associated with?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Pulmonary stenosis in Noonan syndrome', value: 'Valvular pulmonic stenosis; Noonan syndrome is the male phenotypic equivalent of Turner syndrome.' },
          { label: 'Peripheral pulmonary stenosis', value: 'Associated with Alagille syndrome (children with absent bile ducts/cholestasis).' },
          ],
          findings: [
            'Pulmonary stenosis also occurs in valvular (most common), subvalvular, and supravalvular forms generally; Williams syndrome causes supravalvular aortic stenosis and may also cause supravalvular pulmonary stenosis.',
          ],
          tags: ['CT', 'valvular disease', 'pulmonary stenosis', 'Noonan', 'congenital'],
        },
      },
      {
        id: 'cardiac-valves-011',
        front: {
          question: 'Name five causes of aortic regurgitation.',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Causes', value: [
              'Bicuspid valve',
              'Endocarditis',
              'Marfan syndrome',
              'Aortic root dilation from hypertension',
              'Aortic dissection',
            ] },
          ],
          findings: [
            'Sudden AR is much worse than gradual AR because the LV has no time to adapt.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/aortic-regurgitation',
        },
      },
      {
        id: 'cardiac-valves-012',
        front: {
          question: 'What causes acute versus chronic mitral regurgitation?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Acute', value: [
              'Papillary muscle or chordal rupture after MI',
              'Endocarditis',
            ] },
          { label: 'Chronic', value: [
              'Myxomatous valve degeneration',
              'Annular dilation from a dilated LV',
            ] },
          ],
          pearl: 'Acute MR gives pulmonary edema with a normal-size heart. Chronic MR enlarges the LA and LV.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/mitral-regurgitation',
        },
      },
      {
        id: 'cardiac-valves-013',
        front: {
          question: 'On chest film, how do heart size and an enlarged LA or aorta point to a valve lesion?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Big heart', 'Normal-size heart'],
          rows: [
            { label: 'Big LA', values: ['Mitral regurgitation', 'Mitral stenosis'] },
            { label: 'Big aorta', values: ['Aortic regurgitation', 'Aortic stenosis'] },
          ],
          },
          findings: [
            'Regurgitation dilates the heart (volume load). Stenosis thickens the wall (pressure load), so the silhouette stays normal.',
          ],
        },
      },
    ],
  },
  {
    id: 'cardiac-pericardium',
    label: 'Pericardial Disease',
    cards: [
      {
        id: 'cardiac-pericardium-001',
        front: {
          question: 'What is the normal pericardial fluid volume, and what are the CXR signs of pericardial effusion?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Normal pericardial fluid volume', value: '~50 mL between the visceral and parietal layers.' },
          { label: 'CXR signs of pericardial effusion', value: [
              '"Water bottle heart": a large, globular cardiac silhouette with a sharp outer border (frontal view)',
              '"Oreo cookie sign" on lateral view: two radiolucent fat lines (epicardial and pericardial fat) sandwiching a central opaque fluid stripe',
            ] },
          ],
          findings: [
            'A pericardial effusion is defined as >50 mL of pericardial fluid. The most common cause is uremia/renal failure; lupus and Dressler syndrome are classic exam scenarios.',
          ],
          pearl: 'The rate of fluid accumulation determines hemodynamic impact more than the total volume.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pericardial-effusion',
          tags: ['XR', 'CT', 'pericardial effusion', 'pericardial disease', 'CXR signs'],
        },
      },
      {
        id: 'cardiac-pericardium-002',
        front: {
          question: 'What is cardiac tamponade, and what are the imaging signs on CT and MRI?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Cardiac tamponade', value: 'Elevated pericardial pressure impairing cardiac filling, the atria first and then the ventricles.' },
          { label: 'Imaging signs on CT and MRI', value: [
              'RV/RA compression',
              'IVC and azygos dilation (IVC >2.1 cm)',
              'Reflux of contrast into the IVC and azygos/hepatic veins (on CT)',
              'Septal flattening on inspiration',
            ] },
          ],
          findings: [
            'Tamponade occurs when pericardial fluid accumulates faster than the pericardium can stretch, elevating intrapericardial pressure.',
          ],
          pearl: 'The rate of accumulation matters more than total volume; as little as 100 mL can cause tamponade if acute.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cardiac-tamponade',
          tags: ['CT', 'MRI', 'cardiac tamponade', 'pericardial disease', 'emergency'],
        },
      },
      {
        id: 'cardiac-pericardium-003',
        front: {
          question: 'Where are pericardial cysts typically located, and what are their imaging characteristics?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Typical location', value: 'The right cardiophrenic sulcus (~70% of cases).' },
          { label: 'Imaging characteristics', value: [
              'Water attenuation (0-20 HU on CT)',
              'Unilocular',
              'Non-enhancing',
              'Do not communicate with the pericardium',
              'T2 bright, T1 dark on MRI (simple fluid)',
            ] },
          ],
          findings: [
            'Pericardial cysts are benign congenital anomalies resulting from aberrant development of the coelomic cavity, appearing as smoothly marginated, homogeneous lesions.',
          ],
          pearl: 'They can rarely become infected or hemorrhagic.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pericardial-cyst',
          tags: ['CT', 'MRI', 'pericardial cyst', 'pericardial disease', 'benign'],
        },
      },
      {
        id: 'cardiac-pericardium-004',
        front: {
          question: 'What is the most common cause of constrictive pericarditis today, and what finding on CT is diagnostic?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common cause today', value: 'Iatrogenic: post-CABG or radiation therapy.' },
          { label: 'Diagnostic CT finding', value: 'Pericardial calcification, especially over the AV groove. Pericardium >4 mm is abnormal.' },
          ],
          findings: [
            'Historically, TB was the most common cause. On MRI cine (SSFP), the septal bounce (diastolic bounce/sigmoidization) is the hallmark functional finding, exaggerated during inspiration.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/constrictive-pericarditis',
          tags: ['CT', 'MRI', 'constrictive pericarditis', 'pericardial disease', 'calcification'],
        },
      },
      {
        id: 'cardiac-pericardium-005',
        front: {
          question: 'What is congenital absence of the pericardium, and what is the classic imaging presentation?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Congenital absence of the pericardium', value: 'Most commonly a partial left-sided absence, over the left atrium and adjacent pulmonary artery; complete absence is rare and typically asymptomatic.' },
          { label: 'Classic imaging presentation', value: 'The heart shifts leftward, contacting the left chest wall without the usual pericardial stripe, seen on CT or MRI; risk of cardiac herniation and volvulus if the defect is large.' },
          ],
          findings: [
            'The left atrial appendage is most at risk for strangulation through a small defect. Cardiac herniation can also occur after extrapleural pneumonectomy if the lung has also been removed.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/absence-of-pericardium',
          tags: ['CT', 'MRI', 'pericardial absence', 'pericardial disease', 'congenital'],
        },
      },
    ],
  },
  {
    id: 'cardiac-masses',
    label: 'Cardiac Masses & Tumors',
    cards: [
      {
        id: 'cardiac-masses-001',
        front: {
          question: 'What is the most common intracardiac "mass" overall, and what is the most common primary cardiac tumor in adults?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common intracardiac "mass" overall', value: 'Thrombus; typically forms in the left atrial appendage (atrial fibrillation) or LV apex (post-MI).' },
          { label: 'Most common primary cardiac tumor in adults', value: 'Myxoma, usually arising from the interatrial septum.' },
          ],
          pearl: 'Metastatic disease to the heart is 30x more common than any primary cardiac tumor.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cardiac-myxoma',
          tags: ['CT', 'MRI', 'cardiac mass', 'myxoma', 'thrombus'],
        },
      },
      {
        id: 'cardiac-masses-002',
        front: {
          question: 'What are the characteristic features of left atrial myxoma on imaging?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Characteristic features of left atrial myxoma', value: [
              'Arises from the interatrial septum (fossa ovalis), growing into the LA as a pedunculated "ball on stalk"',
              'May prolapse through the mitral valve in diastole',
              'May calcify (~25%)',
              'ENHANCES with gadolinium (distinguishes it from thrombus)',
              'Associated with Carney complex when multiple, in young patients',
            ] },
          ],
          pearl: 'Carney complex also features blue nevi and adrenal adenomas.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cardiac-myxoma',
          tags: ['CT', 'MRI', 'myxoma', 'cardiac mass', 'left atrium'],
        },
      },
      {
        id: 'cardiac-masses-003',
        front: {
          question: 'What is the most common primary malignant cardiac tumor in adults, and where does it typically arise?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common primary malignant cardiac tumor in adults', value: 'Angiosarcoma.' },
          { label: 'Where it typically arises', value: 'The right atrium, growing along the pericardium.' },
          ],
          findings: [
            'It is typically large and heterogeneous, causing right heart failure and pericardial effusion with hemopericardium/tamponade. The "sun-ray" enhancement pattern refers to the diffuse subtype growing along pericoronary spaces.',
          ],
          pearl: 'Prognosis is very poor.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cardiac-angiosarcoma',
          tags: ['CT', 'MRI', 'angiosarcoma', 'cardiac malignancy', 'right atrium'],
        },
      },
      {
        id: 'cardiac-masses-004',
        front: {
          question: 'What is the most common primary cardiac tumor in infants and children, and what syndrome is it associated with?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common primary cardiac tumor in infants/children', value: 'Rhabdomyoma, a hamartoma (not a true neoplasm) occurring predominantly in the ventricular myocardium, favoring the left ventricle.' },
          { label: 'Associated syndrome', value: 'Tuberous sclerosis.' },
          ],
          findings: [
            'Multiple tumors are typical. Most regress spontaneously; those without tuberous sclerosis are less likely to regress. On MRI, rhabdomyoma is T2 bright (compare to fibroma, which is T2 dark).',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/cardiac-rhabdomyoma',
          tags: ['CT', 'MRI', 'rhabdomyoma', 'pediatric cardiac', 'tuberous sclerosis'],
        },
      },
      {
        id: 'cardiac-masses-005',
        front: {
          question: 'What is a cardiac fibroma, and how does it differ from rhabdomyoma on MRI?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'Cardiac fibroma', value: 'The second most common pediatric cardiac tumor, solitary, preferentially involving the interventricular septum; does not regress and is associated with Gorlin syndrome (basal cell nevus syndrome).' },
          ],
          comparisonTable: {
          columns: ['Fibroma', 'Rhabdomyoma'],
          rows: [
            { label: 'T1/T2 signal', values: ['Dark on both T1 and T2 (fibrous tissue)', 'T2 bright'] },
            { label: 'Enhancement', values: ['Intense enhancement on first-pass perfusion and LGE', 'Not the distinguishing feature'] },
            { label: 'Number/location', values: ['Solitary, IV septum', 'Multiple, LV'] },
          ],
          },
          pearl: 'Fibroma = T2 dark (fibrotic) with bright enhancement; rhabdomyoma = T2 bright (cellular). This T2-dark/bright-enhancement pattern is distinctive for fibroma.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cardiac-fibroma',
          tags: ['MRI', 'fibroma', 'pediatric cardiac', 'cardiac mass', 'T2 dark'],
        },
      },
      {
        id: 'cardiac-masses-006',
        front: {
          question: 'What is a papillary fibroelastoma and what is its clinical significance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Papillary fibroelastoma', value: 'The most common neoplasm of the cardiac valves (80% aortic or mitral); small (<1 cm) and highly mobile on SSFP cine, usually an incidental finding in adults aged 50-60.' },
          { label: 'Clinical significance', value: 'Risk of systemic emboli (stroke/TIA), especially from left-sided lesions.' },
          ],
          findings: [
            'Second most common primary cardiac tumor in adults, after myxoma.',
          ],
          pearl: 'A distinguishing point from vegetations: vegetations involve the free edges of valve leaflets, while fibroelastomas do not.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/papillary-fibroelastoma',
          tags: ['MRI', 'fibroelastoma', 'cardiac mass', 'valvular', 'emboli'],
        },
      },
      {
        id: 'cardiac-masses-007',
        front: {
          question: 'What is the most common cardiac metastasis, and what is the characteristic site of metastatic disease to the heart?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common cardiac metastasis', value: 'Lung cancer, as the most prevalent primary malignancy overall.' },
          { label: 'Characteristic site of metastatic involvement', value: 'The pericardium, typically as pericardial effusion, pericardial thickening, or nodularity.' },
          ],
          findings: [
            'Cardiac metastases occur 30x more commonly than primary cardiac tumors. Melanoma spreads to the heart with the highest percentage of any primary tumor type and can involve the myocardium directly.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/cardiac-metastases',
          tags: ['CT', 'MRI', 'cardiac metastasis', 'cardiac mass', 'pericardium'],
        },
      },
      {
        id: 'cardiac-masses-008',
        front: {
          question: 'How do you distinguish a cardiac tumor from a thrombus on cardiac MRI?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Distinguishing tumor from thrombus', value: 'Tumor ENHANCES with gadolinium (has a vascular supply); thrombus does NOT enhance (avascular), appearing as a non-enhancing filling defect on both LGE and first-pass perfusion imaging.' },
          ],
          pearl: 'This distinction is clinically critical, since management (anticoagulation vs. surgery) differs completely.',
          tags: ['MRI', 'LGE', 'cardiac mass', 'thrombus', 'tumor vs thrombus'],
        },
      },
      {
        id: 'cardiac-masses-009',
        front: {
          question: 'What is an echogenic focus in the left ventricle on prenatal ultrasound and what is its significance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Echogenic focus in the fetal LV', value: 'A calcified papillary muscle (likely focal microcalcification); a benign soft marker, usually resolving by the third trimester, not a structural cardiac defect.' },
          { label: 'Significance', value: 'Associated with increased risk of Down syndrome (trisomy 21), increasing the risk ratio by approximately 1.5-2x and prompting a systematic search for other markers.' },
          ],
          findings: [
            'It is a relatively common prenatal ultrasound finding (~3-5% of fetuses), and in isolation is usually benign.',
          ],
          tags: ['ultrasound', 'fetal cardiac', 'Down syndrome', 'prenatal', 'normal variant'],
        },
      },
      {
        id: 'cardiac-masses-010',
        front: {
          question: 'Where does each cardiac mass classically sit?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Classic location'],
          rows: [
            { label: 'Myxoma', values: ['Interatrial septum, in the LA'] },
            { label: 'Papillary fibroelastoma', values: ['Valves, aortic most often'] },
            { label: 'Rhabdomyoma', values: ['Ventricular myocardium'] },
            { label: 'Angiosarcoma', values: ['Right atrium'] },
            { label: 'Metastases', values: ['Pericardium'] },
            { label: 'Thrombus', values: ['LA appendage (AF) or LV apex (old MI)'] },
          ],
          },
          findings: [
            'Thrombus is the most common cardiac mass.',
            'Metastases are far more common than any primary tumor.',
          ],
        },
      },
    ],
  },
  {
    id: 'cardiac-congenital',
    label: 'Congenital Heart Disease',
    cards: [
      {
        id: 'cardiac-congenital-001',
        front: {
          question: 'What is the most common congenital heart defect and what is the most common subtype?',
          hint: 'Think left-to-right shunt',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common CHD', value: 'VSD (ventricular septal defect), the most common symptomatic congenital heart defect, excluding bicuspid aortic valve.' },
          { label: 'Most common subtype', value: 'Membranous (perimembranous) VSD (~70%), located just below the aortic valve.' },
          ],
          findings: [
            'Muscular VSDs are the next most common; ~70% of small muscular VSDs close spontaneously. Outlet (infundibular) VSDs require repair, as the right coronary cusp can prolapse into the defect.',
          ],
          pearl: 'CXR shows cardiomegaly with increased pulmonary vascularity.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/ventricular-septal-defect-1',
          tags: ['XR', 'CT', 'VSD', 'congenital heart disease', 'left-to-right shunt'],
        },
      },
      {
        id: 'cardiac-congenital-002',
        front: {
          question: 'What are the types of ASD and which can close spontaneously vs. which cannot?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Secundum ASD', clarifier: '50-70% of ASDs; CAN close spontaneously, amenable to percutaneous device closure' },
            { label: 'Primum ASD', clarifier: 'an endocardial cushion defect; CANNOT close spontaneously or by device; associated with Down syndrome' },
            { label: 'AV canal (complete endocardial cushion defect)', clarifier: 'CANNOT close spontaneously or by device; most common CHD in Down syndrome' },
            { label: 'Sinus venosus ASD', clarifier: 'CANNOT close spontaneously or by device; strongly associated with PAPVR' },
          ],
          tags: ['XR', 'CT', 'ASD', 'congenital heart disease', 'left-to-right shunt'],
        },
      },
      {
        id: 'cardiac-congenital-003',
        front: {
          question: 'What are the associations with patent ductus arteriosus (PDA)?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Prematurity', clarifier: '' },
            { label: 'Maternal rubella', clarifier: 'congenital rubella infection' },
            { label: 'Cyanotic heart disease', clarifier: 'PDA patency may be essential for survival, e.g. transposition, tricuspid atresia' },
          ],
          findings: [
            'The ductus arteriosus normally closes functionally within 24 hours of birth and anatomically by 1 month. CXR shows an enlarged cardiac silhouette, increased pulmonary vascularity, and a large aortic arch ("ductus bump").',
          ],
          pearl: 'Indomethacin closes a PDA; prostaglandins keep it open, which is critical in duct-dependent circulations.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/patent-ductus-arteriosus',
          tags: ['XR', 'CT', 'PDA', 'congenital heart disease', 'prematurity'],
        },
      },
      {
        id: 'cardiac-congenital-004',
        front: {
          question: 'What are the four components of tetralogy of Fallot (TOF) and what determines clinical severity?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Four components of TOF', value: [
              'VSD',
              'RVOT obstruction (pulmonary stenosis)',
              'Overriding aorta',
              'RV hypertrophy',
            ] },
          { label: 'What determines clinical severity', value: 'The degree of RVOT obstruction.' },
          ],
          findings: [
            'TOF is the most common cyanotic congenital heart disease; RV hypertrophy develops postnatally in response to the outflow obstruction. Mild RVOT obstruction may allow a "pink tet" (acyanotic) presenting in adulthood. A pentalogy of Fallot includes an ASD. Right aortic arch is present in ~25% of TOF.',
          ],
          pearl: 'Classic CXR shows a "boot-shaped" heart (coeur en sabot) from an elevated apex due to RVH, with decreased pulmonary vascularity.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/tetralogy-of-fallot',
          tags: ['XR', 'CT', 'MRI', 'TOF', 'congenital heart disease', 'cyanotic'],
        },
      },
      {
        id: 'cardiac-congenital-005',
        front: {
          question: 'What is total anomalous pulmonary venous return (TAPVR) and what is the most common type? What is the classic CXR appearance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'TAPVR', value: 'All four pulmonary veins drain anomalously to the right heart; a PFO or ASD is mandatory for survival, to allow oxygenated blood to cross to the left heart.' },
          { label: 'Most common type', value: 'Type I (supracardiac, ~50%): drains to the left brachiocephalic vein via a vertical vein.' },
          { label: 'Classic CXR appearance', value: 'The "snowman" (or "figure of 8") silhouette, from Type I supracardiac drainage.' },
          ],
          findings: [
            'Type III (infracardiac) drains below the diaphragm via a descending vertical vein; obstruction at the diaphragm causes pulmonary edema in the newborn.',
          ],
          pearl: 'About half of asplenia patients have congenital heart disease, and nearly all of those have TAPVR.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/total-anomalous-pulmonary-venous-return',
          tags: ['XR', 'CT', 'TAPVR', 'congenital heart disease', 'cyanotic'],
        },
      },
      {
        id: 'cardiac-congenital-006',
        front: {
          question: 'What is D-transposition of the great arteries and what is the classic CXR appearance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'D-transposition of the great arteries (D-TGA)', value: 'Ventriculoarterial discordance: the aorta arises from the RV and the pulmonary artery from the LV, creating two parallel circulations incompatible with life without mixing (via VSD, ASD, or PDA).' },
          { label: 'Classic CXR appearance', value: '"Egg on a string": a narrow mediastinum from the parallel great vessels, since the aorta lies anterior and rightward to the PA.' },
          ],
          findings: [
            'Surgical correction is by Jatene arterial switch (gold standard) or Mustard/Senning atrial baffle procedures.',
          ],
          pearl: 'D-TGA is the most common cause of cyanosis in the first 24 hours of life, and is most common in infants of diabetic mothers.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/transposition-of-the-great-arteries',
          tags: ['XR', 'CT', 'transposition', 'congenital heart disease', 'cyanotic'],
        },
      },
      {
        id: 'cardiac-congenital-007',
        front: {
          question: 'What is truncus arteriosus and what genetic syndrome is it strongly associated with?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Truncus arteriosus', value: 'A single arterial trunk supplies both the pulmonary and systemic circulations (no separate aorta/PA), from failure of the embryonic truncus to divide. A VSD is always present.' },
          { label: 'Genetic association', value: 'DiGeorge syndrome (CATCH-22 / chromosome 22q11 deletion): Cardiac defects, Abnormal facies, Thymic hypoplasia, Cleft palate, Hypocalcemia.' },
          ],
          findings: [
            'Cyanosis with increased pulmonary vascularity is the presentation. Right aortic arch occurs in 30-35% of cases; truncus arteriosus is the defect most closely associated with a right arch, although TOF is more common with a right arch overall.',
          ],
          tags: ['XR', 'CT', 'truncus arteriosus', 'congenital heart disease', 'DiGeorge'],
        },
      },
      {
        id: 'cardiac-congenital-008',
        front: {
          question: 'What is the difference between infantile (pre-ductal) and adult (post-ductal) coarctation of the aorta?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Infantile (pre-ductal)', 'Adult (post-ductal)'],
          rows: [
            { label: 'Location', values: ['Proximal to the left subclavian artery', 'Distal to the left subclavian artery'] },
            { label: 'Presentation', values: ['Heart failure in the first week of life, duct-dependent', 'Leg claudication and a BP differential'] },
            { label: 'Other features', values: ['Hypoplastic aortic arch', 'Intercostal collateral formation, rib notching'] },
          ],
          },
          findings: [
            'Coarctation is a narrowing of the aorta, most commonly at the isthmus near the ductus arteriosus. In pre-ductal coarctation, PDA flow keeps the distal aorta perfused, so closure of the duct causes cardiovascular collapse. In post-ductal coarctation, rib notching affects the 4th-8th ribs, NOT the 1st/2nd.',
          ],
          pearl: 'Associations: bicuspid aortic valve (~80%), Turner syndrome (15-20%), intracranial berry aneurysms.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/coarctation-of-the-aorta',
          tags: ['XR', 'CT', 'coarctation', 'congenital heart disease', 'Turner syndrome'],
        },
      },
      {
        id: 'cardiac-congenital-009',
        front: {
          question: 'What are the radiographic signs of coarctation of the aorta on CXR?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Figure-3 sign', clarifier: 'notching of the aortic contour at the coarctation site' },
            { label: 'Rib notching', clarifier: '4th-8th ribs, bilateral or left-sided' },
            { label: 'Reverse-3 sign', clarifier: 'on barium swallow' },
          ],
          findings: [
            'The figure-3 sign represents the dilated aorta above the coarctation and poststenotic dilation below, with the coarctation notch in between; the same configuration on barium esophagram appears reversed. Rib notching results from enlarged intercostal collateral arteries and does not affect the 1st and 2nd ribs, which are supplied by the costocervical trunk above the coarctation.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/coarctation-of-the-aorta',
          tags: ['XR', 'coarctation', 'congenital heart disease', 'rib notching', 'CXR signs'],
        },
      },
      {
        id: 'cardiac-congenital-010',
        front: {
          question: 'What is PAPVR, and what specific association exists between right-sided PAPVR and sinus venosus ASD? What is Scimitar syndrome?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'PAPVR', value: 'One or more (but not all four) pulmonary veins drain to the right heart.' },
          { label: 'Right-sided PAPVR and sinus venosus ASD', value: 'Right upper lobe PAPVR draining to the SVC is the classic association with sinus venosus ASD.' },
          { label: 'Scimitar syndrome', value: 'Right PAPVR with right pulmonary hypoplasia, where the anomalous vein drains to the IVC, forming a curved "scimitar sword" shadow on CXR, often with systemic arterial supply to the lower right lung (a sequestration component).' },
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/scimitar-syndrome',
          tags: ['XR', 'CT', 'PAPVR', 'scimitar syndrome', 'congenital heart disease'],
        },
      },
      {
        id: 'cardiac-congenital-011',
        front: {
          question: 'What is a right aortic arch with mirror-image branching versus aberrant left subclavian, and what are their associations?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Mirror-image branching', 'Aberrant left subclavian'],
          rows: [
            { label: 'Branching pattern', values: ['First branch is a left brachiocephalic artery; nothing comes off the back of the arch', 'The subclavian is the last branch, arising from the posterior arch'] },
            { label: 'Association', values: ['~90% have CHD (TOF most common by prevalence; truncus most closely linked)', 'Forms a vascular ring with the ligamentum arteriosum encircling the trachea'] },
          ],
          },
          findings: [
            'Right aortic arch terminology is based on which bronchus the arch crosses.',
            'Quick tell: find where the left subclavian starts. Front of the arch = mirror image (the one tied to congenital heart disease). Back of the arch = aberrant.',
          ],
          pearl: 'Double aortic arch (right larger and higher) is the most common vascular ring overall.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/right-sided-aortic-arch',
          tags: ['CT', 'aortic arch', 'vascular ring', 'congenital heart disease', 'great vessels'],
        },
      },
      {
        id: 'cardiac-congenital-012',
        front: {
          question: 'What is hypoplastic left heart syndrome (HLHS) and what is its palliative surgical sequence?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Hypoplastic left heart syndrome (HLHS)', value: 'Hypoplastic LV and aorta, where the left heart structures are underdeveloped and the right ventricle must supply systemic circulation; requires an ASD plus a large PDA for survival.' },
          { label: 'Palliative surgical sequence', value: [
              'Norwood/Sano (at birth): unobstructed systemic outflow from the RV via neoaorta plus a BT shunt or Sano (RV-PA conduit)',
              'Bidirectional Glenn (3-6 months): SVC to PA connection, eliminating the BT/Sano shunt',
              'Fontan (18 months-5 years): total cavopulmonary connection, directing IVC flow to the PAs as well',
            ] },
          ],
          findings: [
            'Presents with pulmonary edema. Linked to coarctation and endocardial fibroelastosis.',
          ],
          pearl: 'Plastic bronchitis is a known complication of the Fontan procedure.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hypoplastic-left-heart-syndrome',
          tags: ['CT', 'MRI', 'hypoplastic left heart', 'congenital heart disease', 'surgical palliation'],
        },
      },
      {
        id: 'cardiac-congenital-013',
        front: {
          question: 'How do cyanotic and non-cyanotic congenital heart diseases differ in terms of pulmonary vascularity?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Left-to-right shunt', 'Right-to-left shunt', 'Mixing lesion'],
          rows: [
            { label: 'Pulmonary vascularity', values: ['Increased', 'Decreased', 'Increased despite cyanosis'] },
            { label: 'Examples', values: ['VSD, ASD, PDA', 'TOF, tricuspid atresia with PS', 'TGA, TAPVR, truncus arteriosus'] },
          ],
          },
          findings: [
            'Left-to-right shunts send extra blood to the lungs, increasing vascularity; right-to-left shunts bypass the lungs, decreasing vascularity. TOF has decreased vascularity from the RVOT obstruction specifically.',
          ],
          tags: ['XR', 'congenital heart disease', 'cyanotic', 'pulmonary vascularity', 'CXR signs'],
        },
      },
      {
        id: 'cardiac-congenital-014',
        front: {
          question: 'What is L-transposition (congenitally corrected transposition, L-TGA) and why is it physiologically "corrected"?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'L-transposition (congenitally corrected transposition, L-TGA)', value: 'Double discordance: the atria and ventricles are discordant AND the ventricles and great vessels are discordant.' },
          { label: 'Why it is physiologically "corrected"', value: 'The two errors cancel out: the aorta arises from the morphologic LV (which receives deoxygenated blood from the RA), and the PA arises from the RV (which receives oxygenated blood from the LA), so oxygenated blood still reaches the aorta and deoxygenated blood still reaches the PA.' },
          ],
          findings: [
            'Patients may be asymptomatic but face problems from associated defects (VSD, PS) and from having the RV serve as the systemic ventricle long-term.',
          ],
          pearl: '"Two wrongs make a right" physiologically, but the systemic RV eventually fails.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/congenitally-corrected-transposition-of-the-great-arteries',
          tags: ['CT', 'MRI', 'L-transposition', 'congenital heart disease', 'great vessels'],
        },
      },
      {
        id: 'cardiac-congenital-015',
        front: {
          question: 'What is cor triatriatum sinistrum and what condition does it mimic clinically?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Cor triatriatum sinistrum', value: 'A fibromuscular membrane subdividing the left atrium into two chambers, from incomplete incorporation of the common pulmonary vein into the LA during fetal development.' },
          { label: 'What it mimics clinically', value: 'Mitral stenosis, causing pulmonary venous hypertension and pulmonary edema.' },
          ],
          findings: [
            'The proximal chamber receives the pulmonary veins; blood passes through an opening in the membrane to the distal chamber and then through the mitral valve.',
          ],
          pearl: 'A cause of unexplained pulmonary hypertension in children; it is surgically correctable.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cor-triatriatum',
          tags: ['CT', 'MRI', 'cor triatriatum', 'congenital heart disease', 'left atrium'],
        },
      },
      {
        id: 'cardiac-congenital-016',
        front: {
          question: 'Which congenital heart lesions cause cyanosis?',
        },
        back: {
          questionType: 'findings',
          answer: 'The 5 Ts:',
          terms: [
            { label: 'Tetralogy of Fallot', clarifier: '' },
            { label: 'TAPVR', clarifier: '' },
            { label: 'Transposition', clarifier: '' },
            { label: 'Truncus arteriosus', clarifier: '' },
            { label: 'Tricuspid atresia', clarifier: '' },
          ],
          findings: [
            'Acyanotic: ASD, VSD, PDA, PAPVR, adult-type coarctation. A chest film cannot show cyanosis, so the question stem must tell you.',
          ],
        },
      },
      {
        id: 'cardiac-congenital-017',
        front: {
          question: 'In tricuspid atresia, what defect is needed for survival, and what does pulmonary vascularity look like?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Needed defect', value: 'ASD or PFO' },
          { label: 'Vascularity', value: 'Usually decreased (pulmonary stenosis usually coexists); increased if there is no PS' },
          ],
          findings: [
            'With no tricuspid valve, all RA blood must cross the atrial septum to reach the left heart.',
            'The RV is small (hypoplastic), and asplenia is a known association.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/tricuspid-atresia',
        },
      },
      {
        id: 'cardiac-congenital-018',
        front: {
          question: 'A newborn has congestive heart failure. What is the differential?',
        },
        back: {
          questionType: 'findings',
          answer: 'All obstruct left-sided flow:',
          terms: [
            { label: 'Infracardiac TAPVR (type III)', clarifier: '' },
            { label: 'Critical aortic or mitral stenosis', clarifier: '' },
            { label: 'Hypoplastic left heart', clarifier: '' },
            { label: 'Cor triatriatum', clarifier: '' },
            { label: 'Infantile (pre-ductal) coarctation', clarifier: '' },
          ],
          findings: [
            'Left-to-right shunts such as a VSD don\'t fail this early; they wait weeks until lung resistance falls.',
            'In the first days of life, think of something blocking the left side.',
          ],
        },
      },
      {
        id: 'cardiac-congenital-019',
        front: {
          question: 'Which cyanotic lesions survive only because blood mixes through another defect, and which defect?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'TAPVR', clarifier: 'PFO or ASD' },
            { label: 'Transposition', clarifier: 'VSD, ASD or PDA' },
            { label: 'Tetralogy of Fallot', clarifier: 'VSD' },
            { label: 'Tricuspid atresia', clarifier: 'ASD/PFO plus VSD' },
            { label: 'Hypoplastic left heart', clarifier: 'ASD plus PDA' },
          ],
          findings: [
            'Without the second defect, blood can\'t reach the lungs or the body.',
            'Many depend on the ductus, so prostaglandin keeps it open until surgery.',
          ],
        },
      },
      {
        id: 'cardiac-congenital-020',
        front: {
          question: 'Newborn with a massive box-shaped heart. Cardiac cause, and two non-cardiac causes?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Ebstein anomaly', clarifier: 'the cardiac cause' },
            { label: 'Vein of Galen malformation', clarifier: 'high-output failure' },
            { label: 'Infantile hepatic hemangioma (hemangioendothelioma)', clarifier: 'high-output failure' },
          ],
          findings: [
            'If the heart looks structurally normal, look at the head and liver for a large shunt.',
          ],
        },
      },
      {
        id: 'cardiac-congenital-021',
        front: {
          question: 'ASD plus thumb or radial ray anomalies. Syndrome?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Syndrome', value: 'Holt-Oram' },
          ],
          pearl: 'Other ASD pairings: primum with Down syndrome; sinus venosus with PAPVR.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/holt-oram-syndrome',
        },
      },
      {
        id: 'cardiac-congenital-022',
        front: {
          question: 'An unroofed coronary sinus: what two problems does it cause, and what venous anomaly goes with it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Problems', value: [
              'Paradoxical emboli',
              'Right heart volume overload',
            ] },
          { label: 'Associated anomaly', value: 'Persistent left SVC' },
          ],
          findings: [
            'The missing wall between the coronary sinus and the LA acts like an ASD.',
            'A left SVC then empties into the LA, a right-to-left path for emboli.',
          ],
        },
      },
    ],
  },
  {
    id: 'cardiac-great-vessels',
    label: 'Great Vessels & Vascular Rings',
    cards: [
      {
        id: 'cardiac-great-vessels-001',
        front: {
          question: 'What is subclavian steal syndrome vs. phenomenon, and what is the most common cause?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'Most common cause', value: 'Atherosclerosis (98%); in young patients, consider Takayasu arteritis.' },
          ],
          comparisonTable: {
          columns: ['Phenomenon', 'Syndrome'],
          rows: [
            { label: 'Finding', values: ['Stenosis/occlusion of the proximal subclavian causing retrograde vertebral artery flow', 'The same retrograde flow, PLUS neurologic symptoms (dizziness, syncope)'] },
          ],
          },
          findings: [
            'Subclavian steal occurs when proximal subclavian stenosis creates a pressure differential that reverses flow in the ipsilateral vertebral artery, "stealing" from the posterior cerebral circulation. Symptoms depend on collateral intracranial flow (PCoA integrity). Rare causes include radiation injury, Blalock-Taussig shunt, and preductal coarctation.',
          ],
          pearl: 'The classic angiographic finding is reversed vertebral artery flow.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/subclavian-steal-syndrome',
          tags: ['CT', 'MRI', 'subclavian steal', 'vascular', 'vertebral artery'],
        },
      },
      {
        id: 'cardiac-great-vessels-002',
        front: {
          question: 'What is the most common aortic arch anomaly overall, and what symptoms can it cause?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common aortic arch anomaly overall', value: 'Aberrant right subclavian artery (ARSA): a left-sided arch with the right subclavian arising as the last branch, passing posterior to the esophagus (~0.5-2% of the population).' },
          { label: 'Symptoms it can cause', value: 'Usually asymptomatic; may cause dysphagia lusoria from posterior esophageal compression.' },
          ],
          findings: [
            'The origin may be dilated (Diverticulum of Kommerell).',
          ],
          pearl: 'ARSA does not form a complete vascular ring, since there is no ligamentum arteriosum on the right in this setting.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/aberrant-right-subclavian-artery',
          tags: ['CT', 'aortic arch', 'vascular ring', 'subclavian artery', 'dysphagia'],
        },
      },
      {
        id: 'cardiac-great-vessels-003',
        front: {
          question: 'What is a double aortic arch and why is it the most common symptomatic vascular ring?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Double aortic arch', value: 'Persistence of both aortic arches, encircling the trachea and esophagus; the right arch is larger and higher, the left is smaller and lower.' },
          { label: 'Why it is the most common symptomatic vascular ring', value: 'Both arches join posteriorly to form a complete ring around both the trachea and esophagus, causing symptoms (stridor, dysphagia) starting at birth or infancy.' },
          ],
          findings: [
            'CT angiography is the imaging modality of choice to characterize the arches and guide surgical repair.',
          ],
          pearl: 'It is the most common symptomatic vascular ring, though not the most common arch anomaly overall (that is ARSA).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/double-aortic-arch',
          tags: ['CT', 'aortic arch', 'vascular ring', 'double aortic arch', 'pediatric'],
        },
      },
    ],
  },
  {
    id: 'cardiac-surgery',
    label: 'Cardiac Surgery & Post-operative Imaging',
    cards: [
      {
        id: 'cardiac-surgery-001',
        front: {
          question: 'What is the Blalock-Taussig (BT) shunt, and what is the difference between the classic and modified versions?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Classic BT shunt', 'Modified BT shunt'],
          rows: [
            { label: 'Anatomy', values: ['Subclavian artery to ipsilateral PA, end-to-end', 'Gore-Tex graft between subclavian and PA'] },
            { label: 'Side relative to arch', values: ['Contralateral to the arch', 'Same side as the arch'] },
            { label: 'Technical note', values: ['Technically difficult, may distort PA anatomy', 'Technically easier; the standard today'] },
          ],
          },
          findings: [
            'The BT shunt was originally developed for TOF palliation; it is an artery-to-artery shunt that increases pulmonary blood flow.',
          ],
          pearl: 'The most testable complication is stenosis at the pulmonary insertion site.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/blalock-taussig-shunt',
          tags: ['CT', 'MRI', 'Blalock-Taussig', 'cardiac surgery', 'congenital'],
        },
      },
      {
        id: 'cardiac-surgery-002',
        front: {
          question: 'What is the Glenn shunt and what are its variants?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Classic Glenn', 'Bidirectional Glenn'],
          rows: [
            { label: 'Anastomosis', values: ['SVC to right PA, end-to-end, with the proximal RPA closed', 'SVC to RPA, end-to-side, with the RPA left open'] },
            { label: 'Lungs supplied', values: ['Right lung only', 'Both lungs (current standard)'] },
          ],
          },
          findings: [
            'The Glenn procedure is a step in staged palliation of single-ventricle anatomy (hypoplastic left heart, tricuspid atresia), bypassing the right ventricle by directing systemic venous blood from the SVC directly to the pulmonary arteries.',
          ],
          pearl: 'The most testable complications are SVC syndrome and PA aneurysms.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/glenn-shunt',
          tags: ['CT', 'MRI', 'Glenn shunt', 'cardiac surgery', 'congenital'],
        },
      },
      {
        id: 'cardiac-surgery-003',
        front: {
          question: 'What is the Fontan operation, and what are its main complications?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Fontan operation', value: 'Total cavopulmonary connection: IVC flow is directed to the pulmonary arteries (via a lateral tunnel or extracardiac conduit), completing passive pulmonary circulation so the single ventricle pumps only oxygenated blood to the body.' },
          { label: 'Main complications', value: [
              'Arrhythmia from an enlarged right atrium (in older versions)',
              'Plastic bronchitis (coughing up bronchial casts, a classic boards fact)',
              'Protein-losing enteropathy',
            ] },
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/fontan-procedure',
          tags: ['CT', 'MRI', 'Fontan', 'cardiac surgery', 'congenital'],
        },
      },
      {
        id: 'cardiac-surgery-004',
        front: {
          question: 'What is the Jatene (arterial switch) operation, and when does a "Lecompte maneuver" occur?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Jatene (arterial switch) operation', value: 'The gold standard repair for D-TGA: the aorta and PA are transected above the valves and switched, and the coronary arteries are reimplanted into the neo-aorta, restoring the LV as the systemic ventricle.' },
          { label: 'The Lecompte maneuver', value: 'Repositioning the PA anterior to the aorta during the switch, to avoid tension on the anastomosis, creating a characteristic post-operative appearance (the PA draped over the aorta).' },
          ],
          pearl: 'An advantage of the Jatene switch over the Rastelli is that no conduit needs later replacement.',
          tags: ['CT', 'cardiac surgery', 'transposition', 'Jatene', 'congenital'],
        },
      },
      {
        id: 'cardiac-surgery-005',
        front: {
          question: 'What is the Bentall procedure?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Bentall procedure', value: 'Composite graft replacement of the aortic valve, aortic root, and ascending aorta, with reimplantation of the coronary arteries as "buttons" into the graft.' },
          ],
          findings: [
            'Used for combined aortic valve and ascending aortic disease, such as Marfan syndrome with aortic root aneurysm and valvulopathy. Post-operative CT shows the composite graft and coronary reimplantation sites.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/bentall-procedure',
          tags: ['CT', 'cardiac surgery', 'Bentall', 'Marfan syndrome', 'aortic root'],
        },
      },
      {
        id: 'cardiac-surgery-006',
        front: {
          question: 'What are the Mustard and Senning procedures, and how do they differ from the Rastelli and Jatene operations for D-TGA?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Mustard/Senning', 'Rastelli', 'Jatene'],
          rows: [
            { label: 'Mechanism', values: ['Atrial baffle redirects blood flow at the atrial level', 'Intracardiac baffle routes LV blood through the VSD to the aorta, plus an RV-PA conduit', 'Arterial switch above the valves'] },
            { label: 'Systemic ventricle', values: ['RV (poor long-term outcome)', 'LV', 'LV (gold standard)'] },
            { label: 'Key drawback', values: ['RV failure over time', 'Requires conduit replacements', 'Technically demanding'] },
          ],
          },
          findings: [
            'Mustard uses a pericardial/synthetic baffle; Senning uses native atrial tissue. Both direct oxygenated blood through the RA, RV, and aorta, leaving the RV as the systemic ventricle long-term.',
          ],
          tags: ['CT', 'cardiac surgery', 'transposition', 'Mustard', 'Rastelli'],
        },
      },
      {
        id: 'cardiac-surgery-007',
        front: {
          question: 'What is the Ross procedure and in what patient population is it used?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Ross procedure', value: 'The diseased aortic valve is replaced with the patient\'s own pulmonary valve (autograft); the pulmonary valve position is then replaced with a cryopreserved homograft.' },
          { label: 'Patient population', value: 'Children with diseased aortic valves, since the autograft is living tissue that grows proportionally with the child.' },
          ],
          findings: [
            'This avoids both the lifelong anticoagulation required by mechanical valves and the rapid degeneration of bioprosthetic valves in young patients. The lower-pressure pulmonary position tolerates the homograft better. Follow-up imaging shows the autograft enlarging over time.',
          ],
          tags: ['CT', 'cardiac surgery', 'Ross procedure', 'aortic valve', 'pediatric'],
        },
      },
      {
        id: 'cardiac-surgery-008',
        front: {
          question: 'What is the difference between orthotopic and heterotopic heart transplant?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Orthotopic', 'Heterotopic'],
          rows: [
            { label: 'Native heart', values: ['Removed (standard)', 'Kept in situ; donor heart added alongside ("piggyback")'] },
            { label: 'Advantage', values: ['Standard approach', 'Native heart serves as backup if rejection occurs, and may recover'] },
          ],
          },
          findings: [
            'In orthotopic transplant, only the posterior LA (with pulmonary vein orifices) is retained from the native heart. In heterotopic transplant, the donor heart is placed alongside in the right pleural space, creating anatomic complexity.',
          ],
          tags: ['CT', 'cardiac surgery', 'heart transplant', 'post-operative', 'orthotopic'],
        },
      },
      {
        id: 'cardiac-surgery-009',
        front: {
          question: 'Glenn vs Blalock-Taussig shunt: what does each connect?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Glenn', 'Blalock-Taussig'],
          rows: [
            { label: 'Connection', values: ['SVC to PA', 'Subclavian artery to PA'] },
            { label: 'Type', values: ['Vein to artery', 'Artery to artery'] },
          ],
          },
          findings: [
            'The BT shunt boosts lung blood flow. The Glenn sends venous blood to the lungs without passing through a ventricle.',
          ],
        },
      },
      {
        id: 'cardiac-surgery-010',
        front: {
          question: 'How does the Sano version of the Norwood differ, and why?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Difference', value: 'RV-to-PA conduit instead of a BT shunt' },
          { label: 'Why', value: 'BT shunts can steal blood into the low-pressure lungs' },
          ],
          findings: [
            'A BT shunt also flows in diastole, draining pressure away from the coronaries.',
            'The Sano conduit flows only in systole, so coronary perfusion pressure stays higher.',
          ],
        },
      },
      {
        id: 'cardiac-surgery-011',
        front: {
          question: 'Pulmonary artery banding: what is the pressure target, and what is the most common lesion banded?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Target', value: 'PA pressure about one third of systemic' },
          { label: 'Most common lesion', value: 'Single ventricle' },
          ],
          findings: [
            'Used for infant heart failure from excess lung flow when full repair must wait.',
          ],
        },
      },
    ],
  },
  {
    id: 'cardiac-devices',
    label: 'Cardiac Devices & Plain Film Recognition',
    cards: [
      {
        id: 'cardiac-devices-001',
        front: {
          question: 'On CXR, where do the leads of a dual-chamber pacemaker terminate?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Atrial lead', value: 'Right atrial appendage, producing a characteristic J-shaped curve on lateral CXR.' },
          { label: 'Ventricular lead', value: 'Right ventricular apex.' },
          ],
          findings: [
            'Cardiac resynchronization therapy (CRT/biventricular) devices have a third lead in the coronary sinus/lateral cardiac vein for LV pacing.',
          ],
          pearl: 'An ICD lead has a shock coil, making it thicker and denser than a standard pacing lead.',
          tags: ['XR', 'pacemaker', 'cardiac devices', 'CXR technique', 'lead position'],
        },
      },
      {
        id: 'cardiac-devices-002',
        front: {
          question: 'On CXR, how do you identify an ICD lead versus a standard pacing lead?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identifying an ICD lead', value: 'A visible defibrillation shock coil: a thicker, more radiodense segment, usually in the mid to proximal lead, terminating in the RV apex.' },
          { label: 'Standard pacing lead', value: 'Thinner, with no coil.' },
          ],
          findings: [
            'A dual-coil ICD has both an RV coil and a proximal SVC coil. CRT-D devices combine biventricular pacing (3 leads) with defibrillation capability (shock coil).',
          ],
          tags: ['XR', 'ICD', 'cardiac devices', 'CXR technique', 'defibrillator'],
        },
      },
      {
        id: 'cardiac-devices-003',
        front: {
          question: 'What is an intra-aortic balloon pump (IABP) and where should its tip be positioned on CXR?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Intra-aortic balloon pump (IABP)', value: 'A counterpulsation device that inflates in diastole and deflates in systole to improve coronary perfusion and reduce afterload, inserted via the femoral artery into the descending thoracic aorta.' },
          { label: 'Correct tip position on CXR', value: 'At or just distal to the left subclavian artery (2-3 cm distal to the aortic arch, at the level of the aortic knob).' },
          ],
          findings: [
            'If positioned too high, it risks occluding the left subclavian or other arch vessels; if too low, it is less effective and may occlude the celiac axis.',
          ],
          tags: ['XR', 'IABP', 'cardiac devices', 'CXR technique', 'mechanical support'],
        },
      },
      {
        id: 'cardiac-devices-004',
        front: {
          question: 'What is a left ventricular assist device (LVAD) and how does it appear on CXR?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Left ventricular assist device (LVAD)', value: 'A mechanical pump attached to the LV apex, providing continuous-flow mechanical circulatory support for end-stage heart failure (bridge to transplant or destination therapy), pumping blood to the ascending aorta.' },
          { label: 'CXR appearance', value: [
              'Pump component: metallic housing at the LV apex',
              'Outflow graft to the ascending aorta',
              'Percutaneous power driveline exiting through the abdominal wall',
              'Often a concurrent ICD lead',
            ] },
          ],
          pearl: 'Associated with risk of LVAD thrombosis, stroke, and aortic regurgitation.',
          tags: ['XR', 'LVAD', 'cardiac devices', 'CXR technique', 'mechanical support'],
        },
      },
    ],
  },
]