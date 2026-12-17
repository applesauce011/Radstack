// ============================================================
// RadStack — Abdominal Radiology Deck
// Sources: Prometheus Lionhart GI/Abdominal ADH_2020,
//          Core GI reference PDF, Radiopaedia knowledge base
// ============================================================

export const abdominalSubsections = [

  // ============================================================
  // GI TRACT — Esophagus
  // ============================================================
  {
    id: 'abd-gi-esophagus',
    label: 'Esophagus',
    cards: [
      {
        id: 'abd-gi-001',
        front: {
          question: 'What is the B-ring of the esophagus, and when is it called a Schatzki ring?',
          hint: 'Think GE junction, mucosal ring',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'B-ring', value: 'The mucosal ring at the gastroesophageal junction, below the vestibule.' },
          { label: 'When it is called a Schatzki ring', value: 'When it narrows to under 13 mm and causes symptomatic dysphagia.' },
          ],
          findings: [
            'The A-ring is the muscular ring above the vestibule; the B-ring is the thin mucosal constriction at the GE junction. The Z-line (squamocolumnar junction) does not necessarily correspond to the B-ring. On barium swallow, a Schatzki ring appears as a thin symmetric narrowing at the GE junction, typically associated with a hiatal hernia.',
          ],
          pearl: 'Mnemonic: Schatzki = B-ring + Symptomatic (under 13 mm).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/schatzki-ring',
          tags: ['barium', 'esophagus', 'dysphagia', 'ge-junction', 'fluoroscopy'],
        },
      },
      {
        id: 'abd-gi-002',
        front: {
          question: 'What is the classic barium finding of Barrett\'s esophagus, and what is the key buzzword?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Classic barium finding', value: 'A high esophageal stricture with an associated hiatal hernia.' },
          { label: 'Buzzword', value: 'Reticular mucosal pattern.' },
          ],
          findings: [
            'Barrett\'s esophagus develops secondary to chronic gastroesophageal reflux, resulting in columnar metaplasia of the distal esophageal mucosa, and is a precursor to adenocarcinoma. The classic barium appearance reflects the long-standing reflux environment.',
          ],
          pearl: 'Barrett\'s esophagus is a precursor to adenocarcinoma of the lower esophagus.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/barretts-oesophagus',
          tags: ['barium', 'esophagus', 'barrett', 'adenocarcinoma', 'ge-junction'],
        },
      },
      {
        id: 'abd-gi-003',
        front: {
          question: 'Compare esophageal squamous cell carcinoma vs. adenocarcinoma: location, risk factors, and critical CT staging distinction.',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'Critical CT staging distinction', value: 'T3 (adventitial invasion) vs. T4 (invasion into adjacent structures such as aorta or trachea).' },
          ],
          comparisonTable: {
          columns: ['Squamous cell carcinoma', 'Adenocarcinoma'],
          rows: [
            { label: 'Location', values: ['Mid-esophagus', 'Lower esophagus'] },
            { label: 'Risk factors', values: ['Smoking, alcohol, lye ingestion', 'Chronic reflux, Barrett\'s esophagus'] },
          ],
          },
          findings: [
            'On barium, both present with irregular contour and abrupt shouldered edges. CT is required to distinguish T3 from T4 disease; T4 invasion into adjacent structures renders the tumor unresectable. Earlier T-staging is done endoscopically.',
          ],
          pearl: 'Differentiating T3 from T4 on CT is the radiologist\'s job, since T4 makes the tumor unresectable.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/oesophageal-carcinoma',
          tags: ['ct', 'barium', 'esophagus', 'cancer', 'staging'],
        },
      },
      {
        id: 'abd-gi-004',
        front: {
          question: 'What is achalasia on barium swallow, and what are two important associated complications?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Barium appearance', value: 'Dilated esophagus above a smooth, tapered stricture at the GE junction, the "bird\'s beak" sign.' },
          { label: 'Complications', value: [
              'Increased risk of squamous cell carcinoma',
              'Candida esophagitis',
            ] },
          ],
          findings: [
            'Achalasia is a motility disorder from failure of the lower esophageal sphincter (LES) to relax and loss of normal peristalsis in the smooth-muscle distal two-thirds of the esophagus. On barium, the esophagus is massively dilated with retained food debris, narrowing to a smooth beak-like taper at the GE junction. Vigorous achalasia is an early form with repetitive simultaneous contractions.',
          ],
          pearl: 'The LES in achalasia will slowly relax, which distinguishes it from pseudoachalasia.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/achalasia',
          tags: ['barium', 'esophagus', 'motility', 'achalasia', 'fluoroscopy'],
        },
      },
      {
        id: 'abd-gi-005',
        front: {
          question: 'How do you differentiate achalasia from pseudoachalasia (secondary achalasia) on imaging?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Achalasia', 'Pseudoachalasia'],
          rows: [
            { label: 'LES behavior', values: ['Eventually relaxes', 'Fixed; does not relax'] },
            { label: 'Cause', values: ['Primary motility disorder', 'Malignancy (usually adenocarcinoma) infiltrating the GE junction'] },
          ],
          },
          findings: [
            'Pseudoachalasia mimics achalasia on barium but is due to a malignancy infiltrating the GE junction. Cancer risk factors (smoking, chronic reflux) in the history should raise suspicion. Next step is CT or upper GI endoscopy to show the mass.',
          ],
          pearl: 'A fixed, non-relaxing GE junction is pseudoachalasia until proven otherwise; always look for an underlying mass.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pseudoachalasia',
          tags: ['barium', 'esophagus', 'achalasia', 'cancer', 'fluoroscopy'],
        },
      },
      {
        id: 'abd-gi-006',
        front: {
          question: 'What is the classic barium appearance of Candida esophagitis, and in what clinical settings does it occur?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Classic barium appearance', value: 'Discrete, longitudinally oriented plaque-like filling defects separated by normal mucosa; severe disease shows a "shaggy" irregular luminal surface.' },
          { label: 'Clinical settings', value: [
              'Immunocompromised patients (HIV, transplant)',
              'Motility disorders (achalasia, scleroderma)',
            ] },
          ],
          findings: [
            'Candida is the most common infectious esophagitis. Milder forms show nodularity, granularity, and fold thickening from mucosal inflammation. The shaggy appearance in severe cases reflects extensive mucosal ulceration and pseudomembrane formation.',
          ],
          pearl: 'Glycogenic acanthosis mimics Candida but occurs in asymptomatic elderly patients without mucosal inflammation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/oesophageal-candidiasis',
          tags: ['barium', 'esophagus', 'infection', 'candida', 'immunocompromised'],
        },
      },
      {
        id: 'abd-gi-007',
        front: {
          question: 'Differentiate herpes vs. CMV/HIV esophageal ulcers on barium.',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Herpes', 'CMV or HIV'],
          rows: [
            { label: 'Size/number', values: ['Small, multiple', 'Large, flat (geographic)'] },
            { label: 'Appearance', values: ['Halo of edema around each ulcer', 'No halo; CMV and HIV ulcers look alike'] },
            { label: 'Typical location', values: ['Mid-esophagus', 'Distal esophagus'] },
          ],
          },
          findings: [
            'Herpetic esophagitis causes small discrete superficial ulcers surrounded by a radiolucent halo of edema. CMV and HIV-related esophagitis produce large flat geographic ulcers. These distinctions are testable because the morphology and location differ despite both being viral etiologies.',
          ],
          pearl: 'Mnemonic: "Herpes Has a Halo."',
          radiopaediaUrl: 'https://radiopaedia.org/articles/herpes-simplex-oesophagitis',
          tags: ['barium', 'esophagus', 'infection', 'ulcer', 'immunocompromised'],
        },
      },
      {
        id: 'abd-gi-008',
        front: {
          question: 'What is the difference between uphill and downhill esophageal varices on barium?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Uphill varices', 'Downhill varices'],
          rows: [
            { label: 'Cause', values: ['Portal hypertension', 'SVC obstruction (catheter or tumor)'] },
            { label: 'Location', values: ['Lower half of the esophagus', 'Upper half of the esophagus'] },
          ],
          },
          findings: [
            'Esophageal varices appear as linear serpentine filling defects causing a scalloped contour on barium. They must be distended with a large bolus to differentiate from varicoid carcinoma; varices flatten with a large barium bolus, while varicoid carcinoma does not.',
          ],
          pearl: 'Varices flatten with a large barium bolus; varicoid carcinoma does not.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/oesophageal-varices',
          tags: ['barium', 'esophagus', 'varices', 'portal-hypertension', 'svc'],
        },
      },
      {
        id: 'abd-gi-009',
        front: {
          question: 'Compare Zenker, Killian-Jamieson, and traction esophageal diverticula.',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Zenker', 'Killian-Jamieson', 'Traction'],
          rows: [
            { label: 'Location', values: ['Posterior hypopharynx (not cervical esophagus)', 'Anterior/lateral cervical esophagus, below cricopharyngeus', 'Mid-esophagus'] },
            { label: 'Mechanism', values: ['Pulsion, weakness at Killian\'s dehiscence', 'Pulsion', 'Traction, from granulomatous scarring (e.g. TB)'] },
            { label: 'Shape/behavior', values: ['Round, will not empty spontaneously', 'Round, will not empty spontaneously', 'Triangular, will empty (contains muscle in wall)'] },
          ],
          },
          findings: [
            'Zenker and Killian-Jamieson are both pulsion diverticula. Traction diverticula are triangular and empty because they contain muscle in their walls. Epiphrenic diverticula are just above the diaphragm, usually on the right, and are also pulsion-type.',
          ],
          pearl: 'Zenker arises from the hypopharynx, not the cervical esophagus, a key testable distinction.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pharyngeal-pouch',
          tags: ['barium', 'esophagus', 'diverticulum', 'zenker', 'fluoroscopy'],
        },
      },
      {
        id: 'abd-gi-010',
        front: {
          question: 'What is eosinophilic esophagitis, and what is its classic barium appearance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Eosinophilic esophagitis (EoE)', value: 'An immune-mediated condition occurring in young men with dysphagia, atopy, and peripheral eosinophilia.' },
          { label: 'Classic barium appearance', value: 'Concentric rings, the "ringed esophagus."' },
          ],
          findings: [
            'The rings are fixed and stay on every swallow, unlike the thin, passing folds of a feline esophagus.',
            'Biopsy confirms it (over 15 eosinophils per high-power field).',
          ],
          pearl: 'EoE fails PPIs but responds to steroids.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/eosinophilic-oesophagitis',
          tags: ['barium', 'esophagus', 'eosinophilic', 'dysphagia', 'allergy'],
        },
      },
      {
        id: 'abd-gi-011',
        front: {
          question: 'What is dysphagia lusoria and what causes it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Dysphagia lusoria', value: 'Dysphagia from compression of the esophagus by an aberrant right subclavian artery (arteria lusoria).' },
          ],
          findings: [
            'An aberrant right subclavian artery arises as the last branch of the aortic arch, passing posterior to the esophagus to reach the right arm. On barium swallow it makes a posterior oblique impression on the esophagus at the level of the aortic arch.',
          ],
          pearl: 'Most patients with an aberrant right subclavian artery are asymptomatic; this is high-yield for boards.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/dysphagia-lusoria',
          tags: ['barium', 'esophagus', 'vascular', 'dysphagia', 'congenital'],
        },
      },
      {
        id: 'abd-gi-012',
        front: {
          question: 'What are the Nissen fundoplication complications to know, and how do you detect a slipped wrap?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Early complication', value: 'Esophageal obstruction from a tight wrap or edema, peaking at 2 weeks.' },
          { label: 'Late failure ("slipped Nissen")', value: 'The GE junction telescopes through the wrap, most commonly from a short esophagus.' },
          { label: 'Detecting a slipped wrap', value: 'More than 2 cm of narrowed esophagus above the wrap.' },
          ],
          findings: [
            'Fundoplication wraps the gastric fundus 360 degrees (Nissen) around the LES. Barium shows the wrap as a smooth extrinsic impression on the distal esophagus; the narrowed segment within the wrap should be under 2 cm. A short esophagus is defined as a fixed, non-reducible hiatal hernia over 5 cm, treated with Collis gastroplasty plus fundoplication.',
          ],
          pearl: 'A recurrent hernia (GE junction above the diaphragm) is never normal post-op, and patients cannot vomit after fundoplication.',
          radiopaediaUrl: 'https://radiopaedia.org/cases/nissen-fundoplication-on-ct',
          tags: ['barium', 'esophagus', 'post-surgical', 'fundoplication', 'fluoroscopy'],
        },
      },
      {
        id: 'abd-gi-013',
        front: {
          question: 'What is scleroderma\'s effect on the esophagus, and what are the associated lung findings?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Esophageal effect', value: 'Scleroderma involves the esophagus in 80% of cases; an incompetent LES causes chronic reflux, leading to strictures, Barrett\'s esophagus, and adenocarcinoma.' },
          { label: 'Associated lung findings', value: 'NSIP pattern (ground-glass opacity with subpleural sparing).' },
          ],
          findings: [
            'Scleroderma causes smooth muscle atrophy in the distal two-thirds of the esophagus, resulting in aperistalsis and an incompetent LES. This looks similar to achalasia, but the distinction is the incompetent LES (free reflux) rather than failure to relax.',
          ],
          pearl: 'Small bowel shows a "hidebound" pattern, which co-occurs with the esophageal and lung findings.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/scleroderma-gastrointestinal-manifestations-1',
          tags: ['barium', 'esophagus', 'scleroderma', 'motility', 'nsip'],
        },
      },
      {
        id: 'abd-gi-014',
        front: {
          question: 'What is esophageal pseudodiverticulosis, and what is it usually associated with?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Esophageal pseudodiverticulosis', value: 'Multiple tiny flask-shaped outpouchings from dilated submucosal excretory gland ducts.' },
          { label: 'Usual association', value: 'Chronic reflux esophagitis; an esophageal stricture is seen in 90% of cases.' },
          ],
          findings: [
            'Pseudodiverticulosis (intramural pseudodiverticulosis) is an Aunt Minnie diagnosis on barium; the tiny collar-stud outpouchings parallel the esophageal lumen and are best seen on single-contrast barium studies. There is a debated association with Candida, which may be cultured but is not causative.',
          ],
          pearl: 'These are dilated submucosal gland ducts, not true diverticula.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/oesophageal-intramural-pseudodiverticulosis',
          tags: ['barium', 'esophagus', 'diverticulum', 'reflux', 'fluoroscopy'],
        },
      },
      {
        id: 'abd-gi-015',
        front: {
          question: 'What is Plummer-Vinson syndrome, and what is the key imaging finding?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Plummer-Vinson syndrome', value: 'Iron deficiency anemia, dysphagia, esophageal/hypopharyngeal web, thyroid issues, and spoon-shaped nails (koilonychia).' },
          { label: 'Key imaging finding', value: 'A circumferential cervical esophageal web (anterior and posterior) in the lower cervical region.' },
          ],
          findings: [
            'A web is a thin mucosal membrane, usually just below the cricopharyngeus.',
            'A posterior-only indentation at that level is the cricopharyngeus muscle, not a web.',
          ],
          pearl: 'Plummer-Vinson syndrome is a risk factor for esophageal and hypopharyngeal carcinoma.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/plummer-vinson-syndrome',
          tags: ['barium', 'esophagus', 'web', 'plummer-vinson', 'iron-deficiency'],
        },
      },
      {
        id: 'abd-gi-016',
        front: {
          question: 'What is the feline esophagus, and what is its clinical significance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Feline esophagus', value: 'Transient, fine transverse folds in the mid and lower two-thirds of the esophagus.' },
          { label: 'Clinical significance', value: 'Can be a normal variant but has a high association with reflux esophagitis.' },
          ],
          findings: [
            'Feline esophagus mimics the normal transient transverse-fold pattern. The key feature is that the folds disappear with swallowing or relaxation and are confined to the lower two-thirds; when persistent or associated with other findings of esophagitis, clinical correlation is required.',
          ],
          pearl: 'Folds disappearing with swallowing is the key feature distinguishing feline esophagus from true rings.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/feline-oesophagus',
          tags: ['barium', 'esophagus', 'reflux', 'normal-variant', 'fluoroscopy'],
        },
      },
      {
        id: 'abd-gi-050',
        front: {
          question: 'Sliding vs paraesophageal hiatal hernia: where is the GE junction, and which is more common?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Sliding (type 1)', 'Paraesophageal (type 2)'],
          rows: [
            { label: 'GE junction', values: ['Above the diaphragm', 'Stays below the diaphragm; the fundus rolls up beside the esophagus'] },
            { label: 'Frequency', values: ['About 95%', 'Uncommon'] },
          ],
          },
          findings: [
            'The position of the GE junction is the whole distinction. Paraesophageal hernias are the ones more likely to incarcerate or twist into a volvulus.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/hiatus-hernia',
        },
      },
      {
        id: 'abd-gi-051',
        front: {
          question: 'CT shows a water-density cyst beside the esophagus in the posterior mediastinum. Diagnosis, and where are these cysts most common in the GI tract?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Esophageal (foregut) duplication cyst' },
          { label: 'Most common site', value: 'Ileum (the esophagus is second)' },
          ],
          findings: [
            'It is benign and usually found by chance in adults. In an infant, a large one can press on the esophagus or airway.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/oesophageal-duplication-cyst',
        },
      },
      {
        id: 'abd-gi-052',
        front: {
          question: 'Barium swallow shows a "corkscrew" distal esophagus in a patient with chest pain. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Diffuse esophageal spasm' },
          ],
          findings: [
            'Uncoordinated contractions squeeze the smooth-muscle segment at many levels at once. The study is often normal between attacks, and "nutcracker esophagus" is a manometry diagnosis, not a barium one.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/diffuse-oesophageal-spasm',
        },
      },
      {
        id: 'abd-gi-053',
        front: {
          question: 'A patient from Latin America has a dilated esophagus with a bird\'s beak, exactly like achalasia. What else should you name?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Chagas disease (Trypanosoma cruzi)' },
          ],
          findings: [
            'The parasite destroys the nerve plexus in the esophageal wall, so the LES can\'t relax. It can also cause megacolon and a dilated cardiomyopathy.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/chagas-disease',
        },
      },
      {
        id: 'abd-gi-054',
        front: {
          question: 'Where do pill-induced esophageal ulcers usually form?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Location', value: 'At the level of the aortic arch; the distal esophagus' },
          ],
          findings: [
            'Tablets stick where the arch narrows the esophagus or where transit slows near the GE junction. Doxycycline, NSAIDs and potassium tablets taken lying down are classic culprits.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/oesophagitis',
        },
      },
      {
        id: 'abd-gi-055',
        front: {
          question: 'Small, round mucosal nodules in the esophagus of a healthy elderly patient with no symptoms. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Glycogenic acanthosis' },
          ],
          findings: [
            'Glycogen builds up in the lining with age and is harmless. Candida plaques look similar but come with symptoms and immune suppression or a motility disorder.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/glycogenic-acanthosis',
        },
      },
      {
        id: 'abd-gi-056',
        front: {
          question: 'A long, smooth esophageal stricture. Besides reflux, what are the classic causes?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Prolonged nasogastric tube' },
            { label: 'Radiation' },
            { label: 'Caustic (lye) ingestion' },
          ],
          findings: [
            'Each injures a long segment at once rather than one spot. Lye also raises the later risk of squamous cell carcinoma.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/oesophageal-stricture',
        },
      },
      {
        id: 'abd-gi-057',
        front: {
          question: 'A round outpouching of the esophagus just above the diaphragm. Name, and which side is it usually on?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Name', value: 'Epiphrenic diverticulum' },
          { label: 'Side', value: 'Right' },
          ],
          findings: [
            'It is a pulsion diverticulum, pushed out by a motility disorder such as achalasia. A paraesophageal hernia in the same spot is usually on the left.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/epiphrenic-diverticulum',
        },
      },
      {
        id: 'abd-gi-089',
        front: {
          question: 'Esophageal leiomyoma vs squamous papilloma: which layer does each come from, and how does each look on barium?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Leiomyoma', 'Squamous papilloma'],
          rows: [
            { label: 'Layer', values: ['Submucosal (in the wall)', 'Mucosal (on the surface)'] },
            { label: 'Barium look', values: ['Smooth bulge with intact mucosa', 'Small sessile polyp'] },
          ],
          },
          findings: [
            'Leiomyoma is the most common submucosal tumor of the esophagus; papilloma is the most common benign mucosal lesion.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/oesophageal-leiomyoma',
        },
      },
    ],
  },

  // ============================================================
  // GI TRACT — Stomach
  // ============================================================
  {
    id: 'abd-gi-stomach',
    label: 'Stomach',
    cards: [
      {
        id: 'abd-gi-017',
        front: {
          question: 'What features on barium distinguish a benign from a malignant gastric ulcer?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Benign', 'Malignant'],
          rows: [
            { label: 'Depth vs width', values: ['Depth > width', 'Width > depth'] },
            { label: 'Relation to lumen', values: ['Projects beyond expected lumen', 'Within the lumen'] },
            { label: 'Contour', values: ['Sharp contour; folds radiate to the ulcer', 'Nodular/irregular edges; folds stop adjacent to the ulcer'] },
            { label: 'Classic sign', values: ['Hampton\'s line', 'Carman meniscus sign'] },
            { label: 'Location', values: ['Mostly lesser curvature', 'Anywhere'] },
          ],
          },
          findings: [
            'Hampton\'s line is a thin radiolucent line across the neck of a benign ulcer, representing undermined mucosa. The Carman meniscus sign is a crescent-shaped collection of barium within a large malignant ulcer that does not project beyond the gastric wall.',
          ],
          pearl: 'Gastric ulcers have a 5% chance of being malignant; duodenal ulcers are never malignant on multiple choice.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gastric-ulcer',
          tags: ['barium', 'stomach', 'ulcer', 'cancer', 'fluoroscopy'],
        },
      },
      {
        id: 'abd-gi-018',
        front: {
          question: 'What is the most common primary malignancy of the stomach, and what are the key imaging features on CT?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common primary gastric malignancy', value: 'Gastric adenocarcinoma (95% of primary gastric malignancies).' },
          { label: 'Key CT features', value: 'A large, ulcerated, heterogeneous mass, usually in the distal stomach.' },
          { label: 'Key associations', value: [
              'H. pylori (most tested risk factor)',
              'Virchow\'s node (left supraclavicular)',
              'Krukenberg tumor (ovarian metastasis)',
            ] },
          ],
          findings: [
            'Gastric adenocarcinoma has a peak incidence at age 70. Two-thirds arise from the distal stomach and are more likely to cause gastric outlet obstruction. Compared with lymphoma, it is more likely to grow through the serosa into the surrounding fat.',
          ],
          pearl: 'Gastric adenocarcinoma, unlike lymphoma, causes gastric outlet obstruction and presents as a focal distal mass.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gastric-adenocarcinoma',
          tags: ['ct', 'stomach', 'cancer', 'adenocarcinoma', 'staging'],
        },
      },
      {
        id: 'abd-gi-019',
        front: {
          question: 'What is GIST, where is it most common in the GI tract, and what are the key imaging features?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'GIST', value: 'Gastrointestinal stromal tumor, the most common mesenchymal tumor of the GI tract.' },
          { label: 'Most common location', value: 'Stomach (70%); duodenum is second most common, colon least common.' },
          { label: 'Key imaging features', value: 'A smoothly marginated, exophytic mass on CT without lymph node enlargement; malignant if over 10 cm with ulceration.' },
          ],
          findings: [
            'GISTs arise from the interstitial cells of Cajal, are rare before age 40, and metastasize preferentially to the liver rather than lymph nodes. Malignant potential correlates with size (over 5 cm) and mitotic rate. Associated syndromes include Carney\'s triad (GIST, pulmonary chondroma, and extra-adrenal pheochromocytoma) and NF-1.',
          ],
          pearl: 'GIST metastases go to the liver, not lymph nodes, unlike most GI malignancies.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gastrointestinal-stromal-tumour',
          tags: ['ct', 'stomach', 'gist', 'mesenchymal', 'mass'],
        },
      },
      {
        id: 'abd-gi-020',
        front: {
          question: 'What is gastric lymphoma, and how does it differ from gastric adenocarcinoma on imaging?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'Gastric lymphoma', value: 'Usually non-Hodgkin lymphoma (NHL); the stomach is the most common extranodal site for NHL.' },
          ],
          comparisonTable: {
          columns: ['Gastric lymphoma', 'Gastric adenocarcinoma'],
          rows: [
            { label: 'Gastric outlet obstruction', values: ['Rarely causes obstruction, even with massive involvement', 'Commonly causes obstruction'] },
            { label: 'Tumor character', values: ['"Soft" tumor; classically crosses the pylorus', 'Focal mass, typically distal stomach'] },
          ],
          },
          findings: [
            'Gastric lymphoma can appear as MALT lymphoma (primary) or secondary to systemic lymphoma, with multiple appearances: infiltrative, polypoid, nodular, ulcerative, or linitis plastica-like.',
          ],
          pearl: 'Gastric lymphoma can rupture with chemotherapy, a testable point.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gastric-lymphoma',
          tags: ['ct', 'barium', 'stomach', 'lymphoma', 'nhl'],
        },
      },
      {
        id: 'abd-gi-021',
        front: {
          question: 'What is Ménétrier\'s disease, and what are the key imaging features?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Ménétrier\'s disease', value: 'An idiopathic hypertrophic gastropathy causing hypoproteinemia from protein loss into the gastric lumen; bimodal, with a CMV-related childhood form and an adult form.' },
          { label: 'Key imaging features', value: 'Massive rugal fold thickening involving the fundus and sparing the antrum.' },
          ],
          findings: [
            'Giant gastric folds predominate in the fundus on barium or CT, and antral sparing is the key distinguishing feature from lymphoma or carcinoma. There is a slightly increased risk of gastric adenocarcinoma.',
          ],
          pearl: 'Ménétrier\'s disease causes hypoalbuminemia from protein-losing gastropathy.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/menetrier-disease',
          tags: ['barium', 'ct', 'stomach', 'rugal-thickening', 'menetrier'],
        },
      },
      {
        id: 'abd-gi-022',
        front: {
          question: 'What is linitis plastica, and what are the classic causes?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Linitis plastica', value: 'Diffuse infiltration and desmoplastic thickening of the stomach wall, producing a contracted, non-distensible "leather bottle" appearance.' },
          { label: 'Classic causes', value: [
              'Scirrhous gastric adenocarcinoma (most common)',
              'Breast metastases',
              'Lymphoma',
            ] },
          ],
          findings: [
            'Linitis plastica results from diffuse submucosal malignant infiltration causing desmoplastic fibrosis. On barium, the stomach fails to distend and has a tubular, rigid appearance with loss of normal folds.',
          ],
          pearl: 'Breast metastasis, especially lobular carcinoma, is the classic secondary cause of linitis plastica.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/linitis-plastica',
          tags: ['barium', 'ct', 'stomach', 'cancer', 'mets'],
        },
      },
      {
        id: 'abd-gi-023',
        front: {
          question: 'Describe the two types of gastric volvulus and their clinical associations.',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Organoaxial', 'Mesenteroaxial'],
          rows: [
            { label: 'Mechanism', values: ['Greater curvature flips over the lesser curvature', 'Twists over the mesentery'] },
            { label: 'Typical patient', values: ['Older women with paraesophageal hernias', 'More common in children'] },
            { label: 'Clinical course', values: ['More common; usually chronic', 'Causes ischemia and obstruction; surgical emergency'] },
          ],
          },
          findings: [
            'Gastric volvulus is a twist of the stomach that can lead to ischemia. Organoaxial rotation (around the long axis) is most common; mesenteroaxial rotation (perpendicular to the long axis) is more likely to cause acute obstruction and requires urgent surgical correction.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/gastric-volvulus',
          tags: ['ct', 'barium', 'stomach', 'volvulus', 'emergency'],
        },
      },
      {
        id: 'abd-gi-024',
        front: {
          question: 'What are the location-based associations for gastric pathology?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Antrum', clarifier: 'H. pylori gastritis, Crohn disease (rare in the stomach)' },
            { label: 'Duodenal bulb and jejunum', clarifier: 'Zollinger-Ellison ulcers (a jejunal ulcer is the buzzword)' },
            { label: 'Fundus', clarifier: 'Ménétrier\'s disease (spares the antrum)' },
            { label: 'Posterior fundus', clarifier: 'Gastric diverticulum' },
            { label: 'Crosses the pylorus', clarifier: 'Lymphoma' },
          ],
          findings: [
            'H. pylori preferentially infects the antrum. Zollinger-Ellison causes ulcers in the duodenum, stomach, and jejunum from excess gastrin.',
          ],
          pearl: 'A posterior fundal mass mimicking an adrenal mass on CT should prompt consideration of a gastric diverticulum; look for the normal adrenal.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/zollinger-ellison-syndrome',
          tags: ['ct', 'barium', 'stomach', 'location', 'gastritis'],
        },
      },
      {
        id: 'abd-gi-025',
        front: {
          question: 'What are the complications of Billroth II surgery?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Dumping syndrome' },
            { label: 'Afferent loop syndrome', clarifier: 'dilated afferent limb, pancreatitis, distended gallbladder' },
            { label: 'Increased gastric adenocarcinoma risk', clarifier: '3-6x increased risk, 10-20 years after surgery' },
            { label: 'Bile reflux gastritis' },
          ],
          findings: [
            'Billroth II (partial gastrectomy with gastrojejunostomy) removes the pylorus, leading to rapid gastric emptying (dumping). Afferent loop syndrome occurs when the afferent (duodenal) limb obstructs, causing biliary and pancreatic secretion backup, gallbladder dilation, and pancreatitis.',
          ],
          pearl: 'Long-term adenocarcinoma risk in the gastric remnant is typically seen around 15 years after surgery.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/billroth-ii-gastrojejunostomy',
          tags: ['ct', 'stomach', 'post-surgical', 'billroth', 'complication'],
        },
      },
      {
        id: 'abd-gi-026',
        front: {
          question: 'What is splenic vein thrombosis, how does it present, and what causes it?',
          hint: 'Think isolated gastric varices',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Splenic vein thrombosis', value: 'Thrombosis of the splenic vein, causing isolated gastric varices (without esophageal varices) because the short gastric veins become the collateral pathway.' },
          { label: 'Causes', value: [
              'Pancreatitis',
              'Pancreatic cancer',
              'Peripancreatic inflammation',
            ] },
          ],
          findings: [
            'When the splenic vein thromboses, blood returning from the spleen is redirected through the short gastric veins, causing isolated fundal gastric varices, a form of left-sided portal hypertension. Esophageal varices do not develop because the portal vein remains patent.',
          ],
          pearl: 'Treatment is splenectomy.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/splenic-vein-thrombosis',
          tags: ['ct', 'stomach', 'varices', 'pancreas', 'portal-hypertension'],
        },
      },
      {
        id: 'abd-gi-058',
        front: {
          question: 'Carney triad vs Carney complex: what makes up each?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Carney triad', 'Carney complex'],
          rows: [
            { label: 'Components', values: ['GIST; pulmonary chondroma; extra-adrenal paraganglioma', 'Cardiac and skin myxomas; spotty skin pigmentation; endocrine tumors'] },
          ],
          },
          findings: [
            'The triad is seen mostly in young women. Mixing up the two Carneys is the usual trap, so tie "triad" to GIST and "complex" to myxoma.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/carney-triad',
        },
      },
      {
        id: 'abd-gi-059',
        front: {
          question: 'Multiple gastric ulcers vs multiple duodenal ulcers: what should each make you think of?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Multiple gastric ulcers', value: 'Chronic aspirin or NSAID use' },
          { label: 'Multiple duodenal or jejunal ulcers', value: 'Zollinger-Ellison syndrome (gastrinoma)' },
          ],
          findings: [
            'Aspirin harms the stomach far more than the duodenum. Ordinary duodenal ulcers are single, so several, or any beyond the bulb, point to excess gastrin.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/zollinger-ellison-syndrome',
        },
      },
      {
        id: 'abd-gi-060',
        front: {
          question: 'The fine reticular "areae gastricae" pattern on double contrast: when does it enlarge, and what erases it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Enlarges', value: 'Older age; H. pylori gastritis; next to an ulcer' },
          { label: 'Erased by', value: 'Cancer; atrophic gastritis' },
          ],
          findings: [
            'It is the normal surface texture of the gastric mucosa. Inflammation swells it, while anything that destroys or flattens the mucosa wipes it out.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/areae-gastricae',
        },
      },
      {
        id: 'abd-gi-061',
        front: {
          question: 'The antrum is narrowed and tapered into a "ram\'s horn" stomach. What are the causes?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Scarring from peptic ulcer disease' },
            { label: 'Granulomatous disease', clarifier: 'Crohn disease, sarcoid, TB, syphilis' },
            { label: 'Scirrhous carcinoma' },
          ],
          findings: [
            'Anything that scars or infiltrates the antrum stiffens it into a cone. The stomach is the most common GI site of sarcoid.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/rams-horn-sign',
        },
      },
      {
        id: 'abd-gi-062',
        front: {
          question: 'CT shows a round "left adrenal mass" behind the gastric fundus. What is it often, and how do you prove it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Gastric diverticulum (posterior fundus)' },
          { label: 'Proof', value: 'Find the normal left adrenal separately; the "mass" may hold air or oral contrast' },
          ],
          findings: [
            'This is the classic adrenal mimic. Oral contrast or a change in the patient\'s position fills the diverticulum and settles the question.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/gastric-diverticulum',
        },
      },
      {
        id: 'abd-gi-063',
        front: {
          question: 'Multiple small "bull\'s-eye" nodules in the stomach wall. Most likely metastatic source?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Source', value: 'Melanoma' },
          ],
          findings: [
            'Mets to the stomach are rare, and melanoma is the classic one. Breast (lobular) and lung mets instead infiltrate the wall and give a linitis plastica look.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/gastric-metastases',
        },
      },
      {
        id: 'abd-gi-064',
        front: {
          question: 'Years after a Roux-en-Y gastric bypass, a patient regains weight. Contrast flows from the pouch into the excluded stomach. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Gastro-gastric fistula' },
          ],
          findings: [
            'The staple line slowly breaks down and reconnects the pouch to the old stomach, so food skips the restriction. It is often painless.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/roux-en-y-gastric-bypass-surgery',
        },
      },
      {
        id: 'abd-gi-065',
        front: {
          question: 'Billroth I vs Billroth II: what is the stomach joined to, and what does that mean for complications?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Billroth I', 'Billroth II'],
          rows: [
            { label: 'Stomach joined to', values: ['Duodenum', 'Jejunum'] },
            { label: 'Key risk', values: ['Less postoperative gastritis', 'Afferent loop syndrome'] },
          ],
          },
          findings: [
            'Both remove the pylorus, so both can cause dumping. Only Billroth II leaves a blind duodenal limb, which is why afferent loop syndrome follows it alone.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/billroth-ii-gastrojejunostomy',
        },
      },
    ],
  },

  // ============================================================
  // GI TRACT — Small Bowel
  // ============================================================
  {
    id: 'abd-gi-smallbowel',
    label: 'Small Bowel',
    cards: [
      {
        id: 'abd-gi-027',
        front: {
          question: 'Describe the 3-step approach to evaluating small bowel folds on barium/fluoroscopy.',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Step 1: Fold thickness', clarifier: 'thin (<3 mm) vs thick (>3 mm); straight vs nodular; segmental vs diffuse' },
            { label: 'Step 2: Loop separation', clarifier: 'with or without tethering' },
            { label: 'Step 3: Trademark features', clarifier: 'moulage sign, hidebound pattern, fold reversal, cobblestoning' },
          ],
          findings: [
            'Thin straight folds with dilation suggest obstruction, paralytic ileus, scleroderma, or sprue. Thick straight segmental folds suggest ischemia, radiation, hemorrhage, or adjacent inflammation. Thick straight diffuse folds suggest low protein, venous congestion, or cirrhosis. Thick nodular segmental folds suggest Crohn\'s, infection, or lymphoma. Thick nodular diffuse folds suggest Whipple\'s, lymphoma, or lymphangiectasia.',
          ],
          pearl: 'Loop separation without tethering suggests ascites, wall thickening, or adenopathy; with tethering (loops pulled toward a mesenteric mass) suggests carcinoid.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/small-bowel-follow-through',
          tags: ['barium', 'small-bowel', 'fluoroscopy', 'fold-pattern', 'approach'],
        },
      },
      {
        id: 'abd-gi-028',
        front: {
          question: 'What are the classic barium findings of celiac disease?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Fold reversal', clarifier: 'jejunum looks like ileum, ileum looks like jejunum in the RLQ' },
            { label: 'Moulage sign', clarifier: 'dilated jejunum with effaced folds, like wax poured into a tube' },
            { label: 'Splenic atrophy' },
            { label: 'Cavitary lymph nodes', clarifier: 'low density' },
          ],
          findings: [
            'Celiac disease (sprue) causes malabsorption from gluten-induced villous atrophy, primarily in the duodenum and proximal jejunum. The jejunal folds normally outnumber the ileal folds; celiac reverses this pattern.',
          ],
          pearl: 'Celiac disease is associated with increased risk of T-cell lymphoma and with Lane-Hamilton syndrome (pulmonary hemosiderosis).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/coeliac-disease',
          tags: ['barium', 'small-bowel', 'celiac', 'malabsorption', 'fluoroscopy'],
        },
      },
      {
        id: 'abd-gi-029',
        front: {
          question: 'What is Whipple\'s disease on imaging, and how do you differentiate it from pseudo-Whipple\'s?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'Whipple\'s disease', value: 'Infection with Tropheryma whipplei.' },
          ],
          comparisonTable: {
          columns: ['Whipple\'s disease', 'Pseudo-Whipple\'s (MAI)'],
          rows: [
            { label: 'Imaging', values: ['Sand-like nodules (diffuse jejunal micronodules), thickened folds, low-density (near-fat) retroperitoneal lymph nodes', 'Identical imaging appearance'] },
            { label: 'Clinical setting', values: ['Middle-aged white men with malabsorption, arthritis, weight loss', 'AIDS patient with CD4 < 100'] },
            { label: 'Distinguishing test', values: ['Biopsy (PAS-positive)', 'Acid-fast stain positive'] },
          ],
          },
          findings: [
            'Whipple\'s disease shows thickened jejunal folds and characteristic mesenteric/retroperitoneal lymph nodes with near-fat attenuation from lipid-laden macrophages. MAI (Mycobacterium avium-intracellulare) infection produces an identical imaging appearance, so biopsy and staining, not imaging, make the distinction.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/whipples-disease',
          tags: ['barium', 'ct', 'small-bowel', 'infection', 'whipple'],
        },
      },
      {
        id: 'abd-gi-030',
        front: {
          question: 'What are the "Rule of 2s" for Meckel\'s diverticulum, and what is the nuclear medicine test used to detect it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Rule of 2s', value: '2% of the population, 2 types of heterotopic mucosa (gastric and pancreatic), 2 feet from the ileocecal valve, 2 inches long, 2 cm diameter, symptoms before age 2.' },
          { label: 'Nuclear medicine test', value: 'Tc-99m pertechnetate scan (Meckel scan), which detects ectopic gastric mucosa.' },
          ],
          findings: [
            'Meckel\'s is the most common congenital GI anomaly, a persistent remnant of the omphalomesenteric duct. Complications include GI bleeding from ectopic gastric mucosa (30% of symptomatic cases), diverticulitis (mimics appendicitis), intussusception lead point, and obstruction. It appears on CT as a blind-ending diverticulum from the antimesenteric border of the distal ileum.',
          ],
          pearl: 'A positive Meckel scan reflects ectopic gastric mucosa, the subtype that bleeds.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/meckel-diverticulum',
          tags: ['nuclear-medicine', 'small-bowel', 'meckel', 'congenital', 'pediatric'],
        },
      },
      {
        id: 'abd-gi-031',
        front: {
          question: 'What is Rigler\'s triad, and what is the classic board exam trick question associated with it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Rigler\'s triad', value: 'For gallstone ileus: pneumobilia, mechanical small bowel obstruction, and an ectopic gallstone.' },
          { label: 'Classic trick', value: 'Rigler\'s sign (the free-air sign on abdominal X-ray, both walls of bowel visible) is NOT part of Rigler\'s triad; they are separate entities.' },
          ],
          findings: [
            'Gallstone ileus is a mechanical small bowel obstruction caused by a large gallstone that has eroded through the gallbladder wall into the duodenum. The stone most commonly impacts at the terminal ileum, the narrowest segment. Only elderly or debilitated patients develop the cholecystoduodenal fistula allowing stone passage.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/gallstone-ileus',
          tags: ['xray', 'small-bowel', 'gallstone-ileus', 'obstruction', 'rigler'],
        },
      },
      {
        id: 'abd-gi-032',
        front: {
          question: 'What is carcinoid tumor of the small bowel, and what is its classic CT appearance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Carcinoid tumor', value: 'The most common primary small bowel malignancy, arising from neuroendocrine (enterochromaffin) cells, most commonly in the distal ileum.' },
          { label: 'Classic CT appearance', value: 'A mesenteric mass with "starburst" or sunburst calcifications from a desmoplastic reaction; the primary tumor is often occult. Liver metastases are hypervascular.' },
          ],
          findings: [
            'The mesenteric desmoplastic reaction causes loop tethering and separation on barium. MIBG and octreotide scans are used for staging.',
          ],
          pearl: 'Carcinoid syndrome (flushing, diarrhea, right-sided heart valvulopathy with tricuspid regurgitation) occurs only after liver metastases develop, since serotonin is otherwise degraded by the liver.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/small-bowel-carcinoid',
          tags: ['ct', 'small-bowel', 'carcinoid', 'neuroendocrine', 'mets'],
        },
      },
      {
        id: 'abd-gi-033',
        front: {
          question: 'What are the imaging features that distinguish small bowel adenocarcinoma from lymphoma?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Adenocarcinoma', 'Lymphoma'],
          rows: [
            { label: 'Obstruction', values: ['More likely to obstruct', 'Usually does not obstruct (soft tumor)'] },
            { label: 'Location', values: ['Proximal small bowel (duodenum most common)', 'Favors the ileum'] },
            { label: 'Morphology', values: ['Focal, circumferential wall thickening', 'Can be massive yet non-obstructing'] },
            { label: 'Associations', values: ['Celiac disease, Crohn disease', 'Celiac disease, Crohn disease, AIDS'] },
          ],
          },
          findings: [
            'Small bowel adenocarcinoma appears as a focal annular constricting lesion in the proximal small bowel. Lymphoma (usually non-Hodgkin) is a soft tumor that expands the bowel lumen without obstruction due to destruction of the autonomic plexus.',
          ],
          pearl: 'Melanoma is the most common source of small bowel metastases, classically producing multiple target lesions.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/small-bowel-adenocarcinoma',
          tags: ['ct', 'small-bowel', 'cancer', 'lymphoma', 'adenocarcinoma'],
        },
      },
      {
        id: 'abd-gi-034',
        front: {
          question: 'What is graft-versus-host disease in the GI tract, and what is the buzzword?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'GVH disease', value: 'Occurs after bone marrow transplant, affecting skin, liver, and the GI tract; the small bowel is most severely affected.' },
          { label: 'Buzzword', value: '"Ribbon bowel": featureless, atrophic bowel with fold thickening on barium.' },
          ],
          findings: [
            'GVH disease involves donor T-cells attacking host tissues. GI involvement causes diffuse mucosal inflammation and sloughing, producing the ribbon bowel appearance. On CT, the small bowel shows diffuse wall thickening and mucosal hyperenhancement. It is less common with modern anti-rejection drugs.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/graft-versus-host-disease',
          tags: ['barium', 'ct', 'small-bowel', 'gvh', 'transplant'],
        },
      },
      {
        id: 'abd-gi-035',
        front: {
          question: 'What is SMA syndrome and who gets it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'SMA syndrome', value: 'Obstruction of the third portion of the duodenum by the SMA compressing it against the spine.' },
          { label: 'Who gets it', value: 'Patients who have recently lost significant weight, from loss of the mesenteric fat pad that normally maintains the aortomesenteric angle.' },
          ],
          findings: [
            'The third (horizontal) portion of the duodenum passes between the aorta and SMA. CT shows abrupt cutoff of the duodenum at the level of the SMA with proximal dilation. The aortomesenteric angle is typically under 25 degrees (normal 38-65 degrees). Treatment may include nutritional rehabilitation or surgical bypass.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/superior-mesenteric-artery-syndrome',
          tags: ['ct', 'small-bowel', 'duodenum', 'sma', 'obstruction'],
        },
      },
      {
        id: 'abd-gi-036',
        front: {
          question: 'What is shock bowel (hypovolemic shock complex) and how does it differ from bowel trauma on CT?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Shock bowel', 'Bowel trauma'],
          rows: [
            { label: 'Distribution', values: ['Diffuse wall thickening', 'Focal wall thickening'] },
            { label: 'Wall/submucosa', values: ['Near-water attenuation edema', 'High-attenuation blood in the submucosa'] },
            { label: 'Mucosal enhancement', values: ['Intense', 'Normal or decreased'] },
            { label: 'Other findings', values: ['Collapsed IVC, hypoenhancement of liver/spleen, hyperenhancement of adrenals', 'Secondary signs of injury (adjacent hematoma, free fluid)'] },
          ],
          },
          findings: [
            'Hypovolemic shock complex results from severe hypotension causing diffuse bowel ischemia and massive fluid shifts; the CT appearance reflects widespread mesenteric arterial vasospasm with reactive bowel hyperemia once resuscitation begins. Bilateral delayed (persistence) nephrograms are an associated finding. Bowel trauma is focal, with adjacent hematoma or free fluid.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/shock-bowel',
          tags: ['ct', 'small-bowel', 'trauma', 'shock', 'emergency'],
        },
      },
      {
        id: 'abd-gi-066',
        front: {
          question: 'A small bowel series shows dilated loops with thin folds packed tightly together ("hidebound"). Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Scleroderma' },
          ],
          findings: [
            'Muscle atrophy lets the loops dilate while the thin folds bunch together. Sprue also dilates bowel, but its folds are fewer and washed out (moulage sign).',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/hide-bound-sign-bowel',
        },
      },
      {
        id: 'abd-gi-067',
        front: {
          question: 'Target (bull\'s-eye) lesions in the small bowel: what causes a single one, and what causes many?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Single', clarifier: 'GIST, adenocarcinoma, lymphoma, ectopic pancreatic rest, melanoma met' },
            { label: 'Multiple', clarifier: 'Melanoma mets, lymphoma' },
          ],
          findings: [
            'A target is a submucosal mass with a central ulcer. Many targets mean spread through the blood or lymphatics, so think of melanoma first.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/target-sign-disambiguation',
        },
      },
      {
        id: 'abd-gi-068',
        front: {
          question: 'On barium, the duodenal bulb is deformed into a clover-leaf shape. What does it mean?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Meaning', value: 'Scarring from an old, healed duodenal ulcer' },
          ],
          findings: [
            'The scar pulls the wall in at the ulcer site, so the rest of the bulb bulges out around it in lobes.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/duodenal-ulcer',
        },
      },
      {
        id: 'abd-gi-069',
        front: {
          question: 'Jejunal diverticula: which border do they arise from, and what complication is classic?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Border', value: 'Mesenteric' },
          { label: 'Complication', value: 'Bacterial overgrowth with malabsorption' },
          ],
          findings: [
            'They form where vessels pierce the wall on the mesenteric side, the opposite of a Meckel diverticulum. Stasis in the pouches lets bacteria multiply.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/jejunoileal-diverticula',
        },
      },
      {
        id: 'abd-gi-070',
        front: {
          question: 'Small bowel nodules on barium: what does each pattern suggest?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Fine, sand-like nodules in the jejunum', clarifier: 'Whipple disease or MAI' },
            { label: 'Uniform 2 to 4 mm nodules', clarifier: 'Lymphoid hyperplasia' },
            { label: 'Larger nodules of varying size', clarifier: 'Metastases (melanoma)' },
          ],
          findings: [
            'Nodule size and uniformity narrow the list fast. Whipple and MAI look the same on imaging, so the stain (PAS vs acid-fast) settles it.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/whipple-disease',
        },
      },
      {
        id: 'abd-gi-071',
        front: {
          question: 'Bowel injury after trauma: which CT signs are direct, and which are indirect?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Direct', clarifier: 'Oral contrast outside the bowel, active mesenteric bleeding' },
            { label: 'Indirect', clarifier: 'Mesenteric fat stranding, fluid between bowel loops' },
          ],
          findings: [
            'Direct signs prove injury; indirect signs only raise suspicion, and their absence doesn\'t exclude it. If a leak is possible, use water-soluble contrast, never barium.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/bowel-and-mesenteric-trauma',
        },
      },
      {
        id: 'abd-gi-082',
        front: {
          question: 'A long, thread-like filling defect in the small bowel barium column. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Ascaris (roundworm)' },
          ],
          findings: [
            'The worm often swallows barium, so a thin white line runs down the middle of the defect. Ascaris can also wander into the bile ducts and cause pancreatitis.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/ascariasis',
        },
      },
      {
        id: 'abd-gi-083',
        front: {
          question: 'CT of a small bowel obstruction shows bubbly, stool-like contents inside a dilated small bowel loop. Name, and what does it point to?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Name', value: 'Small bowel feces sign' },
          { label: 'Points to', value: 'The transition point, usually just downstream' },
          ],
          findings: [
            'Slow transit lets the contents thicken and mix with gas. It suggests a longer-standing obstruction and helps find the site.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/small-bowel-faeces-sign-2',
        },
      },
      {
        id: 'abd-gi-084',
        front: {
          question: 'A U-shaped dilated small bowel loop, with its mesenteric vessels converging on one point and a whirl. Diagnosis, and why does it matter?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Closed-loop obstruction' },
          { label: 'Why', value: 'High risk of strangulation, so it needs surgery' },
          ],
          findings: [
            'The loop is blocked at two adjacent points, usually by an adhesion or a hernia, so it can\'t decompress. Watch for poor wall enhancement and mesenteric fluid.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/closed-loop-obstruction',
        },
      },
    ],
  },

  // ============================================================
  // GI TRACT — Large Bowel and Rectum
  // ============================================================
  {
    id: 'abd-gi',
    label: 'GI Tract',
    cards: [
      {
        id: 'abd-gi-037',
        front: {
          question: 'Compare Crohn\'s disease vs. ulcerative colitis on imaging: 8 key distinguishing features.',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Crohn\'s disease', 'Ulcerative colitis'],
          rows: [
            { label: 'Distribution', values: ['Discontinuous (skip lesions)', 'Continuous'] },
            { label: 'Rectal involvement', values: ['May spare rectum', 'Rectum always involved (95%)'] },
            { label: 'Terminal ileum', values: ['Classic site (string sign)', 'Backwash ileitis only; ICV open'] },
            { label: 'Ileocecal valve', values: ['Stenosed', 'Open'] },
            { label: 'Mesenteric fat', values: ['Increased ("creeping fat")', 'Not increased'] },
            { label: 'Lymph nodes', values: ['Enlarged', 'Not enlarged'] },
            { label: 'Fistulae', values: ['Present', 'Absent'] },
            { label: 'Colon pattern', values: ['Right-sided predominance', 'Lead pipe colon'] },
          ],
          },
          findings: [
            'Crohn\'s is transmural and can affect any part of the GI tract from mouth to anus in a discontinuous pattern. UC is a mucosal disease affecting the rectum and extending proximally in a continuous fashion. Toxic megacolon occurs in both but more commonly in UC.',
          ],
          pearl: 'Primary sclerosing cholangitis is associated with UC (80% of PSC cases), while gallstones, hepatic abscess, and pancreatitis are more associated with Crohn\'s; both carry increased melanoma risk.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/crohns-disease',
          tags: ['ct', 'barium', 'large-bowel', 'crohn', 'colitis'],
        },
      },
      {
        id: 'abd-gi-038',
        front: {
          question: 'What is Crohn\'s disease cobblestoning, and what other buzzwords are associated with Crohn\'s?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Cobblestoning', value: 'Raised islands of mucosa separated by linear ulcers running perpendicular to the bowel lumen; classic for Crohn disease.' },
          { label: 'Other Crohn buzzwords', value: [
              'Skip lesions',
              'Squaring of folds (early, obstructive lymphedema)',
              'Proud loops (fat proliferation)',
              'String sign (terminal ileum narrowing)',
              'Pseudodiverticula (anti-mesenteric side)',
              'Filiform polyps',
            ] },
          ],
          findings: [
            'Cobblestoning represents the combination of deep longitudinal and transverse ulcers with intervening edematous mucosal islands; it is best demonstrated on barium but also visible on CT. Pseudodiverticula form on the anti-mesenteric side, where the wall bulges opposite the scarred, diseased mesenteric wall.',
          ],
          pearl: 'String sign reflects severe terminal ileum narrowing from edema, spasm, and fibrosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cobblestone-appearance-hollow-viscera',
          tags: ['barium', 'ct', 'large-bowel', 'crohn', 'small-bowel'],
        },
      },
      {
        id: 'abd-gi-039',
        front: {
          question: 'What is toxic megacolon: causes, key CT findings, and a critical management point?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Causes', value: [
              'Ulcerative colitis (primary cause)',
              'Crohn\'s disease',
              'C. difficile',
            ] },
          { label: 'Key CT findings', value: 'Colonic dilation over 6 cm, usually the transverse colon, with loss of haustra and pseudopolyps.' },
          { label: 'Critical management point', value: 'Do NOT perform barium enema, due to perforation risk.' },
          ],
          findings: [
            'Inflammation through the whole wall paralyzes the colon, so it balloons with gas.',
          ],
          pearl: 'Peritonitis can occur without perforation, a testable point.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/toxic-megacolon',
          tags: ['ct', 'xray', 'large-bowel', 'colitis', 'emergency'],
        },
      },
      {
        id: 'abd-gi-040',
        front: {
          question: 'What is sigmoid volvulus vs. cecal volvulus: demographics, imaging appearance, and classic buzzwords?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Sigmoid volvulus', 'Cecal volvulus'],
          rows: [
            { label: 'Demographics', values: ['Elderly/nursing home patients, chronic constipation', 'Younger patients (20-40), long mesentery'] },
            { label: 'Imaging buzzword', values: ['Coffee bean sign (inverted 3 sign)', 'No equivalent named sign'] },
            { label: 'Direction', values: ['Points to RUQ', 'Points to LUQ'] },
            { label: 'Recurrence/management', values: ['50% recurrence after decompression', 'Requires surgery'] },
          ],
          },
          findings: [
            'The coffee bean is the twisted, gas-filled loop; Frimann-Dahl\'s sign is its walls converging on the twist.',
            'Ogilvie syndrome is the mimic: diffuse dilation with no twist.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/sigmoid-volvulus',
          tags: ['xray', 'ct', 'large-bowel', 'volvulus', 'emergency'],
        },
      },
      {
        id: 'abd-gi-041',
        front: {
          question: 'What is colon cancer\'s classic barium appearance, and how do right-sided vs. left-sided colon cancers differ clinically?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'Classic barium appearance', value: '"Apple core" lesion: an annular constricting lesion with overhanging edges.' },
          ],
          comparisonTable: {
          columns: ['Right-sided colon cancer', 'Left-sided colon cancer'],
          rows: [
            { label: 'Clinical presentation', values: ['Bleeds (anemia, bloody stools)', 'Obstructs'] },
          ],
          },
          findings: [
            'Colorectal adenocarcinoma is the #2 cause of cancer death overall. On CT, colon metastases to the liver are classically T1 dark, T2 mildly bright (\'evil grey\'), with heterogeneous non-progressive enhancement, sometimes showing a target sign.',
          ],
          pearl: 'Large bowel intussusception in an adult is malignancy until proven otherwise, and colorectal cancer is the most common primary tumor to metastasize to the liver.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/colorectal-carcinoma',
          tags: ['ct', 'barium', 'large-bowel', 'cancer', 'adenocarcinoma'],
        },
      },
      {
        id: 'abd-gi-042',
        front: {
          question: 'How is rectal cancer staged with MRI, and what is the critical T-stage that changes management?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'MRI staging approach', value: 'T2-weighted sequences only; contrast does not change staging.' },
          { label: 'Critical T-stage', value: 'T3: tumor breaks through the muscularis propria into perirectal fat, triggering neoadjuvant chemoradiation before surgery.' },
          ],
          findings: [
            'Nodes over 5 mm in the perirectal fat are considered abnormal. Rectal cancer staging by MRI also defines the surgical approach: tumors 5 cm or less from the anorectal angle (low rectal cancer) require abdominoperineal resection with colostomy, while tumors over 5 cm (high rectal cancer) allow low anterior resection with continence preserved. Both require total mesorectal excision (TME). MRI is preferred for local staging; CT is preferred for distant metastases.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/rectal-carcinoma',
          tags: ['mri', 'rectum', 'cancer', 'staging', 't2'],
        },
      },
      {
        id: 'abd-gi-043',
        front: {
          question: 'What are the imaging findings of C. difficile colitis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'CT', value: '"Accordion sign": alternating bands of high and low attenuation in the colon, representing contrast trapped between thickened folds.' },
          { label: 'Barium', value: 'Thumbprinting, ulceration, irregularity.' },
          { label: 'Clinical context', value: 'Classically occurs after antibiotic therapy, associated with a very high WBC count.' },
          ],
          findings: [
            'C. difficile produces toxins that cause pseudomembranous colitis. The CT accordion sign represents thickened haustra trapping contrast between the mucosal folds; the colitis is often pancolonic.',
          ],
          pearl: 'Severe cases can progress to toxic megacolon.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pseudomembranous-colitis',
          tags: ['ct', 'large-bowel', 'infection', 'cdiff', 'colitis'],
        },
      },
      {
        id: 'abd-gi-044',
        front: {
          question: 'What is the classic imaging of appendicitis on CT, and what is the threshold diameter?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Threshold diameter', value: 'Appendiceal diameter greater than 6 mm.' },
          { label: 'Other CT findings', value: [
              'Periappendiceal fat stranding',
              'Wall thickening',
              'Possible fecalith',
            ] },
          ],
          findings: [
            'On ultrasound, the inflamed appendix is a non-compressible, blind-ending tubular structure over 6 mm in diameter. On CT, secondary signs (fat stranding, free fluid, phlegmon/abscess) are often more reliable than diameter alone. A fecalith (calcified appendicolith) in the right lower quadrant in the appropriate clinical setting is highly suggestive.',
          ],
          pearl: 'In pregnancy, MRI without contrast is the imaging test of choice.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/acute-appendicitis',
          tags: ['ct', 'us', 'appendix', 'appendicitis', 'emergency'],
        },
      },
      {
        id: 'abd-gi-045',
        front: {
          question: 'Describe the polyposis syndromes: FAP, Gardner, Turcot, Lynch (HNPCC), Peutz-Jeghers, and Cowden.',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'FAP', clarifier: 'Hundreds of polyps; 100% colon cancer before age 40; hyperplastic gastric and adenomatous bowel polyps; desmoid tumors' },
            { label: 'Gardner syndrome', clarifier: 'FAP + desmoids + osteomas + papillary thyroid cancer' },
            { label: 'Turcot syndrome', clarifier: 'FAP + gliomas/medulloblastomas' },
            { label: 'Lynch syndrome (HNPCC)', clarifier: 'DNA mismatch repair defect; solitary right-sided colon cancer; endometrial cancer' },
            { label: 'Peutz-Jeghers syndrome', clarifier: 'Hamartomas + mucocutaneous pigmentation + GI/pancreatic/gynecologic cancer' },
            { label: 'Cowden syndrome', clarifier: 'Hamartomas + breast and thyroid cancer + Lhermitte-Duclos disease' },
          ],
          findings: [
            'Desmoid tumors in Gardner syndrome arise at surgical sites post-colectomy and are fatal in 10% of patients; they are locally invasive but not metastatic. Lynch syndrome cancers are typically solitary, right-sided, and carry a better prognosis than sporadic colon cancer.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/familial-adenomatous-polyposis',
          tags: ['ct', 'large-bowel', 'genetics', 'polyposis', 'syndrome'],
        },
      },
      {
        id: 'abd-gi-046',
        front: {
          question: 'Differentiate epiploic appendagitis from omental infarction on CT.',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Epiploic appendagitis', 'Omental infarction'],
          rows: [
            { label: 'Appearance', values: ['Fat-containing oval lesion with a central high-density dot (thrombosed vessel) and surrounding inflammation', 'Larger, more oval, may be more diffuse'] },
            { label: 'Typical location', values: ['Adjacent to the colon (usually sigmoid/descending)', 'Right-sided (ROI = right omental infarct)'] },
            { label: 'Bowel wall', values: ['No significant bowel wall thickening', 'No significant bowel wall thickening'] },
            { label: 'Management', values: ['Self-limiting', 'Self-limiting'] },
          ],
          },
          findings: [
            'Epiploic appendages are fat-filled peritoneal outpouchings along the serosal surface of the colon; torsion or thrombosis causes focal fat necrosis, and the central high-attenuation dot represents the thrombosed feeding vessel. The absence of significant bowel wall thickening distinguishes epiploic appendagitis from diverticulitis. Omental infarction tends to be larger and more diffuse with a whirling appearance.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/epiploic-appendagitis',
          tags: ['ct', 'large-bowel', 'fat-necrosis', 'epiploic', 'peritoneum'],
        },
      },
      {
        id: 'abd-gi-047',
        front: {
          question: 'What is neutropenic colitis (typhlitis), who gets it, and what does it look like on CT?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Typhlitis (neutropenic colitis)', value: 'Infection/inflammation limited to the cecum.' },
          { label: 'Who gets it', value: 'Patients with severe neutropenia (chemotherapy, transplant patients).' },
          { label: 'CT appearance', value: 'Cecal wall thickening with pericolonic inflammation, often with pneumatosis.' },
          ],
          findings: [
            'Typhlitis (Greek: typhlon = cecum) occurs when severely neutropenic patients cannot mount an immune response against bacteria that normally colonize the cecum. The cecum is preferentially involved because of its large surface area and relative stasis. CT findings include cecal wall thickening over 3 mm, mucosal hyperenhancement, and pericolonic fat stranding.',
          ],
          pearl: 'In typhlitis, pneumatosis suggests the wall is dying and perforation is near.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/neutropenic-colitis',
          tags: ['ct', 'large-bowel', 'infection', 'neutropenia', 'oncology'],
        },
      },
      {
        id: 'abd-gi-048',
        front: {
          question: 'What is pseudomyxoma peritonei: cause, CT appearance, and classic buzzword?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Pseudomyxoma peritonei', value: 'Gelatinous ascites from mucinous tumor implants.' },
          { label: 'Most common cause', value: 'Ruptured appendiceal mucocele (mucinous cystadenoma).' },
          { label: 'CT buzzword', value: 'Scalloped appearance of the liver, from external compression by mucinous deposits.' },
          ],
          findings: [
            'Mucinous neoplasms of the appendix, ovary, colon, and pancreas can rupture or metastasize to produce gelatinous mucin throughout the peritoneal cavity. The mucinous material fills the peritoneal recesses and scallops the liver surface, displacing bowel centrally.',
          ],
          pearl: 'Recurrent bowel obstruction is a common complication; the appendix is the most common primary source, followed by colon, ovary, then pancreas (least common).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pseudomyxoma-peritonei',
          tags: ['ct', 'peritoneum', 'appendix', 'mucinous', 'ascites'],
        },
      },
      {
        id: 'abd-gi-049',
        front: {
          question: 'What infections preferentially involve the duodenum/proximal small bowel vs. the terminal ileum?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Duodenum/proximal small bowel', clarifier: 'Giardia, Strongyloides' },
            { label: 'Terminal ileum', clarifier: 'TB (also causes "coned cecum"), Yersinia' },
            { label: 'Cecum/ascending colon, spares terminal ileum', clarifier: 'Amebiasis (Entamoeba histolytica)' },
          ],
          findings: [
            'Giardia infects the proximal small bowel, causing fold thickening and spasm on barium. TB (Mycobacterium tuberculosis) characteristically affects the ileocecal region, causing the \'coned cecum\' appearance. Yersinia causes terminal ileitis mimicking Crohn\'s.',
          ],
          pearl: 'Amebiasis distinctly spares the terminal ileum, which helps distinguish it from Crohn\'s.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gastrointestinal-tuberculosis',
          tags: ['barium', 'small-bowel', 'infection', 'tb', 'giardia'],
        },
      },
      {
        id: 'abd-biliary-005',
        front: {
          question: 'Which two infections cause a "coned cecum", and how do they differ?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Entamoeba histolytica', 'Tuberculosis'],
          rows: [
            { label: 'Location', values: ['Cecum + ascending colon; spares the terminal ileum', 'Ileocecal region + terminal ileum'] },
            { label: 'Classic signs', values: ['Flask-shaped ulcers', 'Fleischner sign (gaping IC valve), Stierlin sign (TI narrowing)'] },
          ],
          },
          findings: [
            'The coned cecum represents fibrosis and contraction of the cecum. Amebiasis is distinctive in that it affects the cecum but spares the terminal ileum, unlike TB and Crohn\'s.',
          ],
          pearl: 'Amebiasis spares the terminal ileum; TB (and Crohn disease) involve it.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/caecal-tuberculosis',
          tags: ['barium', 'large-bowel', 'infection', 'tb', 'ameba'],
        },
      },
      {
        id: 'abd-gi-072',
        front: {
          question: 'A patient with long-standing ulcerative colitis has an enlarged lymph node beside the colon. What should you suspect?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Suspect', value: 'Colorectal cancer' },
          ],
          findings: [
            'UC doesn\'t usually enlarge nodes (Crohn disease does), and its cancer risk is higher. A big node in UC is cancer until proven otherwise.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/ulcerative-colitis',
        },
      },
      {
        id: 'abd-gi-073',
        front: {
          question: 'Mouth and genital ulcers, Crohn-like ulcers in the ileocecal region, and a pulmonary artery aneurysm. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Behçet disease' },
          ],
          findings: [
            'It is a vasculitis of vessels of every size. In the gut it favors the ileocecal region, so it can look just like Crohn disease.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/behcet-disease-2',
        },
      },
      {
        id: 'abd-gi-074',
        front: {
          question: 'Ultrasound shows a cystic, tube-shaped mass at the tip of the cecum with layered internal echoes (onion skin). Diagnosis, and what can it lead to?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Appendiceal mucocele' },
          { label: 'Risk', value: 'Rupture, causing pseudomyxoma peritonei' },
          ],
          findings: [
            'A mucinous tumor fills the appendix with mucin laid down in layers. Curved calcification in its wall on CT is another clue.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/appendiceal-mucocele-2',
        },
      },
      {
        id: 'abd-gi-075',
        front: {
          question: 'An elderly inpatient has massive dilation of the whole colon but no transition point. Diagnosis, and the main danger?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Colonic pseudo-obstruction (Ogilvie syndrome)' },
          { label: 'Danger', value: 'Cecal ischemia and perforation' },
          ],
          findings: [
            'It is a motility failure after serious illness or surgery, not a blockage, which is why no transition point is found.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/colonic-pseudo-obstruction-1',
        },
      },
      {
        id: 'abd-gi-076',
        front: {
          question: 'Clusters of phleboliths around the rectum in a young adult. Diagnosis, and which syndromes go with it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Rectal cavernous hemangioma' },
          { label: 'Syndromes', value: 'Klippel-Trenaunay; blue rubber bleb nevus' },
          ],
          findings: [
            'Phleboliths are calcified clots in slow-flowing venous channels. The lesion is rare but can bleed heavily.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/klippel-trenaunay-syndrome-1',
        },
      },
      {
        id: 'abd-gi-077',
        front: {
          question: 'An immunosuppressed patient has colitis with deep colonic ulcers. Likely organism, and the main risk?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Organism', value: 'CMV' },
          { label: 'Risk', value: 'Perforation' },
          ],
          findings: [
            'CMV infects the small vessels in the wall, so the ulcers are deep and ischemic. Biopsy shows Cowdry type A inclusions.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/gastrointestinal-cytomegalovirus-infection',
        },
      },
      {
        id: 'abd-gi-078',
        front: {
          question: 'An elderly woman has watery diarrhea with low sodium and potassium, and a large mass in the rectum. Name the syndrome.',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Syndrome', value: 'McKittrick-Wheelock syndrome (a secreting villous adenoma)' },
          ],
          findings: [
            'The villous adenoma pours out mucus rich in salt and potassium. Villous adenomas also carry the highest cancer risk of the adenoma types.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/colorectal-villous-polyps',
        },
      },
      {
        id: 'abd-gi-079',
        front: {
          question: 'A smooth submucosal colon mass measures fat density on CT. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Colonic lipoma' },
          ],
          findings: [
            'Fat density makes the diagnosis, and it is the second most common benign colon tumor after adenoma. A large one can lead an intussusception.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/colonic-lipoma-1',
        },
      },
      {
        id: 'abd-gi-080',
        front: {
          question: 'Rectal cancer is almost always adenocarcinoma. If the pathology says squamous cell carcinoma, what is the likely cause?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Cause', value: 'HPV (the tumor arises from the anal canal)' },
          ],
          findings: [
            'About 98% of rectal cancers are adenocarcinoma. Squamous cell cancer comes from the squamous lining of the anal canal, which HPV infects.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/anal-cancer',
        },
      },
      {
        id: 'abd-gi-081',
        front: {
          question: 'An older adult has polyps throughout the stomach, small bowel and colon, plus hair loss, nail changes and skin pigmentation. Syndrome?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Syndrome', value: 'Cronkhite-Canada syndrome' },
          ],
          findings: [
            'Unlike the other polyposis syndromes, it isn\'t inherited and starts late in life. The skin, hair and nail changes are the giveaway.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/cronkhite-canada-syndrome-1',
        },
      },
      {
        id: 'abd-gi-085',
        front: {
          question: 'Cecal volvulus vs cecal bascule: what is the difference?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Cecal volvulus', 'Cecal bascule'],
          rows: [
            { label: 'Mechanism', values: ['The cecum twists on its mesentery', 'The cecum folds forward and up, without a twist'] },
            { label: 'Mesenteric whirl', values: ['Present', 'Absent'] },
          ],
          },
          findings: [
            'Both put a dilated cecum in the mid abdomen. Many surgeons doubt the bascule exists and see it as a local ileus.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/caecal-bascule',
        },
      },
      {
        id: 'abd-gi-086',
        front: {
          question: 'A single juvenile polyp vs juvenile polyposis syndrome: how do they differ?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Sporadic juvenile polyp', 'Juvenile polyposis syndrome'],
          rows: [
            { label: 'Number', values: ['Usually one', 'Many'] },
            { label: 'Cancer risk', values: ['None', 'Higher colorectal and gastric cancer risk'] },
          ],
          },
          findings: [
            '"Juvenile" names the polyp type (a hamartoma), not the patient\'s age. Many polyps mean an inherited syndrome and lifelong screening.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/juvenile-polyposis-syndrome',
        },
      },
      {
        id: 'abd-gi-087',
        front: {
          question: 'Ischemic colitis: which watershed areas are most often hit, and which part is usually spared?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Watershed areas', value: 'Splenic flexure; rectosigmoid junction' },
          { label: 'Spared', value: 'The rectum' },
          ],
          findings: [
            'Watershed areas sit at the edge of two arterial territories. The rectum has a dual blood supply, so rectal involvement points to another cause.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/ischaemic-colitis',
        },
      },
      {
        id: 'abd-gi-088',
        front: {
          question: 'An elderly bedbound patient has a large fecal mass distending the rectosigmoid, with wall thickening and stranding. Diagnosis, and the danger?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Stercoral colitis' },
          { label: 'Danger', value: 'Pressure necrosis and perforation' },
          ],
          findings: [
            'Hard stool presses on the wall and cuts off its blood supply. Free air or a wall defect next to the stool mass means perforation.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/stercoral-colitis',
        },
      },
    ],
  },

  // ============================================================
  // LIVER
  // ============================================================
  {
    id: 'abd-liver',
    label: 'Liver',
    cards: [
      {
        id: 'abd-liver-001',
        front: {
          question: 'What is the Couinaud liver segmentation system, and which hepatic vein divides which segments?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Couinaud system', value: 'A functional liver segmentation system, where each of the 8 segments has independent arterial inflow, portal venous inflow, biliary drainage, and hepatic venous outflow, allowing independent resection.' },
          { label: 'Right hepatic vein', value: 'Divides segments 7/8 and 6/5.' },
          { label: 'Middle hepatic vein (Cantlie\'s line)', value: 'Divides segments 4a/8 and 4b/5.' },
          { label: 'Left hepatic vein/falciform ligament', value: 'Divides segments 4a/2 and 4b/3.' },
          { label: 'Portal vein', value: 'Divides the liver into upper and lower segments.' },
          ],
          findings: [
            'Cantlie\'s line runs from the IVC to the middle of the gallbladder fossa and divides the liver into functional left and right lobes. The caudate lobe (segment 1) is unique in receiving branches from both the right and left portal veins.',
          ],
          pearl: 'The caudate lobe drains directly to the IVC, which is why it is spared in Budd-Chiari syndrome.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hepatic-segments',
          tags: ['anatomy', 'liver', 'couinaud', 'segments', 'hepatic-vein'],
        },
      },
      {
        id: 'abd-liver-002',
        front: {
          question: 'What is the most common benign liver neoplasm, and what are its characteristic imaging features?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common benign liver neoplasm', value: 'Hepatic hemangioma.' },
          { label: 'Ultrasound', value: 'Hyperechoic (65% of cases); no internal Doppler flow.' },
          { label: 'CT/MRI', value: 'Peripheral nodular discontinuous enhancement filling in by 15 minutes, matching blood pool signal.' },
          ],
          findings: [
            'Hemangiomas are composed of blood-filled vascular channels and favor women 5:1; they may enlarge during pregnancy. On MRI, they are markedly T2 bright (the \'light bulb\' sign). Atypical hemangiomas can show a \'reverse target sign\' (hyperechoic periphery, hypoechoic center on ultrasound).',
          ],
          pearl: 'Hemangiomas are rare in cirrhotic livers, rarely calcify, and FNA yields only blood, so core biopsy is needed if tissue is required.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hepatic-haemangioma',
          tags: ['us', 'ct', 'mri', 'liver', 'hemangioma', 'benign'],
        },
      },
      {
        id: 'abd-liver-003',
        front: {
          question: 'What are the classic MRI features of focal nodular hyperplasia (FNH)?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'T1/T2 signal', value: 'Isointense, the "stealth lesion."' },
          { label: 'Arterial phase', value: 'Homogeneous enhancement.' },
          { label: 'Central scar', value: 'T2 bright, enhances on delayed images.' },
          { label: 'Doppler US', value: 'Spoke-wheel pattern.' },
          { label: 'Hepatobiliary phase (Eovist/Primovist)', value: 'Bright, from retained contrast.' },
          ],
          findings: [
            'FNH is the second most common benign liver lesion, believed to be an AVM-related hamartomatous response. It contains normal hepatocytes, hence OATP uptake and Eovist enhancement on delayed phase, abnormally arranged bile ducts, and Kupffer cells, hence sulfur colloid uptake in 30-40% of cases.',
          ],
          pearl: 'Unlike adenoma, FNH isn\'t caused by OCPs. Its scar is T2 bright and enhances late; the fibrolamellar HCC scar is T2 dark and doesn\'t enhance.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/focal-nodular-hyperplasia',
          tags: ['mri', 'ct', 'liver', 'fnh', 'benign'],
        },
      },
      {
        id: 'abd-liver-004',
        front: {
          question: 'What are the distinguishing features of hepatic adenoma, and what determines its management?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Distinguishing features', value: 'A solitary lesion in a woman on OCPs or a man on anabolic steroids; contains fat on in/out-phase MRI.' },
          { label: 'Management', value: 'Under 5 cm: observation. Over 5 cm: resection, due to bleeding risk and rare malignant degeneration.' },
          ],
          findings: [
            'Hepatic adenomas are benign hepatocellular tumors with a propensity to bleed, since they lack a true capsule. Signal dropout on out-of-phase MRI (fat content) helps distinguish adenoma from HCC, though no imaging method reliably differentiates the two. The most common location is the right lobe (75%). Subtypes include HNF1A-mutated, beta-catenin-mutated (malignant potential), and inflammatory.',
          ],
          pearl: 'Multiple adenomas suggest glycogen storage disease (von Gierke) or adenomatosis, and adenomas regress with OCP cessation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hepatocellular-adenoma',
          tags: ['mri', 'ct', 'liver', 'adenoma', 'benign'],
        },
      },
      {
        id: 'abd-liver-005',
        front: {
          question: 'What are the LI-RADS categories and what are the major features of HCC on CT/MRI?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Major features of HCC', value: [
              'Arterial phase hyperenhancement (APHE)',
              'Washout on portal venous/delayed phase',
              'Capsule appearance',
              'Threshold growth (over 50% in 6 months)',
            ] },
          { label: 'LI-RADS categories', value: 'LI-RADS 5 means definitely HCC; in a cirrhotic liver, a nodule with all major features is diagnosed as HCC without biopsy.' },
          ],
          findings: [
            'HCC develops along a sequence from regenerative to dysplastic to HCC nodules, progressively relying on arterial supply. On MRI, the progression is T2 dark (regenerative) to T2 bright (HCC). On Eovist delayed phase, HCC is dark (lost OATP) except well-differentiated HCC, which retains OATP and appears bright.',
          ],
          pearl: 'HCC invades the portal vein (as opposed to cholangiocarcinoma, which encases it), and AFP is elevated in 80-95% of cases.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hepatocellular-carcinoma',
          tags: ['ct', 'mri', 'liver', 'hcc', 'li-rads', 'cirrhosis'],
        },
      },
      {
        id: 'abd-liver-006',
        front: {
          question: 'Differentiate classic HCC from fibrolamellar HCC.',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Classic HCC', 'Fibrolamellar HCC'],
          rows: [
            { label: 'Liver background', values: ['Cirrhosis', 'No cirrhosis'] },
            { label: 'Age', values: ['Older (50s-60s)', 'Young (<35)'] },
            { label: 'AFP', values: ['Elevated', 'Normal'] },
            { label: 'Central scar', values: ['Rarely calcifies; no classic scar', 'Central scar, T2 dark, does NOT enhance; can calcify'] },
            { label: 'Portal vein', values: ['Invades', 'Does not typically invade'] },
            { label: 'Other', values: ['Worse prognosis', 'Gallium avid; better prognosis'] },
          ],
          },
          findings: [
            'Fibrolamellar HCC is a distinct variant with characteristic lamellar fibrous bands and a central scar. The scar is T2 dark and does not enhance on delayed imaging, distinguishing it from the T2-bright enhancing scar of FNH. It occurs in a non-cirrhotic liver in young patients, often presenting as an incidental or palpable mass.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/fibrolamellar-hepatocellular-carcinoma',
          tags: ['ct', 'mri', 'liver', 'hcc', 'fibrolamellar'],
        },
      },
      {
        id: 'abd-liver-007',
        front: {
          question: 'What are the classic imaging features of cholangiocarcinoma?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Imaging features', value: [
              'Delayed enhancement (scar-like tumor)',
              'Peripheral biliary duct dilation',
              'Liver capsular retraction',
              'No tumor capsule',
            ] },
          { label: 'Klatskin tumor', value: 'A cholangiocarcinoma at the bifurcation of the right and left hepatic ducts.' },
          { label: 'Portal vein involvement', value: 'Cholangiocarcinoma encases the portal vein, whereas HCC invades it.' },
          ],
          findings: [
            'Cholangiocarcinoma is a cancer of the bile duct epithelium with abundant fibrous stroma; its delayed enhancement pattern mirrors cardiac scar, and the desmoplastic tumor causes capsular retraction, a key distinguishing feature from HCC. Risk factors include PSC (West), recurrent pyogenic cholangitis (East), Caroli disease, clonorchis, and Thorotrast, with the UC to PSC to cholangiocarcinoma pathway being a classic association.',
          ],
          pearl: 'Painless jaundice is the classic buzzword, the same as for pancreatic head cancer.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cholangiocarcinoma',
          tags: ['ct', 'mri', 'liver', 'cholangiocarcinoma', 'biliary'],
        },
      },
      {
        id: 'abd-liver-008',
        front: {
          question: 'What are the CT and MRI features of hepatic metastases, and which primary tumors are hypervascular vs. hypovascular on US?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common primary', value: 'Colon cancer is the most common cause of liver metastases overall.' },
          { label: 'Calcified metastases', value: 'Mucinous tumors (colon, ovary, pancreas).' },
          { label: 'Hyperechoic (hypervascular) on US', value: [
              'Renal cell carcinoma',
              'Melanoma',
              'Carcinoid',
              'Choriocarcinoma',
              'Thyroid',
              'Islet cell',
            ] },
          { label: 'Hypoechoic on US', value: [
              'Colon',
              'Lung',
              'Pancreas',
            ] },
          ],
          findings: [
            'Liver metastases appear as hypoattenuating lesions on portal venous phase CT (T1 dark, T2 \'evil grey\'), sometimes with a target sign. Hypervascular metastases enhance in the arterial phase, while colon metastases, the most common overall, are typically hypovascular.',
          ],
          pearl: 'A lesion too small to characterize is 90-95% benign even in cancer patients.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hepatic-metastases',
          tags: ['ct', 'us', 'liver', 'mets', 'cancer'],
        },
      },
      {
        id: 'abd-liver-009',
        front: {
          question: 'What are the morphologic changes of cirrhosis on CT/MRI?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Atrophy', value: 'Right lobe and medial left lobe (segment 4).' },
          { label: 'Hypertrophy', value: 'Caudate lobe (segment 1) and lateral left segments (2, 3).' },
          { label: 'Other morphologic changes', value: [
              'Wide hepatic fissures',
              'Large gallbladder fossa',
              'Caudate-to-right-lobe ratio over 0.75 (99% specific for cirrhosis)',
            ] },
          { label: 'Associated findings', value: [
              'Portal hypertension',
              'Varices',
              'Splenomegaly',
              'Ascites',
            ] },
          ],
          findings: [
            'Fibrosis preferentially compresses the right portal vein, which has a longer intrahepatic course, causing right lobe atrophy and compensatory caudate and lateral left lobe hypertrophy. The posterior hepatic notch and wide perihilar region are characteristic morphologic changes.',
          ],
          pearl: 'In advanced cirrhosis, benign lesions like cysts and hemangiomas are "squeezed out," so any remaining lesion warrants higher suspicion for HCC.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hepatic-cirrhosis',
          tags: ['ct', 'mri', 'liver', 'cirrhosis', 'morphology'],
        },
      },
      {
        id: 'abd-liver-010',
        front: {
          question: 'What is Budd-Chiari syndrome, and what are the classic CT/MRI findings?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Budd-Chiari syndrome', value: 'Hepatic vein thrombosis causing outflow obstruction; most commonly idiopathic or from a hypercoagulable state.' },
          { label: 'CT/MRI findings', value: [
              'Caudate lobe hypertrophy (spared, drains directly to the IVC)',
              '"Flip-flop" pattern on portal phase (low central, high peripheral attenuation)',
              'Nutmeg liver pattern',
              'Ascites',
            ] },
          ],
          findings: [
            'Budd-Chiari results in centrilobular congestion and necrosis. The caudate lobe is massively enlarged because its own hepatic veins drain directly to the IVC, independent of the obstructed main hepatic veins. Regenerative nodules in Budd-Chiari are T1 bright, T2 dark, distinguishing them from HCC (T2 bright).',
          ],
          pearl: 'Many (often more than 10) small (under 4 cm) T1-bright nodules favor benign regenerative nodules over HCC. Think of Budd-Chiari in a pregnant or hypercoagulable patient.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/budd-chiari-syndrome',
          tags: ['ct', 'mri', 'us', 'liver', 'budd-chiari', 'vascular'],
        },
      },
      {
        id: 'abd-liver-011',
        front: {
          question: 'How do you differentiate portal venous gas from pneumobilia on CT?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Portal venous gas', 'Pneumobilia'],
          rows: [
            { label: 'Location', values: ['Peripheral, within 2 cm of the liver capsule', 'Central, near the porta hepatis'] },
            { label: 'Mechanism', values: ['Portal blood flows into the liver periphery', 'Bile flows out of the liver toward the porta hepatis'] },
            { label: 'Significance', values: ['Ominous; classically associated with bowel necrosis (look for pneumatosis intestinalis), though can be benign (COPD, colitis)', 'Usually benign, from prior intervention (biliary sphincterotomy, choledochoduodenostomy, fistula)'] },
          ],
          },
          findings: [
            'Air follows the direction of flow of the fluid that normally occupies each structure, which explains why portal venous gas is peripheral and pneumobilia is central.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/portal-venous-gas',
          tags: ['ct', 'liver', 'air', 'portal-venous-gas', 'pneumobilia'],
        },
      },
      {
        id: 'abd-liver-012',
        front: {
          question: 'What are the MRI characteristics of primary vs. secondary hemochromatosis?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Primary hemochromatosis', 'Secondary hemochromatosis'],
          rows: [
            { label: 'Mechanism', values: ['Genetic; increased GI iron absorption', 'Acquired; chronic transfusions or inflammation'] },
            { label: 'Organs affected', values: ['Liver + pancreas; spleen spared', 'Liver + spleen; pancreas spared'] },
          ],
          },
          findings: [
            'Iron causes T1 and T2 shortening, making affected organs appear dark on MRI. In primary hemochromatosis, excess dietary iron deposits in liver, pancreas, heart, thyroid, and pituitary. In secondary hemochromatosis, iron is deposited by the reticuloendothelial system (macrophages), concentrated in liver and spleen. Gradient echo is the most sensitive sequence for iron detection.',
          ],
          pearl: 'Iron drops signal on in-phase imaging (TE 4.4 ms at 1.5T), the opposite of fat dropout on out-of-phase imaging.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/haemochromatosis',
          tags: ['mri', 'liver', 'iron', 'hemochromatosis', 'metabolic'],
        },
      },
      {
        id: 'abd-liver-013',
        front: {
          question: 'How is hepatic steatosis diagnosed on CT and MRI?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'CT (non-contrast)', value: 'Liver attenuation under 40 HU ("slam dunk").' },
          { label: 'CT (contrast)', value: 'Liver attenuation over 25 HU less than spleen on portal venous phase.' },
          { label: 'Ultrasound', value: 'Liver brighter than the right kidney.' },
          { label: 'MRI', value: 'Signal dropout on out-of-phase images (fat drops out at TE 2.2 ms at 1.5T).' },
          ],
          findings: [
            'Hepatic steatosis is very common in Western countries from obesity, diabetes, alcohol, chemotherapy, steroids, and cystic fibrosis. Focal fatty sparing or infiltration occurs adjacent to the gallbladder fossa or ligamentum teres. In-phase/out-of-phase imaging exploits the chemical shift of fat and water protons.',
          ],
          pearl: 'Maximum signal loss occurs at 50% fat infiltration; above that, signal loss paradoxically decreases.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hepatic-steatosis',
          tags: ['ct', 'mri', 'us', 'liver', 'steatosis', 'fatty-liver'],
        },
      },
      {
        id: 'abd-liver-014',
        front: {
          question: 'What is the "nutmeg liver" and what are the four conditions that cause it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Nutmeg liver', value: 'Inhomogeneous, mottled liver parenchyma from central venous congestion.' },
          { label: 'Four causes', value: [
              'Budd-Chiari syndrome',
              'Hepatic veno-occlusive disease',
              'Right heart failure/passive congestion',
              'Constrictive pericarditis',
            ] },
          ],
          findings: [
            'The nutmeg pattern reflects centrilobular congestion and necrosis with relative sparing of the periportal areas; on CT, there is heterogeneous enhancement with a reticular or mottled pattern.',
          ],
          pearl: 'Passive hepatic congestion from right heart failure causes reflux of contrast into the hepatic veins and IVC on CT, a key finding; massive caudate hypertrophy is seen in Budd-Chiari, PSC, and PBC.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/nutmeg-liver',
          tags: ['ct', 'liver', 'vascular', 'congestion', 'budd-chiari'],
        },
      },
      {
        id: 'abd-liver-015',
        front: {
          question: 'What are the infection buzzwords for hepatic abscesses on CT and US?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Pyogenic', clarifier: 'double target sign on CT (central low density, rim enhancement, surrounding hypodensity); gas highly suggestive' },
            { label: 'Amebic', clarifier: 'extra-hepatic extension' },
            { label: 'Candida', clarifier: 'bull\'s eye on US' },
            { label: 'Hydatid', clarifier: 'water lily sign, sand storm sign on CT' },
            { label: 'Schistosomiasis', clarifier: 'tortoise shell pattern' },
          ],
          findings: [
            'Pyogenic abscesses predominantly involve the right hepatic lobe, from the longer right portal vein course for hematogenous spread; a single abscess suggests Klebsiella, while multiple abscesses suggest E. coli. Amebic abscesses in the left lobe should be emergently drained for risk of pericardial rupture. Hydatid cysts show a mother cyst with daughter cysts.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/hepatic-abscess-1',
          tags: ['ct', 'us', 'liver', 'abscess', 'infection'],
        },
      },
      {
        id: 'abd-liver-016',
        front: {
          question: 'What is the OATP transporter system and why does it matter for Eovist (Gd-EOB-DTPA) MRI?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'OATP (organic anion transporting polypeptide)', value: 'A transporter that takes up hepatobiliary contrast into normal hepatocytes.' },
          { label: 'Significance for Eovist (Gd-EOB-DTPA) MRI', value: 'Normal liver is bright on the 20-minute Eovist delayed phase; HCC is dark (lost OATP); FNH is bright (retained OATP), with well-differentiated HCC as an exception that also stays bright.' },
          ],
          findings: [
            'Eovist/Primovist has a dual mechanism: an extracellular early phase, like standard gadolinium, and a hepatocyte-specific delayed phase at 20 minutes, with about 55% excreted into bile. Lesions without functioning hepatocytes (metastases, most HCCs, cysts) appear dark against the bright background, while FNH appears bright because it contains normal, though disorganized, hepatocytes with intact OATP.',
          ],
          pearl: 'Eovist is especially useful for FNH characterization, bile leak detection, and detecting new metastases.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gadoxetic-acid',
          tags: ['mri', 'liver', 'contrast', 'eovist', 'hepatobiliary'],
        },
      },
      {
        id: 'abd-liver-017',
        front: {
          question: 'What is portal hypertension, what are the threshold pressures, and what are the causes classified by location?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Portal hypertension', value: 'A hepatic venous pressure gradient over 6-8 mmHg.' },
          { label: 'Threshold for varices/ascites', value: 'Over 12 mmHg.' },
          { label: 'Causes by location', value: [
              'Pre-hepatic: portal vein thrombosis',
              'Hepatic: cirrhosis (alcohol is #1 in the US; schistosomiasis is #1 worldwide)',
              'Post-hepatic: Budd-Chiari syndrome, right heart failure',
            ] },
          ],
          findings: [
            'Portal hypertension leads to portosystemic collateral formation, including esophageal varices, gastric varices, caput medusae, and splenorenal shunts. In pre-hepatic portal hypertension, collaterals form above the obstruction.',
          ],
          pearl: 'Portal vein velocity under 15 cm/s (normal 20-40 cm/s) indicates slow flow from portal hypertension.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/portal-hypertension',
          tags: ['us', 'ct', 'liver', 'portal-hypertension', 'cirrhosis'],
        },
      },
      {
        id: 'abd-liver-018',
        front: {
          question: 'What are the key features of liver transplant complications on Doppler ultrasound?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Normal waveform', value: 'Rapid systolic upstroke, diastole-to-systole transition under 80 ms, resistive index (RI) 0.5-0.7, peak hepatic artery velocity under 200 cm/sec.' },
          { label: 'Hepatic artery thrombosis', value: 'The most feared complication, causing bile duct necrosis.' },
          { label: 'Syndrome of impending thrombosis', value: 'Progression from normal, to no diastolic flow, to tardus parvus, to loss of the waveform.' },
          { label: 'Tardus parvus', value: 'RI under 0.5; suggests stenosis is more likely than thrombosis.' },
          ],
          findings: [
            'In the transplanted liver, the hepatic artery, rather than the portal vein, is the primary blood supply to the bile ducts, so hepatic artery thrombosis causes bile duct ischemia and necrosis. Early thrombosis (under 15 days) is more severe; late thrombosis (years later) suggests chronic rejection or sepsis.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/hepatic-artery-thrombosis',
          tags: ['us', 'liver', 'transplant', 'doppler', 'vascular'],
        },
      },
      {
        id: 'abd-liver-019',
        front: {
          question: 'Which parts of the liver have no peritoneal covering, and why does an injury there matter?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Uncovered parts', value: 'Bare area; porta hepatis; gallbladder fossa' },
          { label: 'Why it matters', value: 'Bleeding from the bare area goes into the retroperitoneum' },
          ],
          findings: [
            'The bare area lies directly on the diaphragm. A laceration there can bleed with little or no free fluid in the peritoneal cavity.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/coronary-ligament-liver',
        },
      },
      {
        id: 'abd-liver-020',
        front: {
          question: 'What is the most common hepatic arterial variant, and the most common biliary variant?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Arterial', clarifier: 'Replaced right hepatic artery from the SMA' },
            { label: 'Biliary', clarifier: 'Right posterior duct draining into the left hepatic duct' },
          ],
          findings: [
            'Both matter before liver surgery or transplant, because an unrecognized variant can be tied off or cut.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/variant-hepatic-arterial-anatomy',
        },
      },
      {
        id: 'abd-liver-021',
        front: {
          question: 'How do you recognize the late arterial phase on liver CT, and why does it matter?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Recognize it', value: 'Contrast in the hepatic artery and portal vein, but not yet in the hepatic veins' },
          { label: 'Why', value: 'It is the key phase for HCC (arterial hyperenhancement)' },
          ],
          findings: [
            'It comes about 25 to 30 seconds after injection. The portal venous phase (about 70 seconds) is where washout and hypovascular mets show best.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/late-arterial-phase',
        },
      },
      {
        id: 'abd-liver-022',
        front: {
          question: 'On MRI, how do regenerative nodules, dysplastic nodules and HCC differ?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Regenerative', 'Dysplastic', 'HCC'],
          rows: [
            { label: 'T1 / T2', values: ['Dark / dark (iron)', 'Bright / dark', 'T2 bright'] },
            { label: 'Arterial enhancement', values: ['No', 'Usually no', 'Yes'] },
          ],
          },
          findings: [
            'As a nodule becomes cancer, it switches from portal to arterial blood and gains water. A T2-bright focus inside a T2-dark nodule ("nodule within a nodule") means HCC is starting.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/nodule-in-nodule-appearance-liver-2',
        },
      },
      {
        id: 'abd-liver-023',
        front: {
          question: 'Eovist vs MultiHance: how much goes into bile, and when do you image for a bile leak?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Eovist (gadoxetate)', 'MultiHance (gadobenate)'],
          rows: [
            { label: 'Biliary excretion', values: ['About 50%', 'About 5%'] },
            { label: 'Bile leak imaging', values: ['At 20 minutes', 'Much later (45 minutes to 3 hours)'] },
          ],
          },
          findings: [
            'Both act like ordinary extracellular agents at first. The more of the agent that goes into bile, the sooner the ducts light up.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/gadoxetate-disodium',
        },
      },
      {
        id: 'abd-liver-024',
        front: {
          question: 'Multifocal, bleeding liver tumors in a worker exposed to vinyl chloride. Diagnosis, and which other exposures are linked?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Hepatic angiosarcoma' },
          { label: 'Other exposures', value: 'Thorotrast; arsenic; radiation' },
          ],
          findings: [
            'It is the most common primary sarcoma of the liver. The tumors are vascular and fragile, so the patient may present with hemoperitoneum.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/hepatic-angiosarcoma',
        },
      },
      {
        id: 'abd-liver-025',
        front: {
          question: 'A multiloculated cystic liver mass with septations in a middle-aged woman. Diagnosis, and can imaging exclude cancer?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Biliary cystadenoma' },
          { label: 'Exclude cancer?', value: 'No, it can\'t be told apart from cystadenocarcinoma' },
          ],
          findings: [
            'Simple cysts don\'t have septa. Since cancer can\'t be ruled out on imaging, these are usually removed.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/mucinous-cystic-neoplasm-of-the-liver-and-biliary-system',
        },
      },
      {
        id: 'abd-liver-026',
        front: {
          question: 'A liver mass in a patient with tuberous sclerosis. Diagnosis, and does it always contain visible fat?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Hepatic angiomyolipoma' },
          { label: 'Fat', value: 'No, about half have none visible' },
          ],
          findings: [
            'Unlike renal AML, the liver version often lacks bulk fat, so it can mimic HCC or adenoma. When fat is present, it is bright on ultrasound.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/hepatic-angiomyolipoma-1',
        },
      },
      {
        id: 'abd-liver-027',
        front: {
          question: 'Multiple AVMs in the liver and lungs. Syndrome, and what is the classic complication of the lung AVMs?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Syndrome', value: 'Hereditary hemorrhagic telangiectasia (Osler-Weber-Rendu)' },
          { label: 'Lung AVM complication', value: 'Brain abscess' },
          ],
          findings: [
            'Lung AVMs let clots and bacteria skip the lung\'s filter and reach the brain. In the liver, the shunting greatly enlarges the hepatic artery.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/hereditary-haemorrhagic-telangiectasia',
        },
      },
      {
        id: 'abd-liver-028',
        front: {
          question: 'A young woman with pelvic inflammatory disease has RUQ pain, and CT shows enhancement of the front of the liver capsule. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Fitz-Hugh-Curtis syndrome' },
          ],
          findings: [
            'Gonorrhea or chlamydia spreads up the right paracolic gutter and inflames the liver capsule. Look in the pelvis for a tubo-ovarian abscess.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/fitz-hugh-curtis-syndrome',
        },
      },
      {
        id: 'abd-liver-029',
        front: {
          question: 'Ultrasound shows bright portal vein walls standing out against a dark, swollen liver ("starry sky"). Most likely cause?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Cause', value: 'Acute hepatitis' },
          ],
          findings: [
            'Edema darkens the liver, so the normally bright walls around the portal triads stand out. The sign is not specific.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/starry-sky-appearance-ultrasound-1',
        },
      },
      {
        id: 'abd-liver-030',
        front: {
          question: 'Budd-Chiari vs veno-occlusive disease: which veins are blocked, and what causes each?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Budd-Chiari', 'Veno-occlusive disease'],
          rows: [
            { label: 'Level', values: ['Main hepatic veins or IVC', 'Tiny hepatic venules; the main veins stay open'] },
            { label: 'Classic cause', values: ['A clotting tendency (pregnancy is the board classic)', 'Chemotherapy and radiation (marrow transplant); bush tea'] },
          ],
          },
          findings: [
            'In veno-occlusive disease, Doppler shows open hepatic veins, while portal flow can be slow, reversed or to-and-fro.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/sinusoidal-obstruction-syndrome-1',
        },
      },
      {
        id: 'abd-liver-031',
        front: {
          question: 'A tangle of small vessels replaces the portal vein at the porta hepatis. Name, and what does it tell you?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Name', value: 'Cavernous transformation of the portal vein' },
          { label: 'Meaning', value: 'The portal vein has been blocked for some time' },
          ],
          findings: [
            'Collateral veins grow around the clot and can refill the right and left portal branches. It marks a chronic, not a fresh, thrombosis.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/cavernous-transformation-of-the-portal-vein',
        },
      },
      {
        id: 'abd-liver-032',
        front: {
          question: 'A woman being treated for metastatic breast cancer develops a lumpy liver contour that looks cirrhotic. Name?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Name', value: 'Pseudocirrhosis' },
          ],
          findings: [
            'Treated liver mets shrink and scar, pulling the capsule in. Treated breast cancer is by far the most common cause, and portal hypertension can follow.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/pseudocirrhosis',
        },
      },
      {
        id: 'abd-liver-033',
        front: {
          question: 'A cirrhotic patient has edema of the right colon wall that looks like colitis. Diagnosis, and does it go away?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Portal hypertensive colopathy' },
          { label: 'Course', value: 'It resolves after liver transplant' },
          ],
          findings: [
            'Venous congestion swells the bowel wall. It favors the right colon because the left side drains off through more collaterals (splenorenal shunt, gastric varices).',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/portal-hypertensive-gastroenterocolopathy',
        },
      },
      {
        id: 'abd-liver-034',
        front: {
          question: 'In cirrhosis with reversed (hepatofugal) portal flow, where does the blood in the portal vein come from?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Source', value: 'The hepatic artery, shunted into portal branches' },
          ],
          findings: [
            'High resistance in the liver makes the artery open small links into the portal system. The same arterioportal shunting causes subcapsular THADs.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/hepatofugal-2',
        },
      },
      {
        id: 'abd-liver-035',
        front: {
          question: 'In a living donor liver transplant, which segments go to an adult and which to a child?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Adult', value: 'Right lobe (segments 5 to 8)' },
          { label: 'Child', value: 'Left lateral segment (segments 2 and 3)' },
          ],
          findings: [
            'A child needs far less liver volume. The donor\'s remaining liver regrows fast, nearly doubling within weeks.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/liver-transplantation',
        },
      },
      {
        id: 'abd-liver-036',
        front: {
          question: 'An AIDS patient has hypoechoic bands around the portal veins that look like dilated bile ducts. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Kaposi sarcoma' },
          ],
          findings: [
            'The tumor spreads along the portal tracts. Unlike dilated ducts, the bands don\'t connect to the biliary tree.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/kaposi-sarcoma',
        },
      },
      {
        id: 'abd-liver-037',
        front: {
          question: 'ADPKD vs ARPKD: what happens in the liver?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['ADPKD', 'ARPKD'],
          rows: [
            { label: 'Liver', values: ['Multiple cysts', 'Hepatic fibrosis'] },
          ],
          },
          findings: [
            'The fibrosis of ARPKD leads to portal hypertension in childhood. ADPKD liver cysts are usually harmless but can grow very large.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/autosomal-recessive-polycystic-kidney-disease',
        },
      },
      {
        id: 'abd-liver-038',
        front: {
          question: 'A giant liver hemangioma with low platelets and bleeding. Name the syndrome.',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Syndrome', value: 'Kasabach-Merritt syndrome' },
          ],
          findings: [
            'Platelets get trapped and used up inside the huge vascular tumor, causing a consumptive coagulopathy.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/kasabach-merritt-syndrome-1',
        },
      },
    ],
  },

  // ============================================================
  // BILIARY SYSTEM
  // ============================================================
  {
    id: 'abd-biliary',
    label: 'Biliary System',
    cards: [
      {
        id: 'abd-biliary-001',
        front: {
          question: 'What are the Todani types of choledochal cysts, and which is most common?',
        },
        back: {
          questionType: 'findings',
          answer: 'Type 1 is the most common by far.',
          terms: [
            { label: 'Type 1', clarifier: 'Focal dilation of the CBD' },
            { label: 'Type 2', clarifier: 'Diverticulum of the bile duct' },
            { label: 'Type 3', clarifier: 'Choledochocele' },
            { label: 'Type 4', clarifier: 'Intrahepatic and extrahepatic dilation' },
            { label: 'Type 5 (Caroli\'s disease)', clarifier: 'Intrahepatic only' },
          ],
          findings: [
            'Choledochal cysts are congenital dilatations of the bile ducts. Type 1 is the clinical workhorse, presenting with the classic triad of jaundice, right upper quadrant pain, and palpable mass. Caroli\'s disease (Type 5) is autosomal recessive and associated with polycystic kidney disease and medullary sponge kidney.',
          ],
          pearl: 'All types carry an increased risk of cholangiocarcinoma, cirrhosis, cholangitis, and intraductal stones; a history of recurrent cholangitis should raise suspicion for a choledochal cyst.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/choledochal-cyst',
          tags: ['mrcp', 'biliary', 'choledochal', 'congenital', 'cholangiocarcinoma'],
        },
      },
      {
        id: 'abd-biliary-002',
        front: {
          question: 'What is Caroli\'s disease, and what is the central dot sign?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Caroli\'s disease (Todani Type 5)', value: 'Intrahepatic saccular biliary duct dilatation communicating with the biliary tree.' },
          { label: 'Central dot sign', value: 'A portal vein radicle surrounded by dilated bile duct, seen on CT, MR, or US.' },
          ],
          findings: [
            'Caroli\'s presents with recurrent cholangitis, intraductal stones, and eventually cirrhosis. The central dot sign represents the small portal vein branch running through the center of each dilated duct. It is distinguished from other causes of intrahepatic duct dilation by its saccular, rather than fusiform, morphology and communication with the biliary system.',
          ],
          pearl: 'Caroli\'s disease is autosomal recessive and associated with ARPKD and medullary sponge kidney; complications include cholangiocarcinoma.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/caroli-disease',
          tags: ['ct', 'mrcp', 'biliary', 'caroli', 'congenital'],
        },
      },
      {
        id: 'abd-biliary-003',
        front: {
          question: 'What is primary sclerosing cholangitis (PSC), and what are the MRCP buzzwords?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'PSC', value: 'Progressive inflammation causing multifocal strictures of the intrahepatic and extrahepatic bile ducts; strongly associated with UC (80%) and cholangiocarcinoma.' },
          { label: 'MRCP buzzwords', value: [
              '"Withered tree" (abrupt narrowing of branches)',
              '"Beaded appearance" (strictures plus focal dilations)',
            ] },
          ],
          findings: [
            'PSC is an autoimmune condition leading to cholestatic cirrhosis and portal hypertension. The classic patient is a 40-year-old man with ulcerative colitis and elevated alkaline phosphatase. Treatment is liver transplantation, with 20% recurrence post-transplant. Cholangiocarcinoma develops in 5-15% of PSC patients.',
          ],
          pearl: 'PSC is the only form of cirrhosis that regularly causes dilated intrahepatic bile ducts, and it is associated with massive caudate hypertrophy.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/primary-sclerosing-cholangitis',
          tags: ['mrcp', 'biliary', 'psc', 'uc', 'cholangiocarcinoma'],
        },
      },
      {
        id: 'abd-biliary-004',
        front: {
          question: 'What is primary biliary cholangitis/cirrhosis (PBC), and how does it differ from PSC?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'PBC', value: 'Autoimmune destruction of small and medium intrahepatic bile ducts.' },
          ],
          comparisonTable: {
          columns: ['PBC', 'PSC'],
          rows: [
            { label: 'Demographics', values: ['Middle-aged women, often asymptomatic', 'Younger men'] },
            { label: 'Duct involvement', values: ['Small intrahepatic ducts only; extrahepatic ducts normal', 'Multi-level beading; involves extrahepatic ducts'] },
            { label: 'Serology', values: ['Anti-mitochondrial antibodies (AMA) positive in 95%', 'Not AMA-associated'] },
            { label: 'IBD association', values: ['None', 'Strongly associated with UC'] },
            { label: 'Treatment', values: ['Ursodeoxycholic acid', 'Liver transplantation'] },
          ],
          },
          findings: [
            'Early PBC shows normal bile ducts, unlike PSC; late disease shows irregular intrahepatic dilation with normal extrahepatic ducts. Both PBC and PSC carry an increased risk of HCC and may cause massive caudate hypertrophy in late disease.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/primary-biliary-cirrhosis',
          tags: ['mrcp', 'biliary', 'pbc', 'autoimmune', 'cirrhosis'],
        },
      },
      {
        id: 'abd-biliary-006',
        front: {
          question: 'What is Mirizzi syndrome?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Mirizzi syndrome', value: 'Extrinsic obstruction of the common hepatic duct (CHD) by an impacted stone in the cystic duct or infundibulum.' },
          ],
          findings: [
            'Mirizzi syndrome occurs when a large gallstone impacted in the cystic duct compresses the adjacent CHD, causing obstructive jaundice that mimics cholangiocarcinoma or a CBD stone. The impacted stone can create a cholecystocholedochal fistula by erosion, and it is classified by extent of erosion into the CHD (types I-IV), an important pre-operative consideration since it changes surgical management.',
          ],
          pearl: 'Mirizzi syndrome carries a 5-fold increased risk of gallbladder cancer, and a low cystic duct insertion (a more parallel course to the CHD) makes it more likely.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/mirizzi-syndrome',
          tags: ['mrcp', 'us', 'biliary', 'gallbladder', 'mirizzi'],
        },
      },
      {
        id: 'abd-biliary-007',
        front: {
          question: 'What are the imaging features of gallbladder adenomyomatosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Pathology', value: 'Hyperplasia of the wall with intramural mucosal diverticula (Rokitansky-Aschoff sinuses) filled with cholesterol crystals.' },
          { label: 'Classic US finding', value: 'Comet-tail artifact (V-shaped reverberation artifact) from cholesterol crystals.' },
          { label: 'Three types', value: [
              'Generalized (diffuse)',
              'Segmental (annular)',
              'Fundal (adenomyoma; cannot exclude GB cancer)',
            ] },
          ],
          findings: [
            'Adenomyomatosis is one of the most commonly tested gallbladder conditions. The comet-tail (twinkle) artifact on US is highly specific for cholesterol crystals in Rokitansky-Aschoff sinuses.',
          ],
          pearl: 'Adenomyomatosis is distinguished from cholesterolosis by location: adenomyomatosis has cholesterol in the sinuses, while cholesterolosis has cholesterol in the lamina propria.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/adenomyomatosis-of-the-gallbladder',
          tags: ['us', 'biliary', 'gallbladder', 'adenomyomatosis', 'benign'],
        },
      },
      {
        id: 'abd-biliary-008',
        front: {
          question: 'What is the management algorithm for gallbladder polyps?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Under 5 mm', value: 'Nearly always cholesterol polyps (benign).' },
          { label: '5-10 mm', value: 'Follow for growth.' },
          { label: 'Over 10 mm', value: 'Resect, due to high malignant potential.' },
          { label: 'Malignant features', value: [
              'Sessile',
              'Solitary',
              'Over 1 cm',
              'Doppler flow',
              'Enhancement on CT/MRI greater than adjacent GB wall',
            ] },
          ],
          findings: [
            'Cholesterol polyps are the most common polyps and are always benign, representing enlarged papillary fronds filled with lipid-laden macrophages. True adenomas are less common, usually solitary, and larger. On ultrasound, polyps are non-mobile, non-shadowing, and attached to the wall.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/gallbladder-polyp',
          tags: ['us', 'biliary', 'gallbladder', 'polyp', 'management'],
        },
      },
      {
        id: 'abd-biliary-009',
        front: {
          question: 'What are the risk factors and classic CT/US appearance of gallbladder cancer?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Risk factors', value: [
              'Gallstones (85%)',
              'Porcelain gallbladder',
              'Mirizzi syndrome (5x risk)',
              'PSC',
              'Large polyps (over 1 cm)',
              'Chronic cholecystitis',
            ] },
          { label: 'Classic CT/US appearance', value: 'A soft tissue mass replacing the gallbladder, with direct invasion of the liver.' },
          ],
          findings: [
            'Gallbladder adenocarcinoma is the most common malignancy of the biliary tract. It presents late, with direct liver invasion in 80% of cases at diagnosis, and has poor outcomes. Porcelain gallbladder (calcified GB wall) was historically associated with GB cancer, though the actual risk depends on the pattern of calcification, with selective mucosal calcification carrying higher risk.',
          ],
          pearl: 'Most tumors arise in the fundus; T3 disease reflects liver invasion, and cancer fills or replaces the gallbladder lumen, unlike cholecystitis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/carcinoma-of-the-gallbladder',
          tags: ['ct', 'us', 'biliary', 'gallbladder', 'cancer'],
        },
      },
      {
        id: 'abd-biliary-010',
        front: {
          question: 'What are the ductal high-yield differentials for causing cholangiocarcinoma risk?',
        },
        back: {
          questionType: 'findings',
          answer: 'If you can\'t remember the specific association for a ductal pathology, always guess cholangiocarcinoma.',
          terms: [
            { label: 'PSC', clarifier: 'West' },
            { label: 'Oriental cholangiohepatitis / recurrent pyogenic cholangitis', clarifier: 'East' },
            { label: 'Caroli\'s disease' },
            { label: 'AIDS cholangiopathy' },
          ],
          findings: [
            'Oriental cholangiohepatitis (recurrent pyogenic cholangitis) is endemic in Southeast Asia, associated with Clonorchis and Ascaris, and shows dilated ducts with pigmented stones and straight, rigid intrahepatic ducts; it favors the left ductal system, which is anatomically longer and flatter. AIDS cholangiopathy, from Cryptosporidium, mimics PSC but with papillary stenosis in 60% of cases.',
          ],
          pearl: 'A cholangiocarcinoma stricture is long with shouldering, while a benign stricture is short and abrupt.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/recurrent-pyogenic-cholangitis',
          tags: ['mrcp', 'biliary', 'cholangitis', 'cholangiocarcinoma', 'infection'],
        },
      },
      {
        id: 'abd-biliary-011',
        front: {
          question: 'AIDS cholangiopathy vs PSC on MRCP: what sets AIDS cholangiopathy apart?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['AIDS cholangiopathy', 'PSC'],
          rows: [
            { label: 'Papilla', values: ['Papillary stenosis (in about 60%)', 'Normal'] },
            { label: 'Small duct outpouchings', values: ['Absent', 'Present'] },
          ],
          },
          findings: [
            'Cryptosporidium or CMV infects the duct lining in advanced AIDS. Otherwise the beaded strictures look a lot like PSC.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/aids-cholangiopathy',
        },
      },
      {
        id: 'abd-biliary-012',
        front: {
          question: 'A Southeast Asian patient has dilated bile ducts packed with pigment stones, worse in the left lobe. Diagnosis, and the duct buzzword?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Recurrent pyogenic (Oriental) cholangitis' },
          { label: 'Buzzword', value: 'Straight, rigid intrahepatic ducts' },
          ],
          findings: [
            'Liver flukes and Ascaris are linked to it. The left ducts drain at a flatter angle, so stones collect there; cholangiocarcinoma risk is high.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/recurrent-pyogenic-cholangiohepatitis-1',
        },
      },
      {
        id: 'abd-biliary-013',
        front: {
          question: 'The CBD and pancreatic duct join well above the sphincter of Oddi. Name, and the two problems it causes?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Name', value: 'Long common channel (pancreaticobiliary maljunction)' },
          { label: 'Problems', value: 'Pancreatitis; type 1 choledochal cyst' },
          ],
          findings: [
            'With no sphincter between them, bile and pancreatic juice reflux into each other\'s ducts. Enzymes in the bile duct are thought to damage and dilate it.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/anomalous-pancreaticobiliary-junction',
        },
      },
      {
        id: 'abd-biliary-014',
        front: {
          question: 'Malignant vs benign bile duct stricture on MRCP or ERCP?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Malignant', 'Benign'],
          rows: [
            { label: 'Length', values: ['Long', 'Short'] },
            { label: 'Edges', values: ['Shouldered, irregular', 'Smooth'] },
          ],
          },
          findings: [
            'Benign strictures usually follow surgery, stones or pancreatitis. Shouldering means a mass is pushing into the duct.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/bile-duct-stricture',
        },
      },
      {
        id: 'abd-biliary-015',
        front: {
          question: 'Bile leaks after cholecystectomy, but the cystic duct stump is intact. Which small duct is the usual source?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Source', value: 'Duct of Luschka (a small accessory duct in the gallbladder bed)' },
          ],
          findings: [
            'It runs in the gallbladder fossa and is easily cut during surgery. A HIDA scan or Eovist MRI shows where the bile is leaking.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/subvesical-bile-ducts',
        },
      },
      {
        id: 'abd-biliary-016',
        front: {
          question: 'The gallbladder fossa shows a bright curved line with shadowing behind it. What are the three causes, and what shadow does each make?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Gallbladder full of stones', clarifier: 'clean shadow' },
            { label: 'Porcelain gallbladder', clarifier: 'variable shadow' },
            { label: 'Emphysematous cholecystitis', clarifier: 'dirty shadow (gas)' },
          ],
          findings: [
            'Stones and calcium absorb sound and leave a clean shadow; gas scatters it and leaves a dirty one. Emphysematous cholecystitis is the emergency of the three.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/wall-echo-shadow-sign-ultrasound',
        },
      },
      {
        id: 'abd-biliary-017',
        front: {
          question: 'On ultrasound, which two findings together best support acute cholecystitis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Findings', value: 'Gallstones; a sonographic Murphy sign' },
          ],
          findings: [
            'The pair has a high positive predictive value. Wall thickening over 3 mm and fluid around the gallbladder support it but are nonspecific (heart failure and hepatitis cause them too).',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/acute-cholecystitis',
        },
      },
      {
        id: 'abd-biliary-018',
        front: {
          question: 'Acute cholecystitis with strands of membrane floating in the gallbladder and an uneven wall. Diagnosis, and why may the Murphy sign be missing?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Gangrenous cholecystitis' },
          { label: 'Missing Murphy sign', value: 'The dead wall has lost its nerves' },
          ],
          findings: [
            'It needs urgent surgery because it can perforate. Missing wall enhancement on CT is another clue.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/gangrenous-cholecystitis',
        },
      },
    ],
  },

  // ============================================================
  // PANCREAS
  // ============================================================
  {
    id: 'abd-pancreas',
    label: 'Pancreas',
    cards: [
      {
        id: 'abd-pancreas-001',
        front: {
          question: 'What is pancreatic ductal adenocarcinoma\'s classic presentation, staging keys, and why is the GDA irrelevant?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Classic presentation', value: 'Painless jaundice, an enlarged gallbladder (Courvoisier sign), and migratory thrombophlebitis (Trousseau sign); two-thirds arise from the pancreatic head.' },
          { label: 'Staging keys', value: 'Unresectable if the SMA or celiac axis is involved.' },
          { label: 'Why GDA involvement is irrelevant', value: 'GDA involvement does not affect resectability, since the GDA is removed along with the Whipple procedure.' },
          ],
          findings: [
            'PDAC appears as a hypo-enhancing mass on CT, best seen on the pancreatic phase (40 seconds), due to its poor vascularity. The \'double duct sign\' on US, CT, or MRCP (dilated CBD plus dilated pancreatic duct) indicates obstruction at the pancreatic head. Tumor marker: CA 19-9. Hereditary associations include HNPCC, BRCA, Peutz-Jeghers, and ataxia-telangiectasia.',
          ],
          pearl: 'Smoking is the key modifiable risk factor for PDAC.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pancreatic-ductal-adenocarcinoma',
          tags: ['ct', 'pancreas', 'cancer', 'adenocarcinoma', 'staging'],
        },
      },
      {
        id: 'abd-pancreas-002',
        front: {
          question: 'Compare the four cystic pancreatic lesions: serous cystadenoma, mucinous cystic neoplasm, IPMN, and solid pseudopapillary tumor.',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Serous cystadenoma ("Grandma")', 'Mucinous cystic neoplasm ("Mother")', 'IPMN', 'Solid pseudopapillary tumor ("Daughter")'],
          rows: [
            { label: 'Demographics', values: ['Elderly woman', 'Middle-aged woman', 'Either sex', 'Young Asian/Black woman'] },
            { label: 'Location', values: ['Head', 'Body/tail', 'Variable (ductal)', 'Tail'] },
            { label: 'Appearance', values: ['Microcystic, with a central scar/calcification', 'Unilocular', 'Communicates with the pancreatic duct', 'Large, with a thick capsule'] },
            { label: 'Malignant potential', values: ['Benign', 'Pre-malignant (resect all)', 'Side-branch usually benign if <3 cm; main duct considered malignant', 'Low-grade malignant potential'] },
            { label: 'Duct communication', values: ['None', 'None', 'Present (defining feature)', 'None'] },
          ],
          },
          findings: [
            'The Grandma/Mother/Daughter memory aids help with demographics. Serous cystadenoma is associated with VHL. Mucinous cystic neoplasm is almost always found in women and is uniformly pre-malignant. Side-branch IPMNs communicate with the pancreatic duct and are usually benign and followed if under 3 cm; main duct IPMNs are resected if the duct exceeds 10 mm.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/cystic-lesions-of-the-pancreas-differential',
          tags: ['ct', 'mri', 'pancreas', 'cystic', 'mass'],
        },
      },
      {
        id: 'abd-pancreas-003',
        front: {
          question: 'What is the revised Atlanta classification of acute pancreatitis fluid collections?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['No necrosis', 'With necrosis'],
          rows: [
            { label: '<4 weeks', values: ['Acute peripancreatic fluid collection', 'Acute necrotic collection'] },
            { label: '>4 weeks', values: ['Pseudocyst', 'Walled-off necrosis'] },
          ],
          },
          findings: [
            'The four-week threshold reflects the time needed for a fibrous wall to develop. Pseudocysts are liquified collections with a mature wall and no internal solid debris, while walled-off necrosis contains solid necrotic material. Outcomes correlate with the degree of pancreatic necrosis, and the key management decision is sterility, since infected necrosis requires drainage.',
          ],
          pearl: 'Infected necrosis carries a mortality of 50-70%.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/revised-atlanta-classification-of-acute-pancreatitis-2',
          tags: ['ct', 'pancreas', 'pancreatitis', 'atlanta-classification', 'complications'],
        },
      },
      {
        id: 'abd-pancreas-004',
        front: {
          question: 'What are the imaging features of autoimmune pancreatitis (AIP)?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Sausage pancreas', value: 'Diffuse pancreatic enlargement with a capsule-like, delayed rim enhancement (halo).' },
          { label: 'Other features', value: [
              'No ductal dilation',
              'No calcifications',
              'Responds to steroids',
              'Absence of acute pain',
            ] },
          { label: 'Lab finding', value: 'Elevated IgG4.' },
          ],
          findings: [
            'Autoimmune pancreatitis is a steroid-responsive condition that may mimic pancreatic cancer, since both present with painless jaundice and a pancreatic head mass; the sausage pancreas appearance, delayed peripheral rim enhancement, absence of pancreatic duct dilation, and dramatic steroid response are the key distinguishing features.',
          ],
          pearl: 'IgG4 disease also causes retroperitoneal fibrosis, sclerosing cholangitis, Riedel thyroiditis, and inflammatory pseudotumor.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/autoimmune-pancreatitis',
          tags: ['ct', 'mri', 'pancreas', 'autoimmune', 'igg4'],
        },
      },
      {
        id: 'abd-pancreas-005',
        front: {
          question: 'Compare insulinoma vs. gastrinoma (the two most common pancreatic neuroendocrine tumors).',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Insulinoma', 'Gastrinoma'],
          rows: [
            { label: 'Frequency', values: ['Most common PanNET (75%)', 'Second most common'] },
            { label: 'Malignancy', values: ['Almost always benign (90%)', 'Malignant in 30-60%'] },
            { label: 'Size/multiplicity', values: ['Small (<2 cm), solitary', 'Variable'] },
            { label: 'MEN-1 association', values: ['Less strongly associated', 'Most common PanNET type associated with MEN-1'] },
            { label: 'Clinical syndrome', values: ['Hypoglycemia', 'Zollinger-Ellison syndrome (jejunal ulcer is the buzzword)'] },
            { label: 'Location', values: ['Pancreas (diffuse)', 'Gastrinoma triangle'] },
          ],
          },
          findings: [
            'Both are hypervascular, enhancing in the arterial/pancreatic phase. Insulinoma causes hypoglycemia, and its small size makes localization challenging, so endoscopic US is often used. Gastrinoma causes excessive gastric acid, leading to peptic ulcer disease throughout the stomach, duodenum, and jejunum.',
          ],
          pearl: 'The gastrinoma triangle, bounded by the cystic duct junction, third portion of the duodenum, and neck of the pancreas, contains 90% of gastrinomas.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/insulinoma',
          tags: ['ct', 'mri', 'pancreas', 'neuroendocrine', 'insulinoma'],
        },
      },
      {
        id: 'abd-pancreas-006',
        front: {
          question: 'What is pancreatic divisum, and what is its clinical significance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Pancreatic divisum', value: 'Failure of the dorsal (Santorini) and ventral (Wirsung) pancreatic ducts to fuse, present in about 15% of the population.' },
          { label: 'Clinical significance', value: 'The main portion of the pancreas drains through the minor papilla instead of the major papilla, increasing the risk of pancreatitis.' },
          ],
          findings: [
            'In normal anatomy, the major duct (Wirsung) drains through the major papilla, while the minor duct (Santorini) is rudimentary. In pancreatic divisum, the bulk of pancreatic exocrine secretion must pass through the narrower minor papilla, predisposing to relative outflow obstruction and recurrent pancreatitis. It is diagnosed on MRCP or ERCP.',
          ],
          pearl: 'Mnemonic: Santorini is Small and drains Superior.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pancreatic-divisum',
          tags: ['mrcp', 'pancreas', 'congenital', 'pancreatitis', 'variant'],
        },
      },
      {
        id: 'abd-pancreas-007',
        front: {
          question: 'What are the CT findings that distinguish chronic pancreatitis duct dilation from malignant duct dilation?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Chronic pancreatitis', 'Malignancy'],
          rows: [
            { label: 'Duct contour', values: ['Irregular/beaded dilation', 'Smooth/uniform dilation'] },
            { label: 'Duct-to-gland ratio', values: ['Under 50% of gland AP diameter', 'Over 50% of gland AP diameter (obstructive atrophy)'] },
            { label: 'Calcifications', values: ['Present', 'Absent'] },
            { label: 'Other findings', values: ['Pseudocysts (30%)', 'Associated mass'] },
          ],
          },
          findings: [
            'The Wirsung duct is normally under 3 mm in the body and under 4 mm in the head. The most characteristic finding of chronic pancreatitis is ductal calcifications with beading.',
          ],
          pearl: 'A dilated duct with calcifications is chronic pancreatitis until proven otherwise.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/chronic-pancreatitis',
          tags: ['ct', 'mrcp', 'pancreas', 'pancreatitis', 'cancer'],
        },
      },
      {
        id: 'abd-pancreas-008',
        front: {
          question: 'What is annular pancreas, and how does it present differently in children vs. adults?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'Annular pancreas', value: 'Failure of the ventral bud to rotate with the duodenum, resulting in a ring of pancreatic tissue encircling the descending duodenum.' },
          ],
          comparisonTable: {
          columns: ['Children', 'Adults'],
          rows: [
            { label: 'Presentation', values: ['Duodenal obstruction (double bubble sign in neonates)', 'Pancreatitis (recurrent episodes)'] },
          ],
          },
          findings: [
            'The annular duct encircles the descending duodenum on MRCP; on CT, a ring of pancreatic tissue is seen surrounding the second portion of the duodenum. In adults it usually presents with pancreatitis because the annular duct obstructs normal secretion flow.',
          ],
          pearl: 'Annular pancreas is associated with Down syndrome and other GI anomalies.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/annular-pancreas',
          tags: ['ct', 'mrcp', 'pancreas', 'congenital', 'annular'],
        },
      },
      {
        id: 'abd-pancreas-009',
        front: {
          question: 'What are the vascular complications of pancreatitis?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Splenic vein thrombosis', clarifier: 'causes isolated gastric varices' },
            { label: 'Portal vein thrombosis' },
            { label: 'Pseudoaneurysm of the GDA or splenic artery', clarifier: 'can rupture into a pseudocyst or the peritoneum' },
          ],
          findings: [
            'Pseudoaneurysms develop when pancreatic enzymes erode through the wall of adjacent arteries, appearing as enhancing foci within pseudocysts or peripancreatic collections; rupture causes massive hemorrhage, and active bleeding appears as high-attenuation material on CT. Splenic vein thrombosis from pancreatitis causes left-sided portal hypertension with isolated gastric varices.',
          ],
          pearl: 'Only about 20% of infected collections contain gas, so no gas doesn\'t rule out infection.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/acute-pancreatitis',
          tags: ['ct', 'pancreas', 'pancreatitis', 'vascular', 'pseudoaneurysm'],
        },
      },
      {
        id: 'abd-pancreas-010',
        front: {
          question: 'What is groove pancreatitis, and how does it differ from pancreatic head cancer?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'Groove pancreatitis', value: 'A soft tissue mass in the pancreaticoduodenal groove (between the pancreatic head, duodenum, and CBD).' },
          ],
          comparisonTable: {
          columns: ['Groove pancreatitis', 'Pancreatic head cancer'],
          rows: [
            { label: 'Biliary obstruction', values: ['Less likely to cause obstructive jaundice', 'Commonly causes obstructive jaundice'] },
            { label: 'Other findings', values: ['Duodenal stenosis and CBD strictures in 50%; cystic duodenal wall changes', 'Associated mass without cystic duodenal wall changes'] },
          ],
          },
          findings: [
            'Groove pancreatitis (paraduodenal pancreatitis) results from inflammation in the pancreaticoduodenal groove. CT shows a sheet-like area of soft tissue with delayed enhancement in the groove, and the duodenum may be thickened and stenosed.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/paraduodenal-pancreatitis',
          tags: ['ct', 'mri', 'pancreas', 'pancreatitis', 'groove'],
        },
      },
      {
        id: 'abd-pancreas-011',
        front: {
          question: 'What is the most common pancreatic finding in adults with cystic fibrosis, and what is "lipomatous pseudohypertrophy"?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common', value: 'Complete fatty replacement of the pancreas' },
          { label: 'Lipomatous pseudohypertrophy', value: 'An enlarged pancreas made of fat' },
          ],
          findings: [
            'Thick secretions plug the ducts, and the gland is replaced by fat or, less often, fibrosis. Small 1 to 3 mm cysts are also common.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/lipomatous-pseudohypertrophy-of-the-pancreas',
        },
      },
      {
        id: 'abd-pancreas-012',
        front: {
          question: 'A child has pancreatic insufficiency, short stature with metaphyseal changes, and eczema, but a normal sweat test. Syndrome?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Syndrome', value: 'Shwachman-Diamond syndrome' },
          ],
          findings: [
            'It is the second most common cause of pancreatic insufficiency in children, after CF. The pancreas is replaced by fat, just as in CF.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/shwachman-diamond-syndrome',
        },
      },
      {
        id: 'abd-pancreas-013',
        front: {
          question: 'There is no pancreatic tissue in the body and tail. How do you tell dorsal agenesis from fatty replacement, and what goes with agenesis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Key difference', value: 'Agenesis has no duct there; fatty replacement keeps its duct' },
          { label: 'Associations', value: 'Diabetes; polysplenia' },
          ],
          findings: [
            'Most beta cells sit in the body and tail, so losing them causes diabetes. In fatty replacement the gland is still there, just made of fat.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/dorsal-pancreatic-agenesis',
        },
      },
      {
        id: 'abd-pancreas-014',
        front: {
          question: 'After blunt trauma to the pancreas, what single finding decides on surgery, and what is the next test if it\'s unclear?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Deciding finding', value: 'Injury to the main pancreatic duct' },
          { label: 'Next test', value: 'MRCP or ERCP' },
          ],
          findings: [
            'The pancreas gets crushed against the spine. A laceration shows as a low-density line through the gland; fluid around it alone is nonspecific.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/pancreatic-trauma-1',
        },
      },
      {
        id: 'abd-pancreas-015',
        front: {
          question: 'Traumatic pancreatitis in a child too young to ride a bike. What must you consider?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Consider', value: 'Non-accidental trauma' },
          ],
          findings: [
            'A blow to the upper abdomen crushes the pancreas or duodenum against the spine. Without a clear story, such as a handlebar injury or a crash, think of abuse.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/suspected-physical-abuse-1',
        },
      },
      {
        id: 'abd-pancreas-016',
        front: {
          question: 'In severe acute pancreatitis, when does infection of the necrosis usually set in?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Timing', value: 'After the first 2 weeks (weeks 3 to 4)' },
          ],
          findings: [
            'The first two weeks are a sterile inflammatory phase. After that, gut bacteria can reach the dead tissue, and infected necrosis drives the mortality.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/necrotising-pancreatitis',
        },
      },
      {
        id: 'abd-pancreas-017',
        front: {
          question: 'On ultrasound, how bright is the normal pancreas compared with the liver, and what changes in acute pancreatitis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Normal', value: 'Brighter than the liver' },
          { label: 'Acute pancreatitis', value: 'Darker than the liver' },
          ],
          findings: [
            'Edema makes the inflamed gland darker. A pancreas darker than the liver, the reverse of normal, is a quick clue.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/acute-pancreatitis',
        },
      },
      {
        id: 'abd-pancreas-018',
        front: {
          question: 'Which abdominal organ is normally brightest on T1, and what does losing that brightness suggest?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Brightest', value: 'Pancreas' },
          { label: 'Losing it', value: 'Early chronic pancreatitis' },
          ],
          findings: [
            'Protein-rich enzymes in the gland shorten T1. Fibrosis replaces them, so the signal drops before duct changes or calcifications appear.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/chronic-pancreatitis-2',
        },
      },
      {
        id: 'abd-pancreas-019',
        front: {
          question: 'Side-branch vs main-duct IPMN: how do they look, and how worried should you be?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Side-branch', 'Main-duct'],
          rows: [
            { label: 'Look', values: ['Small cyst connected to the duct, often in the head or uncinate', 'Diffuse dilation of the main duct'] },
            { label: 'Cancer risk', values: ['Low (under 3 cm is usually benign)', 'High (resection considered)'] },
          ],
          },
          findings: [
            'Worrisome features are a main duct over 10 mm, an enhancing nodule or a solid part. Main-duct IPMN can mimic chronic pancreatitis, with atrophy and calcifications.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/intraductal-papillary-mucinous-neoplasm',
        },
      },
      {
        id: 'abd-pancreas-020',
        front: {
          question: 'What is the most common cystic lesion of the pancreas?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Answer', value: 'Pseudocyst' },
          ],
          findings: [
            'Ask about prior pancreatitis first. True epithelial cysts are rare and go with VHL, polycystic kidney disease and cystic fibrosis.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/pancreatic-pseudocyst-1',
        },
      },
      {
        id: 'abd-pancreas-021',
        front: {
          question: 'A large pancreatic mass with calcifications and liver mets, but no hormone symptoms. Likely tumor?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Tumor', value: 'Non-functioning pancreatic neuroendocrine tumor' },
          ],
          findings: [
            'With no syndrome to flag it early, it is found large and is usually malignant. Its bright arterial enhancement helps separate it from adenocarcinoma.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/pancreatic-neuroendocrine-tumours-2',
        },
      },
      {
        id: 'abd-pancreas-022',
        front: {
          question: 'A small enhancing mass in the pancreatic tail matches the spleen on every sequence. Diagnosis, and how do you prove it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Intrapancreatic accessory spleen' },
          { label: 'Proof', value: 'Tc-99m heat-damaged red cell scan (or sulfur colloid)' },
          ],
          findings: [
            'Tiger striping on the arterial phase, just like the spleen, is the giveaway. Otherwise it is easily mistaken for a neuroendocrine tumor.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/intrapancreatic-accessory-spleen',
        },
      },
      {
        id: 'abd-pancreas-023',
        front: {
          question: 'On a barium study, which duodenal signs point to a mass in the pancreatic head?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Widened duodenal sweep' },
            { label: 'Frostberg reverse-3 sign' },
          ],
          findings: [
            'The enlarged head pushes the C-loop outward and indents its inner wall above and below the papilla, which stays fixed in the middle of the "3".',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/frostberg-inverted-3-sign',
        },
      },
      {
        id: 'abd-pancreas-024',
        front: {
          question: 'What makes a tumor "periampullary", and how does its outlook compare with pancreatic adenocarcinoma?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Definition', value: 'It arises within 2 cm of the major papilla' },
          { label: 'Outlook', value: 'Better than pancreatic adenocarcinoma' },
          ],
          findings: [
            'It blocks the bile duct early, so it is found while small and can be treated with a Whipple. Gardner syndrome raises the risk of ampullary cancer.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/periampullary-tumours',
        },
      },
      {
        id: 'abd-pancreas-025',
        front: {
          question: 'What are the two most common complications after a Whipple procedure?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Delayed gastric emptying' },
            { label: 'Pancreatic fistula', clarifier: 'a leak from the pancreatic anastomosis' },
          ],
          findings: [
            'Both are diagnosed clinically: a prolonged need for an NG tube, or amylase-rich output from the drain. Wound infection comes third.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/whipple-procedure',
        },
      },
      {
        id: 'abd-pancreas-026',
        front: {
          question: 'Pancreas transplant: what are the top two causes of graft failure, and why is the resistive index unhelpful?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Causes', value: 'Acute rejection; donor splenic vein thrombosis (usually within 6 weeks)' },
          { label: 'RI unhelpful', value: 'The pancreas has no capsule' },
          ],
          findings: [
            'Venous clots start in the tied-off vessel stumps. A graft that keeps shrinking over months means chronic rejection.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/pancreas-transplant',
        },
      },
      {
        id: 'abd-pancreas-027',
        front: {
          question: 'Recurrent pancreatitis since childhood, with large stones in a dilated pancreatic duct. Likely cause, and the long-term risk?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Cause', value: 'Hereditary pancreatitis (SPINK1 or PRSS1 gene)' },
          { label: 'Risk', value: 'Pancreatic adenocarcinoma' },
          ],
          findings: [
            'The gene defects let trypsin switch on inside the pancreas. Tropical pancreatitis, linked to malnutrition, looks the same.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/hereditary-pancreatitis',
        },
      },
    ],
  },

  // ============================================================
  // SPLEEN
  // ============================================================
  {
    id: 'abd-spleen',
    label: 'Spleen',
    cards: [
      {
        id: 'abd-spleen-001',
        front: {
          question: 'What is the MRI signal of the normal spleen, and what is the normal spleen appearance on arterial phase CT?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'MRI signal', value: 'T1 dark, T2 bright (relative to liver); restricts diffusion, like a lymph node.' },
          { label: 'Arterial phase CT', value: '"Tiger striped" appearance from the mixing of red and white pulp enhancement.' },
          ],
          findings: [
            'The spleen is essentially a large watery lymph node; the serpentine enhancement of the red and white pulp creates the characteristic tiger striping, which can mimic a laceration if a trauma scan is inadvertently performed in arterial phase. The normal spleen is about 20 HU less dense than liver and slightly more echogenic than liver on US.',
          ],
          pearl: 'Trauma CT should always be imaged in portal venous phase (70 sec) to avoid confusing tiger striping with a laceration; the spleen is the most commonly injured solid organ in trauma.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/spleen',
          tags: ['ct', 'mri', 'us', 'spleen', 'normal'],
        },
      },
      {
        id: 'abd-spleen-002',
        front: {
          question: 'What is splenosis and how is it differentiated from other peritoneal implants?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Splenosis', value: 'Post-traumatic implantation of splenic tissue into the peritoneal cavity, forming multiple spherical vascular nodules; occurs in 40-60% of traumatic splenic injury.' },
          { label: 'Differentiation from other implants', value: 'Nuclear medicine with Tc-99m sulfur colloid or heat-treated RBCs confirms splenic tissue uptake.' },
          ],
          findings: [
            'Splenosis nodules follow splenic signal on all MRI sequences (T1 dark, T2 bright, restricted diffusion) and enhance like the spleen, with tiger striping on arterial phase. The key clinical importance is distinguishing splenosis from malignant implants, especially ovarian or peritoneal metastases, in a patient with a history of trauma.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/splenosis',
          tags: ['ct', 'mri', 'nuclear-medicine', 'spleen', 'trauma'],
        },
      },
      {
        id: 'abd-spleen-003',
        front: {
          question: 'What are Gamna-Gandy bodies, what do they represent, and which MRI sequence is most sensitive?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Gamna-Gandy bodies', value: 'Siderotic nodules: small foci of hemosiderin/iron deposition from prior hemorrhage in the spleen.' },
          { label: 'Most sensitive MRI sequence', value: 'Gradient echo, which maximizes susceptibility effects from hemosiderin.' },
          ],
          findings: [
            'These are foci of organized hemorrhage containing hemosiderin, calcium, and fibrous tissue, appearing as numerous tiny dark foci (T2/T2* dark) scattered throughout the splenic parenchyma on MRI.',
          ],
          pearl: 'Gamna-Gandy bodies are benign and serve as a radiographic marker of portal hypertension, from conditions like cirrhosis or splenic vein thrombosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/splenic-siderotic-nodules',
          tags: ['mri', 'spleen', 'portal-hypertension', 'iron', 'siderotic'],
        },
      },
      {
        id: 'abd-spleen-004',
        front: {
          question: 'What are the most common causes of massive splenomegaly?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Passive congestion', clarifier: 'heart failure, portal hypertension, splenic vein thrombosis' },
            { label: 'Lymphoma' },
            { label: 'Leukemia' },
            { label: 'Gaucher\'s disease' },
          ],
          findings: [
            'Gaucher\'s disease causes massive hepatosplenomegaly from glucocerebroside accumulation in macrophages. Felty\'s syndrome (rheumatoid arthritis, splenomegaly, and neutropenia) is a classic board favorite.',
          ],
          pearl: 'A small spleen suggests sickle cell disease (autosplenectomy), post-radiation change, post-Thorotrast exposure, or malabsorption syndromes (more with UC than Crohn\'s); the most common splenic mass overall is hemangioma, and the most common malignant mass is lymphoma.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/splenomegaly',
          tags: ['ct', 'us', 'spleen', 'splenomegaly', 'differential'],
        },
      },
      {
        id: 'abd-spleen-005',
        front: {
          question: 'What is splenic artery aneurysm, who is at highest risk, and when is it treated?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Splenic artery aneurysm', value: 'The most common visceral arterial aneurysm, usually saccular and located in the mid-to-distal splenic artery.' },
          { label: 'Highest risk group', value: 'Women of childbearing age with more than 2 pregnancies (4 times more likely to develop one, 3 times more likely to rupture).' },
          { label: 'Treatment threshold', value: '2 to 3 cm or larger.' },
          ],
          findings: [
            'Splenic artery aneurysms are found in 0.8% of the general population and are associated with portal hypertension (increased splenic artery flow), pregnancy, fibromuscular dysplasia, and pancreatitis (which causes pseudoaneurysms rather than true aneurysms).',
          ],
          pearl: 'Do not biopsy a hypervascular pancreatic or splenic region mass without first excluding a splenic artery aneurysm.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/splenic-artery-aneurysm',
          tags: ['ct', 'us', 'spleen', 'aneurysm', 'vascular'],
        },
      },
      {
        id: 'abd-spleen-006',
        front: {
          question: 'What is the most common radiologically detected splenic infection, and what is the classic appearance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common radiologically detected splenic infection', value: 'Histoplasmosis.' },
          { label: 'Classic appearance', value: 'Multiple tiny round calcifications throughout the spleen.' },
          ],
          findings: [
            'Histoplasma capsulatum is endemic in the Mississippi and Ohio River valleys; healed granulomas calcify in the spleen and liver. Splenic TB can look similar, with multiple calcified granulomas. Brucellosis is usually solitary and large (2 cm or more), sometimes with a low-density center and peripheral calcification (bull\'s eye). In immunocompromised patients, splenic micro-abscesses suggest fungal infection, with Candida producing a bull\'s eye appearance on US.',
          ],
          pearl: 'Salmonella is the classic cause of splenic abscess in immunocompetent sickle cell patients.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/splenic-histoplasmosis',
          tags: ['ct', 'us', 'spleen', 'infection', 'calcification'],
        },
      },
      {
        id: 'abd-spleen-007',
        front: {
          question: 'A wedge-shaped, peripheral low-density defect in the spleen. Diagnosis, and why does the spleen infarct so easily?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Splenic infarct' },
          { label: 'Why', value: 'Splenic artery branches are end arteries with few collaterals' },
          ],
          findings: [
            'Sickle cell disease is the classic board answer. In practice, emboli from the heart and clotting disorders are common causes.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/splenic-infarction',
        },
      },
      {
        id: 'abd-spleen-008',
        front: {
          question: 'ITP comes back months after a splenectomy. What should you look for?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Look for', value: 'An enlarged accessory spleen (splenule)' },
          ],
          findings: [
            'Splenules are common and grow once the main spleen is gone, restarting platelet destruction. A sulfur colloid or heat-damaged red cell scan confirms it.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/splenunculus-1',
        },
      },
      {
        id: 'abd-spleen-009',
        front: {
          question: 'The spleen sits in the lower abdomen on a long pedicle. Name, and the main risk?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Name', value: 'Wandering spleen' },
          { label: 'Risk', value: 'Torsion and infarction' },
          ],
          findings: [
            'Lax or missing ligaments let it move, and it goes with malrotation. Repeated partial twisting can cause splenomegaly or gastric varices.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/wandering-spleen',
        },
      },
      {
        id: 'abd-spleen-010',
        front: {
          question: 'Rank the cystic lesions of the spleen from most to least common.',
        },
        back: {
          questionType: 'differential',
          ranked: [
            { label: 'Post-traumatic pseudocyst', clarifier: 'no epithelial lining' },
            { label: 'Epidermoid cyst', clarifier: 'a true cyst with a lining' },
            { label: 'Hydatid cyst', clarifier: 'daughter cysts' },
          ],
          pearl: 'Pseudocysts follow trauma, infarct or infection and can have calcified walls. Epidermoid cysts are congenital and are often about 10 cm when found.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/splenic-cyst',
        },
      },
      {
        id: 'abd-spleen-011',
        front: {
          question: 'Multiple blood-filled spaces in the liver and spleen of a man taking anabolic steroids. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Peliosis' },
          ],
          findings: [
            'Also seen with OCPs, AIDS, renal transplant and Hodgkin lymphoma. The spleen is almost never involved without the liver, and the spaces can rupture.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/splenic-peliosis',
        },
      },
      {
        id: 'abd-spleen-012',
        front: {
          question: 'Apart from lymphoma, what is the most common primary malignancy of the spleen, and its key complication?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Tumor', value: 'Angiosarcoma' },
          { label: 'Complication', value: 'Spontaneous rupture (about 30%)' },
          ],
          findings: [
            'It is an aggressive, poorly enhancing mass in an enlarged spleen, linked to Thorotrast. Lymphoma remains the most common splenic malignancy overall.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/splenic-angiosarcoma-1',
        },
      },
      {
        id: 'abd-spleen-013',
        front: {
          question: 'Splenomegaly with many small (1 to 2 cm) low-density splenic nodules, and hilar lymph nodes on the chest film. Likely diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Sarcoidosis' },
          ],
          findings: [
            'Granulomas cluster into nodules that enhance poorly. Lymphoma can look the same, so the chest findings and the history help.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/splenic-sarcoidosis',
        },
      },
      {
        id: 'abd-spleen-014',
        front: {
          question: 'Which primary tumor most often metastasizes to the spleen?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Tumor', value: 'Melanoma' },
          ],
          findings: [
            'Splenic mets are uncommon overall; breast and lung are the other usual sources. Apart from lymphoma, most splenic masses are benign.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/splenic-metastases',
        },
      },
      {
        id: 'abd-spleen-015',
        front: {
          question: 'Multiple small splenic nodules, dark on T1 and T2, in a patient with hypersplenism. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Littoral cell angioma' },
          ],
          findings: [
            'A rare vascular tumor of the cells lining the splenic sinuses. Hemosiderin makes the nodules dark, and low blood counts are nearly always present.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/littoral-cell-angioma-of-the-spleen',
        },
      },
    ],
  },

  // ============================================================
  // PERITONEUM AND MESENTERY
  // ============================================================
  {
    id: 'abd-peritoneum',
    label: 'Peritoneum & Mesentery',
    cards: [
      {
        id: 'abd-peritoneum-001',
        front: {
          question: 'What is peritoneal carcinomatosis, and where do implants preferentially occur?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Peritoneal carcinomatosis', value: 'Intraperitoneal spread of malignancy along serosal surfaces.' },
          { label: 'Preferential location', value: 'The rectovesical (or rectouterine) space, the most dependent part of the peritoneal cavity, where ascitic flow naturally pools.' },
          ],
          findings: [
            'Peritoneal implants follow the natural flow of ascitic fluid within the peritoneal cavity; the subphrenic spaces, paracolic gutters, and pelvic cul-de-sacs are preferentially affected. On CT, implants appear as soft tissue nodules or plaques along peritoneal surfaces. The greater omentum can be replaced by tumor (\'omental cake\'), displacing small bowel centrally and posteriorly.',
          ],
          pearl: 'Common primary tumors causing peritoneal carcinomatosis include ovary, colon, stomach, and pancreas.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/peritoneal-carcinomatosis',
          tags: ['ct', 'peritoneum', 'carcinomatosis', 'ascites', 'mets'],
        },
      },
      {
        id: 'abd-peritoneum-002',
        front: {
          question: 'What is the "sandwich sign," and what diagnosis does it suggest?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Sandwich sign', value: 'A lobulated, confluent mesenteric soft tissue mass encasing the mesenteric vessels between two lobes of tumor.' },
          { label: 'Diagnosis suggested', value: 'Mesenteric lymphoma, usually non-Hodgkin lymphoma, which involves the mesentery about 50% of the time.' },
          ],
          findings: [
            'Mesenteric involvement is common in non-Hodgkin lymphoma. It can also be seen in metastatic disease and occasionally in desmoid tumors, but mesenteric NHL is the classic association, often with coexisting retroperitoneal adenopathy.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/sandwich-sign-mesentery',
          tags: ['ct', 'peritoneum', 'mesentery', 'lymphoma', 'nhl'],
        },
      },
      {
        id: 'abd-peritoneum-003',
        front: {
          question: 'Compare the named hernias: Spigelian, Littre, Amyand, and Richter.',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Spigelian hernia', clarifier: 'herniates through the semilunar line at the transversus abdominis aponeurosis, near the arcuate line' },
            { label: 'Littre hernia', clarifier: 'contains a Meckel\'s diverticulum' },
            { label: 'Amyand hernia', clarifier: 'contains the appendix' },
            { label: 'Richter hernia', clarifier: 'only one wall of bowel herniates; does NOT obstruct but carries high strangulation risk' },
          ],
          findings: [
            'These eponymic hernias are board favorites. Spigelian hernias occur at a specific location between the semilunar line and the lateral edge of the rectus abdominis and may be interparietal (hidden). Richter hernia is particularly dangerous because partial bowel wall herniation can strangulate without producing classic obstruction signs, since the bowel lumen remains in continuity.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/spigelian-hernia',
          tags: ['ct', 'peritoneum', 'hernia', 'bowel', 'abdominal-wall'],
        },
      },
      {
        id: 'abd-peritoneum-004',
        front: {
          question: 'What are the three sites of internal hernia after Roux-en-Y gastric bypass, and which is most testable?',
        },
        back: {
          questionType: 'findings',
          answer: 'Petersen\'s space is the most testable site, because it has an eponym.',
          terms: [
            { label: 'Transverse mesocolon defect', clarifier: 'retrocolic position' },
            { label: 'Mesenteric defect at the enteroenterostomy' },
            { label: 'Petersen\'s space', clarifier: 'behind the Roux limb mesentery (retrocolic or antecolic Petersen type)' },
          ],
          findings: [
            'Internal hernias are a known complication of laparoscopic Roux-en-Y gastric bypass. The laparoscopic approach creates fewer adhesions, increasing mobility and hernia risk, and significant weight loss also reduces protective mesenteric fat. Most manifest as closed loop obstruction with strangulation; CT shows abnormally located bowel loops, mesenteric swirling, and signs of ischemia.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/petersens-hernia',
          tags: ['ct', 'peritoneum', 'hernia', 'post-surgical', 'bypass'],
        },
      },
      {
        id: 'abd-peritoneum-005',
        front: {
          question: 'What is the paraduodenal hernia, and which side is more common?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Paraduodenal hernia', value: 'The most common internal hernia; small bowel is trapped between the pancreas and stomach, left of the ligament of Treitz.' },
          { label: 'More common side', value: 'Left-sided (75%), at the fossa of Landzert, at the duodenojejunal junction.' },
          ],
          findings: [
            'Right-sided paraduodenal hernias, less common, occur at the fossa of Waldeyer, just behind the SMA and below the transverse duodenum, typically with non-rotation of the small bowel and normal large bowel rotation. CT shows a cluster of small bowel loops in an abnormal location with an encapsulated appearance, often with mesenteric vessel swirling and closed loop signs.',
          ],
          pearl: 'The left-sided hernia sac characteristically contains the IMV and left colic artery.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/paraduodenal-hernia',
          tags: ['ct', 'peritoneum', 'hernia', 'mesentery', 'internal-hernia'],
        },
      },
      {
        id: 'abd-peritoneum-006',
        front: {
          question: 'Compare direct vs. indirect inguinal hernias and femoral hernia.',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Direct inguinal', 'Indirect inguinal', 'Femoral'],
          rows: [
            { label: 'Location relative to inferior epigastric vessels', values: ['Medial', 'Lateral', 'Below the inguinal ligament, medial to the femoral vein'] },
            { label: 'Mechanism', values: ['Weakness in Hesselbach\'s triangle', 'Patent processus vaginalis (failure to close)', 'Through the femoral canal'] },
            { label: 'Typical patient / note', values: ['Less common', 'Most common hernia type overall; covered by internal spermatic fascia', 'Older women; high rate of obstruction/strangulation despite being less common'] },
          ],
          },
          findings: [
            'Inguinal hernias overall have a male-to-female ratio of 7:1 and are the most common abdominal wall hernias. Femoral hernias are more common in women and carry a higher rate of incarceration and strangulation than inguinal hernias despite being less common.',
          ],
          pearl: 'Obturator hernias, another "old lady hernia," pass through the obturator foramen and can present with the Howship-Romberg sign (medial thigh pain).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/inguinal-hernia',
          tags: ['ct', 'peritoneum', 'hernia', 'inguinal', 'abdominal-wall'],
        },
      },
      {
        id: 'abd-peritoneum-007',
        front: {
          question: 'What is primary peritoneal mesothelioma, and how does it differ from cystic peritoneal mesothelioma?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Primary peritoneal mesothelioma', 'Cystic peritoneal mesothelioma'],
          rows: [
            { label: 'Nature and asbestos association', values: ['Malignant; associated with asbestos exposure, occurring 30-40 years after exposure', 'Benign; NOT associated with asbestos'] },
            { label: 'Typical patient / appearance', values: ['Involves the peritoneal surface diffusely', 'Young to middle-aged women (30s); usually peritoneal cysts'] },
          ],
          },
          findings: [
            'Malignant mesothelioma involves the pleura 75% of the time and the peritoneum 25% of the time. Peritoneal mesothelioma presents with ascites and peritoneal thickening/nodularity on CT.',
          ],
          pearl: 'Both entities are rare zebras that are frequently tested on boards.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/peritoneal-mesothelioma',
          tags: ['ct', 'peritoneum', 'mesothelioma', 'asbestos', 'rare'],
        },
      },
      {
        id: 'abd-peritoneum-008',
        front: {
          question: 'Superior vs inferior lumbar hernia: names, and which is more common?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Superior', 'Inferior'],
          rows: [
            { label: 'Eponym', values: ['Grynfeltt-Lesshaft', 'Petit'] },
            { label: 'Frequency', values: ['More common', 'Less common'] },
          ],
          },
          findings: [
            'Both push through weak triangles in the back of the abdominal wall. They are congenital or follow flank surgery, and otherwise behave alike.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/lumbar-hernia',
        },
      },
      {
        id: 'abd-peritoneum-009',
        front: {
          question: 'A thin elderly woman has a small bowel obstruction and pain down the inner thigh. Which hernia, and what is the sign called?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Hernia', value: 'Obturator hernia' },
          { label: 'Sign', value: 'Howship-Romberg (the hernia presses on the obturator nerve)' },
          ],
          findings: [
            'On CT, look for bowel between the pectineus and obturator externus muscles. Anything that raises abdominal pressure, such as chronic cough or ascites, adds risk.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/obturator-hernia',
        },
      },
      {
        id: 'abd-peritoneum-010',
        front: {
          question: 'The omentum is replaced by a thick sheet of tumor that pushes bowel away from the front abdominal wall. Name, and the usual cause?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Name', value: 'Omental cake' },
          { label: 'Cause', value: 'Peritoneal carcinomatosis (ovary, stomach, colon, pancreas)' },
          ],
          findings: [
            'Tumor implants on the omentum fuse into one mass, lying between the bowel and the abdominal wall.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/omental-cake',
        },
      },
      {
        id: 'abd-peritoneum-011',
        front: {
          question: 'Barium spills into the peritoneal cavity. What happens right away, and what happens later?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Early', value: 'Intense peritonitis with a large fluid shift; risk of hypovolemic shock (give IV fluids)' },
          { label: 'Late', value: 'Granulomas and adhesions, causing bowel obstruction' },
          ],
          findings: [
            'White cells attack the barium and set off a huge inflammatory reaction. That is why water-soluble contrast is used whenever a leak is possible.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/barium-peritonitis',
        },
      },
      {
        id: 'abd-peritoneum-012',
        front: {
          question: 'Barium enters the veins during an enema. What is the danger, and who is at risk?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Danger', value: 'Barium pulmonary embolism (fatal in about half)' },
          { label: 'At risk', value: 'Patients with an inflamed bowel wall, as in IBD or diverticulitis' },
          ],
          findings: [
            'Damaged mucosa lets barium into the venous system, which carries it to the lungs. It is very rare but often deadly.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/barium-intravasation',
        },
      },
      {
        id: 'abd-peritoneum-013',
        front: {
          question: 'After colectomy, a patient with FAP develops a soft-tissue mass in the mesentery near the surgical site. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Desmoid tumor (aggressive fibromatosis)' },
          ],
          findings: [
            'It invades locally but doesn\'t metastasize. In FAP, desmoids are a leading cause of death once the colon is out.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/mesenteric-desmoid-tumor-1',
        },
      },
      {
        id: 'abd-peritoneum-014',
        front: {
          question: 'Hazy, dense fat around the SMA branches, with a thin rim of normal fat hugging the vessels. Diagnosis, and what does the rim tell you?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Sclerosing mesenteritis ("misty mesentery")' },
          { label: 'Fat ring sign', value: 'It favors this benign process over lymphoma' },
          ],
          findings: [
            'Lymphoma tends to wipe out the fat around the vessels, while sclerosing mesenteritis spares it. Small nodes and a thin capsule around the area are also typical.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/sclerosing-mesenteritis-1',
        },
      },
    ],
  },

  // ============================================================
  // ABDOMINAL VASCULATURE
  // ============================================================
  {
    id: 'abd-vasculature',
    label: 'Abdominal Vasculature',
    cards: [
      {
        id: 'abd-vasculature-001',
        front: {
          question: 'What are the CT angiographic criteria for abdominal aortic aneurysm (AAA) repair, and what are the classic complications?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Repair threshold', value: '5.5 cm or more in men, 5 cm or more in women, growth over 1 cm/year, or symptomatic.' },
          { label: 'Classic complications', value: [
              'Rupture (retroperitoneal hematoma, with displaced aortic calcification on X-ray)',
              'Aortoenteric fistula',
              'Inflammatory AAA (periaortic soft tissue cuffing)',
            ] },
          ],
          findings: [
            'AAA is defined as aortic diameter over 3 cm, normal being under 2 cm; the infrarenal aorta is most commonly involved. CT angiography measures the aneurysm neck length and diameter for EVAR planning. A ruptured AAA on CT shows retroperitoneal hematoma with high-attenuation blood, loss of periaortic fat, and active extravasation.',
          ],
          pearl: 'Aortoenteric fistula is a classic cause of GI bleeding after aortic graft surgery.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/abdominal-aortic-aneurysm',
          tags: ['ct', 'vasculature', 'aorta', 'aneurysm', 'management'],
        },
      },
      {
        id: 'abd-vasculature-002',
        front: {
          question: 'Mesenteric ischemia on CT: how do you tell an arterial cause from a venous one?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Acute arterial (SMA)', 'Venous (SMV thrombosis)'],
          rows: [
            { label: 'Onset/cause', values: ['Abrupt, usually embolic (from the heart) or thrombotic', 'More subacute course'] },
            { label: 'CT findings', values: ['Absent SMA flow, pneumatosis, portal venous gas, bowel wall thinning then thickening', 'Thickened, edematous bowel, mesenteric stranding, thrombus in the SMV, ascites'] },
          ],
          },
          findings: [
            'Bowel ischemia from SMA occlusion causes rapid full-thickness infarction. Pneumatosis and portal venous gas are late, severe findings in acute arterial ischemia.',
          ],
          pearl: 'Chronic mesenteric ischemia (mesenteric angina) presents with post-prandial pain and weight loss from three-vessel disease.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/acute-mesenteric-ischaemia',
          tags: ['ct', 'vasculature', 'ischemia', 'mesenteric', 'emergency'],
        },
      },
      {
        id: 'abd-vasculature-003',
        front: {
          question: 'What is retroperitoneal fibrosis (RPF), and what are the classic imaging features?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'RPF', value: 'Fibrous tissue encasing the retroperitoneal structures, classically the distal aorta and IVC; pulls the ureters medially and often obstructs them (hydronephrosis).' },
          { label: 'Classic imaging features', value: 'A periaortic soft tissue mass that enhances on delayed phase.' },
          ],
          findings: [
            'In RPF, the ureters are pulled medially, unlike lymphoma and lymphadenopathy, which displace ureters laterally. The fibrotic mass typically extends from the renal arteries to the pelvic brim, and contrast enhancement decreases with disease maturation.',
          ],
          pearl: 'Most cases are idiopathic, one-third are associated with IgG4 disease and respond to steroids, and malignant RPF (secondary to breast, prostate, or lymphoma) must be excluded; bilateral hydronephrosis in a middle-aged man should raise suspicion for RPF.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/retroperitoneal-fibrosis',
          tags: ['ct', 'vasculature', 'retroperitoneum', 'rpf', 'igg4'],
        },
      },
      {
        id: 'abd-vasculature-004',
        front: {
          question: 'What is the hepatic arterial buffer response and transient hepatic attenuation differences (THADs)?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Hepatic arterial buffer response', value: 'When local portal venous flow decreases, the hepatic artery compensates by increasing flow.' },
          { label: 'THAD (transient hepatic attenuation difference)', value: 'Focal arterial hyperenhancement seen on arterial/early portal phase (not delayed phase), due to this compensatory arterial increase.' },
          { label: 'Causes', value: [
              'Cirrhosis (subcapsular THADs)',
              'Portal vein branch clot (wedge-shaped)',
              'Adjacent mass (direct compression)',
              'Abscess/infection',
            ] },
          ],
          findings: [
            'The liver receives 70% of its blood from the portal vein and 30% from the hepatic artery. THADs are transient, seen only on arterial or portal phase and not on equilibrium phase. Subcapsular THADs in cirrhosis arise from fibrosis compressing tiny portal veins and are a benign finding.',
          ],
          pearl: 'A focus that disappears on delayed phase is a THAD, not HCC, which instead shows washout.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/transient-hepatic-attenuation-difference',
          tags: ['ct', 'liver', 'vasculature', 'enhancement', 'thad'],
        },
      },
    ],
  },

  // ============================================================
  // HEPATIC DOPPLER
  // ============================================================
  {
    id: 'abd-hepatic-doppler',
    label: 'Hepatic Doppler',
    cards: [
      {
        id: 'abd-doppler-001',
        front: {
          question: 'What is the resistive index (RI), what is its formula, and what does it indicate?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Resistive index (RI)', value: '(Peak systolic velocity minus end diastolic velocity) divided by peak systolic velocity.' },
          { label: 'Normal hepatic artery RI', value: '0.5 to 0.7.' },
          { label: 'What it indicates', value: 'Low (under 0.5): downstream of a stenosis, where the starved liver opens its arterioles (tardus parvus). High (over 0.7): upstream of a stenosis, where flow meets resistance.' },
          ],
          findings: [
            'The RI reflects downstream vascular resistance. In the hepatic transplant setting, an RI under 0.5 with a tardus-parvus waveform suggests proximal stenosis, an indirect sign.',
          ],
          pearl: 'The optimal Doppler angle for velocity measurements is under 60 degrees, since measured velocity follows the cosine of the angle.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/resistive-index-vascular-ultrasound',
          tags: ['us', 'doppler', 'liver', 'transplant', 'vascular'],
        },
      },
      {
        id: 'abd-doppler-002',
        front: {
          question: 'What are the three portal vein Doppler waveform patterns and their causes?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Normal', clarifier: 'gentle undulation above baseline, antegrade, 20-40 cm/s' },
            { label: 'Pulsatile', clarifier: 'right-sided CHF, tricuspid regurgitation, cirrhosis with AP shunting' },
            { label: 'Reversed (hepatofugal)', clarifier: 'portal hypertension (any cause)' },
          ],
          findings: [
            'Portal flow is normally antegrade, toward the liver, with gentle respiratory variation. Pulsatile flow reflects right heart pressure changes transmitted through the hepatic veins into the portal system. Reversed (hepatofugal) portal flow indicates severe portal hypertension with decompression through portosystemic collaterals.',
          ],
          pearl: 'Portal hypertension is the most common cause of slow portal flow (under 15 cm/s). Absent flow suggests thrombosis or tumor invasion.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/portal-vein-doppler-1',
          tags: ['us', 'doppler', 'liver', 'portal-vein', 'portal-hypertension'],
        },
      },
      {
        id: 'abd-doppler-003',
        front: {
          question: 'What causes abnormal hepatic vein waveforms, and what does absent pulsatility indicate?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'More pulsatile', clarifier: 'tricuspid regurgitation, right heart failure' },
            { label: 'Less pulsatile', clarifier: 'cirrhosis (fibrosis squeezes the hepatic veins)' },
            { label: 'Absent pulsatility', clarifier: 'Budd-Chiari syndrome (any cause of hepatic venous outflow obstruction)' },
          ],
          findings: [
            'Right heart pressure travels straight back into the hepatic veins and exaggerates each swing.',
            'In TR the D wave becomes deeper than S; in right heart failure S stays deeper.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/normal-hepatic-vein-doppler',
          tags: ['us', 'doppler', 'liver', 'hepatic-vein', 'budd-chiari'],
        },
      },
      {
        id: 'abd-doppler-004',
        front: {
          question: 'What do "tardus" and "parvus" each mean in a Doppler waveform?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Tardus', value: 'Slow systolic upstroke (long acceleration time)' },
          { label: 'Parvus', value: 'Low, rounded systolic peak' },
          ],
          findings: [
            'Together they mean the blood has passed through a tight narrowing upstream, such as a hepatic artery stenosis after transplant.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/tardus-parvus',
        },
      },
      {
        id: 'abd-doppler-005',
        front: {
          question: 'Doppler signs of arterial stenosis: what do you see at the narrowing, and what downstream?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['At the stenosis', 'Downstream'],
          rows: [
            { label: 'Findings', values: ['High peak systolic velocity; spectral broadening just past it', 'Tardus parvus waveform; low RI (under 0.5)'] },
          ],
          },
          findings: [
            'Upstream of the narrowing, the RI rises above 0.7 because flow meets resistance. Downstream, the starved organ opens its vessels, so the RI falls.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/hepatic-arterial-resistive-index',
        },
      },
    ],
  },

  // ============================================================
  // ABDOMINAL WALL & MISC
  // ============================================================
  {
    id: 'abd-abdominal-wall',
    label: 'Abdominal Wall & Misc',
    cards: [
      {
        id: 'abd-misc-001',
        front: {
          question: 'What is diverticulosis vs. diverticulitis, and what are the imaging findings of each?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Diverticulosis', 'Diverticulitis'],
          rows: [
            { label: 'Pathology', values: ['Outpouchings of mucosa/submucosa through weaknesses in the colonic wall (false diverticula)', 'Perforation/inflammation of a diverticulum'] },
            { label: 'CT findings', values: ['Usually no acute findings; diverticula visible', 'Fat stranding, wall thickening, possibly pericolic abscess'] },
            { label: 'Key complication', values: ['Bleeding (more common than in diverticulitis)', 'Fistula formation (colovesical is most common)'] },
          ],
          },
          findings: [
            'Right-sided diverticulosis is less common but more prevalent in young Asian patients, and diverticular bleeding, typically from right-sided diverticula, is the most common cause of lower GI bleeding. Diverticulitis can be complicated by abscess, fistula, obstruction, or peritonitis.',
          ],
          pearl: 'Colovesical fistula presents with pneumaturia and fecaluria, seen as air in the bladder without recent catheterization.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/acute-diverticulitis',
          tags: ['ct', 'large-bowel', 'diverticulitis', 'diverticulosis', 'complication'],
        },
      },
      {
        id: 'abd-misc-002',
        front: {
          question: 'What is a gossypiboma and why is it radiologically important?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Gossypiboma', value: 'A retained surgical sponge or cotton material (textiloma) left in the body after surgery.' },
          { label: 'CT appearance', value: 'A heterogeneous mass with internal air, a spongiform appearance, and a reactive inflammatory response, mimicking an abscess.' },
          ],
          findings: [
            'Retained surgical sponges are an important medicolegal complication. On CT they appear with a spongiform or whorled internal texture, often surrounded by an inflammatory pseudocapsule, and the contained air gives a complex appearance mimicking abscess.',
          ],
          pearl: 'Modern surgical sponges have a radiopaque marker visible on plain radiograph, which is key to diagnosis; treatment is surgical removal.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gossypiboma',
          tags: ['ct', 'peritoneum', 'gossypiboma', 'post-surgical', 'foreign-body'],
        },
      },
      {
        id: 'abd-misc-003',
        front: {
          question: 'What is the Mickey Mouse sign on abdominal ultrasound, and what does each "ear" represent?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Mickey Mouse sign', value: 'At the porta hepatis, the portal vein forms the large central circle (Mickey\'s head).' },
          { label: 'Right ear', value: 'The common bile duct, positioned anterolateral.' },
          { label: 'Left ear', value: 'The hepatic artery, anteromedial to the portal vein.' },
          ],
          findings: [
            'The portal triad (portal vein, hepatic artery, bile duct) is identified in the porta hepatis within the hepatoduodenal ligament. On transverse US, the portal vein is the largest structure at about 1 cm, with the CBD and hepatic artery as the two smaller round structures positioned anterior to it.',
          ],
          pearl: 'Normal CBD is under 6 mm, adding about 1 mm per decade after age 60, or up to 8-10 mm after cholecystectomy.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/mickey-mouse-sign-ultrasound',
          tags: ['us', 'anatomy', 'biliary', 'portal-vein', 'hepatic-artery'],
        },
      },
    ],
  },

];