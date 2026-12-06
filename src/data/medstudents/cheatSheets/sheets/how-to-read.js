// DRAFT CONTENT — pending clinical accuracy review before publishing.
//
// Deliberately text-only, systematic-approach explanations — no anatomic
// diagrams. A faithfully-labeled anatomic image needs a real medical
// illustrator or licensed reference image to be trustworthy; a generated
// schematic risks looking plausible while being subtly wrong in exactly the
// way a student can't yet catch. A written search pattern carries no such
// risk, so that's what this page is.
//
// Shape is intentionally richer than a CheatSheet (see ../index.js) — this
// page gets its own pill-tab switcher (one modality at a time, like Cheat
// Sheets) with a real explanatory paragraph and a reasoned step list per
// modality, not just short bullet fragments.

/**
 * @typedef {Object} HowToReadStep
 * @property {string} title              Short step name (2-5 words)
 * @property {string|Array<string|{text: string, items: string[]}>} detail     Prefer a short array of checklist-style bullet fragments; a plain string is fine for a step that reads better as one or two sentences. An array item can be {text, items} to group a run of examples under one sub-heading bullet (rendered as a nested sub-list) instead of listing them all flat, so a step with many parallel examples (line/tube types, calcification locations) doesn't read as one long wall of top-level bullets.
 *
 * @typedef {Object} HowToReadModality
 * @property {string} id
 * @property {string} label
 * @property {string} icon
 * @property {string} [mnemonic]   Optional short mnemonic shown next to the label, e.g. "ABCDE"
 * @property {string} intro        One to two sentences framing the overall approach before the step list.
 * @property {HowToReadStep[]} steps
 * @property {string[]} [pearls]       0-2 short high-yield closing pearls.
 * @property {string[]} [blindSpots]   Areas on this study that are commonly missed and worth a deliberate second look, rendered in a "Blind spots" section at the bottom of the tab. Short phrases, not full sentences.
 * @property {{title?: string, columns: string[], rows: string[][]}[]} [tables]   Optional tables rendered after the intro, before the steps. Use for things a grid explains better than prose, e.g. a mnemonic broken down word-by-word, or a side-by-side comparison (appearance, location) of a few related findings.
 */

export const howToReadSheet = {
  id: 'how-to-read',
  title: 'How to Read a Study',
  icon: 'search',
  dek: 'A systematic search pattern for each study type: the order to look, and why that order exists.',
  /** @type {HowToReadModality[]} */
  modalities: [
    {
      id: 'cxr',
      label: 'Chest X-ray',
      icon: 'lungs',
      intro: 'Every chest X-ray gets read in the same order, every time. The order itself isn\'t sacred, but a fixed routine is what keeps a subtle finding from getting missed while your attention is on the obvious one. People describe this a few different ways: ABCDE, "outside-in," or "inside-out," but they all cover the same ground. This is the inside-out version: settle the patient details and priors, clear the lines and tubes out of the way first, then work outward from the central structures.',
      steps: [
        { title: 'Patient and priors', detail: [
          'Confirm the name on the film matches your patient',
          'Note age and sex: both shift the differential before you\'ve looked at a single structure',
          'Pull up the most recent prior, if one exists',
          'Comparison to a prior is one of the most reliable ways to separate a true abnormality from a stable, long-standing finding',
        ] },
        { title: 'Lines and tubes', detail: [
          'Done first, before the systematic review below',
          'Trace the contour of the film for anything entering from the edge, and follow each line individually to where it ends',
          'Looking at several lines and tubes all at once is what makes them overwhelming',
          { text: 'Common examples', items: [
            'NG or orogastric tube',
            'Chest tube',
            'Central line (PICC, IJ): also confirm the tip is in a reasonable position',
            'Pacemaker or ICD leads',
            'Sternotomy wires',
          ] },
          'Not an exhaustive list. It\'s fine not to recognize one on sight: trace it, check the history for a recent procedure, or check the LDA (lines, drains, airways) section of the chart',
        ] },
        { title: 'Central structures', detail: [
          'Central airway and trachea position',
          'Mediastinal contours and width',
          'Heart size',
          'Outside-in covers the same ground, just finishing here instead of starting here',
        ] },
        { title: 'Lungs and parenchyma', detail: [
          'Scan for any airspace opacity, a deliberately general term',
          'Covers what CT would split into "mass," "consolidation," or "nodule," a distinction chest X-ray can\'t reliably make',
        ] },
        { title: 'Pleura', detail: [
          'Look for pneumothorax and pleural effusion',
          'Confirm upright vs. supine first',
          'Positioning determines where free air or fluid will actually collect, and whether you\'d expect to see it on this view',
        ] },
        { title: 'Upper abdomen', detail: [
          'Check the visualized gastric bubble',
          'Look under the diaphragm for free air',
          'Subdiaphragmatic free air is only a reliable sign on an upright film',
          'Confirm positioning before calling it absent',
        ] },
        { title: 'Bones and soft tissue', detail: [
          { text: 'Bones', items: [
            'Ribs anteriorly and posteriorly',
            'Vertebral bodies for compression fractures',
            'Any other bone in the field',
          ] },
          'Final pass over the soft tissues. Easy to skip once you\'re anchored on the lung findings',
        ] },
      ],
      pearls: [
        'Inside-out and outside-in are the same checklist run in opposite directions. Pick one and stay consistent so nothing gets skipped.',
      ],
      blindSpots: ['Apices', 'Retrocardiac region', 'Below the diaphragm', 'Costophrenic angles'],
    },
    {
      id: 'axr',
      label: 'Abdominal X-ray',
      icon: 'xray',
      intro: 'An abdominal X-ray is primarily a bowel-gas-pattern study. It is not the right test for most "abdominal pain," and it is a poor tool for detecting free air compared to an erect chest X-ray.',
      steps: [
        { title: 'Patient and priors', detail: [
          'Confirm the name on the film matches your patient',
          'Pull up the most recent prior, if one exists',
          'A changed bowel gas pattern is often more informative than a single snapshot',
        ] },
        { title: 'Lines and tubes', detail: [
          'Done first, before the systematic review below',
          { text: 'Common examples', items: [
            'NG or orogastric tube',
            'G tube',
            'Nephrostomy or nephroureterostomy tube',
            'Surgical drains',
            'Foley catheter',
          ] },
          'Not an exhaustive list. It\'s fine not to recognize one on sight: trace it, check the history for a recent procedure, or check the LDA (lines, drains, airways) section of the chart',
        ] },
        { title: 'Bowel gas pattern', detail: [
          { text: 'Trace the bowel gas pattern', items: [
            'Esophagus down to the stomach',
            'Small bowel, which sits more centrally',
            'Large bowel and rectum',
          ] },
          'Look for dilated loops and air-fluid levels, the classic picture of obstruction',
          'The 3/6/9 rule is a loose guide, not a strict cutoff: roughly 3 cm small bowel, 6 cm large bowel, 9 cm cecum',
          'If obstruction is present, try to localize a transition point, though it may not be visible on x-ray and can need CT',
        ] },
        { title: 'Signs of ischemia', detail: [
          'Pneumatosis intestinalis',
          'Portal venous gas',
          'Pneumobilia looks similar but sits more centrally near the porta hepatis and usually reflects something else entirely, like a prior ERCP or a biliary-enteric fistula, not ischemia',
        ] },
        { title: 'Free air', detail: [
          'Confirm upright vs. supine first',
          'Subdiaphragmatic free air is easiest to see on an upright film',
          'On a supine film, look for the Rigler sign or the falciform ligament sign instead',
        ] },
        { title: 'Calcifications', detail: [
          'Often subtle: may need to window hard to see them',
          { text: 'Common locations', items: [
            'Renal stones, overlying the renal tract',
            'Gallstones, right upper quadrant, often faint',
            'Appendicolith, right lower quadrant',
            'Vascular calcification along the aorta or pelvic vessels',
          ] },
        ] },
        { title: 'Bones and soft tissue', detail: [
          'Spine and pelvis for fracture or lesion',
          { text: 'Soft tissue', items: [
            'Psoas shadow symmetry',
            'Organomegaly',
            'Inguinal and femoral hernial orifices, for bowel loops that shouldn\'t be there',
          ] },
        ] },
        { title: 'Lung bases', detail: [
          'Costophrenic angles and visible lung bases',
          'Pleural effusion',
          'Easy to skip once your attention is anchored on the abdomen',
        ] },
      ],
      pearls: [
        'AXR under-detects free air. An erect chest X-ray is the more sensitive test when perforation is genuinely suspected.',
      ],
      blindSpots: ['Lung bases and costophrenic angles', 'Hernial orifices (inguinal, femoral)'],
    },
    {
      id: 'ct-head',
      label: 'CT Head',
      icon: 'brain',
      intro: 'Every head CT is worked through in the same order every time, specifically so a subtle finding doesn\'t get missed while your attention is on something more obvious. A fast first pass catches anything big, then a systematic review covers blood, cisterns, ventricles, gray-white differentiation, coronal and sagittal reformats, and bone and soft tissue last.',
      tables: [
        {
          title: 'Mnemonic: Blood Can Be Very Bad',
          columns: ['Word', 'Check for'],
          rows: [
            ['Blood', 'Subarachnoid, intra-axial, and extra-axial hemorrhage'],
            ['Can (Cisterns)', 'Basal cistern effacement, an early sign of mass effect before frank herniation'],
            ['Be (Brain)', 'Gray-white differentiation on the stroke window, and mass effect or sulcal effacement'],
            ['Very (Ventricles)', 'Size and symmetry, intraventricular blood in the dependent spaces'],
            ['Bad (Bone)', 'Fracture and pneumocephalus'],
          ],
        },
      ],
      steps: [
        { title: 'First pass', detail: [
          'Brain window, quick scroll through the whole head',
          'Looking only for anything obviously big: massive hemorrhage, midline shift, infarct',
          'A fast triage pass before the detailed systematic review below',
        ] },
        { title: 'Axial: blood, cisterns, midline', detail: [
          'Brain window, quadrant by quadrant: anterior left, anterior right, posterior left, posterior right',
          'Scroll down through one quadrant fully before switching, then back up through the next, so nothing gets double-checked or skipped',
          { text: 'Blood', items: [
            'Subarachnoid',
            'Intra-axial',
            'Extra-axial',
          ] },
          'Midline shift: displacement from true midline',
          'Basal cisterns for effacement, an early sign of mass effect that shows up before frank herniation',
        ] },
        { title: 'Axial: ventricles', detail: [
          'Size and symmetry: dilation suggests hydrocephalus, effacement suggests mass effect or diffuse edema',
          'Intraventricular blood pools in the dependent spaces: trigone, occipital horns',
          'Trace lateral ventricles, foramen of Monro, third ventricle, fourth ventricle, down to the foramen magnum',
        ] },
        { title: 'Stroke window', detail: [
          'Switch to a narrow gray-white window',
          'Zoom out so you can see both hemispheres at once',
          'Compare left to right for loss of gray-white differentiation, one of the earliest CT signs of ischemic stroke and often genuinely subtle',
          'Check the vessels for a hyperdense vessel sign, a clue to clot',
        ] },
        { title: 'Coronal', detail: [
          'Split down the midline: one side front-to-back, then the other back-to-front',
          'Blood',
          'Mass effect: sulcal effacement or anything pushing on the brain',
          'Uncal herniation: coronal is the view that shows it best',
        ] },
        { title: 'Sagittal', detail: [
          'Front-to-back scan',
          'Midline structures: corpus callosum, pituitary gland and fossa, cerebellar tonsils',
          'Tonsillar herniation',
        ] },
        { title: 'Bone and soft tissue window', detail: [
          'Orbits, mastoid air cells, and sinuses: should be clear',
          'Soft tissues quadrant by quadrant, top-to-bottom then bottom-to-top, for a hematoma that can hint at the site of trauma or point toward an intracranial finding',
          'Bone itself for fracture and pneumocephalus',
        ] },
      ],
      pearls: [
        'Compare left to right at every single step. Symmetry is a faster screening tool on a head CT than isolated pattern recognition.',
        'Known history, like unilateral weakness, tells you where to look first, but finish the full systematic review anyway rather than stopping once you\'ve found something there.',
      ],
      blindSpots: ['Tentorium', 'Pituitary gland', 'Orbits', 'Retropharyngeal space', 'Foramen magnum', 'Sinuses', 'Mastoid air cells'],
    },
    {
      id: 'ct-chest',
      label: 'CT Chest',
      icon: 'lungs',
      intro: 'A CT chest comes in a few main flavors. The reading approach is largely the same across them, except a CTPE adds a dedicated pulmonary artery assessment up front. Axial is the workhorse for all of them, but always cross-check coronal and sagittal, especially for anything abnormal or for telling a real finding apart from motion artifact.',
      tables: [
        {
          title: 'Types of CT chest',
          columns: ['Study type', 'Contrast timing', 'What it\'s optimized for'],
          rows: [
            ['CTPE', 'Scanned quickly after contrast, timed for peak pulmonary arterial opacification', 'Spotting a pulmonary embolus: a dark filling defect against a bright, well-opacified artery'],
            ['Regular CT chest', 'Slightly longer delay after contrast', 'General chest pathology: mediastinum, lungs, pleura'],
            ['CTA (aortic protocol)', 'A non-contrast phase plus a CTA phase timed for peak thoracic aortic opacification', 'Detecting aortic dissection (an intimal flap) or aneurysm'],
            ['ILD protocol (HRCT)', 'Thin slices, often with inspiratory and expiratory phases', 'Characterizing interstitial lung disease. Specialized, unlikely to come up for a medical student'],
          ],
        },
      ],
      steps: [
        { title: 'Pulmonary arteries', detail: [
          'Always worth a deliberate look, even on a regular (non-CTPE) chest CT: an incidental PE can still turn up, just with lower sensitivity than a dedicated study',
          'Check image quality first: motion artifact degrades how well a clot can be evaluated',
          'On a CTPE specifically, confirm the arteries are well opacified before relying on the study for PE',
          'Main pulmonary trunk: a widely used cutoff for dilation is over 2.9 cm',
          'Follow the trunk to the main right and left pulmonary arteries, then out along each branch, looking for a dark filling defect against the bright, contrast-filled vessel',
          { text: 'Right heart strain', items: [
            'Dilated pulmonary trunk',
            'Bowing of the interventricular septum',
            'Right ventricle larger than the left ventricle',
          ] },
          'Pericardial effusion: worth a dedicated look here too, since it changes how an acute PE is managed',
        ] },
        { title: 'Mediastinum', detail: [
          'Soft tissue window, scanning top to bottom',
          { text: 'Anterior, middle, and posterior mediastinum', items: [
            'Lymph nodes',
            'Hematoma',
            'Mass',
          ] },
          'Aorta: aneurysm, intramural hematoma, any dissection flap. The primary focus and the first thing checked on a CTA (aortic protocol), but worth a look on every chest CT',
          'Heart: cardiomegaly, pericardial effusion, pneumomediastinum',
          'Esophagus, followed all the way down, for a posterior mediastinal mass',
          'Central airway and trachea: should be patent. If an endotracheal tube is present, check its position',
        ] },
        { title: 'Lung window', detail: [
          'Split each lung into anterior, middle, and posterior thirds, and scroll through one section fully before moving to the next',
          'Pulmonary masses or nodules',
          'Atelectasis',
          'Bronchiectasis, bronchial wall thickening',
          { text: 'Opacities', items: [
            'Consolidation: airspace filled in solid, usually obscuring the vessels running through it',
            'Ground-glass opacity: hazy increased density that still lets you see the vessels underneath',
          ] },
          'Cysts, emphysema, air trapping',
        ] },
        { title: 'Pleura', detail: [
          'Pneumothorax is easiest to see in the lung window: higher contrast makes free air look very dark',
          'Pleural effusion is easier to see in the soft tissue window instead',
        ] },
        { title: 'Upper abdomen', detail: [
          'Soft tissue window',
          'Follow the esophagus down into the stomach',
          'Scan whatever upper abdomen is included on the lowest cuts',
        ] },
        { title: 'Soft tissue and chest wall', detail: [
          'Quadrant by quadrant: anterior left, anterior right, posterior left, posterior right',
          'Soft tissue abnormalities',
          'Inferior neck',
        ] },
        { title: 'Bone window', detail: [
          'Follow each rib individually for fracture',
          'Spine: sagittal is the preferred view, but also check it on axial',
        ] },
      ],
      pearls: [
        'Axial is the workhorse, but always cross-check coronal and sagittal, especially for anything that looks abnormal or could be motion artifact.',
        'Motion artifact in the lungs is common. Many patients can\'t hold their breath long enough, so use all three planes to tell a real finding apart from an artifact before committing to it.',
      ],
      blindSpots: ['Lung apices', 'Costophrenic recesses', 'Axillae', 'Thyroid and lower neck'],
    },
    {
      id: 'ct-abdo-pelvis',
      label: 'CT Abdomen & Pelvis',
      icon: 'stomach',
      intro: 'CT abdomen and pelvis covers more ground than any other study here, so the organ-by-organ order matters even more. A quick first pass catches anything massive and flags fluid or fat stranding worth a closer look, then the systematic review works through the solid organs, bowel, vasculature, peritoneal spaces, pelvis, and bone in turn.',
      tables: [
        {
          title: 'The three base phases',
          columns: ['Phase', 'Used for'],
          rows: [
            ['Portal venous', 'The default phase for most studies: general organ evaluation across the liver, spleen, pancreas, kidneys, bowel'],
            ['Non-contrast', 'E.g. a renal colic (stone) protocol, where contrast would obscure a stone'],
            ['Arterial', 'Vascular pathology: aneurysm, dissection, active extravasation'],
          ],
        },
        {
          title: 'Protocols: combinations of those phases',
          columns: ['Protocol', 'Phases used'],
          rows: [
            ['Bowel ischemia', 'Arterial plus portal venous'],
            ['Active bleed', 'Non-contrast, arterial, and a delayed phase, to track contrast extravasation over time'],
            ['Organ-specific (pancreatic, liver protocols)', 'Add further specialized phases of their own. More advanced than you\'ll need as a medical student'],
          ],
        },
      ],
      steps: [
        { title: 'First pass', detail: [
          'Quick scroll through the whole abdomen and pelvis',
          'Looking for anything massive',
          'Also note any fluid or fat stranding: both are a clue that something pathological may be happening nearby, worth a closer look later',
        ] },
        { title: 'Liver', detail: [
          'Split into thirds or quarters, and scroll through one section fully before moving to the next',
          'Window hard to make the liver bright: on a portal venous phase, a lesion is usually darker than normal liver, so it stands out more against a brighter background',
          'Portal venous gas and pneumobilia both look like branching dark structures within the liver and bile ducts',
        ] },
        { title: 'Gallbladder and biliary tree', detail: [
          'Follow the CBD all the way down',
          'Axial is the workhorse, but the CBD can sometimes be seen better on coronal',
        ] },
        { title: 'Spleen and pancreas', detail: [
          'Spleen: dangerous pathology here is rare, but always worth a look, especially in the context of trauma. It\'s a well-vascularized organ, so an injury can cause severe bleeding',
          'Pancreas: note the main pancreatic duct if it\'s visible',
        ] },
        { title: 'Adrenals and kidneys', detail: [
          'Adrenals: the small triangular or Y-shaped structures sitting above each kidney. Easy to miss, so check for them every time, on purpose, until your eyes get used to finding them',
          'Kidneys: hydronephrosis',
          'Follow the ureters all the way down to the bladder, every time, for stones',
        ] },
        { title: 'Bowel', detail: [
          { text: 'Trace the bowel', items: [
            'Esophagus to stomach to duodenum',
            'Small bowel: a full run isn\'t always necessary depending on the indication. Otherwise split the abdomen into right, middle, and left thirds and scroll through each',
            'Large bowel, followed from the rectum all the way to the cecum and terminal ileum',
          ] },
          'Always find the appendix on every study. Good habit to build now',
          'Caliber, dilation, wall thickening, enhancement pattern',
          'Pneumatosis intestinalis',
        ] },
        { title: 'Vasculature', detail: [
          'Abdominal aorta: caliber, dissection',
          'Visceral branches: celiac artery, SMA, IMA',
          'Renal arteries and their branches',
          'Iliac and femoral arteries',
          'Femoral veins, for DVT',
          'Follow the veins up to the IVC, all the way to the heart',
        ] },
        { title: 'Peritoneal spaces and mesentery', detail: [
          { text: 'Peritoneal spaces', items: [
            'Morrison\'s pouch',
            'Paracolic gutters',
            'Pelvic recess (pouch of Douglas)',
          ] },
          'Fluid, blood, or free air',
          { text: 'Mesentery', items: [
            'Split the abdomen into right, middle, and left compartments, and scroll through each',
            'Mesenteric nodularity or masses',
            'Mesenteric stranding',
          ] },
        ] },
        { title: 'Pelvis', detail: [
          'Uterus: often better seen on sagittal',
          'Bladder',
          'Reproductive organs',
          'Lymph nodes: they tend to sit adjacent to vessels, so following the vessels should reveal any enlarged ones nearby',
        ] },
        { title: 'Soft tissue and bones', detail: [
          'Soft tissue, quadrant by quadrant: muscles',
          'Spine, best seen on sagittal in the bone window',
          'Visible ribs and inferior chest in the lung window',
        ] },
      ],
      pearls: [
        'Fluid or fat stranding on the first pass is a clue, not a diagnosis. Let it tell you where to look more carefully instead of stopping there.',
        'The lung window trick works anywhere, not just the chest. Switching to it makes air, like free air, pneumatosis intestinalis, portal venous gas, or pneumobilia, stand out more clearly as very dark against the surrounding tissue.',
      ],
      blindSpots: ['Gastroesophageal junction', 'Splenic flexure', 'Hernial orifices (inguinal, femoral, umbilical)', 'Appendix', 'Adnexa/ovaries'],
    },
    {
      id: 'msk',
      label: 'MSK X-ray',
      icon: 'bone',
      mnemonic: 'ABCS',
      intro: 'MSK films use their own mnemonic, Alignment, Bone density and cortex, Cartilage, Soft tissue, and genuinely need at least two orthogonal views to be read safely. A fracture or dislocation can hide entirely on a single projection.',
      tables: [
        {
          title: 'A few classic signs',
          columns: ['Sign', 'What it means'],
          rows: [
            ['Elbow fat pad sign (sail sign)', 'A posterior fat pad is always abnormal. An elevated anterior fat pad suggests a joint effusion, often from an occult fracture'],
            ['Terry Thomas sign', 'Widened scapholunate space, suggesting scapholunate ligament injury'],
            ['Hill-Sachs / Bankart lesion', 'A bony impaction or fragment seen after an anterior shoulder dislocation'],
          ],
        },
      ],
      steps: [
        { title: 'Technique', detail: [
          'At least two orthogonal views, since a fracture or dislocation can hide entirely on a single projection',
          'For a long bone, include the joint above and below, to catch a second fracture or dislocation outside the initial field of view',
          'Compare with the other side when something looks subtle: normal variants are extremely common in MSK imaging',
        ] },
        { title: 'Alignment', detail: [
          'Joint congruency first: a subtle dislocation or subluxation is often more clinically urgent than a fracture line elsewhere on the same film',
          'Trace each bone\'s expected alignment relative to its neighbors before looking for a fracture specifically',
        ] },
        { title: 'Bone density and cortex', detail: [
          'Trace the cortical outline all the way around, looking for a break',
          'A density change (lucent or sclerotic) without a clear traumatic mechanism points toward an underlying lesion rather than acute injury',
        ] },
        { title: 'If there\'s a fracture, describe it', detail: [
          { text: 'Standard descriptors', items: [
            'Location: which bone, which part (e.g. diaphysis, metaphysis, epiphysis)',
            'Displacement and angulation',
            'Comminution',
            'Intra-articular extension',
          ] },
          'Naming a fracture isn\'t enough on its own. These details are what actually change management',
        ] },
        { title: 'Cartilage', detail: [
          'Joint space narrowing is the basic radiographic sign of osteoarthritis',
          'Note specifically which compartment is affected (e.g. medial vs. lateral at the knee)',
        ] },
        { title: 'Soft tissue', detail: [
          'Swelling',
          'Joint effusion, like the elbow fat pad sign',
          'Radiopaque foreign body',
        ] },
      ],
      pearls: [
        'Compare with the other side when a finding is subtle. Normal variants are extremely common in MSK imaging, and a side-by-side comparison resolves most of them.',
        'No fracture seen doesn\'t rule one out. If the exam or a soft-tissue sign still suggests one, like an elbow fat pad with no visible fracture line, say so and recommend follow-up imaging rather than closing the case there.',
      ],
      blindSpots: ['Scaphoid (occult fracture)', 'Fifth metatarsal base (Jones fracture)', 'Elbow (occult fracture signaled only by a fat pad)', 'Hip (subtle impacted fracture)'],
    },
    {
      id: 'spine',
      label: 'Spine Imaging',
      icon: 'bone',
      intro: 'Spine X-ray and CT share the same first move: check alignment before anything else, since an unstable alignment finding changes management immediately, before any other detail matters.',
      tables: [
        {
          title: 'Alignment lines (lateral view)',
          columns: ['Line', 'What it should look like'],
          rows: [
            ['Anterior vertebral body line', 'A smooth, unbroken curve along the front of the vertebral bodies'],
            ['Posterior vertebral body line', 'A smooth, unbroken curve along the back of the vertebral bodies. The most important one for canal compromise'],
            ['Spinolaminar line', 'A smooth, unbroken curve connecting the base of each spinous process'],
          ],
        },
        {
          title: 'Three-column stability (Denis)',
          columns: ['Column', 'Contains'],
          rows: [
            ['Anterior', 'Anterior longitudinal ligament, anterior two-thirds of the vertebral body and disc'],
            ['Middle', 'Posterior third of the vertebral body and disc, posterior longitudinal ligament'],
            ['Posterior', 'Pedicles, facets, lamina, spinous process, posterior ligamentous complex'],
          ],
        },
      ],
      steps: [
        { title: 'Alignment', detail: [
          'Anterior vertebral body line, posterior vertebral body line, and spinolaminar line: each should trace a smooth, unbroken curve across every level',
          'A step-off at any one of them suggests fracture or subluxation',
        ] },
        { title: 'Levels', detail: [
          'Count vertebral levels explicitly, and state your reference point',
          'Miscounting is one of the most common, and most consequential, errors in spine reporting',
        ] },
        { title: 'Bone', detail: [
          'Vertebral body height loss',
          'A fracture line',
          'A destructive lesion',
        ] },
        { title: 'Discs and canal', detail: [
          'Disc space height and degenerative change, noted but not over-called at every single level',
          'On CT or MRI, separate the vertebral (bone) level from the nerve-root level explicitly. They frequently don\'t match',
        ] },
        { title: 'Stability: think in three columns', detail: [
          'A useful framework for whether a spine injury is stable or unstable',
          'Two or more columns disrupted generally means an unstable injury',
        ] },
        { title: 'Soft tissue', detail: [
          'Prevertebral soft tissue swelling on a cervical spine film',
        ] },
      ],
      pearls: [
        'Prevertebral soft-tissue swelling on a cervical spine film is a red flag for an unstable injury until proven otherwise, even when the bones look normal.',
        'If the cervicothoracic junction isn\'t clearly seen past the shoulders, it hasn\'t been cleared. Get a swimmer\'s view or CT rather than assuming it\'s fine.',
      ],
      blindSpots: ['Craniocervical junction (C1 to C2)', 'Cervicothoracic junction (C7 to T1, often obscured by the shoulders)', 'Posterior elements, better seen on CT', 'Thoracolumbar junction'],
    },
  ],
}
