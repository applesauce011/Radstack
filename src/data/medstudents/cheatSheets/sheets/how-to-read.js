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
 * @property {string} title    Short step name (2-5 words)
 * @property {string} detail   One to two sentences explaining what to look for and why it matters — not just what the step is called.
 *
 * @typedef {Object} HowToReadModality
 * @property {string} id
 * @property {string} label
 * @property {string} icon
 * @property {string} [mnemonic]   Optional short mnemonic shown next to the label, e.g. "ABCDE"
 * @property {string} intro        One to two sentences framing the overall approach before the step list.
 * @property {HowToReadStep[]} steps
 * @property {string[]} [pearls]   0-2 short high-yield closing pearls.
 */

export const howToReadSheet = {
  id: 'how-to-read',
  title: 'How to Read a Study',
  icon: '🔍',
  dek: 'A systematic search pattern for each study type: the order to look, and why that order exists.',
  /** @type {HowToReadModality[]} */
  modalities: [
    {
      id: 'cxr',
      label: 'Chest X-ray',
      icon: '🫁',
      mnemonic: 'ABCDE',
      intro: 'Chest X-ray is read in the same order every time, so a subtle finding is never skipped while you\'re focused on the obvious one. "ABCDE" fixes that order: Airway, Bones, Cardiac, Diaphragm, Everything else.',
      steps: [
        { title: 'Technique first', detail: 'Name, date, PA vs. AP (AP exaggerates heart size), rotation (clavicle heads should be equidistant from the spinous process), and inspiration (about 6 anterior ribs visible). A film read on bad technique can manufacture findings that aren\'t real.' },
        { title: 'Airway', detail: 'The trachea should sit roughly midline. Deviation suggests mass effect, lobar collapse pulling it, or a tension pneumothorax pushing it, each in a different direction depending on the cause.' },
        { title: 'Bones', detail: 'Clavicles, ribs, shoulders, and the visible spine for fractures or lytic/sclerotic lesions. Easy to skip entirely if you jump straight to the lungs.' },
        { title: 'Cardiac', detail: 'Cardiothoracic ratio under 50% on a good PA film (unreliable on AP). Check the heart borders themselves for silhouette loss, which localizes an adjacent opacity to a specific lobe.' },
        { title: 'Diaphragm', detail: 'Costophrenic angles should be sharp; blunting suggests effusion. Check under the right hemidiaphragm for free air, a sign of perforation.' },
        { title: 'Everything else', detail: 'Lung fields compared side by side by zone, then hila and mediastinal contours, then lines/tubes/devices last.' },
      ],
      pearls: [
        'An AP film always looks like a bigger heart than it really is, so don\'t call cardiomegaly on a portable AP alone.',
      ],
    },
    {
      id: 'axr',
      label: 'Abdominal X-ray',
      icon: '🩻',
      intro: 'An abdominal X-ray is primarily a bowel-gas-pattern study. It is not the right test for most "abdominal pain," and it is a poor tool for detecting free air compared to an erect chest X-ray.',
      steps: [
        { title: 'Bowel gas pattern', detail: 'Trace the gas pattern for dilated loops and air-fluid levels on an upright or decubitus view (the classic picture of obstruction), and try to localize a transition point.' },
        { title: 'Free air', detail: 'Look for it, but know the AXR under-detects it. An erect chest X-ray is the more sensitive test when perforation is genuinely suspected.' },
        { title: 'Calcifications', detail: 'Renal stones overlying the renal tract, gallstones in the right upper quadrant (often faint), an appendicolith in the right lower quadrant, and vascular calcification along the aorta or pelvic vessels.' },
        { title: 'Bones and soft tissue', detail: 'Visible spine and pelvis for fracture or lesion; psoas shadow symmetry; organomegaly.' },
        { title: 'Tubes and comparison', detail: 'Note any lines or tubes, then always compare to the most recent prior film if one exists. A changed gas pattern is often more informative than a single snapshot.' },
      ],
    },
    {
      id: 'ct-head',
      label: 'CT Head',
      icon: '🧠',
      intro: 'Every head CT is worked through in the same order every time, specifically so a subtle finding doesn\'t get missed while your attention is on something more obvious.',
      steps: [
        { title: 'Ventricles', detail: 'Size and symmetry first. Dilation suggests hydrocephalus; effacement suggests mass effect or diffuse edema instead.' },
        { title: 'Midline shift', detail: 'A concrete, measured number: the offset between a chosen midline landmark (often the septum pellucidum) and a true anatomic midline line drawn from the anterior to posterior falx attachment.' },
        { title: 'Gray-white differentiation', detail: 'Loss of the normal gray-white contrast is one of the earliest CT signs of ischemic stroke, and it can be genuinely subtle in the first few hours.' },
        { title: 'Extra-axial spaces', detail: 'The shape tells you the diagnosis: epidural hematoma is lens-shaped and stops at suture lines, subdural is crescent-shaped and crosses sutures but not the falx, subarachnoid hemorrhage follows the sulci and cisterns with no discrete collection at all.' },
        { title: 'Bone window, last', detail: 'Fractures, plus indirect signs like fluid in the sphenoid sinus after trauma, which should make you go back and check specifically for a skull base fracture.' },
      ],
      pearls: [
        'Compare left to right at every single step: symmetry is a faster screening tool on a head CT than isolated pattern recognition.',
      ],
    },
    {
      id: 'ct-chest',
      label: 'CT Chest',
      icon: '🫁',
      intro: 'Two windows do almost all of the work on a chest CT: lung window for the airspaces and airways, mediastinal (soft tissue) window for everything else.',
      steps: [
        { title: 'Lung window', detail: 'Compare lobes and zones, note nodules, consolidation, or ground-glass pattern, and whether a finding is upper-, mid-, or lower-zone predominant. The distribution itself narrows the differential.' },
        { title: 'Pleura', detail: 'Effusion layers dependently; pneumothorax rises non-dependently. That single distinction is the first branch point for any pleural finding.' },
        { title: 'Mediastinum', detail: 'State which of the three compartments (prevascular, visceral, or paravertebral) a finding sits in before describing it further. Compartment alone often narrows the differential more than the mass\'s appearance does.' },
        { title: 'Hilum and nodes', detail: 'Tell vessel from bronchus from node: vessels branch smoothly and enhance, bronchi are air-filled with thin walls, nodes are discrete oval or round soft tissue. Then note any node\'s size and station.' },
        { title: 'Heart and bone, last', detail: 'Cardiac/pericardial size and fluid are worth a specific mention even on a chest-indication scan, and bone windows are easy to skip but catch rib fractures and vertebral lesions entirely missed on lung/mediastinal windows alone.' },
      ],
    },
    {
      id: 'ct-abdo-pelvis',
      label: 'CT Abdomen & Pelvis',
      icon: '🫃',
      intro: 'Confirm the contrast phase before you start interpreting anything. Arterial, portal venous, and delayed phases exist because different organs and pathologies show up best at different times, so the same finding can mean something different depending on the phase.',
      steps: [
        { title: 'Solid organs, fixed order', detail: 'Liver, spleen, pancreas, kidneys, adrenals, in the same order every time, so none gets skipped out of habit.' },
        { title: 'Bowel', detail: 'Caliber, wall thickening or enhancement pattern, and a specific transition point if obstruction is suspected. Look separately for free air or free fluid.' },
        { title: 'Vasculature', detail: 'Aortic caliber and any dissection flap; mesenteric vessel patency specifically if ischemia is a clinical concern.' },
        { title: 'Peritoneal spaces', detail: 'Morrison\'s pouch, the paracolic gutters, and the pelvic recesses matter because they\'re the actual routes fluid, pus, and tumor spread through.' },
        { title: 'Pelvis and bone, last', detail: 'Bladder, reproductive organs, and lymph nodes, then bone windows for the pelvis and spine.' },
      ],
      pearls: [
        'Say the phase out loud to yourself before committing to a finding: "no enhancement" means something different in the arterial phase than in the delayed phase.',
      ],
    },
    {
      id: 'msk',
      label: 'MSK X-ray',
      icon: '🦴',
      mnemonic: 'ABCs',
      intro: 'MSK films use their own mnemonic (Alignment, Bone density/cortex, Cartilage, Soft tissue) and genuinely need at least two orthogonal views to be read safely.',
      steps: [
        { title: 'Technique', detail: 'Two views minimum; for a long bone, include the joint above and below to avoid missing a second fracture or a dislocation outside the initial field of view.' },
        { title: 'Alignment', detail: 'Joint congruency comes first: a subtle dislocation or subluxation is frequently more clinically urgent than a fracture line elsewhere on the same film.' },
        { title: 'Bone density and cortex', detail: 'Trace the cortical outline for a break. A density change (lucent or sclerotic) without a clear traumatic mechanism suggests an underlying lesion rather than acute injury.' },
        { title: 'Cartilage', detail: 'Joint space narrowing is the basic radiographic sign of osteoarthritis; note specifically which compartment is affected.' },
        { title: 'Soft tissue', detail: 'Swelling, a joint effusion (for example, the elbow fat pad sign), or a radiopaque foreign body.' },
      ],
      pearls: [
        'Compare to the other side when a finding is subtle. Normal variants are extremely common in MSK imaging, and a side-by-side comparison resolves most of them.',
      ],
    },
    {
      id: 'spine',
      label: 'Spine Imaging',
      icon: '🦴',
      intro: 'Spine X-ray and CT share the same first move: check alignment before anything else, because an unstable alignment finding changes management immediately, before any other detail matters.',
      steps: [
        { title: 'Alignment lines', detail: 'The anterior vertebral body line, posterior vertebral body line, and spinolaminar line should each form a smooth, unbroken curve. A step-off at any one of them suggests fracture or subluxation.' },
        { title: 'Levels', detail: 'Count vertebral levels explicitly and state your reference point. Miscounting is one of the most common, and most consequential, errors in spine reporting.' },
        { title: 'Bone', detail: 'Vertebral body height loss, a fracture line, or a destructive lesion.' },
        { title: 'Discs and canal', detail: 'Disc space height and degenerative change, noted but not over-called at every single level. On CT or MRI, separate the vertebral (bone) level from the nerve-root level explicitly; they frequently don\'t match.' },
        { title: 'Soft tissue', detail: 'Prevertebral soft-tissue swelling on a cervical spine film is a red flag for an unstable injury until proven otherwise.' },
      ],
    },
  ],
}
