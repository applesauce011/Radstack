// ============================================================
// RadStack — Chest Radiology Deck
// ============================================================
// Edit ONLY this file when adding/updating chest cards.
// Card IDs must be unique across ALL deck files.
// Naming convention: chest-[section]-[###]
// ============================================================

export const chestSubsections = [
  {
    id: 'chest-anatomy',
    label: 'Chest Anatomy',
    cards: [
      {
        id: 'chest-anatomy-001',
        front: {
          question: 'How many bronchopulmonary segments are in the right lung versus the left lung?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Right lung', value: '10 segments (3 upper, 2 middle, 5 lower).' },
          { label: 'Left lung', value: '8-10 segments (4 upper/lingula, 4-5 lower, with the medial basal often combined).' },
          ],
          findings: [
            'The right upper lobe has apical, posterior, and anterior segments. The right middle lobe has lateral and medial. The right lower lobe has superior, medial basal, anterior basal, lateral basal, and posterior basal. On the left, the apical and posterior upper lobe segments are typically fused (apicoposterior), and the anteromedial basal segments may be fused.',
          ],
          pearl: 'Right lung = 10 segments; Left lung = 8 (due to fusion of apicoposterior and anteromedial basal segments).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/bronchopulmonary-segments',
          tags: ['anatomy', 'XR', 'CT', 'chest', 'airways'],
        },
      },
      {
        id: 'chest-anatomy-002',
        front: {
          question: 'On a lateral chest radiograph, how do you distinguish the right ribs from the left ribs?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Distinguishing right from left ribs', value: 'The right ribs are larger (more magnified) and project more posteriorly, because standard laterals are taken in the left lateral position, so the left ribs are closer to the detector and less magnified.' },
          ],
          findings: [
            'Another approach is to follow the diaphragm contour over the stomach bubble, which is typically left-sided.',
          ],
          pearl: 'Right ribs = larger and more posterior on lateral CXR. Follow the stomach bubble to confirm left-sided structures.',
          tags: ['anatomy', 'XR', 'chest', 'lateral'],
        },
      },
      {
        id: 'chest-anatomy-003',
        front: {
          question: 'What are the three fissures of the right lung, and which lobes does each separate?',
          hint: 'One horizontal, two oblique.',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Minor (horizontal) fissure', value: 'Separates the RUL from the RML.' },
          { label: 'Major (oblique) fissure', value: 'Separates the RUL and RML from the RLL.' },
          ],
          findings: [
            'The minor fissure is seen on both frontal and lateral views as a horizontal line at the level of the anterior end of the 4th rib. The major (oblique) fissure is best seen on the lateral view and runs obliquely from T4 posteriorly to the anterior diaphragm. On the left, only a single oblique fissure is present, separating LUL from LLL.',
          ],
          pearl: 'Minor fissure = horizontal, frontal + lateral view. Major fissures = lateral view only (unless fluid-filled, then visible on frontal as concave curvilinear opacities).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pulmonary-fissures',
          tags: ['anatomy', 'XR', 'chest', 'fissures'],
        },
      },
      {
        id: 'chest-anatomy-004',
        front: {
          question: 'What is the azygos fissure and what is its significance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Azygos fissure', value: 'An accessory fissure in the right upper lobe created when the azygos vein is displaced laterally during development, encasing a portion of the RUL apical segment in 4 layers of pleura.' },
          { label: 'Significance', value: 'Present in <1% of patients; not a true accessory lobe, but the 4-layer pleural anatomy is a classic exam question.' },
          ],
          findings: [
            'The azygos lobe is not a true accessory lobe but a variant of the RUL. The fissure consists of 4 pleural layers (2 parietal, 2 visceral). The azygos vein is displaced to its tip at the medial edge of the fissure.',
          ],
          pearl: 'Azygos fissure = 4 layers of pleura. <1% prevalence. Not a true extra lobe.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/azygos-lobe',
          tags: ['anatomy', 'XR', 'chest', 'variant'],
        },
      },
      {
        id: 'chest-anatomy-005',
        front: {
          question: 'What structures make up the secondary pulmonary lobule (SPL), and what is its clinical relevance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Structures making up the SPL', value: [
              'Central: centrilobular artery and bronchus',
              'Peripheral: pulmonary veins and lymphatics in interlobular septa',
              'Surrounded by connective tissue septa (size 1-2.5 cm)',
            ] },
          { label: 'Clinical relevance', value: 'It is the key anatomic framework for interpreting CT patterns of lung disease; interlobular septa become visible when thickened by disease (e.g. edema, lymphangitic carcinomatosis).' },
          ],
          findings: [
            'The SPL is the elemental unit of lung function. The centrilobular artery appears as a faint dot on CT; the centrilobular bronchus is not normally visible. Each SPL contains approximately 12 acini.',
          ],
          pearl: 'Center of SPL = artery + bronchus. Periphery = veins + lymphatics. Thickened septa = edema (smooth) or lymphangitic carcinomatosis (nodular/irregular).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/secondary-pulmonary-lobule',
          tags: ['anatomy', 'CT', 'chest', 'ILD'],
        },
      },
      {
        id: 'chest-anatomy-006',
        front: {
          question: 'On a frontal chest radiograph, what is the normal relationship between the left and right hilar points?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Normal relationship', value: 'The left hilar point is normally approximately 1 cm higher than the right.' },
          ],
          findings: [
            'The left pulmonary artery arches over the left mainstem bronchus, positioning the left hilum higher. Displacement of the hilar points (e.g. left hilum depressed below the right) suggests lower lobe atelectasis or other volume loss. Bilateral symmetric hilar enlargement suggests lymphadenopathy (e.g. sarcoidosis).',
          ],
          pearl: 'Left hilum is normally ~1 cm higher than right. Remember: L for "Left is Loftier."',
          tags: ['anatomy', 'XR', 'chest', 'hilum'],
        },
      },
      {
        id: 'chest-anatomy-007',
        front: {
          question: 'What is the Raider (retrotracheal) triangle, and what is its classic radiographic significance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Raider (retrotracheal) triangle', value: 'Bounded anteriorly by the posterior tracheal wall and posteriorly by the upper thoracic vertebral bodies, sitting on the aortic arch.' },
          { label: 'Classic radiographic significance', value: 'An opacity here on a frontal CXR is classically caused by an aberrant right subclavian artery.' },
          ],
          findings: [
            'The aberrant right subclavian artery arises as the last branch of the aortic arch and courses posterior to the esophagus and trachea to reach the right arm. It may cause dysphagia lusoria. On CT it is clearly seen posterior to the esophagus.',
          ],
          pearl: 'Opacity in the retrotracheal (Raider) triangle on CXR = aberrant right subclavian artery until proven otherwise.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/aberrant-right-subclavian-artery',
          tags: ['anatomy', 'XR', 'chest', 'mediastinum', 'vascular'],
        },
      },
      {
        id: 'chest-anatomy-008',
        front: {
          question: 'On a lateral CXR, what is the "dark hole" and what structures border it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Dark hole', value: 'The left upper lobe bronchus in cross-section, seen on the lateral CXR.' },
          { label: 'Bordering structures', value: [
              'Anterior: right pulmonary artery',
              'Superior: left pulmonary artery',
              'The posterior wall of the bronchus intermedius runs through it',
            ] },
          ],
          findings: [
            'This anatomic landmark on the lateral view helps identify hilar structures without CT. Recognizing the posterior wall of the bronchus intermedius is important because thickening (>2-3 mm) can indicate peribronchial cuffing from edema.',
          ],
          pearl: 'Dark hole on lateral = left upper lobe bronchus. Anterior = right PA; Superior = left PA. Posterior wall of bronchus intermedius runs through it.',
          tags: ['anatomy', 'XR', 'chest', 'lateral', 'hilum'],
        },
      },
      {
        id: 'chest-anatomy-009',
        front: {
          question: 'What is the aortopulmonary (AP) window, what structures normally reside there, and what does abnormal convexity suggest?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Aortopulmonary (AP) window', value: 'A mediastinal space between the aortic arch (superiorly) and the pulmonary artery (inferiorly).' },
          { label: 'Structures normally present', value: [
              'Lymph nodes',
              'Left phrenic nerve',
              'Recurrent laryngeal nerve',
              'Left vagus nerve',
              'Ligamentum arteriosum',
              'Left bronchial arteries',
            ] },
          { label: 'What abnormal convexity suggests', value: 'Most commonly lymphadenopathy (e.g. lymphoma, metastases, sarcoidosis, TB); also consider aortic aneurysm.' },
          ],
          findings: [
            'On a normal frontal radiograph, the AP window appears as a shallow concavity below the aortic knob. New hoarseness with an AP window mass raises concern for recurrent laryngeal nerve involvement.',
          ],
          pearl: 'AP window convexity on CXR = lymphadenopathy #1. Also consider aortic aneurysm. New hoarseness → check for recurrent laryngeal nerve involvement.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/aortopulmonary-window',
          tags: ['anatomy', 'XR', 'chest', 'mediastinum'],
        },
      },
      {
        id: 'chest-anatomy-010',
        front: {
          question: 'What is the azygoesophageal recess, where does it extend, and what abnormalities can distort it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Azygoesophageal recess', value: 'The interface formed by the posteromedial right lower lobe contacting the retrocardiac mediastinum.' },
          { label: 'Extent', value: 'From the subcarinal region to the diaphragm.' },
          { label: 'Abnormalities that can distort it', value: [
              'Esophageal mass',
              'Hiatal hernia',
              'Left atrial enlargement',
              'Subcarinal adenopathy',
              'Bronchogenic cyst',
            ] },
          ],
          findings: [
            'On a frontal radiograph, the azygoesophageal recess appears as a slightly concave or straight interface to the right of the spine. Any convexity or obliteration of this interface should prompt investigation. Bronchogenic cysts in the subcarinal location classically obliterate this line.',
          ],
          pearl: 'Azygoesophageal recess obliteration on CXR = think subcarinal mass (adenopathy, bronchogenic cyst, esophageal lesion, or enlarged left atrium).',
          tags: ['anatomy', 'XR', 'chest', 'mediastinum'],
        },
      },
      {
        id: 'chest-anatomy-011',
        front: {
          question: 'Where should the four heart valves be located on a frontal and lateral CXR?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Pulmonic valve', clarifier: 'most superior' },
            { label: 'Aortic valve', clarifier: 'anterior to the mitral valve on lateral view' },
            { label: 'Tricuspid valve', clarifier: 'most anterior on lateral view' },
            { label: 'Mitral valve', clarifier: 'posterior and inferior on lateral view' },
          ],
          findings: [
            'On the frontal view, valves project on or near the midline. A mechanical valve lead passing through a valve identifies it as the tricuspid (leads go to the RV through the tricuspid).',
          ],
          pearl: 'Lateral view: Pulmonic = most superior. Aortic = in front of Mitral. Tricuspid = most anterior. A pacemaker lead crossing a valve = tricuspid.',
          tags: ['anatomy', 'XR', 'chest', 'cardiac'],
        },
      },
      {
        id: 'chest-anatomy-012',
        front: {
          question: 'What is the hilum overlay sign, and what does it indicate about the location of a mediastinal mass?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Hilum overlay sign', value: 'Present when hilar vessels are visible through a mediastinal mass on a frontal radiograph.' },
          { label: 'What it indicates', value: 'The mass cannot be in the visceral (middle) mediastinum; it must be anterior or posterior.' },
          ],
          findings: [
            'If the pulmonary vessels are seen through the mass, the mass and the hilum occupy different AP planes and the mass is therefore not hilar. Combined with the lateral view showing location in the retrosternal clear space (anterior) or posterior to the trachea (posterior), one can precisely localize the mass. Air bronchograms within a mass indicate pulmonary origin.',
          ],
          pearl: 'Hilum overlay sign = vessels visible through the mass → mass is NOT in the middle mediastinum. Check lateral for anterior vs posterior location.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hilum-overlay-sign',
          tags: ['anatomy', 'XR', 'chest', 'mediastinum'],
        },
      },
      {
        id: 'chest-anatomy-013',
        front: {
          question: 'What is the cervicothoracic sign and how is it used to localize a mediastinal mass?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Cervicothoracic sign', value: 'A mass whose superior margin is visible above the clavicles must be in the posterior mediastinum, because the anterior mediastinum does not extend above the clavicles.' },
          { label: 'How it is used', value: 'If the superior border of the mass is lost at or below the clavicle level, the mass is anterior.' },
          ],
          findings: [
            'The posterior junction line (and posterior mediastinum) extends above the clavicles on a frontal radiograph because the posterior lung apices extend higher than the anterior. This is a quick radiograph localizer before CT.',
          ],
          pearl: 'Mass visible above the clavicles on CXR = posterior mediastinum. Anterior masses never rise above the clavicle level.',
          tags: ['anatomy', 'XR', 'chest', 'mediastinum'],
        },
      },
    ],
  },
  {
    id: 'chest-atelectasis',
    label: 'Atelectasis & Lobar Collapse',
    cards: [
      {
        id: 'chest-atelectasis-001',
        front: {
          question: 'What are the direct versus indirect signs of lobar atelectasis on chest radiograph?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Direct signs (from volume loss)', clarifier: 'fissure displacement, plate-like/triangular opacity, vascular crowding' },
            { label: 'Indirect signs (effect on adjacent structures)', clarifier: 'hemidiaphragm elevation, rib crowding, mediastinal shift, contralateral overinflation, hilar displacement' },
          ],
          findings: [
            'Direct signs reflect the collapsed lobe itself. Indirect signs occur because volume is lost and adjacent structures are pulled toward the atelectasis. In contrast, space-occupying lesions (pneumonia, mass, effusion) push structures away. Air bronchograms are NOT seen in obstructive atelectasis from central bronchial obstruction, but can be seen in compressive/relaxation atelectasis.',
          ],
          pearl: 'Atelectasis PULLS; mass/effusion PUSHES. No air bronchograms with central obstructive atelectasis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/atelectasis',
          tags: ['atelectasis', 'XR', 'chest'],
        },
      },
      {
        id: 'chest-atelectasis-002',
        front: {
          question: 'What are the four mechanisms of atelectasis and their classic causes?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Obstructive (absorptive)', clarifier: 'central bronchial obstruction (mucus plug, tumor, foreign body)' },
            { label: 'Compressive (relaxation/passive)', clarifier: 'pleural effusion, pneumothorax, large mass' },
            { label: 'Adhesive', clarifier: 'surfactant deficiency (neonatal RDS, ARDS)' },
            { label: 'Cicatricial (fibrotic)', clarifier: 'scarring from TB, radiation, fibrosis' },
          ],
          findings: [
            'Obstructive atelectasis occurs faster in patients breathing supplemental oxygen since O2 is absorbed more rapidly than nitrogen. In children with foreign body aspiration, the affected side hyperexpands (ball-valve effect) rather than collapsing. Relaxation atelectasis is most classically adjacent to a pleural effusion.',
          ],
          pearl: 'Kids with foreign body aspiration = hyperexpansion (ball-valve). Adults = collapse. Adhesive = surfactant deficiency (RDS, ARDS).',
          tags: ['atelectasis', 'XR', 'chest'],
        },
      },
      {
        id: 'chest-atelectasis-003',
        front: {
          question: 'Describe the characteristic radiographic appearance of left upper lobe (LUL) atelectasis and its classic associated sign.',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Characteristic radiographic appearance', value: 'Veil-like opacity with an obscured left cardiac margin on the frontal view; anterior displacement of the major fissure, with the anterior collapsed lobe on the lateral view.' },
          { label: 'Classic associated sign', value: 'The luftsichel (air-sickle) sign: a crescent of air lateral to the aortic arch, representing the hyperexpanded superior segment of the LLL.' },
          ],
          findings: [
            'LUL collapse is more subtle than RUL because it does not produce a dense wedge; it collapses anteriorly like a curtain. The aortic knob may be non-visualized. The luftsichel sign is created by the interface between the aorta and the overinflated apical segment of the LLL pinned between the collapsed LUL and the aortic arch.',
          ],
          pearl: 'LUL collapse: veil-like opacity + luftsichel sign (crescent air adjacent to aortic arch). Unlike RUL, LUL does NOT form a dense triangular wedge.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/left-upper-lobe-collapse',
          tags: ['atelectasis', 'XR', 'chest', 'LUL'],
        },
      },
      {
        id: 'chest-atelectasis-004',
        front: {
          question: 'What is the Golden S sign (Reverse S sign of Golden), in what lobe collapse is it seen, and what does it imply?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Golden S sign (Reverse S sign of Golden)', value: 'A reverse-S shape formed by the concave inferior margin of the elevated minor fissure and the convex margin of an obstructing central mass.' },
          { label: 'Lobe collapse in which it is seen', value: 'Right upper lobe (RUL) collapse caused by a central obstructing mass.' },
          { label: 'What it implies', value: 'High concern for lung cancer (typically squamous cell or small cell) in an adult.' },
          ],
          findings: [
            'In RUL collapse without a central mass, the minor fissure is displaced superiorly in a smooth arc. When a central mass obstructs the upper lobe bronchus, the fissure forms a reversed-S or S-shape.',
          ],
          pearl: 'Golden S sign = RUL collapse with a central obstructing mass. Upper lobe collapse in an adult = rule out malignancy.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/s-sign-of-golden',
          tags: ['atelectasis', 'XR', 'chest', 'RUL', 'tumor'],
        },
      },
      {
        id: 'chest-atelectasis-005',
        front: {
          question: 'What is the key radiographic distinction between right lower lobe (RLL) and right middle lobe (RML) atelectasis on a frontal radiograph?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['RML atelectasis', 'RLL atelectasis'],
          rows: [
            { label: 'Right heart border', values: ['Silhouetted (lost)', 'Preserved (well-seen)'] },
            { label: 'Right hemidiaphragm', values: ['Preserved', 'Obscured (lost)'] },
          ],
          },
          findings: [
            'The right heart border is silhouetted by the medial segment of the RML, because they are in the same AP plane. The RLL abuts the right hemidiaphragm. Combined RML + RLL collapse (from bronchus intermedius obstruction) obliterates both borders.',
          ],
          pearl: 'RML collapse → right heart border lost. RLL collapse → right hemidiaphragm lost but right heart border preserved. Combined collapse = loss of both.',
          tags: ['atelectasis', 'XR', 'chest', 'RML', 'RLL'],
        },
      },
      {
        id: 'chest-atelectasis-006',
        front: {
          question: 'What are the features of round atelectasis, and what five criteria must all be present to diagnose it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnostic criteria (all 5 required)', value: [
              'Adjacent pleura must be abnormal',
              'Opacity peripheral and in contact with pleura',
              'Round or elliptical morphology',
              'Volume loss in the affected lobe',
              'Comet tail sign (curved vessels and bronchi sweeping into the opacity)',
            ] },
          ],
          findings: [
            'Round atelectasis is focal atelectasis with a round morphology, always associated with adjacent pleural disease (most commonly pleural thickening or effusion from prior asbestos exposure; sometimes called "asbestos pseudotumor"). It occurs most commonly in the posterior lower lobes. If any criterion is absent, biopsy may be needed.',
          ],
          pearl: 'Round atelectasis = ALL 5 criteria required. Comet tail sign is the key CT feature. Classic association: asbestos-related pleural disease.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/rounded-atelectasis',
          tags: ['atelectasis', 'CT', 'chest', 'pleura', 'asbestos'],
        },
      },
      {
        id: 'chest-atelectasis-007',
        front: {
          question: 'What is the juxtaphrenic peak sign, in which types of atelectasis is it seen, and what causes it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Juxtaphrenic peak sign', value: 'A triangular peridiaphragmatic opacity at the medial third of the diaphragm.' },
          { label: 'Types of atelectasis in which it is seen', value: 'Upper lobe volume loss from any cause (RUL or LUL atelectasis).' },
          { label: 'Cause', value: 'Traction on the inferior accessory fissure or inferior pulmonary ligament by the retracting upper lobe.' },
          ],
          findings: [
            'It is a secondary sign of upper lobe volume loss and should prompt a search for the underlying cause (mucus plug vs. central mass).',
          ],
          pearl: 'Juxtaphrenic peak = tenting of the diaphragm from upward traction, associated with any cause of upper lobe volume loss.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/juxtaphrenic-peak-sign',
          tags: ['atelectasis', 'XR', 'chest', 'diaphragm'],
        },
      },
    ],
  },
  {
    id: 'chest-airways',
    label: 'Airways & COPD',
    cards: [
      {
        id: 'chest-airways-001',
        front: {
          question: 'What are the three subtypes of emphysema, their distribution within the secondary pulmonary lobule, and their primary associations?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Centrilobular', clarifier: 'centers of the SPL, upper lobe predominant; associated with smoking' },
            { label: 'Panacinar (panlobular)', clarifier: 'entire acinus, lower lobe predominant; associated with alpha-1-antitrypsin deficiency' },
            { label: 'Paraseptal', clarifier: 'subpleural periphery of the SPL; smoking-related, associated with spontaneous pneumothorax' },
          ],
          findings: [
            'Centrilobular emphysema is by far the most common type and the primary smoking-related form. The central dot sign (preserved centrilobular vessel in the center of the lucency) is a buzzword for centrilobular emphysema. Panacinar emphysema from alpha-1-antitrypsin should be suspected when emphysema is lower lobe predominant, especially in a young patient or non-smoker. Paraseptal emphysema predisposes to primary spontaneous pneumothorax via bleb/bulla rupture.',
          ],
          pearl: 'Lower lobe emphysema in a young patient = alpha-1-antitrypsin deficiency. Centrilobular = smoker, upper lobes. Paraseptal = spontaneous PTX risk.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/emphysema',
          tags: ['emphysema', 'CT', 'XR', 'chest', 'COPD'],
        },
      },
      {
        id: 'chest-airways-002',
        front: {
          question: 'What is the saber-sheath trachea, and what condition is it pathognomonic for?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Saber-sheath trachea', value: 'Diffuse coronal (side-to-side) narrowing of the intrathoracic trachea with a coronal-to-sagittal diameter ratio <0.67, sparing the extrathoracic trachea.' },
          { label: 'Condition it is pathognomonic for', value: 'COPD.' },
          ],
          findings: [
            'The saber-sheath deformity results from increased intrathoracic pressure over years of obstructive lung disease. Only the intrathoracic trachea is affected. The main bronchi are normal in size, distinguishing it from Mounier-Kuhn.',
          ],
          pearl: 'Saber-sheath trachea = COPD. Coronal narrowing of intrathoracic trachea only. Main bronchi are normal.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/saber-sheath-trachea',
          tags: ['COPD', 'CT', 'XR', 'chest', 'airways', 'trachea'],
        },
      },
      {
        id: 'chest-airways-003',
        front: {
          question: 'What are the morphologic subtypes of bronchiectasis, and what is the signet ring sign on CT?',
        },
        back: {
          questionType: 'findings',
          answer: 'Signet ring sign: a dilated bronchus adjacent to a normal-sized pulmonary artery, resembling a ring with a signet stone.',
          terms: [
            { label: 'Cylindrical (mildest)', clarifier: 'mild dilation' },
            { label: 'Varicose (moderate)', clarifier: 'beaded, irregular bronchi' },
            { label: 'Cystic (most severe)', clarifier: 'marked ballooning' },
          ],
          findings: [
            'Normally the bronchus and adjacent pulmonary artery are approximately equal in size; when the bronchus is dilated (bronchial-to-artery ratio >1.0-1.1), the signet ring sign appears. Other CT features include lack of bronchial tapering, bronchial wall thickening, mucus plugging, and associated tree-in-bud nodules. Tram tracks are the plain film correlate.',
          ],
          pearl: 'Signet ring sign = dilated bronchus > adjacent artery on CT. Tram tracks on CXR. Lack of tapering is a key CT feature.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/bronchiectasis',
          tags: ['bronchiectasis', 'CT', 'XR', 'chest', 'airways'],
        },
      },
      {
        id: 'chest-airways-004',
        front: {
          question: 'What conditions are associated with upper lobe, mid lung, lower lung, and central bronchiectasis?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Upper lobe', clarifier: 'cystic fibrosis, ABPA' },
            { label: 'Mid lung', clarifier: 'atypical mycobacteria (MAC; right middle lobe and lingula)' },
            { label: 'Lower lobe', clarifier: 'chronic aspiration (#1 overall), post-infectious, immotile cilia, immunodeficiency' },
            { label: 'Central', clarifier: 'ABPA, Mounier-Kuhn (tracheobronchomegaly)' },
          ],
          findings: [
            'Chronic aspiration is the most common overall cause of bronchiectasis. CF causes upper lobe predominant bronchiectasis progressing from cylindrical to cystic. MAC (Lady Windermere syndrome) classically involves the right middle lobe and lingula in elderly women. ABPA causes central saccular bronchiectasis with mucoid impaction (finger-in-glove sign).',
          ],
          pearl: 'CF = upper lobe. MAC = RML + lingula. Aspiration = lower lobes. ABPA = central. Mounier-Kuhn = massive central bronchiectasis + dilated trachea.',
          tags: ['bronchiectasis', 'CT', 'chest', 'airways'],
        },
      },
      {
        id: 'chest-airways-005',
        front: {
          question: 'What is cystic fibrosis and what are its key imaging features on CT?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Cystic fibrosis', value: 'A CFTR mutation causing abnormal mucus and poor clearance.' },
          { label: 'Key CT features', value: [
              'Upper lobe predominant bronchiectasis (cylindrical → cystic)',
              'Hyperinflation',
              'Mucus plugging (finger-in-glove sign)',
              'Pulmonary arterial hypertension in advanced disease',
            ] },
          ],
          findings: [
            'CF has an upper lobe predominance (in contrast to primary ciliary dyskinesia, which is lower lobe). Recurrent infections, especially Pseudomonas, drive progressive bronchiectasis. Right heart failure (cor pulmonale) is a late complication of chronic hypoxia and pulmonary hypertension.',
          ],
          pearl: 'CF = upper lobe bronchiectasis + mucus plugging. Contrast with PCD = lower lobe bronchiectasis. Pseudomonas is the major chronic pathogen.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cystic-fibrosis',
          tags: ['CF', 'CT', 'XR', 'chest', 'airways'],
        },
      },
      {
        id: 'chest-airways-006',
        front: {
          question: 'How do cystic fibrosis (CF) and primary ciliary dyskinesia (PCD)/Kartagener syndrome differ in their airway and fertility manifestations?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Cystic fibrosis', 'PCD/Kartagener'],
          rows: [
            { label: 'Underlying defect', values: ['Abnormal mucus, normal cilia', 'Normal mucus, non-functional cilia'] },
            { label: 'Bronchiectasis distribution', values: ['Upper lobe', 'Lower lobe'] },
            { label: 'Vas deferens', values: ['Absent (CBAVD)', 'Normal'] },
            { label: 'Sperm', values: ['Normal', 'Abnormal (cannot swim)'] },
            { label: 'Situs inversus', values: ['Not associated', 'Present in 50% (= Kartagener syndrome)'] },
          ],
          },
          findings: [
            'In CF, cilia work but cannot move thick secretions; men have congenital bilateral absence of vas deferens (CBAVD) but sperm are normal. In PCD, mucus is normal but cilia cannot beat, causing lower lobe bronchiectasis, chronic sinusitis, recurrent otitis media, and male infertility (non-motile sperm).',
          ],
          pearl: 'CF = abnormal mucus, upper lobe, absent vas deferens. PCD = absent cilia, lower lobe, non-motile sperm. Kartagener = PCD + situs inversus (50% of PCD).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/primary-ciliary-dyskinesia',
          tags: ['CF', 'PCD', 'CT', 'chest', 'airways'],
        },
      },
      {
        id: 'chest-airways-007',
        front: {
          question: 'What is Mounier-Kuhn syndrome and what are its defining CT features?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Mounier-Kuhn syndrome (tracheobronchomegaly)', value: 'A congenital connective tissue disorder causing massive dilatation of the trachea and central bronchi, leading to recurrent pneumonia.' },
          { label: 'Defining CT features', value: 'Trachea >3 cm transverse diameter (or wider than the adjacent vertebral body), with severe cystic bronchiectasis.' },
          ],
          findings: [
            'Mounier-Kuhn results from atrophy of the elastic fibers and smooth muscle of the trachea and bronchi. Williams-Campbell syndrome is a different entity involving cartilage deficiency of 4th-6th order bronchi.',
          ],
          pearl: 'Mounier-Kuhn = trachea >3 cm = tracheobronchomegaly. Severe cystic bronchiectasis. Contrast with Williams-Campbell = 4th-6th order bronchi cartilage deficiency.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/mounier-kuhn-syndrome',
          tags: ['bronchiectasis', 'CT', 'chest', 'airways', 'congenital'],
        },
      },
      {
        id: 'chest-airways-008',
        front: {
          question: 'What are the tracheal conditions that spare the posterior membranous trachea versus those that do not?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Spare the posterior membrane', clarifier: 'relapsing polychondritis, tracheobronchopathia osteochondroplastica (TPO)' },
            { label: 'Do NOT spare the posterior membrane', clarifier: 'amyloidosis, GPA (Wegener\'s), sarcoidosis, TB, post-intubation stenosis' },
          ],
          findings: [
            'The posterior membranous trachea has no cartilage, so conditions affecting cartilage (relapsing polychondritis, TPO) spare it. Relapsing polychondritis also affects ears, nose, and joints in middle-aged women. TPO features submucosal calcified osseous nodules, typically in men >50.',
          ],
          pearl: 'Spare posterior membrane: relapsing polychondritis + TPO. "TPo and Relapsing spare the Back." All others (amyloid, GPA, sarcoid, TB) involve the posterior wall.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/relapsing-polychondritis',
          tags: ['trachea', 'CT', 'chest', 'airways'],
        },
      },
      {
        id: 'chest-airways-009',
        front: {
          question: 'What are the two most common primary malignant tumors of the trachea in adults, and how do they differ?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Squamous cell carcinoma (SCC)', 'Adenoid cystic carcinoma (ACC)'],
          rows: [
            { label: 'Frequency', values: ['Most common', 'Second most common'] },
            { label: 'Smoking association', values: ['Yes', 'No'] },
            { label: 'Growth pattern', values: ['Polypoid intraluminal mass', 'Submucosal spread, perineural invasion'] },
            { label: 'Location', values: ['Lower trachea/carina', 'Upper trachea'] },
          ],
          },
          findings: [
            'SCC of the trachea is strongly associated with cigarette smoking. ACC spreads submucosally and along nerves, making clean resection difficult, and affects patients ~10-20 years younger than SCC patients. Neither should be confused with endobronchial carcinoid, which occurs distal to the carina.',
          ],
          pearl: 'Tracheal malignancy: SCC = smoking, lower trachea, polypoid. ACC = no smoking, upper trachea, submucosal spread. Carcinoid = always distal to carina, no smoking.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/adenoid-cystic-carcinoma-of-the-lung',
          tags: ['trachea', 'CT', 'chest', 'tumor', 'airways'],
        },
      },
      {
        id: 'chest-airways-010',
        front: {
          question: 'What is DIPNECH and what are its CT features?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'DIPNECH', value: 'Diffuse idiopathic pulmonary neuroendocrine cell hyperplasia: multiple foci of neuroendocrine hyperplasia/tumorlets (<5 mm carcinoid foci) with obliterative bronchiolitis.' },
          { label: 'CT features', value: 'Multiple pulmonary nodules plus mosaic attenuation from air trapping.' },
          ],
          findings: [
            'DIPNECH represents the pre-invasive end of the pulmonary neuroendocrine tumor spectrum. Multiple small neuroendocrine tumorlets (<5 mm) and typical carcinoids (>5 mm) may coexist. Constrictive bronchiolitis is the cause of the air trapping.',
          ],
          pearl: 'DIPNECH = multiple carcinoid tumorlets + mosaic attenuation (constrictive bronchiolitis). Neuroendocrine spectrum pre-invasive lesion.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/diffuse-idiopathic-pulmonary-neuroendocrine-cell-hyperplasia',
          tags: ['DIPNECH', 'CT', 'chest', 'neuroendocrine', 'airways'],
        },
      },
      {
        id: 'chest-airways-011',
        front: {
          question: 'What is allergic bronchopulmonary aspergillosis (ABPA) and what are its key diagnostic imaging features?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Allergic bronchopulmonary aspergillosis (ABPA)', value: 'A hypersensitivity reaction to Aspergillus in patients with longstanding asthma (or CF).' },
          { label: 'Key diagnostic imaging features', value: 'Central bronchiectasis with mucoid impaction (finger-in-glove sign); high-attenuation mucus (>70 HU) is specific.' },
          ],
          findings: [
            'ABPA is not a true infection but an immune-mediated reaction to Aspergillus colonizing the airways of asthmatics. Central (proximal) bronchiectasis is the hallmark, distinguishing it from most other causes of bronchiectasis. Diagnosis requires elevated serum IgE or a positive skin test to Aspergillus, plus total IgE >1000.',
          ],
          pearl: 'ABPA = asthma + central bronchiectasis + mucoid impaction. High-attenuation mucus is specific for ABPA. Total IgE >1000 supports diagnosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/allergic-bronchopulmonary-aspergillosis',
          tags: ['ABPA', 'CT', 'chest', 'airways', 'fungal', 'asthma'],
        },
      },
      {
        id: 'chest-airways-012',
        front: {
          question: 'What is Swyer-James syndrome and how does it differ from congenital lobar emphysema?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Swyer-James syndrome', 'Congenital lobar emphysema'],
          rows: [
            { label: 'Mechanism', values: ['Post-infectious obliterative bronchiolitis (usually after childhood viral pneumonia)', 'Congenital air trapping'] },
            { label: 'Affected lobe size', values: ['Smaller than normal', 'Larger than normal (hyperexpanded)'] },
          ],
          },
          findings: [
            'Swyer-James occurs when viral bronchiolitis in childhood causes obliterative bronchiolitis, impairing airway development; the lung is smaller but hyperlucent because of air trapping and reduced vascularity. On expiratory CXR, Swyer-James shows air trapping (the lucent lung does not change).',
          ],
          pearl: 'Swyer-James = unilateral lucent SMALL lung. Post-infectious bronchiolitis obliterans. Air trapping on expiration. Do not confuse with congenital lobar emphysema (hyperexpanded = large lobe).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/swyer-james-macleod-syndrome',
          tags: ['Swyer-James', 'CT', 'XR', 'chest', 'airways', 'congenital'],
        },
      },
    ],
  },
  {
    id: 'chest-ild',
    label: 'Interstitial Lung Disease',
    cards: [
      {
        id: 'chest-ild-001',
        front: {
          question: 'What are the CT features of usual interstitial pneumonia (UIP) that are required for a "definite UIP" pattern, and what is the clinical correlate?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'CT features required for "definite UIP"', value: 'Honeycombing (required), +/- traction bronchiectasis, reticular abnormalities, subpleural basal predominant distribution. (Against UIP: upper lobe predominance, ground glass exceeding reticulation, air trapping in ≥3 lobes.)' },
          { label: 'Clinical correlate', value: 'Idiopathic pulmonary fibrosis (IPF) when idiopathic (other causes: RA, asbestosis, scleroderma, drug toxicity).' },
          ],
          findings: [
            'The 2018 ATS UIP guidelines define definite UIP as the pattern that allows biopsy avoidance. Honeycombing must be present: subpleural, basal, 2-3 rows of clustered cysts with thick walls. IPF typically affects males >50, often smokers, with a prognosis similar to lung cancer.',
          ],
          pearl: 'Definite UIP = honeycombing (must be present) + basal subpleural reticulation + traction bronchiectasis. Honeycombing = UIP until proven otherwise.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/usual-interstitial-pneumonia',
          tags: ['UIP', 'IPF', 'ILD', 'CT', 'chest', 'fibrosis'],
        },
      },
      {
        id: 'chest-ild-002',
        front: {
          question: 'What imaging features of NSIP distinguish it from UIP/IPF, and with what systemic diseases is NSIP most closely associated?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'Systemic diseases most associated with NSIP', value: [
              'Scleroderma (#1)',
              'Dermatomyositis',
              'Mixed connective tissue disease',
              'SLE',
              'Drug reactions',
            ] },
          ],
          comparisonTable: {
          columns: ['NSIP', 'UIP/IPF'],
          rows: [
            { label: 'Predominant finding', values: ['Ground glass, peribronchovascular distribution', 'Honeycombing, reticulation'] },
            { label: 'Subpleural zone', values: ['Often spared (up to 50%)', 'Predominantly involved'] },
            { label: 'Response to steroids', values: ['Yes', 'No'] },
          ],
          },
          findings: [
            'Ground glass is the NSIP equivalent of honeycombing. NSIP is the most common ILD in scleroderma; a dilated fluid-filled esophagus on CT is a clue to scleroderma. NSIP has a better prognosis than UIP.',
          ],
          pearl: 'NSIP = ground glass + subpleural SPARING. Scleroderma = #1 association. Responds to steroids. Esophageal dilation on CT = clue to scleroderma/NSIP.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/non-specific-interstitial-pneumonia',
          tags: ['NSIP', 'ILD', 'CT', 'chest', 'fibrosis', 'scleroderma'],
        },
      },
      {
        id: 'chest-ild-003',
        front: {
          question: 'What is cryptogenic organizing pneumonia (COP), what is its classic CT appearance, and what is the reverse halo (atoll) sign?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Cryptogenic organizing pneumonia (COP)', value: 'Idiopathic organizing pneumonia; granulation tissue polyps filling distal airways as a nonspecific reaction to injury, not an active infection.' },
          { label: 'Classic CT appearance', value: 'Peripheral and peribronchovascular consolidation or ground glass, often irregular in shape.' },
          { label: 'Reverse halo (atoll) sign', value: 'Central ground glass lucency surrounded by a peripheral rim of consolidation, seen in ~30% of COP.' },
          ],
          findings: [
            'COP (formerly BOOP) responds well to steroids but recurs when steroids are discontinued. Distinguishing from chronic eosinophilic pneumonia: both present as peripheral consolidations, but CEP has upper lobe predominance and blood eosinophilia.',
          ],
          pearl: 'COP = peripheral ± peribronchovascular consolidation, responds to steroids. Reverse halo/atoll sign is classic (~30%). "Persistent pneumonia" after antibiotics → think COP.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/organising-pneumonia',
          tags: ['COP', 'OP', 'ILD', 'CT', 'chest'],
        },
      },
      {
        id: 'chest-ild-004',
        front: {
          question: 'What are the two smoking-related ILDs (excluding emphysema), their imaging features, and how are they related?',
        },
        back: {
          questionType: 'findings',
          answer: 'RB, RB-ILD, and DIP represent a spectrum of smoking-related macrophage accumulation in airways and alveoli.',
          terms: [
            { label: 'RB-ILD', clarifier: 'upper lobe centrilobular ground glass nodules in a symptomatic smoker' },
            { label: 'DIP', clarifier: 'bilateral lower lobe diffuse ground glass opacification with scattered cysts' },
          ],
          findings: [
            'RB (respiratory bronchiolitis) is common and usually asymptomatic in smokers; when symptomatic it is called RB-ILD. DIP represents extension of the macrophage accumulation into the alveoli. Both respond to smoking cessation and steroids. PLCH is a separate smoking-related entity with upper lobe cysts and nodules.',
          ],
          pearl: 'RB-ILD = upper lobe centrilobular GGO nodules. DIP = lower lobe diffuse GGO + cysts. Both smoking-related; both may respond to smoking cessation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/desquamative-interstitial-pneumonia',
          tags: ['RB-ILD', 'DIP', 'ILD', 'CT', 'chest', 'smoking'],
        },
      },
      {
        id: 'chest-ild-005',
        front: {
          question: 'What is hypersensitivity pneumonitis (HP) and how does the subacute form differ from chronic HP on CT?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'Hypersensitivity pneumonitis (HP)', value: 'A type III/IV hypersensitivity reaction to inhaled organic antigens (most commonly bird proteins or thermophilic actinomycetes).' },
          ],
          comparisonTable: {
          columns: ['Subacute HP', 'Chronic HP'],
          rows: [
            { label: 'Findings', values: ['Centrilobular GGO nodules + ground glass ± mosaic attenuation (air trapping)', 'Fibrosis (peribronchovascular) ± subacute findings superimposed'] },
            { label: 'Fibrosis present', values: ['No', 'Yes'] },
            { label: 'Distribution', values: ['Variable', 'Upper-to-mid lobe predominant; "head-cheese" sign'] },
          ],
          },
          findings: [
            'HP is one of the more common causes of ILD. Mosaic attenuation is caused by small airway involvement with geographic air trapping. Features favoring chronic HP over UIP: air trapping in ≥3 lobes and upper-to-mid lobe fibrosis rather than basal predominance.',
          ],
          pearl: 'HP spares costophrenic angles (also LCH). Subacute HP = centrilobular nodules + GGO + mosaic. Chronic HP = fibrosis + upper lobe predominant + head-cheese sign.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hypersensitivity-pneumonitis',
          tags: ['HP', 'ILD', 'CT', 'chest', 'fibrosis'],
        },
      },
      {
        id: 'chest-ild-006',
        front: {
          question: 'What ILD is associated with each of the following collagen vascular diseases: RA, scleroderma, SLE, Sjögren syndrome, and ankylosing spondylitis?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Rheumatoid arthritis (RA)', clarifier: 'UIP or COP (lower lobe reticulations, honeycombing, or peripheral consolidations); Caplan syndrome (RA + upper lobe nodules in pneumoconiosis)' },
            { label: 'Scleroderma', clarifier: 'NSIP (#1 association)' },
            { label: 'SLE', clarifier: 'pleural effusions most common; shrinking lung syndrome (diaphragm dysfunction); fibrosis uncommon' },
            { label: 'Sjögren syndrome', clarifier: 'LIP (cysts and GGO)' },
            { label: 'Ankylosing spondylitis', clarifier: 'upper lobe fibrobullous disease' },
          ],
          findings: [
            'SLE is unique in that pleural disease dominates and fibrosis is uncommon; the "shrinking lung" syndrome reflects diaphragmatic dysfunction with progressive bilateral lung volume loss. Caplan syndrome = RA + coal workers\' pneumoconiosis or silicosis + necrobiotic nodules.',
          ],
          pearl: 'RA = UIP/COP. Scleroderma = NSIP. SLE = pleural effusions + shrinking lung. Sjögren = LIP. AS = upper lobe fibrobullous. Caplan = RA + pneumoconiosis + nodules.',
          tags: ['ILD', 'CT', 'chest', 'fibrosis', 'collagen vascular disease'],
        },
      },
      {
        id: 'chest-ild-007',
        front: {
          question: 'What is lymphoid interstitial pneumonia (LIP), what are its CT features, and with what diseases is it associated?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Lymphoid interstitial pneumonia (LIP)', value: 'Diffuse lymphocytic infiltration of the interstitium.' },
          { label: 'CT features', value: 'Scattered thin-walled perivascular cysts + ground glass opacification ± nodules; lower lobe predominant.' },
          { label: 'Associated diseases', value: [
              'Sjögren syndrome (#1; concomitant in 25% of LIP)',
              'HIV (especially in children)',
              'CVID',
            ] },
          ],
          findings: [
            'LIP is rare as an isolated idiopathic disease. The cysts result from air trapping from lymphocytic compression of small airways. LIP can progress to lymphoma. Amyloidosis can look similar to LIP.',
          ],
          pearl: 'LIP = Sjögren + HIV. Cysts + GGO, lower lobe. LIP in a child = think HIV. In adults = think Sjögren. Can progress to lymphoma.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lymphoid-interstitial-pneumonia',
          tags: ['LIP', 'ILD', 'CT', 'chest', 'Sjogren'],
        },
      },
      {
        id: 'chest-ild-008',
        front: {
          question: 'What is acute interstitial pneumonia (AIP) and how does it relate to ARDS?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Acute interstitial pneumonia (AIP)', value: 'Idiopathic diffuse alveolar damage (DAD); the pathologic substrate of ARDS. The only IIP with acute onset, and has the worst prognosis of all IIPs.' },
          { label: 'Imaging', value: 'Early (exudative) phase: diffuse GGO. Late (organizing) phase: consolidation, traction bronchiectasis, which may resolve partially or leave fibrosis.' },
          ],
          findings: [
            'AIP clinically presents as rapidly progressive respiratory failure in a previously healthy individual with no identifiable cause. The exudative phase (days 1-7) shows diffuse GGO from hyaline membrane formation. AIP has a reported mortality of 50-70%.',
          ],
          pearl: 'AIP = idiopathic ARDS. Worst prognosis of all IIPs. Diffuse GGO in exudative phase → consolidation + traction bronchiectasis in organizing phase.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/acute-interstitial-pneumonia',
          tags: ['AIP', 'ILD', 'CT', 'chest', 'ARDS'],
        },
      },
      {
        id: 'chest-ild-009',
        front: {
          question: 'What are the four patterns of micronodule distribution on CT (centrilobular, tree-in-bud, perilymphatic, random), and what are the key diagnoses for each?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Centrilobular (no pleural nodules)', clarifier: 'viral pneumonia, HP, RB-ILD, aspiration' },
            { label: 'Tree-in-bud (centrilobular subtype)', clarifier: 'mycobacteria (TB, MAC), bacterial pneumonia, aspiration, viral' },
            { label: 'Perilymphatic (subpleural + peribronchovascular + septal)', clarifier: 'sarcoidosis, silicosis, lymphangitic carcinomatosis' },
            { label: 'Random (includes pleural surface)', clarifier: 'hematogenous metastases, miliary TB, disseminated fungal' },
          ],
          findings: [
            'The key to distinguishing centrilobular from perilymphatic: centrilobular nodules are NEVER subpleural, while perilymphatic nodules ARE subpleural. Random nodules have no predilection for any location. Tree-in-bud almost always indicates small airways infection.',
          ],
          pearl: 'Centrilobular = no pleural nodules. Perilymphatic = subpleural + peribronchovascular (sarcoid, silicosis, lymphangitic). Random = hematogenous (mets, miliary). Tree-in-bud = infection.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/small-pulmonary-nodules-hrct-chest-approach-1',
          tags: ['ILD', 'CT', 'chest', 'nodules'],
        },
      },
      {
        id: 'chest-ild-010',
        front: {
          question: 'What is crazy paving on CT, what entity was it first described in, and what is the differential?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Crazy paving', value: 'Interlobular septal thickening superimposed on ground glass opacification, resembling a stone path.' },
          { label: 'First described in', value: 'Pulmonary alveolar proteinosis (PAP).' },
          { label: 'Differential', value: [
              'Pulmonary edema (#1 in real life)',
              'Pulmonary alveolar proteinosis (classic exam answer)',
              'Hemorrhage',
              'ARDS',
              'PCP',
              'Adenocarcinoma',
              'Lipoid pneumonia',
            ] },
          ],
          findings: [
            'In PAP, alveoli fill with proteinaceous material and lymphatics take up the same material causing septal thickening. PAP presents with a perihilar distribution resembling pulmonary edema, but with normal cardiac size and no pleural effusions. Treatment is whole lung bronchoalveolar lavage.',
          ],
          pearl: 'Crazy paving = GGO + septal thickening. For boards: PAP is the classic answer. Real life: pulmonary edema is #1. PAP = crazy paving + normal heart size + no effusions.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/crazy-paving',
          tags: ['ILD', 'CT', 'chest', 'PAP', 'crazy paving'],
        },
      },
      {
        id: 'chest-ild-011',
        front: {
          question: 'What is sarcoidosis staging on chest radiograph, and what are the classic CT findings?',
        },
        back: {
          questionType: 'findings',
          answer: 'Classic CT findings: upper lobe perilymphatic nodules, possible galaxy sign; eggshell nodal calcifications; bilateral symmetric hilar adenopathy.',
          terms: [
            { label: 'Stage 0', clarifier: 'normal' },
            { label: 'Stage 1', clarifier: 'bilateral hilar ± right paratracheal adenopathy only (1-2-3 sign)' },
            { label: 'Stage 2', clarifier: 'adenopathy + parenchymal disease' },
            { label: 'Stage 3', clarifier: 'parenchymal disease only' },
            { label: 'Stage 4', clarifier: 'end-stage fibrosis (upper lobe)' },
          ],
          findings: [
            'The 1-2-3 sign (right paratracheal "1", right hilar "2", left hilar "3") produces the classic "pawn shop" or lambda appearance on plain film. The galaxy sign is confluent nodules with surrounding satellite nodules. Aspergillomas can colonize cavities in stage 4 sarcoidosis.',
          ],
          pearl: 'Sarcoidosis: 1-2-3 sign = right paratracheal + bilateral hilar adenopathy. Upper lobe perilymphatic nodules. Stage 4 = upper lobe fibrosis (opposite of IPF).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/sarcoidosis-pulmonary-manifestations',
          tags: ['sarcoidosis', 'ILD', 'CT', 'XR', 'chest'],
        },
      },
      {
        id: 'chest-ild-012',
        front: {
          question: 'What are the imaging features of silicosis, coal workers\' pneumoconiosis (CWP), and how do they differ from asbestosis?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Silicosis/CWP', 'Asbestosis'],
          rows: [
            { label: 'Lobe predominance', values: ['Upper lobe', 'Lower lobe (UIP pattern)'] },
            { label: 'Calcifications', values: ['Eggshell hilar/mediastinal calcifications', 'None characteristic'] },
            { label: 'Progressive fibrosis', values: ['Progressive massive fibrosis (PMF): conglomerate upper lobe masses', 'UIP-pattern fibrosis'] },
            { label: 'Pleural findings', values: ['Uncommon', 'Pleural plaques/thickening (key distinguishing feature)'] },
          ],
          },
          findings: [
            'Silicosis and CWP are radiographically indistinguishable. PMF can cavitate; in that setting TB must be excluded (silicotuberculosis). Asbestosis is unique among pneumoconioses in affecting the lower lobes because asbestos fibers are too large to be cleared by the macrophage/lymphatic system. Increased TB risk with silicosis/CWP.',
          ],
          pearl: 'Silicosis/CWP = upper lobe + eggshell nodes. Asbestosis = lower lobe UIP + pleural plaques. Eggshell calcification = silicosis > CWP > sarcoidosis. Cavitation in silicosis → rule out TB.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/silicosis',
          tags: ['silicosis', 'asbestosis', 'pneumoconiosis', 'CT', 'chest'],
        },
      },
      {
        id: 'chest-ild-013',
        front: {
          question: 'What is chronic eosinophilic pneumonia (CEP) and how does its imaging pattern differ from COP?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['CEP', 'COP'],
          rows: [
            { label: 'Distribution', values: ['Peripheral and upper lobe ("reverse bat-wing")', 'Peripheral, less upper lobe predominant'] },
            { label: 'Blood eosinophilia', values: ['Present', 'Absent'] },
            { label: 'Crosses fissures', values: ['Can cross fissures', 'Rarely crosses fissures'] },
            { label: 'Relapse on steroid withdrawal', values: ['Frequent', 'Less frequent'] },
          ],
          },
          findings: [
            'Both CEP and COP present as peripheral consolidations that can mimic each other. CEP has an upper lobe predilection (reverse of pulmonary edema\'s lower lobe predominance).',
          ],
          pearl: 'CEP = peripheral upper lobe consolidation + blood eosinophilia + rapid steroid response + frequent relapse. COP = no eosinophilia + reverse halo sign more common.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/chronic-eosinophilic-pneumonia',
          tags: ['CEP', 'ILD', 'CT', 'chest'],
        },
      },
      {
        id: 'chest-ild-014',
        front: {
          question: 'What are the lung transplant complications classified by time, and what is the most common late complication?',
        },
        back: {
          questionType: 'findings',
          answer: 'The most common late complication is bronchiolitis obliterans (chronic rejection), affecting 50% of patients at 5 years.',
          terms: [
            { label: 'Immediate (<24h)', clarifier: 'hyperacute rejection, donor-recipient size mismatch' },
            { label: 'Early (24h-1wk)', clarifier: 'reperfusion injury (peaks day 4), air leak' },
            { label: 'Intermediate (8d-2mo)', clarifier: 'acute rejection (GGO + septal thickening), anastomotic complications' },
            { label: 'Late (>4mo)', clarifier: 'CMV (most common opportunistic infection), bronchiolitis obliterans (chronic rejection)' },
          ],
          findings: [
            'Bronchiolitis obliterans syndrome is characterized by CT findings of bronchiectasis, bronchial wall thickening, and air trapping, particularly on expiratory imaging. Air trapping in a lung transplant patient at or after 6 months = chronic rejection until proven otherwise. PTLD typically occurs within the first year and is EBV-related (90%).',
          ],
          pearl: 'Lung transplant: air trapping at ≥6 months = chronic rejection/bronchiolitis obliterans (50% at 5 years). Acute rejection = GGO + septal thickening, responds to steroids.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lung-transplant-complications',
          tags: ['transplant', 'ILD', 'CT', 'chest'],
        },
      },
    ],
  },
  {
    id: 'chest-cystic',
    label: 'Cystic Lung Disease',
    cards: [
      {
        id: 'chest-cystic-001',
        front: {
          question: 'What are the four main cystic lung diseases, and how do their cyst morphology, distribution, and associated features differ?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'LAM', clarifier: 'round thin-walled cysts, diffuse distribution, women/tuberous sclerosis, chylous effusion' },
            { label: 'PLCH', clarifier: 'bizarre-shaped (merged) cysts + nodules, upper/mid lung sparing costophrenic angles, smokers' },
            { label: 'LIP', clarifier: 'thin-walled perivascular cysts, lower lobe, Sjögren/HIV' },
            { label: 'BHD', clarifier: 'oval thin-walled subpleural cysts, lower lobe, renal tumors + fibrofolliculomas' },
          ],
          findings: [
            'LAM cysts are round and uniformly distributed; PLCH cysts are bizarre/irregular from cyst fusion. LAM is estrogen-dependent (treated with mTOR inhibitors) and can be sporadic or tuberous-sclerosis-related. PLCH nearly exclusively affects smokers; smoking cessation can cause spontaneous remission.',
          ],
          pearl: 'LAM = round diffuse cysts + chylous effusion + women. PLCH = bizarre shaped upper lung + nodules + smoker. BHD = oval lower lobe + renal oncocytoma/chromophobe RCC.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lymphangioleiomyomatosis',
          tags: ['LAM', 'PLCH', 'LIP', 'BHD', 'CT', 'chest', 'cyst'],
        },
      },
      {
        id: 'chest-cystic-002',
        front: {
          question: 'What is pulmonary Langerhans cell histiocytosis (PLCH), and what is the natural history of its CT appearance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Pulmonary Langerhans cell histiocytosis (PLCH)', value: 'A smoking-related ILD (nearly 100% of adult patients are smokers) where Langerhans cells accumulate around bronchioles.' },
          { label: 'Natural history of CT appearance', value: 'Centrilobular nodules → cavitary nodules → thin-walled cysts → bizarre-shaped cysts (from cyst fusion); upper-to-mid lung distribution, sparing the costophrenic angles/sulci.' },
          ],
          findings: [
            'At any given time, a patient may have nodules only, cysts only, or mixed. The cheerio sign (nodule with central lucency on CT) represents early cavitation. PLCH can present as spontaneous pneumothorax. In adults, disease is usually isolated to the lungs; LCH in children has systemic manifestations.',
          ],
          pearl: 'PLCH: nodules → cysts (upper lung, spares costophrenic angles). Bizarre cyst shape from fusion is classic. Smoking cessation may cause spontaneous remission.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pulmonary-langerhans-cell-histiocytosis',
          tags: ['PLCH', 'CT', 'chest', 'cyst', 'smoking'],
        },
      },
      {
        id: 'chest-cystic-003',
        front: {
          question: 'What is Birt-Hogg-Dubé syndrome (BHD), and what are its systemic manifestations?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Birt-Hogg-Dubé syndrome (BHD)', value: 'An autosomal dominant FLCN gene mutation (chromosome 17p).' },
          { label: 'Pulmonary manifestation', value: 'Lower lobe subpleural/perivascular oval thin-walled cysts → spontaneous pneumothorax.' },
          { label: 'Renal manifestation', value: 'Chromophobe RCC and renal oncocytoma (bilateral).' },
          { label: 'Skin manifestation', value: 'Fibrofolliculomas (noncancerous skin lesions).' },
          ],
          findings: [
            'BHD is a rare hereditary disorder. The pulmonary cysts are morphologically distinct from other cystic lung diseases: they are oval or "floppy" shaped and predominantly subpleural or perivascular in the lower lobes. The renal tumors are the most life-threatening manifestation; awareness is important for genetic counseling.',
          ],
          pearl: 'BHD = FLCN gene. Oval subpleural lower lobe cysts + chromophobe RCC/oncocytoma + fibrofolliculomas + spontaneous pneumothorax.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/birt-hogg-dube-syndrome',
          tags: ['BHD', 'CT', 'chest', 'cyst', 'renal'],
        },
      },
    ],
  },
  {
    id: 'chest-infection',
    label: 'Infection & Consolidation',
    cards: [
      {
        id: 'chest-infection-001',
        front: {
          question: 'What are the classic radiographic patterns of bacterial pneumonia and their causes?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Lobar pneumonia', clarifier: 'single lobe consolidation + air bronchograms; S. pneumoniae (#1 cause of CAP)' },
            { label: 'Bronchopneumonia', clarifier: 'patchy peribronchial consolidations, multifocal; Staph aureus, gram-negatives, aspiration' },
            { label: 'Round pneumonia', clarifier: 'mass-like opacity in children; S. pneumoniae' },
            { label: 'Bulging fissure sign', clarifier: 'Klebsiella (exuberant inflammatory exudate)' },
          ],
          findings: [
            'S. pneumoniae is the most common cause of lobar pneumonia and of CAP overall. Klebsiella classically infects alcoholics and nursing home patients. Staphylococcus aureus causes bronchopneumonia with a propensity for abscess and pneumatocele formation.',
          ],
          pearl: 'Lobar pneumonia = S. pneumoniae. Bulging fissure = Klebsiella. Abscess + pneumatocele = Staph aureus. Legionella = elderly smoker + severe disease.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lobar-pneumonia',
          tags: ['pneumonia', 'CT', 'XR', 'chest', 'infection'],
        },
      },
      {
        id: 'chest-infection-002',
        front: {
          question: 'What are the imaging features distinguishing a pulmonary abscess from an empyema on CT?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Abscess', 'Empyema'],
          rows: [
            { label: 'Shape', values: ['Spherical', 'Lentiform (lens-shaped)'] },
            { label: 'Dimensions', values: ['Equal on frontal and lateral', 'Longer air-fluid level on lateral view'] },
            { label: 'Wall/sign', values: ['Thick, irregular wall', 'Split pleura sign (enhancing visceral and parietal pleura)'] },
            { label: 'Angle with pleura', values: ['Acute', 'Obtuse'] },
          ],
          },
          findings: [
            'The split pleura sign is the CT hallmark of empyema. A pulmonary abscess has equal AP and lateral dimensions because it is spherical within lung parenchyma. Treatment differs: empyema → chest tube; abscess → NOT chest tube (risk of bronchopleural fistula).',
          ],
          pearl: 'Empyema = split pleura sign + lentiform shape + obtuse angle. Abscess = spherical + thick wall + acute angle.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/empyema-vs-pulmonary-abscess-2',
          tags: ['empyema', 'abscess', 'CT', 'chest', 'infection', 'pleura'],
        },
      },
      {
        id: 'chest-infection-003',
        front: {
          question: 'What is the typical aspiration location for supine versus upright patients, and which bacteria are most commonly involved?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Supine aspiration', value: 'Posterior segments of the upper lobes and superior segments of the lower lobes (dependent in the supine position).' },
          { label: 'Upright aspiration', value: 'Basal lower lobe segments (right > left).' },
          { label: 'Organisms', value: 'Anaerobes from mouth flora; can lead to abscess and empyema.' },
          ],
          findings: [
            'The right lower lobe is most commonly affected overall because of the more vertical right mainstem bronchus. Aspiration of gastric acid causes chemical pneumonitis (Mendelson syndrome) with a fleeting opacity. Aspiration of mineral oil causes lipoid pneumonia (fat density on CT).',
          ],
          pearl: 'Supine aspiration → posterior upper lobe + superior lower lobe. Upright → basilar lower lobes (right > left). Lipoid pneumonia = fat-density consolidation from mineral oil aspiration.',
          tags: ['aspiration', 'CT', 'XR', 'chest', 'infection'],
        },
      },
      {
        id: 'chest-infection-004',
        front: {
          question: 'What is primary tuberculosis, what are its typical imaging features, and how does it differ from reactivation (post-primary) TB?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Primary TB', 'Reactivation (post-primary) TB'],
          rows: [
            { label: 'Location', values: ['Any lobe', 'Upper lobe apical/posterior + superior lower lobe'] },
            { label: 'Lymphadenopathy', values: ['Common (central low attenuation + peripheral enhancement, classic in children)', 'Uncommon'] },
            { label: 'Cavitation', values: ['Rare', 'Common'] },
            { label: 'Other findings', values: ['± pleural effusion; Ghon focus/Ranke complex', 'Tree-in-bud nodules (endobronchial spread)'] },
          ],
          },
          findings: [
            'Primary TB occurs on first exposure, most commonly in children or the immunocompromised. Pleural effusion in primary TB reflects hypersensitivity at 3-6 months, often culture-negative. Reactivation occurs in 5% of latent infections, preferring high O2, low lymphatic drainage areas.',
          ],
          pearl: 'Primary TB: adenopathy + consolidation + no cavity. Reactivation TB: upper lobe + cavitation + tree-in-bud. Rasmussen aneurysm = PA pseudoaneurysm adjacent to a TB cavity.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/tuberculosis',
          tags: ['TB', 'infection', 'CT', 'XR', 'chest'],
        },
      },
      {
        id: 'chest-infection-005',
        front: {
          question: 'What are the four subtypes of atypical mycobacteria (MAC) infection, and what is Lady Windermere syndrome?',
        },
        back: {
          questionType: 'findings',
          answer: 'Lady Windermere syndrome (named after Oscar Wilde\'s character) describes the elderly, refined woman too proper to cough vigorously, leading to pooled secretions and MAC infection in the RML and lingula.',
          terms: [
            { label: 'Classic/cavitary', clarifier: 'old white man with COPD; simulates reactivation TB (upper lobe cavitary + nodules)' },
            { label: 'Bronchiectatic/non-classic (Lady Windermere)', clarifier: 'elderly woman who refrains from coughing; RML + lingula bronchiectasis + tree-in-bud' },
            { label: 'HIV-related', clarifier: 'CD4 <100, mediastinal lymphadenopathy' },
            { label: 'Hot-tub lung', clarifier: 'hypersensitivity pneumonitis from MAC, centrilobular GGO nodules' },
          ],
          findings: [
            'MAC (Mycobacterium avium-intracellulare) is the most common NTM organism. Hot-tub lung is NOT an infection but a hypersensitivity reaction to aerosolized MAC in hot tubs.',
          ],
          pearl: 'Lady Windermere = elderly woman + RML/lingula bronchiectasis + tree-in-bud = MAC. Hot-tub lung = hypersensitivity (not infection) = centrilobular GGO nodules.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pulmonary-mycobacterium-avium-complex-infection',
          tags: ['NTM', 'MAC', 'infection', 'CT', 'chest'],
        },
      },
      {
        id: 'chest-infection-006',
        front: {
          question: 'Describe the spectrum of pulmonary Aspergillus disease and the imaging findings for each form.',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'ABPA (hyperimmune)', clarifier: 'central bronchiectasis + finger-in-glove sign; in asthmatics/CF' },
            { label: 'Aspergilloma (saprophytic, normal immune)', clarifier: 'mobile fungus ball (Monod sign: crescentic air outlining the mycetoma) in a pre-existing cavity' },
            { label: 'Semi-invasive', clarifier: 'chronic consolidation/cavitation in COPD/DM' },
            { label: 'Airway-invasive', clarifier: 'centrilobular + tree-in-bud in immunocompromised' },
            { label: 'Angioinvasive (neutropenic)', clarifier: 'halo sign (consolidation with GGO halo of hemorrhage) → air crescent sign (healing, recovery of neutrophils)' },
          ],
          findings: [
            'Each form requires a different immune state. The Monod sign should NOT be confused with the air crescent sign of angioinvasive disease. The halo sign is most classic for angioinvasive aspergillus but is not specific (also GPA, viral, hemorrhagic mets).',
          ],
          pearl: 'Angioinvasive Aspergillus: halo sign (acute) → air crescent sign (recovery, neutropenia resolving). Air crescent = GOOD prognostic sign. Monod sign ≠ air crescent sign.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pulmonary-aspergillosis',
          tags: ['aspergillus', 'infection', 'CT', 'chest', 'fungal'],
        },
      },
      {
        id: 'chest-infection-007',
        front: {
          question: 'What are the geographic distributions of the endemic fungi, and what are their classic pulmonary manifestations?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Histoplasma capsulatum', clarifier: 'Ohio/Mississippi River valleys (bat/bird guano); acute = nodules + adenopathy; chronic = calcified granulomas or histoplasmoma; rare = fibrosing mediastinitis' },
            { label: 'Coccidioides immitis', clarifier: 'US southwest; multifocal consolidation, multiple nodules, miliary' },
            { label: 'Blastomyces dermatitidis', clarifier: 'central/southeastern US; asymptomatic or flu-like illness → multifocal consolidation/ARDS' },
          ],
          findings: [
            'Calcified granulomas anywhere in the body in a patient from the Ohio/Mississippi River valleys should suggest prior histoplasmosis. Fibrosing mediastinitis causes pulmonary vein obstruction, bronchial stenosis, and pulmonary artery stenosis, resulting in pulmonary hypertension; affected lymph nodes typically calcify.',
          ],
          pearl: 'Histoplasma = Ohio/Mississippi valleys + calcified granulomas. Fibrosing mediastinitis = Histoplasma complication → calcified mediastinal nodes + pulmonary vein obstruction.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/histoplasmosis',
          tags: ['fungi', 'infection', 'CT', 'chest', 'histoplasma'],
        },
      },
      {
        id: 'chest-infection-008',
        front: {
          question: 'What are the classic chest CT/CXR findings of Pneumocystis jiroveci pneumonia (PCP) in AIDS, and when should it be suspected?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Classic CXR findings', value: 'Bilateral perihilar airspace opacities with peripheral sparing.' },
          { label: 'Classic CT findings', value: 'Bilateral GGO (central/perihilar predominant); thin-walled upper lobe cysts/pneumatoceles in 30% (especially with aerosolized prophylaxis).' },
          { label: 'When to suspect it', value: 'CD4 <200.' },
          ],
          findings: [
            'A normal CT rules out PCP, but a normal CXR does not. PCP is the most common opportunistic infection in AIDS. Cysts form from ball-valve bronchiolar obstruction and predispose to pneumothorax; pneumothorax in an HIV patient is a sentinel event raising concern for PCP.',
          ],
          pearl: 'PCP: CD4 <200, bilateral perihilar GGO with peripheral sparing. Pneumatoceles in 30% → pneumothorax risk. Normal CT = rules out PCP.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pneumocystis-jiroveci-pneumonia',
          tags: ['PCP', 'AIDS', 'infection', 'CT', 'XR', 'chest'],
        },
      },
      {
        id: 'chest-infection-009',
        front: {
          question: 'What is COVID-19 pneumonia\'s typical CT pattern, and what features are atypical or should prompt an alternative diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Classic CT pattern', value: 'Bilateral, lower lobe predominant, peripheral (subpleural) GGO or consolidation, often with a dependent component.' },
          { label: 'Atypical features (suggest alternative diagnosis)', value: [
              'Pleural effusion',
              'Centrilobular nodules',
              'Tree-in-bud (suggests superimposed bacterial infection)',
            ] },
          ],
          findings: [
            'COVID-19 (SARS-CoV-2) imaging is nonspecific but the bilateral peripheral lower lobe GGO pattern is classic. Pleural effusions and lymphadenopathy are uncommon in isolated COVID-19. Crazy paving can be seen as disease progresses.',
          ],
          pearl: 'COVID-19 CT = bilateral peripheral lower lobe GGO/consolidation. Pleural effusion + tree-in-bud = atypical for COVID, consider superimposed infection or alternative diagnosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/covid-19-pneumonia',
          tags: ['COVID', 'infection', 'CT', 'XR', 'chest'],
        },
      },
      {
        id: 'chest-infection-010',
        front: {
          question: 'What are septic emboli, what is their CT appearance, and what are their classic sources?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Septic emboli', value: 'Infectious material embolizing to the pulmonary arteries.' },
          { label: 'CT appearance', value: 'Multiple peripheral lower lobe nodules, often cavitating, ± wedge-shaped infarcts; feeding vessel sign.' },
          { label: 'Classic sources', value: [
              'Infected tricuspid valve (IV drug use)',
              'Infected venous catheters',
              'Dental infections (Lemierre syndrome)',
            ] },
          ],
          findings: [
            'Septic emboli are peripheral and lower lobe predominant due to greater blood flow. The feeding vessel sign is shared with hematogenous metastases. Empyema and pneumothorax are known complications.',
          ],
          pearl: 'Septic emboli = multiple peripheral lower lobe cavitating nodules + feeding vessel sign. IV drug use → infected tricuspid. Lemierre = Fusobacterium + jugular vein thrombosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/septic-pulmonary-embolism',
          tags: ['septic emboli', 'CT', 'chest', 'infection', 'vascular'],
        },
      },
      {
        id: 'chest-infection-011',
        front: {
          question: 'What pulmonary infections are associated with the following AIDS CD4 counts: >200, <200, <100?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'CD4 >200', clarifier: 'bacterial infections (S. pneumoniae #1), TB' },
            { label: 'CD4 <200', clarifier: 'PCP, atypical mycobacteria' },
            { label: 'CD4 <100', clarifier: 'CMV, disseminated fungal (Cryptococcus, Histoplasma), Mycobacterium avium complex (disseminated)' },
          ],
          findings: [
            'Streptococcus pneumoniae remains the most common cause of focal airspace opacity in AIDS patients at any CD4 count. Kaposi sarcoma (flame-shaped perihilar opacities) and AIDS-related lymphoma (nodules, adenopathy, effusion) are neoplasms seen in AIDS patients with low CD4 counts (<200).',
          ],
          pearl: 'AIDS and pulmonary disease: CD4 >200 = bacteria/TB. CD4 <200 = PCP. CD4 <100 = CMV + disseminated fungal/MAC. GGO on CT in AIDS = PCP until proven otherwise.',
          tags: ['AIDS', 'infection', 'CT', 'XR', 'chest'],
        },
      },
    ],
  },
  {
    id: 'chest-nodules-patterns',
    label: 'Pulmonary Nodules & Patterns',
    cards: [
      {
        id: 'chest-nodules-001',
        front: {
          question: 'What are the four benign calcification patterns in pulmonary nodules, and what is the one calcification pattern associated with malignancy?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Central (bull\'s eye)', clarifier: 'benign' },
            { label: 'Diffuse/solid', clarifier: 'benign' },
            { label: 'Laminated (concentric rings)', clarifier: 'benign' },
            { label: 'Popcorn (chondroid)', clarifier: 'benign; pathognomonic for hamartoma' },
            { label: 'Amorphous (eccentric, irregular)', clarifier: 'associated with malignancy (mucinous tumors)' },
          ],
          findings: [
            'Popcorn calcification is pathognomonic for pulmonary hamartoma, the most common benign lung tumor. Fat density (-40 to -120 HU) within a nodule also suggests hamartoma. Eccentric/amorphous calcification is the most suspicious pattern, often seen in primary mucinous adenocarcinomas or GI mucinous metastases. Solid calcification can also be malignant in osteosarcoma metastases.',
          ],
          pearl: 'Benign calcification patterns: Central, Diffuse, Laminated, Popcorn = "CDLP." Popcorn = hamartoma. Amorphous/eccentric = suspicious. Fat in nodule = hamartoma (benign).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/benign-vs-malignant-pulmonary-nodule-1',
          tags: ['SPN', 'nodule', 'CT', 'chest', 'tumor'],
        },
      },
      {
        id: 'chest-nodules-002',
        front: {
          question: 'What are the 2017 Fleischner Society follow-up recommendations for solid pulmonary nodules in low-risk versus high-risk patients?',
        },
        back: {
          questionType: 'findings',
          answer: 'Ground glass and part-solid nodules have longer follow-up (5 years) due to slower growth of the adenocarcinoma spectrum.',
          terms: [
            { label: '<6 mm', clarifier: 'No follow-up for low-risk; optional 12-month CT for high-risk single nodule' },
            { label: '6-8 mm', clarifier: '6-12 month CT (single), 3-6 months (multiple), regardless of risk' },
            { label: '>8 mm', clarifier: 'PET/CT or tissue sampling; 3-month CT for lower suspicion' },
          ],
          findings: [
            'The Fleischner guidelines apply to incidental nodules in patients >35 years old without known or suspected malignancy or immunocompromise. A 26% increase in diameter = volume doubling. Perifissural nodules likely represent intrapulmonary lymph nodes and do not require follow-up even if >6 mm.',
          ],
          pearl: 'Fleischner: <6 mm = no follow-up (low risk). 6-8 mm = 6-12 months. >8 mm = PET or biopsy. Perifissural nodules = benign, no follow-up. GGN/part-solid = 5-year follow-up.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/fleischner-society-pulmonary-nodule-recommendations-1',
          tags: ['SPN', 'nodule', 'CT', 'chest', 'Fleischner'],
        },
      },
      {
        id: 'chest-nodules-003',
        front: {
          question: 'What is Lung-RADS, for whom does it apply, and how does it differ from Fleischner guidelines?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Lung-RADS', value: 'Applies to low-dose CT lung cancer screening in eligible patients (age 50-80 per USPSTF, 30 pack-year history, current/former smoker within 15 years).' },
          { label: 'How it differs from Fleischner', value: 'Fleischner applies to incidental nodules in non-screening patients >35 without known malignancy. Lung-RADS\' "growth" threshold is 1.5 mm/year.' },
          ],
          findings: [
            'Lung-RADS categories: 0 (incomplete), 1 (negative, <1% risk), 2 (benign, <1%), 3 (probably benign 1-2%, 6 months), 4A (suspicious 5-15%, 3 months or PET), 4B (>15%, PET or tissue), 4X (>15%, worsening of a 3/4 nodule). Endobronchial lesions are treated as 4A. Screening dose should be <3 mGy CTDIvol.',
          ],
          pearl: 'Lung-RADS = screening program (must meet eligibility). Fleischner = incidental nodules. Key Lung-RADS: 4B = >15 mm baseline → PET or biopsy. Do NOT use Fleischner for screening CTs.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lung-rads',
          tags: ['Lung-RADS', 'nodule', 'CT', 'chest', 'screening'],
        },
      },
      {
        id: 'chest-nodules-004',
        front: {
          question: 'What is a perifissural nodule (PFN)/intrapulmonary lymph node, and how should it be managed?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Perifissural nodule (PFN)/intrapulmonary lymph node', value: 'A well-circumscribed, smoothly marginated, triangular, oval, or polygonal nodule within 15-20 mm of a fissure or pleural surface; almost certainly a benign intrapulmonary lymph node.' },
          { label: 'Management', value: 'No follow-up required per Fleischner, even if >6 mm. Lung-RADS v1.1: <10 mm = category 2 (benign).' },
          ],
          findings: [
            'The key morphological features distinguishing PFNs are their triangular/polygonal shape, smooth margins, and proximity to a fissure. Spiculated or round nodules do NOT qualify as PFNs and should be managed as standard nodules. Interval growth does not necessarily indicate malignancy, as lymph nodes fluctuate in size.',
          ],
          pearl: 'PFN = smooth, triangular/polygonal, near fissure/pleura = benign lymph node. No follow-up needed per Fleischner. Spiculated or round = NOT PFN, manage normally.',
          tags: ['SPN', 'nodule', 'CT', 'chest', 'lymph node'],
        },
      },
      {
        id: 'chest-nodules-005',
        front: {
          question: 'What is the adenocarcinoma in situ (AIS) spectrum, and how does the CT density of a subsolid nodule correlate with invasiveness?',
        },
        back: {
          questionType: 'findings',
          answer: 'Greater solid component on CT = more invasive = worse prognosis.',
          terms: [
            { label: 'AAH', clarifier: '<5 mm, pure GGN (least invasive)' },
            { label: 'AIS', clarifier: '<3 cm, pure GGN or predominantly GGN' },
            { label: 'MIA', clarifier: '<3 cm, <5 mm stromal invasion' },
            { label: 'Lepidic-predominant invasive adenocarcinoma', clarifier: 'most invasive' },
          ],
          findings: [
            'This spectrum replaced the term bronchioloalveolar carcinoma (BAC) in 2011. These tumors grow by lepidic spread, using alveolar walls as scaffolding rather than destroying lung parenchyma. These tumors tend to be cold on PET, and follow-up extends to 5 years because of slow growth.',
          ],
          pearl: 'Adenocarcinoma spectrum: GGN (pure) = least invasive → solid component growing = increasingly invasive. Part-solid nodule with solid component = most suspicious morphology. Often cold on PET.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/adenocarcinoma-in-situ-of-lung',
          tags: ['adenocarcinoma', 'AIS', 'nodule', 'CT', 'chest', 'tumor'],
        },
      },
    ],
  },
  {
    id: 'chest-tumors',
    label: 'Thoracic Tumors',
    cards: [
      {
        id: 'chest-tumors-001',
        front: {
          question: 'What are the four major subtypes of bronchogenic carcinoma and their key features regarding location, smoking association, and classic presentations?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Adenocarcinoma', clarifier: 'most common overall (35%), peripheral, upper lobe; occurs in non-smokers too' },
            { label: 'Squamous cell', clarifier: 'central/hilar, strongly associated with smoking, cavitates most often; parathyroid-related hypercalcemia' },
            { label: 'Small cell', clarifier: 'central/mediastinal/hilar mass, near-universally from smoking; Lambert-Eaton, SIADH, ACTH; worst prognosis' },
            { label: 'Large cell', clarifier: 'peripheral, >4 cm, rapid growth' },
          ],
          findings: [
            'Adenocarcinoma is now the most common subtype, partly because filtered cigarettes changed the carcinogen delivery pattern. SCC is the type most likely to cavitate. Small cell rarely presents as an SPN; it is almost always a central/hilar mass. "LA is on the coast" = Large cell and Adenocarcinoma are peripheral (coastal).',
          ],
          pearl: 'Most common = adenocarcinoma. Cavity = SCC. Central mass + SVC syndrome + paraneoplastic = small cell. Memory: "LA Coast" = Large cell + Adenocarcinoma are peripheral.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lung-cancer',
          tags: ['lung cancer', 'CT', 'XR', 'chest', 'tumor'],
        },
      },
      {
        id: 'chest-tumors-002',
        front: {
          question: 'What is the TNM staging of lung cancer (8th edition), specifically T3 vs T4 and N2 vs N3?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'N2', value: 'Ipsilateral mediastinal nodes.' },
          { label: 'N3', value: 'Contralateral mediastinal/hilar nodes OR supraclavicular nodes either side (= unresectable Stage IIIB).' },
          ],
          comparisonTable: {
          columns: ['T3', 'T4'],
          rows: [
            { label: 'Size', values: ['>5-7 cm', '>7 cm'] },
            { label: 'Invasion', values: ['Chest wall/pericardium/phrenic nerve', 'Mediastinal fat/great vessels/diaphragm/carina/heart'] },
            { label: 'Satellite nodule', values: ['Same-lobe satellite nodule', 'Different-lobe ipsilateral satellite nodule'] },
          ],
          },
          findings: [
            'Stage IIIB (N3 or T4/N2) is typically surgically unresectable. N2 disease may be resectable with negative mediastinoscopy. The boundary between N2 and N3 paratracheal nodes is the left lateral border of the trachea. M1a includes malignant pleural effusion and a contralateral lung nodule. M1b = single extrathoracic metastasis. M1c = multiple extrathoracic metastases.',
          ],
          pearl: 'N3 (contralateral or supraclavicular) = Stage IIIB = unresectable. Malignant pleural effusion = M1a. T3 = same lobe satellite; T4 = different lobe ipsilateral satellite.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lung-cancer-staging-iaslc-8th-edition',
          tags: ['lung cancer', 'staging', 'CT', 'chest', 'tumor'],
        },
      },
      {
        id: 'chest-tumors-003',
        front: {
          question: 'What is a Pancoast (superior sulcus) tumor, what is the associated syndrome, and what imaging is preferred for staging?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Pancoast (superior sulcus) tumor', value: 'An apical lung cancer involving the superior sulcus.' },
          { label: 'Pancoast syndrome', value: 'Involvement of sympathetic ganglia causing ipsilateral Horner syndrome (ptosis, miosis, anhidrosis) plus C8-T2 radiculopathy plus shoulder pain.' },
          { label: 'Preferred imaging for staging', value: 'MRI (to evaluate the brachial plexus, spinal canal, and vertebral body involvement).' },
          ],
          findings: [
            'T3 staging if invasion is limited to chest wall structures; T4 if involving mediastinum, >50% of the vertebral body, or spinal canal. Contraindications to surgical resection include vertebral body invasion >50%, spinal canal involvement, C8 or higher brachial plexus involvement, diaphragm paralysis, or distant metastases. Histology is almost always NSCLC.',
          ],
          pearl: 'Pancoast = apical tumor + Horner syndrome + shoulder pain + C8-T2 radiculopathy. MRI for staging. C8 or higher involvement = contraindication to surgery.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pancoast-tumour',
          tags: ['Pancoast', 'lung cancer', 'MRI', 'CT', 'chest', 'tumor'],
        },
      },
      {
        id: 'chest-tumors-004',
        front: {
          question: 'What is carcinoid tumor of the lung, and how do typical and atypical carcinoids differ?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Typical carcinoid', 'Atypical carcinoid'],
          rows: [
            { label: 'Grade', values: ['Low-grade', 'Intermediate-grade'] },
            { label: 'Location', values: ['Central endobronchial', 'More often peripheral'] },
            { label: 'Size', values: ['<3 cm', '>3 cm'] },
            { label: 'Calcification', values: ['Calcifies in 30%, avidly enhancing', 'Less characteristic'] },
            { label: 'Mitoses', values: ['<2 mitoses/2 mm²', 'Higher mitotic rate, higher metastatic rate'] },
            { label: '5-year survival', values: ['92%', 'Lower'] },
          ],
          },
          findings: [
            'Carcinoid tumors arise from bronchial neuroendocrine cells and almost always occur distal to the carina. The typical form has a larger extrinsic than endobronchial component ("iceberg" lesion). Pulmonary carcinoid syndrome causes LEFT-sided valvular disease (mitral/aortic), opposite of GI carcinoid (right-sided). DIPNECH represents the pre-invasive carcinoid spectrum.',
          ],
          pearl: 'Carcinoid = distal to carina + avid enhancement + no strong smoking association. Carcinoid syndrome → LEFT-sided valvular disease (vs GI carcinoid → right-sided). Cold on PET in 25%.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pulmonary-carcinoid-tumour',
          tags: ['carcinoid', 'lung tumor', 'CT', 'chest', 'neuroendocrine'],
        },
      },
      {
        id: 'chest-tumors-005',
        front: {
          question: 'What is lymphangitic carcinomatosis, what are its CT features, and which primary tumors are most commonly responsible?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Lymphangitic carcinomatosis', value: 'Tumor spread through the pulmonary lymphatics.' },
          { label: 'CT features', value: 'Nodular or smooth interlobular septal thickening (preserving normal lobular architecture, unlike fibrosis), often asymmetric; may have pleural effusion.' },
          { label: 'Most commonly responsible primary tumors', value: [
              'Lung (most common unilateral)',
              'Breast',
              'Stomach',
              'Pancreas',
              'Prostate (most common extrathoracic)',
            ] },
          ],
          findings: [
            'Unlike pulmonary interstitial fibrosis, lymphangitic carcinomatosis does NOT distort the normal architecture of the secondary pulmonary lobule; it just thickens the septa with tumor cells. Asymmetric distribution helps distinguish it from pulmonary edema (symmetric).',
          ],
          pearl: 'Lymphangitic carcinomatosis = nodular septal thickening WITHOUT architectural distortion. Asymmetric = key feature. Most common extrathoracic primaries: breast, stomach, pancreas, prostate.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lymphangitis-carcinomatosa',
          tags: ['lymphangitic carcinomatosis', 'CT', 'chest', 'metastases'],
        },
      },
      {
        id: 'chest-tumors-006',
        front: {
          question: 'What is Kaposi sarcoma in AIDS, and what are its classic imaging features?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Kaposi sarcoma in AIDS', value: 'The most common lung tumor in AIDS (CD4 <200); lymphoma is second.' },
          { label: 'Classic imaging features', value: 'CT/CXR: bilateral "flame-shaped" perihilar and bronchovascular opacities; bloody pleural effusion in 50%. Nuclear medicine: Thallium-201 positive, Gallium-67 negative (contrast with lymphoma, which is both positive).' },
          ],
          findings: [
            'Kaposi sarcoma of the lung involves the tracheobronchial mucosa and peribronchial/perivascular lung. Patients often appear disproportionately well clinically relative to the extensive lung involvement on imaging. Kaposi is also the most common hepatic neoplasm in AIDS.',
          ],
          pearl: 'Kaposi = AIDS lung tumor #1. Flame-shaped perihilar opacities. Bloody effusion. Thallium+ Gallium- (contrast with lymphoma: both Thallium+ and Gallium+).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/kaposi-sarcoma',
          tags: ['Kaposi', 'AIDS', 'tumor', 'CT', 'chest'],
        },
      },
      {
        id: 'chest-tumors-007',
        front: {
          question: 'What are the common cavitary lung lesion causes and how do wall thickness and clinical features help differentiate them?',
          hint: 'Use the CAVITY mnemonic.',
        },
        back: {
          questionType: 'findings',
          answer: 'Wall thickness helps differentiate: ≤4 mm is usually benign; >15 mm is usually malignant.',
          terms: [
            { label: 'Cancer', clarifier: 'SCC most common' },
            { label: 'Autoimmune', clarifier: 'GPA, RA/Caplan' },
            { label: 'Vascular', clarifier: 'septic emboli, bland emboli' },
            { label: 'Infection', clarifier: 'TB, fungal, abscess' },
            { label: 'Trauma', clarifier: 'pneumatocele' },
            { label: 'Young/congenital', clarifier: 'CCAM, sequestration' },
          ],
          findings: [
            'Among primary lung cancers, squamous cell carcinoma cavitates most often; small cell carcinoma essentially never cavitates. Septic emboli are peripheral, multiple, and lower lobe predominant. GPA produces multiple randomly distributed cavitating nodules (c-ANCA positive).',
          ],
          pearl: 'Cavity: CAVITY mnemonic. Wall <4 mm = benign, >15 mm = malignant. SCC cavitates most among primary lung cancers. Small cell NEVER cavitates.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pulmonary-cavity',
          tags: ['cavity', 'CT', 'chest', 'tumor', 'infection'],
        },
      },
      {
        id: 'chest-tumors-008',
        front: {
          question: 'What is post-transplant lymphoproliferative disorder (PTLD) and what are its CT features?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'PTLD (post-transplant lymphoproliferative disorder)', value: 'B-cell lymphoma related to EBV (90%) occurring after solid organ or stem cell transplant, typically within the first year (later presentations >1 year have a more aggressive course).' },
          { label: 'CT features', value: 'Well-defined pulmonary nodules/masses, patchy consolidation, halo sign, interlobular septal thickening; lymphadenopathy common.' },
          ],
          findings: [
            'PTLD results from uncontrolled B-cell proliferation driven by EBV in the setting of immunosuppression. It can involve both nodal and extranodal sites (CNS, GI tract, liver, lung). A lung nodule in a transplant patient is PTLD until proven otherwise.',
          ],
          pearl: 'PTLD = EBV-driven B-cell lymphoma post-transplant. CT: nodules + consolidation. Timing: usually <1 year post-transplant. EBV in 90%. New lung nodule in transplant patient → PTLD.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/post-transplant-lymphoproliferative-disorder',
          tags: ['PTLD', 'lymphoma', 'CT', 'chest', 'transplant'],
        },
      },
    ],
  },
  {
    id: 'chest-pulm-vascular',
    label: 'Pulmonary Vascular',
    cards: [
      {
        id: 'chest-pulm-vascular-001',
        front: {
          question: 'What are the classic plain film signs of pulmonary embolism on CXR?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Fleischner sign', clarifier: 'enlarged central pulmonary artery from distension by clot' },
            { label: 'Hampton\'s hump', clarifier: 'peripheral wedge-shaped consolidation from pulmonary infarct' },
            { label: 'Westermark sign', clarifier: 'regional oligemia (lucency) distal to the obstructed artery' },
            { label: 'Pleural effusion', clarifier: '~30%, nonspecific' },
          ],
          findings: [
            'Plain film findings in PE are nonspecific and insensitive, and a normal CXR does not exclude PE. CT pulmonary angiogram is the current standard for diagnosis, showing central intraluminal filling defects, typically at vessel bifurcations. D-dimer has high negative predictive value but many false positives.',
          ],
          pearl: 'PE CXR signs: Fleischner (big PA), Hampton\'s hump (wedge infarct), Westermark (oligemia). Normal CXR does NOT exclude PE. CTPA = gold standard.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pulmonary-embolism',
          tags: ['PE', 'XR', 'CT', 'chest', 'vascular'],
        },
      },
      {
        id: 'chest-pulm-vascular-002',
        front: {
          question: 'What CT findings indicate right heart strain in acute pulmonary embolism, and how do they affect clinical classification?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'CT findings of right heart strain', value: 'RV/LV ratio ≥1 (RV larger than LV), bowing of the interventricular septum to the left, and (less reliably) contrast reflux into the hepatic veins.' },
          { label: 'Clinical classification', value: 'Submassive PE = stable BP + RV dysfunction or elevated troponin. Massive PE = systolic BP <90 mmHg.' },
          ],
          findings: [
            'Right heart strain findings on CTPA are important because they guide treatment intensity. Submassive PE can be escalated to thrombolysis or catheter-directed therapy if there is more severe RV strain or clinical deterioration. ECHO remains the gold standard for RV function assessment.',
          ],
          pearl: 'RV>LV + leftward septal bowing = right heart strain on CT. Submassive = stable BP + RV dysfunction. Massive = BP <90. RV>LV is the best CT sign of right heart strain.',
          tags: ['PE', 'CT', 'chest', 'vascular', 'right heart'],
        },
      },
      {
        id: 'chest-pulm-vascular-003',
        front: {
          question: 'How do acute versus chronic pulmonary emboli differ on CT?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Acute PE', 'Chronic PE'],
          rows: [
            { label: 'Filling defect', values: ['Central intraluminal', 'Eccentric (organized clot)'] },
            { label: 'Location', values: ['Central', 'Peripheral'] },
            { label: 'Calcification', values: ['Absent', 'May be present within thrombus'] },
            { label: 'Vessel caliber', values: ['Distended', 'Shrunken with collaterals'] },
            { label: 'Other findings', values: ['Perivenous edema, pleural effusion common', 'Mosaic attenuation/air trapping'] },
          ],
          },
          findings: [
            'Chronic PE is a well-recognized cause of pulmonary arterial hypertension (CTEPH). In chronic disease, the clot organizes and becomes incorporated into the vessel wall. The VQ scan is actually superior to CTPA for detecting chronic PE, as organized peripheral clots may not create filling defects on CT.',
          ],
          pearl: 'Acute PE = central filling defect, vessel expanded. Chronic PE = eccentric peripheral clot ± calcification + mosaic attenuation + vessel shrinkage. VQ > CTPA for chronic PE detection.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/chronic-pulmonary-embolism',
          tags: ['PE', 'CT', 'chest', 'vascular', 'chronic'],
        },
      },
      {
        id: 'chest-pulm-vascular-004',
        front: {
          question: 'What are the CT findings of pulmonary arterial hypertension (PAH), and what are common causes?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'CT findings', value: [
              'Main PA >29 mm (or >aorta, more reliable)',
              'Segmental artery-to-bronchus ratio >1:1',
              'RV dilation/hypertrophy',
              'Leftward septal bowing',
              'Mosaic attenuation',
              'Central PA calcifications (Eisenmenger)',
            ] },
          { label: 'Common causes', value: [
              'Chronic PE',
              'Left heart failure',
              'Lung parenchymal disease (COPD, fibrosis)',
              'Idiopathic PAH (young women)',
            ] },
          ],
          findings: [
            'The "banana and egg" sign: visualization of the main PA ("egg") at the level of the aortic arch ("banana") indicates significant PA enlargement. COPD patients with PA larger than the aorta have increased mortality.',
          ],
          pearl: 'PAH: Main PA >29 mm or PA > aorta. Banana + egg sign. COPD + PA > aorta = worse prognosis. Idiopathic PAH = young women.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pulmonary-arterial-hypertension',
          tags: ['PAH', 'CT', 'chest', 'vascular', 'pulmonary hypertension'],
        },
      },
      {
        id: 'chest-pulm-vascular-005',
        front: {
          question: 'What is pulmonary veno-occlusive disease (PVOD) and how is it distinguished from other causes of pulmonary hypertension?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Pulmonary veno-occlusive disease (PVOD)', value: 'An uncommon variant of PAH affecting the post-capillary pulmonary vasculature.' },
          { label: 'Key distinguishing feature', value: 'Pulmonary arterial hypertension with a NORMAL pulmonary capillary wedge pressure (PCWP) on right heart catheterization.' },
          { label: 'Other causes of elevated PCWP (post-capillary)', value: [
              'Mitral stenosis',
              'Left atrial myxoma',
              'Pulmonary vein stenosis',
            ] },
          ],
          findings: [
            'A normal wedge pressure in the context of PAH findings should immediately raise concern for PVOD (or pulmonary capillary hemangiomatosis). CT shows features of both pre-capillary PAH (enlarged central PA) and post-capillary congestion (septal thickening, GGO, lymphadenopathy). PVOD has a poor prognosis and may require lung transplantation.',
          ],
          pearl: 'PVOD = PAH + NORMAL wedge pressure. If wedge is elevated → think mitral stenosis, left atrial myxoma, pulmonary vein stenosis instead.',
          tags: ['PVOD', 'PAH', 'CT', 'chest', 'vascular'],
        },
      },
      {
        id: 'chest-pulm-vascular-006',
        front: {
          question: 'What is a pulmonary arteriovenous malformation (AVM), with what syndrome is it most strongly associated, and what is the treatment threshold?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Pulmonary arteriovenous malformation (AVM)', value: 'An abnormal vascular communication between a pulmonary artery and vein, most commonly in the lower lobe (greater blood flow).' },
          { label: 'Most strongly associated syndrome', value: 'Hereditary hemorrhagic telangiectasia (HHT/Osler-Weber-Rendu); causes right-to-left shunt → paradoxical embolism → stroke and brain abscess.' },
          { label: 'Treatment threshold', value: 'Afferent vessel ≥3 mm.' },
          ],
          findings: [
            'Pulmonary AVMs can occur sporadically but ~70% are associated with HHT. Brain abscess in a young patient without an obvious source should prompt evaluation for pulmonary AVM. Tc-99m MAA scan can demonstrate extrapulmonary tracer in the brain, confirming the shunt.',
          ],
          pearl: 'Pulmonary AVM = HHT association. Right-to-left shunt → stroke + brain abscess. Treatment when afferent vessel ≥3 mm. Lower lobe predominant.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pulmonary-arteriovenous-malformation',
          tags: ['AVM', 'HHT', 'CT', 'chest', 'vascular'],
        },
      },
    ],
  },
  {
    id: 'chest-pleura',
    label: 'Pleura & Mediastinum',
    cards: [
      {
        id: 'chest-pleura-001',
        front: {
          question: 'What are the CT features of mesothelioma and how does it differ from other causes of pleural thickening?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'CT features of mesothelioma', value: 'Circumferential ("pleural rind") nodular thickening including the medial pleural surface (near the heart), thickness >1 cm; extension into fissures is highly suggestive.' },
          { label: 'Differentiating from other pleural thickening', value: 'Thick lateral pleura = trauma/old hemothorax; thick MEDIAL pleura = mesothelioma. Risk factor: asbestos exposure (80%, NOT dose-dependent), with a 30-40 year latency.' },
          ],
          findings: [
            'The medial (pericardiophrenic) pleural thickening distinguishes mesothelioma from other causes. MRI with contrast is preferred for evaluating local invasion (chest wall, diaphragm, pericardium). PET/CT is useful for staging and treatment response assessment. Epithelial subtype has better prognosis than sarcomatoid.',
          ],
          pearl: 'Mesothelioma: asbestos, 30-40y latency, NOT dose-dependent. "Pleural rind" = circumferential thick pleura including medial surface. Medial pleural thickening = mesothelioma until proven otherwise.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/malignant-pleural-mesothelioma',
          tags: ['mesothelioma', 'pleura', 'CT', 'chest', 'asbestos'],
        },
      },
      {
        id: 'chest-pleura-002',
        front: {
          question: 'What is a solitary fibrous tumor of the pleura (SFTP) and what are its clinical associations?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Solitary fibrous tumor of the pleura (SFTP)', value: 'A focal pleural mass NOT related to asbestos or smoking, arising from the visceral pleura; may be pedunculated (changes position with patient repositioning); ~20-30% are malignant.' },
          { label: 'Clinical associations', value: [
              'Doege-Potter syndrome (hypoglycemia from IGF-II secretion, 5%)',
              'Hypertrophic pulmonary osteoarthropathy (~30%)',
              'Low FDG uptake on PET',
            ] },
          ],
          findings: [
            'SFTP is mesenchymal in origin (NOT mesothelial like mesothelioma). The key distinguishing feature from mesothelioma is its focal rather than diffuse nature, and lack of asbestos association. All SFTPs are excised regardless of imaging appearance because malignancy is determined at pathology by mitotic count.',
          ],
          pearl: 'SFTP: no asbestos, focal pleural mass, mobile. Doege-Potter = hypoglycemia (5%). Hypertrophic osteoarthropathy (30%). PET cold. All are excised.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/solitary-fibrous-tumour-of-the-pleura',
          tags: ['SFTP', 'pleura', 'CT', 'chest', 'tumor'],
        },
      },
      {
        id: 'chest-pleura-003',
        front: {
          question: 'What are the mediastinal compartments per the ITMIG classification and the characteristic mass in each?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Prevascular (anterior)', clarifier: 'thymus (thymoma in middle-aged adults), germ cell tumors (young adults), lymphoma, thyroid goiter' },
            { label: 'Visceral (middle)', clarifier: 'adenopathy, bronchogenic cyst (subcarinal), pericardial cyst (right cardiophrenic angle), aortic aneurysm, esophageal lesions' },
            { label: 'Paravertebral (posterior)', clarifier: 'neurogenic tumors (#1), extramedullary hematopoiesis' },
          ],
          findings: [
            'The ITMIG classification (prevascular/visceral/paravertebral) is now standard. The classic "4 T\'s" of anterior mediastinal masses: Thymoma, Teratoma, Thyroid, Terrible lymphoma. Pericardial cysts are classically at the right anterior cardiophrenic angle and change shape.',
          ],
          pearl: 'Anterior = 4 T\'s (Thymoma, Teratoma, Thyroid, lymphoma). Middle = adenopathy, bronchogenic cyst, pericardial cyst. Posterior = neurogenic tumors. Pericardial cyst = right cardiophrenic angle.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/mediastinal-mass',
          tags: ['mediastinum', 'CT', 'XR', 'chest', 'tumor'],
        },
      },
      {
        id: 'chest-pleura-004',
        front: {
          question: 'What is thymoma, with what conditions is it associated, and what is the significance of invasiveness?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Thymoma', value: 'The most common primary anterior mediastinal tumor, occurring in middle-aged adults (35-60).' },
          { label: 'Associated conditions', value: [
              'Myasthenia gravis (33% of thymoma patients; 10% of MG patients have thymoma)',
              'Red cell aplasia',
              'Hypogammaglobulinemia',
            ] },
          { label: 'Significance of invasiveness', value: 'Non-invasive = capsule intact. Invasive (30%) = capsule breached; may invade adjacent structures with pleural/pericardial "drop metastases." Elevated hemidiaphragm = phrenic nerve invasion.' },
          ],
          findings: [
            'Thymoma is a "well-behaved" tumor; it tends to grow locally rather than hematogeneously. Thymic carcinoma, in contrast, is histologically malignant and metastasizes hematogenously (liver, lung, bone). Distinguishing invasive thymoma from thymic carcinoma requires histopathology.',
          ],
          pearl: 'Thymoma = MG association (33% of thymomas have MG; 10% of MG have thymoma). Invasive = drop pleural mets. Elevated hemidiaphragm = phrenic nerve invasion.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/thymoma',
          tags: ['thymoma', 'mediastinum', 'CT', 'chest', 'tumor'],
        },
      },
      {
        id: 'chest-pleura-005',
        front: {
          question: 'What is fibrosing mediastinitis and what are the most common causes?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Fibrosing mediastinitis (FM)', value: 'Progressive fibrous tissue proliferation in the mediastinum encasing structures.' },
          { label: 'Most common causes', value: 'Granulomatous type (most common): Histoplasma capsulatum (#1), TB, sarcoidosis (soft tissue mass with calcified nodes). Non-granulomatous (idiopathic/autoimmune): SLE, RA, Behçet, methysergide use, retroperitoneal fibrosis (more infiltrative, enhances, no calcifications).' },
          ],
          findings: [
            'Histoplasma is the classic cause. Fibrous encasement of pulmonary veins causes venous obstruction; pulmonary artery encasement causes pre-capillary pulmonary hypertension. Both subtypes can cause SVC syndrome.',
          ],
          pearl: 'Fibrosing mediastinitis = Histoplasma #1. Calcified mediastinal mass = granulomatous type. Non-granulomatous = methysergide, autoimmune, retroperitoneal fibrosis association.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/fibrosing-mediastinitis',
          tags: ['fibrosing mediastinitis', 'mediastinum', 'CT', 'chest'],
        },
      },
      {
        id: 'chest-pleura-006',
        front: {
          question: 'What is a bronchogenic cyst and where does it most commonly occur?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Bronchogenic cyst', value: 'A congenital foregut duplication cyst lined by respiratory epithelium; CT shows a thin-walled fluid-attenuation cyst ± proteinaceous/hemorrhagic contents, with no enhancement.' },
          { label: 'Most common location', value: 'The subcarinal region (visceral mediastinum), causing obliteration of the azygoesophageal recess on CXR; can also be intraparenchymal.' },
          ],
          findings: [
            'Bronchogenic cysts result from abnormal budding of the primitive foregut and do not communicate with the airway. The key distinction from lymphadenopathy is the thin wall and fluid attenuation. Esophageal duplication cysts occur adjacent to the esophagus; neurenteric cysts are posterior and associated with vertebral anomalies.',
          ],
          pearl: 'Bronchogenic cyst = subcarinal #1 → obliterates azygoesophageal recess on CXR. Fluid attenuation on CT. No enhancement. MRI = T2 bright confirms cystic nature.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/bronchogenic-cyst',
          tags: ['bronchogenic cyst', 'mediastinum', 'CT', 'chest'],
        },
      },
      {
        id: 'chest-pleura-007',
        front: {
          question: 'What are the three stages of pulmonary edema on CXR and the corresponding pulmonary capillary wedge pressures?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Stage 1 (13-18 mmHg)', clarifier: 'vascular redistribution/cephalization, enlarged cardiac silhouette, widened vascular pedicle' },
            { label: 'Stage 2 (18-25 mmHg)', clarifier: 'interstitial edema: Kerley B lines, peribronchial cuffing, indistinct pulmonary vessels' },
            { label: 'Stage 3 (>25 mmHg)', clarifier: 'alveolar edema: fluffy perihilar consolidation (bat-wing), pleural effusions' },
          ],
          findings: [
            'Pulmonary edema is the most common cause of bilateral perihilar consolidation and is typically symmetric and dependent. A classic cause of asymmetric (right upper lobe) pulmonary edema is acute mitral regurgitation from papillary muscle rupture in MI. Reexpansion pulmonary edema occurs after aggressive thoracentesis of a lung collapsed for >3 days.',
          ],
          pearl: 'Pulmonary edema stages: Stage 1 = cephalization. Stage 2 = Kerley B lines. Stage 3 = alveolar bat-wing pattern. Asymmetric right upper lobe edema = acute MR (papillary muscle rupture).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pulmonary-oedema',
          tags: ['pulmonary edema', 'XR', 'chest', 'CHF'],
        },
      },
      {
        id: 'chest-pleura-008',
        front: {
          question: 'What are the neurogenic tumors of the posterior mediastinum, and how do adults differ from children?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Adults', clarifier: 'peripheral nerve sheath tumors predominate: schwannoma (most common), neurofibroma, malignant peripheral nerve sheath tumor (MPNST)' },
            { label: 'Children', clarifier: 'sympathetic ganglionic tumors: neuroblastoma (malignant, young children), ganglioneuroblastoma (intermediate, older children), ganglioneuroma (benign, young adults)' },
          ],
          findings: [
            'Neurogenic tumors are the most common paravertebral masses, typically appearing as smooth round masses. Benign pressure erosion of adjacent ribs, vertebrae, and enlargement of neural foramina may occur without implying malignancy. "Dumbbell" extension through the neural foramen is more common with schwannomas/neurofibromas.',
          ],
          pearl: 'Adult paravertebral = schwannoma (most common peripheral nerve sheath). Child paravertebral = neuroblastoma (most common in young children). Dumbbell = foraminal extension.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/neurogenic-tumors-1',
          tags: ['neurogenic tumor', 'mediastinum', 'CT', 'chest', 'pediatric'],
        },
      },
      {
        id: 'chest-pleura-009',
        front: {
          question: 'What is a chylothorax and what are its common causes?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Chylothorax', value: 'A pleural effusion containing intestinal lymph (chyle).' },
          { label: 'Common causes', value: [
              'Iatrogenic thoracic duct injury (surgery, central line placement) – most common',
              'Neoplastic obstruction (lymphoma, #1 malignant cause)',
              'LAM',
            ] },
          ],
          findings: [
            'Chyle is triglyceride-rich and milky in appearance; on CT, chylothorax has low Hounsfield units similar to simple fluid. The thoracic duct originates at the cisterna chyli and drains into the left brachiocephalic/subclavian vein. Treatment includes dietary modification (medium-chain triglycerides) and thoracic duct ligation in refractory cases.',
          ],
          pearl: 'Chylothorax = iatrogenic #1, lymphoma = #1 malignant cause, LAM = cystic lung disease with chylous effusion. Thoracic duct drains to left subclavian/brachiocephalic vein.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/chylothorax',
          tags: ['chylothorax', 'pleura', 'CT', 'chest', 'LAM'],
        },
      },
      {
        id: 'chest-pleura-010',
        front: {
          question: 'How are diaphragmatic hernias classified by type, and what are the imaging clues for Morgagni versus Bochdalek hernias?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'Hiatal hernia', value: 'Through the esophageal hiatus; air/fluid level above the diaphragm.' },
          ],
          comparisonTable: {
          columns: ['Bochdalek', 'Morgagni'],
          rows: [
            { label: 'Location', values: ['Posterior', 'Anterior (paracardiac)'] },
            { label: 'Side', values: ['Most common on the left (liver buffers right)', 'Right-sided'] },
            { label: 'Clue', values: ['Congenital, presents in infancy', 'Omentum/bowel; anterior mediastinal mass with fat + bowel gas is diagnostic'] },
          ],
          },
          findings: [
            'Bochdalek hernias are congenital and typically present at birth with respiratory distress; small ones containing fat may be incidental in adults. Morgagni hernias are right-sided because the left foramen of Morgagni is typically obliterated by the pericardium. Traumatic diaphragmatic rupture is 3x more common on the left, occurs at the posterolateral dome, and the "collar sign" is diagnostic.',
          ],
          pearl: 'Bochdalek = posterior, left. Morgagni = anterior, right (paracardiac), contains fat+bowel. Traumatic rupture = left 3:1, collar sign. Hiatal hernia = air/fluid above diaphragm.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/morgagni-hernia',
          tags: ['hernia', 'diaphragm', 'CT', 'XR', 'chest'],
        },
      },
      {
        id: 'chest-pleura-011',
        front: {
          question: 'What is a vasculitis causing cavitary pulmonary nodules (GPA), and what is the clinical triad and imaging?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Granulomatosis with polyangiitis (GPA)', value: 'A small-vessel vasculitis (formerly Wegener\'s) that is c-ANCA positive.' },
          { label: 'Clinical triad', value: [
              'Sinusitis',
              'Lung disease',
              'Renal insufficiency',
            ] },
          { label: 'Lung CT imaging', value: 'Multiple randomly distributed nodules (± GGO halo in acute phase) that cavitate; subglottic tracheal stenosis is the most common airway finding. Lung involvement occurs in 95% of GPA.' },
          ],
          findings: [
            'GPA is a small-vessel vasculitis with granulomatous inflammation. The classic triad is present in <50% of patients. Microscopic polyangiitis is the most common cause of pulmonary-renal syndrome with alveolar hemorrhage, and is p-ANCA positive.',
          ],
          pearl: 'GPA (Wegener\'s) = c-ANCA + multiple cavitating nodules + subglottic stenosis. Microscopic polyangiitis = p-ANCA + alveolar hemorrhage + renal failure.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/granulomatosis-with-polyangiitis',
          tags: ['GPA', 'vasculitis', 'CT', 'chest'],
        },
      },
    ],
  },
  {
    id: 'chest-lines-devices',
    label: 'Lines, Devices & Trauma',
    cards: [
      {
        id: 'chest-lines-001',
        front: {
          question: 'What is the correct positioning of an endotracheal tube (ETT), and what is the most common malposition?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Correct ETT positioning', value: 'Tip should be 4-6 cm above the carina (approximately halfway between the clavicles and carina) in neutral neck position. Tip moves down with chin flexion, up with chin extension ("hose goes where the nose goes").' },
          { label: 'Most common malposition', value: 'Right mainstem bronchus intubation (more vertical angle) → left lung collapse.' },
          ],
          findings: [
            'Right mainstem intubation is an emergent finding requiring immediate correction. A tip too high risks inadvertent extubation. In ARDS patients with low pulmonary compliance, the tip is intentionally positioned slightly lower (closer to the carina) to reduce barotrauma risk. The carina typically overlies T5-T6.',
          ],
          pearl: 'ETT: 4-6 cm above carina, neutral neck. Right mainstem intubation (#1 malposition) = emergent → left lung collapse. "Hose goes where the nose goes."',
          radiopaediaUrl: 'https://radiopaedia.org/articles/evaluation-of-endotracheal-tube-position',
          tags: ['ETT', 'lines', 'devices', 'XR', 'chest'],
        },
      },
      {
        id: 'chest-lines-002',
        front: {
          question: 'Where should the tip of a central venous catheter (CVC) and PICC be positioned, and what is the most common PICC malposition?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'CVC/PICC tip position', value: 'Lower SVC or cavoatrial junction.' },
          { label: 'Most common PICC malposition', value: 'Azygous vein (~1% of bedside PICCs); seen on frontal CXR as the catheter coursing medially at the SVC-brachiocephalic junction, then on lateral curving anteriorly then posteriorly into the azygous vein. Requires repositioning due to risk of venous perforation and thrombosis.' },
          ],
          findings: [
            'A PICC tip in the azygous vein is a subtle malposition that can be missed. On the frontal view it appears to take an unexpected medial turn. On the lateral view it curves anteriorly then posteriorly (unusual). A dialysis catheter tip should instead be positioned in the right atrium. A right-sided course along the left cardiac border should raise suspicion for a persistent left SVC (draining to coronary sinus) or arterial malposition.',
          ],
          pearl: 'CVC/PICC tip = lower SVC or cavoatrial junction (dialysis catheter = RA instead). Azygous malposition (~1% PICCs) = repositioning required. Lateral view shows anterior-then-posterior hook.',
          tags: ['CVC', 'PICC', 'lines', 'XR', 'chest'],
        },
      },
      {
        id: 'chest-lines-003',
        front: {
          question: 'What is the correct position for a Swan-Ganz pulmonary artery catheter and what complication occurs if it is too distal?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Correct Swan-Ganz position', value: 'Tip should be in the main, right, or left pulmonary artery (no further than the proximal interlobar PA).' },
          { label: 'Complication if too distal', value: 'If the tip is distal to the proximal interlobar PA, there is risk of pulmonary artery rupture or pseudoaneurysm. Other complications: intracardiac knot, arrhythmia.' },
          ],
          findings: [
            'A Swan-Ganz (pulmonary artery) catheter measures pulmonary capillary wedge pressure (an indirect measure of left atrial pressure). Its course passes through the SVC, RA, tricuspid valve, RV, pulmonic valve, and into the PA. It should not be wedged in a distal PA, as this causes ischemia and risk of rupture, which can be life-threatening.',
          ],
          pearl: 'Swan-Ganz: tip in main/right/left PA. Distal to proximal interlobar PA = rupture/pseudoaneurysm risk. Route: SVC → RA → RV → PA.',
          tags: ['Swan-Ganz', 'lines', 'XR', 'chest', 'devices'],
        },
      },
      {
        id: 'chest-lines-004',
        front: {
          question: 'What is the Macklin effect, and when should it be suspected?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Macklin effect', value: 'Alveolar rupture from blunt thoracic trauma, with air dissecting along bronchovascular sheaths into the mediastinum (pneumomediastinum), without pneumothorax necessarily.' },
          { label: 'When to suspect it', value: 'It is the most common cause of pneumomediastinum in blunt trauma patients.' },
          ],
          findings: [
            'In the Macklin effect, barotrauma or blunt trauma causes alveolar rupture; the air follows the path of least resistance along bronchovascular sheaths into the mediastinum. Tracheal injury from trauma typically occurs within 2 cm of the carina; injury near the carina produces pneumomediastinum, while more peripheral injury produces pneumothorax.',
          ],
          pearl: 'Macklin effect = pneumomediastinum from alveolar rupture → air tracks along bronchovascular sheaths. Most common cause of pneumomediastinum in blunt chest trauma.',
          tags: ['trauma', 'pneumomediastinum', 'CT', 'chest'],
        },
      },
      {
        id: 'chest-lines-005',
        front: {
          question: 'What is the correct position for an intra-aortic balloon pump (IABP) and what complications arise from malpositioning?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Correct IABP position', value: 'Balloon tip in the proximal descending aorta, just distal to the origin of the left subclavian artery (just above the splanchnic vessels).' },
          { label: 'Complications from malpositioning', value: 'If too high, the balloon can obstruct the left subclavian artery.' },
          ],
          findings: [
            'The IABP inflates in diastole to augment coronary perfusion pressure (and myocardial perfusion) and deflates in systole to reduce LV afterload. It is used in cardiogenic shock and high-risk PCI. The balloon appears as a radiopaque sausage-shaped structure in the descending aorta; on CXR the tip should project at the level of the aortic knob (left subclavian artery takeoff).',
          ],
          pearl: 'IABP: just below left subclavian artery. Too high = left subclavian obstruction. Inflates in diastole (coronary perfusion), deflates in systole (↓afterload).',
          tags: ['IABP', 'devices', 'XR', 'chest', 'vascular'],
        },
      },
      {
        id: 'chest-lines-006',
        front: {
          question: 'What is the most common site of traumatic aortic injury, and what are the key CT signs?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common site of traumatic aortic injury', value: 'The aortic isthmus (junction of the aortic arch and descending aorta, at the ligamentum arteriosum), accounting for ~90% of cases.' },
          { label: 'Key CT signs', value: [
              'Intimal flap',
              'Pseudoaneurysm',
              'Periaortic hematoma',
              'Mediastinal hematoma',
            ] },
          ],
          findings: [
            'The aortic isthmus is the point of relative fixation between the mobile arch and the fixed descending aorta; deceleration forces cause shearing there. The second most common site is the aortic root (most fatal, rarely survive to imaging), and the third is at the diaphragm. An important mimic is the ductus bump (a normal variant); distinguish it by the presence of mediastinal hematoma and other trauma signs. Multidetector CTA is the standard diagnostic tool.',
          ],
          pearl: 'Traumatic aortic injury: isthmus (ligamentum arteriosum) = 90%. Ductus bump = normal variant mimic; look for mediastinal hematoma to distinguish. CTA is standard.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/traumatic-aortic-injury',
          tags: ['trauma', 'aorta', 'CT', 'chest', 'vascular'],
        },
      },
    ],
  },
  {
    id: 'chest-radiation-iatrogenic',
    label: 'Radiation & Iatrogenic Lung Disease',
    cards: [
      {
        id: 'chest-rad-001',
        front: {
          question: 'What are the two phases of radiation lung injury and their typical timing and imaging features?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Radiation pneumonitis (early)', clarifier: 'occurs within 1 month, most severe at 3-4 months post-RT; GGO or consolidation within/around the radiation port, non-anatomic linear margins that may cross fissures' },
            { label: 'Radiation fibrosis (late)', clarifier: 'apparent at 6-12 months; traction bronchiectasis and volume loss within the radiation port (extends outside port in ~20%)' },
          ],
          findings: [
            'The non-anatomic (straight, geometric) borders of radiation-related changes, not conforming to lobar boundaries and often crossing fissures, are the key radiologic clue identifying radiation as the cause. Recurrence of tumor should be suspected if a round opacity is growing within the radiation bed, as radiation scars are typically not round.',
          ],
          pearl: 'Radiation pneumonitis = 1-4 months, GGO with non-anatomic borders. Radiation fibrosis = 6-12 months, traction bronchiectasis. Round growing mass in radiation bed = suspect recurrence.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/radiation-pneumonitis',
          tags: ['radiation', 'iatrogenic', 'CT', 'chest', 'ILD'],
        },
      },
      {
        id: 'chest-rad-002',
        front: {
          question: 'What are the main patterns of drug-induced lung disease, and which drug class is most commonly implicated?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Main patterns of drug-induced lung disease', value: [
              'Pulmonary edema (increased capillary permeability)',
              'ARDS',
              'Organizing pneumonia',
              'Eosinophilic pneumonia',
              'Bronchiolitis obliterans',
              'Pulmonary hemorrhage',
              'NSIP',
              'UIP',
            ] },
          { label: 'Most commonly implicated drug class', value: 'Cytotoxic chemotherapy agents (e.g., bleomycin, methotrexate, amiodarone, nitrofurantoin).' },
          ],
          findings: [
            'Pulmonary drug toxicity is diagnosed by exclusion; there must be no other explanation. Amiodarone toxicity classically produces an NSIP or OP pattern but is notable for producing high-density pulmonary infiltrates on CT (from iodine content). Bleomycin causes a basilar NSIP-like or UIP-like pattern. The lung responds to drugs with a finite repertoire of injury patterns.',
          ],
          pearl: 'Drug toxicity: any ILD pattern possible. Amiodarone = high-density infiltrates (iodine). Bleomycin = NSIP/UIP-like. Diagnosis by exclusion; always consider drug history in ILD workup.',
          tags: ['drug toxicity', 'ILD', 'CT', 'chest', 'iatrogenic'],
        },
      },
    ],
  },
]