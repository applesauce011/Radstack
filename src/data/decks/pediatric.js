// ============================================================
// RadStack: Pediatric Radiology Deck
// ============================================================
// Naming convention: peds-[section]-[###]
// ============================================================

export const pediatricSubsections = [
  {
    id: 'peds-chest',
    label: 'Pediatric Chest',
    cards: [
      {
        id: 'peds-chest-001',
        front: {
          question: 'What are the four classic causes of "medical" neonatal respiratory distress seen on chest radiograph (no cardiomegaly, no thoracic mass)?',
          hint: 'Think: gestational age and delivery history',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Surfactant deficiency disease (SDD/RDS)', clarifier: 'Preterm (<34 weeks); low lung volumes + granular opacities' },
            { label: 'Transient tachypnea of the newborn (TTN)', clarifier: 'Term/post-term, usually C-section; perihilar streaky opacities, resolves by 48–72h' },
            { label: 'Meconium aspiration syndrome', clarifier: 'Post-term; coarse, asymmetric opacities' },
            { label: 'Neonatal pneumonia', clarifier: 'Can mimic any of the above; develops over hours to days' },
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/respiratory-distress-syndrome',
          tags: ['XR', 'chest', 'neonatal', 'respiratory distress', 'pediatric'],
        },
      },
      {
        id: 'peds-chest-002',
        front: {
          question: 'What are the classic chest radiograph findings of surfactant deficiency disease (RDS)?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Classic radiograph findings of RDS', value: ['Low lung volumes', 'Diffuse hazy granular opacities', 'Air bronchograms', 'No pleural effusions'] },
          ],
          findings: [
            'Results from insufficient surfactant in premature type II pneumocytes, decreasing lung compliance',
            'Affects >95% of preterm infants born before 34 weeks',
            'Surfactant replacement therapy rapidly improves opacification',
          ],
          pearl: 'A pleural effusion points away from RDS toward neonatal pneumonia (Group B Strep).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/respiratory-distress-syndrome',
          tags: ['XR', 'chest', 'neonatal', 'preterm', 'surfactant'],
        },
      },
      {
        id: 'peds-chest-003',
        front: {
          question: 'What is pulmonary interstitial emphysema (PIE) and what are its radiographic findings?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Pulmonary interstitial emphysema (PIE)', value: 'Barotrauma-related dissection of air into the pulmonary interstitium along lymphatic pathways' },
            { label: 'Radiographic findings', value: 'Hyperinflated lungs with asymmetric bubbly and tubular lucencies' },
          ],
          findings: [
            'Occurs in the first week of life, associated with SDD requiring mechanical ventilation',
            'Air dissects through immature alveoli into the interstitium and tracks along lymphatics',
            'Can progress to pneumomediastinum or pneumothorax',
          ],
          pearl: 'Treatment includes high-frequency oscillating ventilation and positioning the affected side down.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pulmonary-interstitial-emphysema',
          tags: ['XR', 'chest', 'neonatal', 'barotrauma', 'preterm'],
        },
      },
      {
        id: 'peds-chest-004',
        front: {
          question: 'What are the radiographic findings of transient tachypnea of the newborn (TTN), and what clinical features predict it?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Radiographic findings', value: 'Perihilar streaky interstitial opacities, fluid in the minor fissure, and small bilateral pleural effusions, resolving by 48 to 72 hours' },
            { label: 'Clinical features that predict it', value: 'Term or post-term delivery, usually by C-section (no "vaginal squeeze" to clear fetal lung fluid)' },
          ],
          findings: [
            'The most common cause of respiratory distress in all neonates',
            'Symptoms peak at 24 hours',
          ],
          pearl: 'Antibiotics are often given empirically since TTN is difficult to distinguish clinically from neonatal pneumonia.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/transient-tachypnoea-of-the-newborn',
          tags: ['XR', 'chest', 'neonatal', 'TTN', 'pediatric'],
        },
      },
      {
        id: 'peds-chest-005',
        front: {
          question: 'What is the most common cause of chronic respiratory failure in pediatric patients, and what are its radiographic features?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Most common cause of chronic respiratory failure', value: 'Chronic lung disease (CLD) of prematurity / bronchopulmonary dysplasia (BPD)' },
            { label: 'Radiographic features', value: 'Mild hyperinflation with band-like coarse reticular opacities' },
          ],
          findings: [
            'Develops in premature infants requiring prolonged ventilation for RDS',
            'Defined as oxygen dependency for >28 days with a failed oxygen challenge at 36 weeks post-conception',
          ],
          pearl: 'Unlike RDS, CLD/BPD features mild hyperinflation rather than low lung volumes.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/bronchopulmonary-dysplasia',
          tags: ['XR', 'chest', 'neonatal', 'BPD', 'chronic lung disease'],
        },
      },
      {
        id: 'peds-chest-006',
        front: {
          question: 'What is congenital lobar hyperinflation (CLH), what lobes are most commonly affected, and why is it dangerous to place a chest tube?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Congenital lobar hyperinflation (CLH)', value: 'Lobar air trapping from intrinsic or extrinsic bronchial narrowing (most commonly bronchomalacia); presents as a hyperlucent, hyperexpanded lobe with mediastinal shift' },
            { label: 'Lobes most commonly affected', value: 'Upper and middle lobes' },
            { label: 'Why a chest tube is dangerous', value: 'CLH lacks parenchymal destruction, so a chest tube worsens respiratory distress rather than helping' },
          ],
          findings: [
            'Prenatally fluid-filled and echogenic; postnatally fills with air',
            'Must be distinguished from tension pneumothorax',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/congenital-lobar-overinflation',
          tags: ['XR', 'CT', 'chest', 'congenital', 'airway', 'pediatric'],
        },
      },
      {
        id: 'peds-chest-007',
        front: {
          question: 'What is the key imaging finding that distinguishes bronchopulmonary sequestration from CPAM, and what are the two types of sequestration?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Key distinguishing imaging finding', value: 'Sequestration has a systemic feeding artery (from the thoracic aorta); CPAM has a pulmonary arterial supply' },
            { label: 'Types of sequestration', value: ['Intralobar (75%): inside the pleura, with pulmonary venous drainage', 'Extralobar (25%): external to the pleura, with systemic venous drainage'] },
          ],
          pearl: 'Most common location: left lower lobe. Extralobar sequestration may be subdiaphragmatic, mimicking an adrenal mass.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pulmonary-sequestration',
          tags: ['CT', 'ultrasound', 'chest', 'congenital', 'vascular', 'pediatric'],
        },
      },
      {
        id: 'peds-chest-008',
        front: {
          question: 'What are the CPAM (congenital pulmonary airway malformation) types and what is the clinical significance of Type IV?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Type I', clarifier: '> 2 cm cysts, most common' },
            { label: 'Type II', clarifier: 'Small cysts, associated with renal agenesis' },
            { label: 'Type III', clarifier: 'Solid-appearing (innumerable tiny <5 mm cysts)' },
            { label: 'Type IV', clarifier: 'Single large cyst, may be indistinguishable from cystic pleuropulmonary blastoma' },
          ],
          pearl: 'Surgery is recommended for all types because CPAM cannot be reliably distinguished from pleuropulmonary blastoma (PPB), the most common primary childhood lung tumor.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/congenital-pulmonary-airway-malformation',
          tags: ['CT', 'chest', 'congenital', 'tumor', 'pediatric'],
        },
      },
      {
        id: 'peds-chest-009',
        front: {
          question: 'What is the scimitar sign and what syndrome does it indicate?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Scimitar sign', value: 'A curvilinear opacity on the right side of the chest from hilum to diaphragm, indicating scimitar syndrome (partial anomalous pulmonary venous return from the right lower lobe into the IVC or right atrium)' },
          ],
          findings: [
            'Can be associated with right lung hypoplasia',
            'The anomalous vein resembles a scimitar (Turkish sword) on frontal radiograph',
          ],
          pearl: 'Contrast with TAPVR, where all four pulmonary veins return anomalously to the right atrium.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/scimitar-syndrome',
          tags: ['XR', 'CT', 'chest', 'vascular', 'congenital', 'pediatric'],
        },
      },
      {
        id: 'peds-chest-010',
        front: {
          question: 'What are the radiographic features of the normal pediatric thymus and how do you distinguish it from a pathologic anterior mediastinal mass?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Normal thymus', 'Pathologic mass'],
            rows: [
              { label: 'Trachea', values: ['No deviation or compression', 'Deviates or compresses the trachea'] },
              { label: 'Margins', values: ['Thymic wave sign (undulating along anterior ribs); thymic sail sign (extends into minor fissure)', 'Irregular, mass-like'] },
              { label: 'Vessels', values: ['Pulmonary vascular markings visible through it', 'Obscures underlying vessels'] },
            ],
          },
          pearl: 'The normal thymus can be large until age 5. Thymic rebound after chemotherapy can be FDG-avid and should not be mistaken for lymphoma.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/thymic-wave-sign',
          tags: ['XR', 'chest', 'anatomy', 'mediastinum', 'pediatric'],
        },
      },
      {
        id: 'peds-chest-011',
        front: {
          question: 'What is the most common vascular ring, and what imaging findings help distinguish it from a right aortic arch with aberrant left subclavian artery?',
          hint: 'Both can produce stridor and look similar on plain film',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Double aortic arch', 'Right arch + aberrant left subclavian'],
            rows: [
              { label: 'Frequency', values: ['Most common vascular ring', 'Second most common vascular ring'] },
              { label: 'Radiograph/esophagram', values: ['Posterior esophageal + anterior tracheal impression', 'Identical appearance; CT or MRI is needed to tell them apart'] },
            ],
          },
          pearl: 'In double arch, the right arch is usually superior and dominant. A right arch with mirror-image branching (not a true ring) is strongly associated with intracardiac defects (TOF, truncus).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/double-aortic-arch',
          tags: ['CT', 'MRI', 'chest', 'vascular', 'congenital', 'airway'],
        },
      },
      {
        id: 'peds-chest-012',
        front: {
          question: 'What is pulmonary artery sling and what makes it unique among vascular anomalies causing stridor?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Pulmonary artery sling', value: 'Anomalous origin of the left pulmonary artery from the right PA, coursing between the trachea and esophagus; the only congenital vascular cause of stridor with a LEFT aortic arch' },
          ],
          findings: [
            'Causes posterior tracheal compression and anterior esophageal compression on esophagram (the only ring/sling with anterior esophageal impression)',
            'Associated with tracheal anomalies including complete cartilaginous rings (ring-sling complex) and tracheomalacia',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/pulmonary-artery-sling',
          tags: ['CT', 'MRI', 'chest', 'vascular', 'airway', 'congenital'],
        },
      },
      {
        id: 'peds-chest-013',
        front: {
          question: 'What is the spinnaker sail sign and what does it indicate?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Spinnaker sail sign', value: 'Bilateral elevation of the thymic lobes off the mediastinum by ectopic air, seen in neonatal pneumomediastinum' },
          ],
          findings: [
            'Air dissects under the thymus and elevates it, creating the spinnaker sail (angel-wing) appearance',
            'Commonly associated with barotrauma from ventilation',
          ],
          pearl: 'Do not confuse with the normal thymic sail sign, the rightward extension of the thymus into the minor fissure.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/spinnaker-sail-sign',
          tags: ['XR', 'chest', 'neonatal', 'pneumomediastinum', 'pediatric'],
        },
      },
      {
        id: 'peds-chest-014',
        front: {
          question: 'What is congenital diaphragmatic hernia (CDH) and what are its key associations?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Congenital diaphragmatic hernia (CDH)', value: 'Herniation of abdominal contents into the thorax through a posterior defect (Bochdalek), most commonly left-sided' },
            { label: 'Key associations', value: ['Pulmonary hypoplasia', 'Bowel malrotation (95%)', 'Neural tube defects', 'Congenital heart disease', 'Turner syndrome', 'Trisomy 21'] },
          ],
          findings: [
            'Herniated bowel is initially fluid-filled and appears solid, then fills with air postnatally',
          ],
          pearl: 'Right-sided CDH with liver herniation is rare and carries a poor prognosis. The primary complication overall is pulmonary hypoplasia from in-utero mass effect.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/congenital-diaphragmatic-hernia',
          tags: ['XR', 'chest', 'neonatal', 'congenital', 'abdomen'],
        },
      },
      {
        id: 'peds-chest-015',
        front: {
          question: 'What is Swyer-James-MacLeod syndrome and what triggers it?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Swyer-James-MacLeod syndrome', value: 'Acquired unilateral hyperlucent lung with volume loss, a small hilum, and diminished vascularity, caused by post-infectious bronchiolitis obliterans syndrome (BOS), classically triggered by adenovirus or Mycoplasma pneumoniae' },
          ],
          findings: [
            'Results from abnormal pulmonary development following BOS in childhood',
            'The small ipsilateral hilum and diminished vascular markings distinguish it from pneumothorax',
          ],
          pearl: 'NOT caused by RSV bronchiolitis: it requires true bronchiolitis obliterans syndrome.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/swyer-james-syndrome',
          tags: ['XR', 'CT', 'chest', 'infection', 'pediatric'],
        },
      },
      {
        id: 'peds-chest-016',
        front: {
          question: 'What is round pneumonia and in what age group does it occur?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Round pneumonia', value: 'A round pulmonary opacity with well-defined margins mimicking a mass, most commonly caused by Streptococcus pneumoniae, seen in children under 8 years old' },
          ],
          findings: [
            'Occurs because the pores of Kohn and canals of Lambert (alveolar interconnections) are underdeveloped in young children, so infection spreads in an expansile spherical fashion instead of along normal collateral pathways',
            'The round shape resolves with antibiotic treatment',
          ],
          pearl: 'Always get follow-up imaging to confirm resolution.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/round-pneumonia-1',
          tags: ['XR', 'chest', 'infection', 'pediatric'],
        },
      },
      {
        id: 'peds-chest-017',
        front: {
          question: 'What are the UVC and UAC tip positions on neonatal radiograph, and what complication arises from a UVC in the portal vein?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['UVC', 'UAC'],
            rows: [
              { label: 'Target tip position', values: ['Suprahepatic IVC, below the right atrium', 'T6–T10 (high) or L3–L5 (low)'] },
              { label: 'Course', values: ['Straight up on frontal view', 'Down into the internal iliac artery first, then up the aorta'] },
            ],
          },
          findings: [
            'A UVC malpositioned in a portal vein branch risks portal vein thrombosis and hepatic infarct',
          ],
          pearl: 'High UAC placement avoids the celiac, SMA, and renal arteries.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/umbilical-venous-catheters',
          tags: ['XR', 'chest', 'neonatal', 'lines', 'pediatric'],
        },
      },
      {
        id: 'peds-chest-018',
        front: {
          question: 'What is bronchiolitis, what is its most common cause, and what are its radiographic features?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Bronchiolitis', value: 'Infection of the lower respiratory tract' },
            { label: 'Most common cause', value: 'RSV' },
            { label: 'Radiographic features', value: 'Hyperinflated lungs with peribronchial cuffing, increased perihilar markings, and scattered atelectasis' },
          ],
          findings: [
            'The leading cause of infant hospitalization in the US, primarily affecting children under 5',
            'A clinical diagnosis with variable radiographic findings',
          ],
          pearl: 'The key imaging task is excluding bacterial superinfection (focal consolidation, pleural effusion). Not to be confused with bronchiolitis obliterans syndrome, a different entity.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/bronchiolitis',
          tags: ['XR', 'chest', 'infection', 'pediatric', 'airways'],
        },
      },
    ],
  },

  {
    id: 'peds-cardiac',
    label: 'Pediatric Cardiac',
    cards: [
      {
        id: 'peds-cardiac-001',
        front: {
          question: 'What are the three key questions to ask when evaluating congenital heart disease on a plain film?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Cyanotic or acyanotic?', clarifier: 'Sets the whole differential' },
            { label: 'Pulmonary vascularity: increased or decreased?', clarifier: 'Increased venous (indistinct vessels) = left heart obstruction. Increased arterial/shunt (large distinct vessels) = left-to-right shunt. Decreased = RVOT obstruction, always cyanotic' },
            { label: 'Is the heart enlarged?', clarifier: 'Cardiomegaly is present in most cyanotic lesions with normal or increased vascularity' },
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/congenital-heart-disease-chest-x-ray-an-approach',
          tags: ['XR', 'cardiac', 'congenital', 'pediatric'],
        },
      },
      {
        id: 'peds-cardiac-002',
        front: {
          question: 'What is tetralogy of Fallot (TOF) and what are its classic radiographic findings?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Tetralogy of Fallot (TOF)', value: ['VSD', 'Overriding aorta', 'Pulmonary stenosis/atresia', 'RV hypertrophy'] },
            { label: 'Classic radiographic findings', value: 'Boot-shaped heart (coeur en sabot) with decreased pulmonary vascularity' },
          ],
          findings: [
            'The boot shape results from RVH (upturned apex) and concavity at the main pulmonary artery (from pulmonary stenosis)',
            'A right-sided aortic arch is seen in 25%',
            'Patients are cyanotic with decreased pulmonary blood flow',
          ],
          pearl: 'The most common cyanotic CHD after the first week of life. In infants with severe PS, a systemic-to-pulmonary shunt (Blalock-Taussig) maintains pulmonary flow.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/tetralogy-of-fallot',
          tags: ['XR', 'cardiac', 'congenital', 'cyanotic', 'pediatric'],
        },
      },
      {
        id: 'peds-cardiac-003',
        front: {
          question: 'What are the "T" lesions of cyanotic CHD with usually increased pulmonary vascularity?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Transposition of the great arteries (D-TGA)', clarifier: 'Egg-on-a-string appearance from the narrow mediastinum' },
            { label: 'Truncus arteriosus', clarifier: '' },
            { label: 'Tricuspid atresia', clarifier: 'Variable vascularity depending on associated VSD and pulmonary anatomy' },
            { label: 'Total anomalous pulmonary venous return (TAPVR)', clarifier: 'Below the diaphragm causes severe pulmonary venous obstruction; supracardiac TAPVR gives the snowman sign' },
            { label: 'Single (tingle) ventricle', clarifier: '' },
          ],
          pearl: 'All five require urgent intervention.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/transposition-of-the-great-arteries',
          tags: ['XR', 'cardiac', 'congenital', 'cyanotic', 'pediatric'],
        },
      },
      {
        id: 'peds-cardiac-004',
        front: {
          question: 'What is Ebstein anomaly, and what are its radiographic features?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Ebstein anomaly', value: 'Downward displacement of the tricuspid valve into the RV with atrialization of the RV' },
            { label: 'Radiographic features', value: 'Massive cardiomegaly (box-shaped heart) with decreased pulmonary vascularity' },
          ],
          findings: [
            'Results from failure of normal delamination of the tricuspid leaflets',
            'The right atrium becomes massively dilated as the functional RV is tiny, causing the massive cardiomegaly',
            'Pulmonary vascularity is decreased because inadequate right-sided output reduces pulmonary flow',
          ],
          pearl: 'Associated with maternal lithium use. ASD is commonly present.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/ebstein-anomaly',
          tags: ['XR', 'cardiac', 'congenital', 'cyanotic', 'pediatric'],
        },
      },
      {
        id: 'peds-cardiac-005',
        front: {
          question: 'What left-to-right shunts cause increased pulmonary arterial vascularity, and which one has the strongest association with Down syndrome?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'ASD', clarifier: 'The most common CHD in adults' },
            { label: 'VSD', clarifier: 'The most common CHD overall in children' },
            { label: 'PDA', clarifier: '' },
            { label: 'Endocardial cushion defect (ECD / AV canal defect)', clarifier: 'Strongest association with Down syndrome (trisomy 21)' },
          ],
          pearl: 'ECD involves defects in both the atrial and ventricular septa plus the AV valves. All of these left-to-right shunts cause shunt vascularity (large, distinct peripheral pulmonary vessels) and typically present in childhood rather than infancy.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/atrioventricular-septal-defect',
          tags: ['XR', 'cardiac', 'congenital', 'acyanotic', 'pediatric'],
        },
      },
      {
        id: 'peds-cardiac-006',
        front: {
          question: 'What are the three-stage surgical repairs for hypoplastic left heart syndrome?',
        },
        back: {
          questionType: 'differential',
          ranked: [
            { label: 'Stage 1: Norwood procedure', clarifier: 'Neonatal; creates a neo-aorta from the pulmonary trunk and establishes systemic-to-pulmonary flow via a shunt' },
            { label: 'Stage 2: Glenn shunt', clarifier: 'Superior cavopulmonary anastomosis, at 4–6 months; diverts superior venous return directly to the pulmonary arteries' },
            { label: 'Stage 3: Fontan completion', clarifier: 'At 18–36 months; diverts all systemic venous blood to the lungs passively' },
          ],
          pearl: 'HLH involves underdevelopment of the entire left heart; survival depends on a PDA allowing right-to-left shunting to supply the systemic circulation. Post-Glenn patients can develop pulmonary AVMs from the lack of hepatic factor in pulmonary flow.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hypoplastic-left-heart-syndrome',
          tags: ['cardiac', 'congenital', 'surgery', 'pediatric'],
        },
      },
      {
        id: 'peds-cardiac-007',
        front: {
          question: 'What is D-transposition of the great arteries (D-TGA), and what is the classic radiographic appearance?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'D-transposition of the great arteries (D-TGA)', value: 'The aorta arises from the morphologic RV and the PA from the morphologic LV' },
            { label: 'Classic radiographic appearance', value: '"Egg-on-a-string" appearance from the parallel great arteries creating a narrow superior mediastinum' },
          ],
          findings: [
            'Causes cyanosis at birth because the pulmonary and systemic circulations run in parallel',
            'An obligate mixing lesion (ASD, VSD, or PDA) is required for survival',
          ],
          pearl: 'The most common cyanotic CHD in the neonatal period. Needs urgent balloon atrial septostomy (Rashkind procedure), followed by the arterial switch operation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/transposition-of-the-great-arteries',
          tags: ['XR', 'cardiac', 'congenital', 'cyanotic', 'pediatric'],
        },
      },
    ],
  },

  {
    id: 'peds-abdomen',
    label: 'Pediatric Abdomen',
    cards: [
      {
        id: 'peds-abdomen-001',
        front: {
          question: 'What is the classic presentation and imaging appearance of hypertrophic pyloric stenosis (HPS), and what are the diagnostic ultrasound criteria?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Classic presentation', value: 'Non-bilious projectile vomiting in a 2 to 8 week old male' },
            { label: 'Diagnostic ultrasound criteria', value: ['Pyloric muscle thickness ≥4 mm', 'Pyloric channel length ≥17 mm'] },
          ],
          findings: [
            'The most common cause of gastric outlet obstruction in infants',
            'The target (donut) sign is seen on transverse ultrasound, the cervix sign on longitudinal views',
            'The "olive" is the palpable hypertrophied pylorus; treatment is surgical pyloromyotomy (Ramstedt procedure)',
          ],
          pearl: 'Metabolic consequence: hypochloremic, hypokalemic metabolic alkalosis from vomiting gastric HCl.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hypertrophic-pyloric-stenosis',
          tags: ['ultrasound', 'abdomen', 'neonatal', 'gastric', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-002',
        front: {
          question: 'What is midgut malrotation and what is the most feared acute complication?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Midgut malrotation', value: 'Failure of the normal 270° counterclockwise rotation of the midgut around the SMA' },
            { label: 'Most feared acute complication', value: 'Midgut volvulus (SMA twisting causing ischemia and bowel necrosis)' },
          ],
          findings: [
            'Normal rotation places the ligament of Treitz left of midline at the duodenojejunal junction, and the cecum in the RLQ',
            'Malrotation leaves a narrow mesenteric root vulnerable to volvulus around the SMA',
            'UGI series is the imaging study of choice; the corkscrew sign of a spiraling duodenum indicates volvulus. The whirlpool sign on Doppler ultrasound shows mesenteric vessels wrapping around the SMA',
          ],
          pearl: 'Malrotation plus bilious vomiting in a neonate is volvulus until proven otherwise: a surgical emergency.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/intestinal-malrotation',
          tags: ['fluoroscopy', 'ultrasound', 'abdomen', 'neonatal', 'volvulus'],
        },
      },
      {
        id: 'peds-abdomen-003',
        front: {
          question: 'What are the classic imaging features of intussusception and what is the treatment?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Classic imaging features', value: ['Target/crescent sign on ultrasound', 'Soft tissue mass on plain film'] },
            { label: 'Treatment', value: 'Air or contrast enema reduction' },
          ],
          findings: [
            'Ileocolic is the most common type',
            'The most common cause of bowel obstruction in children 6 months to 3 years old',
            'The intussusceptum (inner telescoping bowel) within the intussuscipiens (outer bowel) produces the target sign and a crescent of trapped fat',
          ],
          pearl: 'Lead points (Meckel diverticulum, polyp, lymphoma) are found in children >2 years old and require surgery if present.',
          radiopaediaUrl: 'https://radiopaedia.org/cases/intussusception-paediatric',
          tags: ['ultrasound', 'fluoroscopy', 'abdomen', 'obstruction', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-004',
        front: {
          question: 'What are the radiographic findings of meconium ileus, and what disease is it almost always associated with?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Radiographic findings', value: 'Distal small bowel obstruction with an absent or bubbly/ground-glass appearance of meconium in the RLQ (Neuhauser sign)' },
            { label: 'Disease association', value: 'Almost universally associated with cystic fibrosis' },
          ],
          findings: [
            'The earliest presentation of CF, caused by inspissated meconium obstructing the distal ileum',
            'The bubbly RLQ pattern results from air mixed with meconium',
            'Causes a microcolon on contrast enema',
          ],
          pearl: 'Unlike meconium plug syndrome, meconium ileus is always associated with CF and always causes a microcolon.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/meconium-ileus',
          tags: ['XR', 'abdomen', 'neonatal', 'cystic fibrosis', 'obstruction'],
        },
      },
      {
        id: 'peds-abdomen-005',
        front: {
          question: 'How do you differentiate meconium ileus from meconium plug syndrome (small left colon syndrome) on imaging?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Meconium ileus', 'Meconium plug syndrome'],
            rows: [
              { label: 'Colon caliber', values: ['Microcolon', 'Normal caliber, with a transitional zone in the left colon/splenic flexure'] },
              { label: 'Cystic fibrosis', values: ['Always associated', 'NOT associated'] },
              { label: 'Course', values: ['Needs surgical management', 'Self-limited; contrast enema is both diagnostic and therapeutic'] },
            ],
          },
          radiopaediaUrl: 'https://radiopaedia.org/articles/meconium-plug-syndrome',
          tags: ['fluoroscopy', 'abdomen', 'neonatal', 'obstruction', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-006',
        front: {
          question: 'What is the Weigert-Meyer rule for duplicated collecting systems?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Upper pole ureter', 'Lower pole ureter'],
            rows: [
              { label: 'Insertion', values: ['Ectopic (inferomedial)', 'Orthotopic'] },
              { label: 'Prone to', values: ['Obstruction (often from a ureterocele)', 'Reflux (shorter intramural course → less competent anti-reflux mechanism)'] },
            ],
          },
          pearl: 'The drooping lily sign on VCUG is the compressed lower-moiety collecting system displaced by an obstructed, non-opacified upper moiety.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/weigert-meyer-rule',
          tags: ['ultrasound', 'fluoroscopy', 'genitourinary', 'anatomy', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-007',
        front: {
          question: 'What is the most common congenital anomaly of the GU tract and the most common cause of hydronephrosis in children?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'UPJ obstruction', value: 'The most common congenital GU anomaly and the most common cause of hydronephrosis in children' },
          ],
          findings: [
            'Causes dilation of the renal pelvis and calyces with a normal-caliber distal ureter',
            'Causes include intrinsic ureteral narrowing, an aperistaltic segment, or an aberrant crossing vessel',
            'The most common cystic abdominal finding in neonates',
          ],
          pearl: 'Imaging shows hydronephrosis without hydroureter; a diuretic renogram (MAG3) quantifies functional obstruction.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/ureteropelvic-junction-obstruction',
          tags: ['ultrasound', 'genitourinary', 'pediatric', 'obstruction'],
        },
      },
      {
        id: 'peds-abdomen-008',
        front: {
          question: 'What is the VUR grading system, and which grades are treated medically vs. surgically?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Finding', 'Management'],
            rows: [
              { label: 'Grade I', values: ['Ureter only', 'Medical (prophylactic antibiotics)'] },
              { label: 'Grade II', values: ['Reaches calyces, no dilation', 'Medical'] },
              { label: 'Grade III', values: ['Blunting of calyces', 'Medical'] },
              { label: 'Grade IV', values: ['Moderate ureteral dilation', 'Surgical'] },
              { label: 'Grade V', values: ['Severe, tortuous dilation', 'Surgical'] },
            ],
          },
          pearl: 'Graded on VCUG. Grades I–II have a 90% spontaneous resolution rate. DMSA scintigraphy is the gold standard for detecting cortical scarring (photopenia); VCUG is preferred initially as it shows anatomy and evaluates the urethra.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/vesicoureteric-reflux',
          tags: ['fluoroscopy', 'nuclear medicine', 'genitourinary', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-009',
        front: {
          question: 'What is posterior urethral valves (PUV), and what is the classic ultrasound appearance?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Posterior urethral valves (PUV)', value: 'The most common cause of congenital bladder outlet obstruction in boys' },
            { label: 'Classic ultrasound appearance', value: 'Dilated posterior (prostatic) urethra, dilated trabeculated bladder, and bilateral hydronephrosis, the "keyhole" sign' },
          ],
          findings: [
            'Caused by an obstructing web in the posterior urethra at the verumontanum',
            'Occurs exclusively in boys',
            'Calyceal rupture can occur, causing urinomas',
          ],
          pearl: 'The main imaging differential is prune belly syndrome, where the entire urethra (not just the prostatic portion) is dilated.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/posterior-urethral-valves',
          tags: ['ultrasound', 'genitourinary', 'pediatric', 'congenital'],
        },
      },
      {
        id: 'peds-abdomen-010',
        front: {
          question: 'What is multicystic dysplastic kidney (MCDK) and how is it distinguished from hydronephrosis on imaging?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['MCDK', 'Hydronephrosis'],
            rows: [
              { label: 'Cysts', values: ['Multiple, non-communicating, replacing renal parenchyma', 'Continuous cystic spaces, connect to each other and to the pelvis'] },
              { label: 'DMSA', values: ['No cortical uptake', 'Faint uptake'] },
            ],
          },
          pearl: 'MCDK is the most common neonatal cystic renal mass, from abnormal induction of the metanephric blastema. It gradually involutes; the risk of Wilms tumor is controversial but considered low.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/multicystic-dysplastic-kidney',
          tags: ['ultrasound', 'nuclear medicine', 'genitourinary', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-011',
        front: {
          question: 'What is Hirschsprung disease, how is it diagnosed, and where is the transition zone most commonly located?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Hirschsprung disease', value: 'Absence of ganglion cells (aganglionosis) in the bowel wall' },
            { label: 'How it is diagnosed', value: 'Barium enema shows a transition zone (cone-shaped narrowing) between the aganglionic segment and dilated proximal bowel; a definitive diagnosis requires rectal biopsy' },
            { label: 'Most common transition zone location', value: 'Rectosigmoid junction (75% of cases)' },
          ],
          findings: [
            'Causes functional obstruction from absent Meissner and Auerbach plexuses',
            'The aganglionic segment is narrow; the proximal, normally-innervated bowel is dilated',
            'May be more proximal (long segment) or involve the entire colon',
          ],
          pearl: 'Absent rectal gas on a neonatal plain film is a suggestive clue.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hirschsprung-disease',
          tags: ['fluoroscopy', 'abdomen', 'neonatal', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-012',
        front: {
          question: 'What are the imaging findings of biliary atresia on ultrasound and hepatobiliary scintigraphy, and what is its treatment?',
        },
        back: {
          questionType: 'compare',
          parts: [
            { label: 'Treatment', value: 'Kasai portoenterostomy before 3 months' },
          ],
          comparisonTable: {
            columns: ['Finding'],
            rows: [
              { label: 'Ultrasound', values: ['Triangular cord sign at the porta hepatis, absent/atretic gallbladder, enlarged hepatic artery (HA:PV ratio >0.45)'] },
              { label: 'HIDA', values: ['Normal hepatic uptake but NO bowel excretion at 24 hours'] },
            ],
          },
          findings: [
            'The most surgically important cause of neonatal conjugated jaundice (25% of cases)',
            'Associated with polysplenia and trisomy 18',
          ],
          pearl: 'HIDA distinguishes biliary atresia from neonatal hepatitis: hepatitis shows delayed but eventual bowel excretion, while any GI excretion at all rules OUT atresia.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/biliary-atresia',
          tags: ['ultrasound', 'nuclear medicine', 'abdomen', 'neonatal', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-013',
        front: {
          question: 'What is the most common primary liver tumor of early childhood (<5 years), and what tumor marker is characteristic?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Most common primary liver tumor of early childhood (<5 years)', value: 'Hepatoblastoma' },
            { label: 'Characteristic tumor marker', value: 'AFP, markedly elevated (often >1000 ng/mL)' },
          ],
          findings: [
            'The third most common childhood abdominal malignancy overall, after neuroblastoma and Wilms',
            'Associated with Beckwith-Wiedemann syndrome, FAP, fetal alcohol syndrome, and Wilms tumor',
            'A classic radiographic finding is RUQ calcification; cross-sectional imaging shows a large, solid, heterogeneous hepatic mass with a propensity for portal and hepatic vein invasion',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/hepatoblastoma',
          tags: ['CT', 'ultrasound', 'abdomen', 'tumor', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-014',
        front: {
          question: 'What is the most common childhood renal malignancy, its peak age, classic imaging appearance, and staging system?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Most common childhood renal malignancy', value: 'Wilms tumor (nephroblastoma)' },
            { label: 'Peak age', value: '3 to 5 years' },
            { label: 'Classic imaging appearance', value: 'Heterogeneous intrarenal mass with claw sign, ± calcification, ± venous extension' },
            { label: 'Staging system', value: 'NWTS staging I to V (V = bilateral)' },
          ],
          findings: [
            'Arises from persistent metanephric blastema; the most common renal malignancy of childhood',
            'The claw sign indicates renal origin; venous extension occurs in 5–10%',
            'Associated syndromes/screening indications: Beckwith-Wiedemann, WAGR syndrome (Wilms, aniridia, GU anomalies, intellectual disability), horseshoe kidney (2× risk), trisomy 18',
          ],
          pearl: 'Bone metastases suggest clear cell sarcoma rather than Wilms.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/wilms-tumour',
          tags: ['CT', 'ultrasound', 'abdomen', 'tumor', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-015',
        front: {
          question: 'How do you distinguish Wilms tumor from neuroblastoma on imaging?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Wilms tumor', 'Neuroblastoma'],
            rows: [
              { label: 'Origin', values: ['Intrarenal (claw sign)', 'Extrarenal (adrenal/paraspinal)'] },
              { label: 'Vessels', values: ['Displaces vessels', 'ENCASES vessels'] },
              { label: 'Calcification', values: ['Rare', 'In about 50%'] },
              { label: 'Other', values: ['Confined to the kidney early, rarely crosses midline', 'Crosses midline; MIBG positive'] },
            ],
          },
          pearl: 'Also consider mesoblastic nephroma as a Wilms mimic in neonates <1 year old.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/neuroblastoma',
          tags: ['CT', 'abdomen', 'tumor', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-016',
        front: {
          question: 'What is neuroblastoma, its most common site of origin, peak age, and classic nuclear medicine study used?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Neuroblastoma', value: 'A primitive neural crest cell malignancy' },
            { label: 'Most common site of origin', value: 'Adrenal gland (followed by extra-adrenal retroperitoneum and posterior mediastinum)' },
            { label: 'Peak age', value: 'Mean age 2 years' },
            { label: 'Classic nuclear medicine study', value: 'I-123 MIBG scintigraphy' },
          ],
          findings: [
            'The most common extracranial solid malignancy of childhood and the most common abdominal malignancy in neonates',
            'A catecholamine-secreting tumor, positive on MIBG',
            'Metastases involve bone marrow (permeative lytic); classic presentation includes an intracranial subdural mass from marrow',
          ],
          pearl: 'Opsoclonus-myoclonus ("dancing eyes, dancing feet") is a paraneoplastic syndrome, more common with thoracic primaries. Stage IVS (skin + liver + marrow, age <18 months) carries a good prognosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/neuroblastoma',
          tags: ['CT', 'MRI', 'nuclear medicine', 'abdomen', 'tumor', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-017',
        front: {
          question: 'What is nephroblastomatosis and why is it clinically important?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Nephroblastomatosis', value: 'Persistence of metanephric blastema (nephrogenic rests) beyond 36 weeks gestation' },
            { label: 'Why it is clinically important', value: 'A precursor to Wilms tumor: present in 30% of Wilms nephrectomies and ALL bilateral Wilms cases' },
          ],
          findings: [
            'Appears as bilateral nephromegaly with homogeneous nonenhancing masses, or a peripheral hypodense rind on CT',
            'Worrisome features suggesting Wilms transformation: rapid growth, inhomogeneity, increased sphericity, enhancement',
          ],
          pearl: 'Central nephrogenic rests (less common than peripheral) progress to Wilms more frequently. Screen with ultrasound every 3 months.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/nephroblastomatosis',
          tags: ['CT', 'ultrasound', 'genitourinary', 'tumor', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-018',
        front: {
          question: 'What is the typical age distribution for pediatric liver masses (hepatic tumors)?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Typical tumors'],
            rows: [
              { label: '0–1 year', values: ['Infantile hemangioma, mesenchymal hamartoma (AFP not elevated)'] },
              { label: '0–5 years', values: ['Hepatoblastoma (AFP markedly elevated)'] },
              { label: '> 5 years', values: ['HCC (AFP elevated); undifferentiated embryonal sarcoma, ages 6–10 (AFP normal)'] },
              { label: 'Any age', values: ['Metastases (Wilms, neuroblastoma)'] },
            ],
          },
          pearl: 'Infantile hemangioma is GLUT-1 positive, can cause CHF, and involutes spontaneously. Mesenchymal hamartoma presents as a multicystic mass, 80% diagnosed by age 2.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hepatoblastoma',
          tags: ['CT', 'ultrasound', 'abdomen', 'tumor', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-019',
        front: {
          question: 'What is the rhabdoid tumor of the kidney, and what is its classic imaging finding?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Rhabdoid tumor of the kidney', value: 'A rare, aggressive renal malignancy in infants (<1 year); the worst prognosis of all pediatric renal tumors' },
            { label: 'Classic imaging finding', value: 'A subcapsular fluid crescent from renal hemorrhage' },
          ],
          findings: [
            'Associated with INI1/SMARCB1 gene mutations',
            'May occur simultaneously with a CNS rhabdoid tumor (atypical teratoid/rhabdoid tumor, AT/RT), so always check the brain',
          ],
          pearl: 'Must be distinguished from neuroblastoma and Wilms tumor, both of which have better prognoses.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/rhabdoid-tumour-of-the-kidney',
          tags: ['CT', 'ultrasound', 'genitourinary', 'tumor', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-020',
        front: {
          question: 'What is the spectrum of meconium conditions in neonatal imaging, and which ones are associated with cystic fibrosis?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Meconium ileus', clarifier: 'ALWAYS cystic fibrosis + microcolon' },
            { label: 'Meconium plug syndrome (small left colon)', clarifier: 'NOT cystic fibrosis; self-limited' },
            { label: 'DIOS (meconium ileus equivalent)', clarifier: 'Occurs in adolescent/adult cystic fibrosis' },
            { label: 'Meconium peritonitis', clarifier: 'In-utero bowel perforation → peritoneal calcification; not CF-specific, though it can occur with CF-associated atresia' },
          ],
          pearl: 'Meconium aspiration (respiratory distress in post-term neonates) is unrelated to CF.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/meconium-peritonitis',
          tags: ['XR', 'abdomen', 'neonatal', 'cystic fibrosis', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-021',
        front: {
          question: 'What are the imaging findings and associated syndromes of sacrococcygeal teratoma?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Imaging findings', value: 'A heterogeneous mass with cystic, solid, and fatty components extending from the midline coccyx, usually apparent prenatally' },
            { label: 'Associated syndrome', value: 'Currarino syndrome (triad: sacral defect, anorectal malformation, presacral mass)' },
          ],
          findings: [
            'The most common neonatal tumor, arising from pluripotent cells near the coccyx',
            'Classic clinical appearance: a skin-covered mass at the midline buttocks',
          ],
          pearl: 'Must be completely resected, including the coccyx.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/sacrococcygeal-teratoma',
          tags: ['ultrasound', 'MRI', 'abdomen', 'tumor', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-022',
        front: {
          question: 'What is horseshoe kidney, what prevents its normal ascent, and what are its complications?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Horseshoe kidney', value: 'Fusion of the lower poles' },
            { label: 'What prevents normal ascent', value: 'The inferior mesenteric artery' },
            { label: 'Complications', value: ['Stones', 'Infection', 'Hydronephrosis', 'Increased risk of Wilms tumor, TCC, and renal carcinoid'] },
          ],
          findings: [
            'The most common renal fusion anomaly; the fused isthmus typically sits at L3–L5',
            'Classic association with Turner syndrome',
          ],
          pearl: '2× Wilms tumor risk, one of the Wilms screening indications (screen with ultrasound). Contact sports are often discouraged due to isthmus injury risk.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/horseshoe-kidney',
          tags: ['CT', 'ultrasound', 'genitourinary', 'anatomy', 'pediatric'],
        },
      },
      {
        id: 'peds-abdomen-023',
        front: {
          question: 'What is Beckwith-Wiedemann syndrome and what imaging surveillance is recommended?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Beckwith-Wiedemann syndrome', value: ['Hemihypertrophy', 'Macroglossia', 'Omphalocele', 'Neonatal hypoglycemia', 'Increased childhood malignancy risk (Wilms, hepatoblastoma)'] },
            { label: 'Recommended imaging surveillance', value: 'Ultrasound screening every 3 months until age 7 to 8, plus AFP screening for hepatoblastoma' },
          ],
          findings: [
            'An overgrowth syndrome caused by dysregulation of chromosome 11p15',
            'The omphalocele (not gastroschisis) is a classic neonatal finding',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/beckwith-wiedemann-syndrome',
          tags: ['ultrasound', 'abdomen', 'syndrome', 'pediatric'],
        },
      },
    ],
  },

  {
    id: 'peds-msk',
    label: 'Pediatric MSK',
    cards: [
      {
        id: 'peds-msk-001',
        front: {
          question: 'What is the Salter-Harris classification system, which type is most common, and what is the mnemonic?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Type I', clarifier: 'Physis only, often occult' },
            { label: 'Type II', clarifier: 'Physis + metaphysis, most common (75%)' },
            { label: 'Type III', clarifier: 'Physis + epiphysis, intra-articular' },
            { label: 'Type IV', clarifier: 'All three (physis, epiphysis, metaphysis), needs surgery' },
            { label: 'Type V', clarifier: 'Crushed physis, worst prognosis, often missed acutely' },
          ],
          pearl: "Mnemonic SALTR: Slip/Straight across, Above (metaphysis), Lower (epiphysis), Through (both), Ruined (crush). A higher SH type carries greater risk of growth disturbance.",
          radiopaediaUrl: 'https://radiopaedia.org/articles/salter-harris-classification',
          tags: ['XR', 'MSK', 'fracture', 'physis', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-002',
        front: {
          question: 'What is the CRITOE mnemonic for pediatric elbow ossification centers and their approximate ages of appearance?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Capitellum', clarifier: '1 year' },
            { label: 'Radial head', clarifier: '3 years' },
            { label: 'Internal (medial) epicondyle', clarifier: '5 years' },
            { label: 'Trochlea', clarifier: '7 years' },
            { label: 'Olecranon', clarifier: '9 years' },
            { label: 'External (lateral) epicondyle', clarifier: '11 years' },
          ],
          pearl: 'If an ossification center appears out of sequence, suspect an avulsed fragment. If the trochlea is visible but the medial epicondyle is not, suspect a medial epicondyle avulsion entrapped in the joint.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/elbow-ossification-mnemonic',
          tags: ['XR', 'MSK', 'anatomy', 'elbow', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-003',
        front: {
          question: 'What is the most common pediatric elbow fracture, and what radiographic lines are used to evaluate the elbow?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Most common pediatric elbow fracture', value: 'Supracondylar humerus fracture' },
            { label: 'Radiographic lines used to evaluate the elbow', value: ['Anterior humeral line: should pass through the middle third of the capitellum', 'Radiocapitellar line: should pass through the capitellum on all views'] },
          ],
          findings: [
            'Order of frequency: supracondylar, then lateral condyle, then medial epicondyle avulsion',
            "An abnormal anterior humeral line suggests a supracondylar fracture; an abnormal radiocapitellar line suggests radial head dislocation or nursemaid's elbow",
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/supracondylar-fracture',
          tags: ['XR', 'MSK', 'fracture', 'elbow', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-004',
        front: {
          question: 'What is the posterior fat pad sign, and what does it indicate in a pediatric elbow?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Posterior fat pad sign', value: 'A visible posterior fat pad on lateral elbow radiograph, indicating a joint effusion' },
            { label: 'What it indicates in a pediatric elbow', value: 'In a child with acute trauma, this is highly suggestive of an occult fracture (most commonly supracondylar)' },
          ],
          findings: [
            'Not normally visible on a lateral radiograph; its visibility indicates intra-articular fluid (blood, in the acute trauma setting)',
            'The anterior fat pad can normally be a thin lucency; displacement into a "sail" shape also suggests effusion',
          ],
          pearl: 'Treat a child post-trauma with a visible posterior fat pad as having an occult fracture, even with no visible fracture line.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/posterior-fat-pad-sign-elbow',
          tags: ['XR', 'MSK', 'fracture', 'elbow', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-005',
        front: {
          question: 'What is a toddler\'s fracture?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: "Toddler's fracture", value: 'A non-displaced oblique/spiral fracture of the distal tibial metadiaphysis from a rotational force, in a child learning to walk (9 months to 3 years); may be occult on the initial radiograph' },
          ],
          findings: [
            'Appears as a subtle hairline spiral lucency through the distal tibia; may only be visible on oblique views, or by periosteal reaction on repeat films at 7 to 10 days',
            'Variant forms occur in the cuboid and calcaneus, appearing as faint transverse radiodense bands',
          ],
          pearl: 'If clinically suspected but films are negative, repeat radiographs at 7 to 10 days for periosteal reaction.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/toddler-fracture',
          tags: ['XR', 'MSK', 'fracture', 'tibia', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-006',
        front: {
          question: 'What fractures are highly specific for non-accidental trauma (child abuse), and which are the most common (but nonspecific)?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Highly specific for NAT', 'Common but nonspecific'],
            rows: [
              {
                label: 'Fractures',
                values: [
                  ['Classic metaphyseal lesion (bucket handle/corner fracture)', 'Posterior rib fractures', 'Scapula, sternum, spinous process fractures'],
                  ['Linear skull fracture', 'Long bone fractures in ambulatory children'],
                ],
              },
            ],
          },
          pearl: 'A full skeletal survey with bone technique is required in children under 2 with suspected abuse. The classic metaphyseal lesion heals within 10 days without callus, so image promptly. Posterior rib fractures from CPR are rare in children, unlike in adults.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/suspected-physical-abuse-1',
          tags: ['XR', 'MSK', 'fracture', 'child abuse', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-007',
        front: {
          question: 'What is developmental dysplasia of the hip (DDH), and what are the imaging criteria for diagnosis on hip ultrasound?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Developmental dysplasia of the hip (DDH)', value: 'Incongruent femoral head-acetabular development' },
            { label: 'Ultrasound diagnostic criteria', value: ['Alpha angle <60° (bony coverage of the femoral head by the acetabular roof)', '<50% femoral head coverage by the bony acetabulum'] },
          ],
          findings: [
            'More common with breech births, firstborn females, oligohydramnios, and a positive family history',
            'Hip ultrasound is performed at ≥6 weeks of age, since maternal hormones cause ligamentous laxity before this',
            'After femoral head ossification (around 6 months), radiographs use Hilgenreiner, Perkins, and acetabular angle measurements',
          ],
          pearl: 'Screen all breech births.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/developmental-dysplasia-of-the-hip',
          tags: ['ultrasound', 'MSK', 'hip', 'pediatric', 'congenital'],
        },
      },
      {
        id: 'peds-msk-008',
        front: {
          question: 'What is Legg-Calvé-Perthes (LCP) disease, what is its classic demographic, and what are the early and late imaging findings?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Legg-Calvé-Perthes (LCP) disease', value: 'Avascular necrosis of the capital femoral epiphysis' },
            { label: 'Classic demographic', value: 'Small Caucasian boys aged 4 to 8' },
            { label: 'Early imaging findings', value: 'Sclerosis of the femoral head with decreased bone scan uptake' },
            { label: 'Late imaging findings', value: 'Flattening and fragmentation of the femoral head with increased bone scan uptake' },
          ],
          findings: [
            'Usually unilateral (80%); bilateral disease should prompt consideration of a systemic cause (sickle cell, steroids)',
            'Bone scan shows photopenia before radiographic changes appear; MRI is sensitive for marrow edema',
            'Late disease shows the classic crescent sign, head collapse, and secondary osteoarthritis',
          ],
          pearl: "Treatment aims to maintain femoral head containment within the acetabulum. Klein's line is only abnormal in SCFE, not LCP.",
          radiopaediaUrl: 'https://radiopaedia.org/articles/legg-calve-perthes-disease',
          tags: ['XR', 'MRI', 'nuclear medicine', 'MSK', 'hip', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-009',
        front: {
          question: 'What is slipped capital femoral epiphysis (SCFE), and what are the radiographic findings?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Slipped capital femoral epiphysis (SCFE)', value: 'A Salter I fracture of the proximal femoral physis, in obese adolescent boys (10 to 16 years)' },
            { label: 'Radiographic findings', value: "Asymmetric physeal widening, and Klein's line fails to intersect the femoral head; best seen on frog-leg lateral" },
          ],
          findings: [
            'The femoral metaphysis slips superolaterally relative to the epiphysis (or the epiphysis slips posteromedially)',
            'MRI can identify "preslip" SCFE (physeal edema without displacement)',
          ],
          pearl: 'The contralateral hip must always be evaluated, since SCFE is frequently bilateral and often asymmetric. Treatment is in-situ screw fixation; AVN of the femoral head is the major complication.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/slipped-capital-femoral-epiphysis',
          tags: ['XR', 'MRI', 'MSK', 'hip', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-010',
        front: {
          question: 'What is the most common cause of acute non-traumatic hip pain in children aged 3–8, and how is it distinguished from septic arthritis?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Most common cause of acute non-traumatic hip pain (ages 3 to 8)', value: 'Transient synovitis (toxic synovitis)' },
            { label: 'How it is distinguished from septic arthritis', value: 'By clinical parameters, the Kocher criteria (fever, ESR >40, WBC >12, non-weight-bearing), not reliably by imaging' },
          ],
          findings: [
            'Both transient synovitis and septic arthritis appear identical on ultrasound (joint effusion)',
            'Septic arthritis is hematogenous from metaphyseal osteomyelitis (S. aureus most common); in infants, transphyseal vessels allow spread to cause epiphysitis',
          ],
          pearl: 'Any hip effusion with clinical concern for septic arthritis requires urgent joint aspiration.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/transient-synovitis-of-the-hip',
          tags: ['ultrasound', 'MSK', 'hip', 'infection', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-011',
        front: {
          question: 'Where do osteomyelitis, Ewing sarcoma, and osteosarcoma most commonly arise in the pediatric skeleton?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Typical location and appearance'],
            rows: [
              { label: 'Osteomyelitis', values: ['Metaphysis (rich blood supply)'] },
              { label: 'Osteosarcoma', values: [['Metaphysis around the knee (distal femur > proximal tibia)', 'Cloud-like osteoid matrix', 'Sunburst/Codman triangle periosteal reaction']] },
              { label: 'Ewing sarcoma', values: [['Femoral diaphysis, and flat bones (pelvis)', 'Permeative pattern', 'Lamellated (onion-skin) periosteal reaction']] },
            ],
          },
          pearl: 'Osteosarcoma is the most common primary pediatric bone tumor (peak 15-25 years). Ewing sarcoma peaks at 5-20 years. Both can produce a large soft tissue mass.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/osteosarcoma',
          tags: ['XR', 'MRI', 'MSK', 'tumor', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-012',
        front: {
          question: 'What are the three clinical subtypes of Langerhans cell histiocytosis (LCH) and the classic bone findings?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Eosinophilic granuloma', clarifier: 'Osseous, unifocal' },
            { label: 'Hand-Schüller-Christian', clarifier: 'Pituitary diabetes insipidus + exophthalmos + lytic skull lesions' },
            { label: 'Letterer-Siwe', clarifier: 'Multisystem, infants, worst prognosis' },
          ],
          findings: [
            'Classic bone findings by site: skull shows beveled-edge/punched-out lysis, spine shows vertebra plana, long bones show a permeative diaphyseal lesion',
          ],
          pearl: 'Vertebra plana in a child means LCH until proven otherwise. Birbeck granules on electron microscopy are pathognomonic.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/langerhans-cell-histiocytosis',
          tags: ['XR', 'MSK', 'tumor', 'pediatric', 'systemic'],
        },
      },
      {
        id: 'peds-msk-013',
        front: {
          question: 'What is achondroplasia and what are its key radiographic findings?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Achondroplasia', value: 'The most common skeletal dysplasia, autosomal dominant (50% spontaneous), causing rhizomelic dwarfism' },
            { label: 'Key radiographic findings', value: ['Narrowing of interpedicular distances in the lower lumbar spine', 'Tombstone iliac wings', 'Flat acetabula', 'Posterior vertebral scalloping'] },
          ],
          findings: [
            'Results from an FGFR3 gain-of-function mutation; advanced paternal age is a risk factor',
            'Normal cognitive function and life expectancy',
            'Other features: frontal bossing, midface hypoplasia, trident hands',
          ],
          pearl: 'Foramen magnum stenosis can cause cervical cord compression.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/achondroplasia',
          tags: ['XR', 'MSK', 'skeletal dysplasia', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-014',
        front: {
          question: 'What is thanatophoric dysplasia and what are its distinguishing radiographic features?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Thanatophoric dysplasia', value: 'The most common lethal skeletal dysplasia' },
            { label: 'Distinguishing radiographic features', value: ['H-shaped vertebral bodies (platyspondyly)', 'Telephone receiver femurs (curved femur)', 'Cloverleaf skull', 'Short ribs'] },
          ],
          findings: [
            'Caused by FGFR3 mutations (gain-of-function, different from achondroplasia)',
            'Lethal from severe pulmonary hypoplasia caused by the short ribs and small thorax',
            'The cloverleaf skull results from craniosynostosis',
          ],
          pearl: 'Contrast with achondroplasia, which is nonlethal.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/thanatophoric-dysplasia',
          tags: ['XR', 'MSK', 'skeletal dysplasia', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-015',
        front: {
          question: 'What are the radiographic findings of osteogenesis imperfecta (OI) and how is it distinguished from child abuse and rickets?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Osteogenesis imperfecta', 'Child abuse', 'Rickets'],
            rows: [
              {
                label: 'Key findings',
                values: [
                  ['Antenatal fractures', 'Osteopenia', 'Wormian bones', 'Blue sclerae'],
                  ['No osteopenia', 'No antenatal fractures', 'Highly specific fracture patterns'],
                  ['Metaphyseal fraying/cupping', 'No antenatal fractures'],
                ],
              },
            ],
          },
          pearl: 'OI is the only entity to cause antenatal fractures. It results from abnormal type I collagen synthesis; type II OI is lethal, type I is mildest. Wormian bones are also seen in hypothyroidism, cleidocranial dysostosis, and Down syndrome.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/osteogenesis-imperfecta-1',
          tags: ['XR', 'MSK', 'metabolic', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-016',
        front: {
          question: 'What are the classic radiographic findings of rickets?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Classic radiographic findings of rickets', value: ['Metaphyseal fraying, cupping, and widening', 'Rachitic rosary (anterior cupping of rib costochondral junctions)', 'Osteopenia', 'Bowing of long bones'] },
          ],
          findings: [
            'Caused by inadequate vitamin D',
            'Affects the zone of provisional calcification; metaphyseal fraying is the earliest sign, followed by cupping and widening',
            'Never affects newborns, since maternal vitamin D is still active',
            'The rachitic rosary (expanded rib ends) is classic on chest radiograph',
          ],
          pearl: 'Oncogenic rickets is a paraneoplastic variant from tumor-induced phosphate wasting (hemangiopericytoma, nonossifying fibroma).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/rickets',
          tags: ['XR', 'MSK', 'metabolic', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-017',
        front: {
          question: 'What is juvenile idiopathic arthritis (JIA), and what radiographic findings distinguish it from adult RA?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['JIA', 'Adult RA'],
            rows: [
              { label: 'Ankylosis', values: ['Yes, especially at wrist CMC joints and cervical spine', 'No'] },
              { label: 'Skeletal maturation', values: ['Accelerated, with premature physeal fusion', 'Normal'] },
            ],
          },
          pearl: 'JIA is defined as arthritis for more than 6 weeks in a patient under 16 years, usually RF-negative, most commonly the pauciarticular subtype in girls. Cervical spine ankylosis in JIA mimics Klippel-Feil but lacks segmentation anomalies. Still disease is an acute systemic JIA subtype.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/juvenile-idiopathic-arthritis',
          tags: ['XR', 'MRI', 'MSK', 'arthritis', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-018',
        front: {
          question: 'What is Blount disease and what is the difference between the infantile and adolescent forms?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Infantile', 'Adolescent'],
            rows: [
              { label: 'Age', values: ['< 6 years', '> 6 years'] },
              { label: 'Laterality', values: ['Bilateral', 'Unilateral'] },
              { label: 'Association', values: ['Early walking and obesity', 'Obesity'] },
            ],
          },
          parts: [
            { label: 'Blount disease', value: 'Osteochondrosis of the proximal tibial metaphysis causing tibia vara, from excessive stress on the medial tibial growth plate (beaking, sloping, fragmentation, progressive varus)' },
          ],
          pearl: 'Distinguish from physiologic tibial bowing, which is symmetric, involves the entire tibia-fibula unit, and resolves spontaneously.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/blount-disease',
          tags: ['XR', 'MSK', 'pediatric', 'osteochondrosis'],
        },
      },
      {
        id: 'peds-msk-019',
        front: {
          question: 'What are the pelvic apophyseal avulsion injury sites and their associated muscle attachments?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'ASIS', clarifier: 'Sartorius' },
            { label: 'AIIS', clarifier: 'Rectus femoris' },
            { label: 'Ischial tuberosity', clarifier: 'Hamstrings' },
            { label: 'Lesser trochanter', clarifier: 'Iliopsoas' },
            { label: 'Greater trochanter', clarifier: 'Gluteus medius/minimus' },
            { label: 'Iliac crest', clarifier: 'Abdominal muscles' },
            { label: 'Pubic ramus', clarifier: 'Adductors/gracilis' },
          ],
          pearl: 'Occurs in athletic adolescents with strong muscles pulling on open apophyses. A subacute avulsion can have an aggressive mixed lytic/sclerotic appearance mimicking a tumor. A lesser trochanter avulsion in an adult (not an athlete) is suspicious for pathologic fracture.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/apophyseal-avulsion-fractures-of-the-pelvis-and-hip',
          tags: ['XR', 'MRI', 'MSK', 'pelvis', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-020',
        front: {
          question: 'What are the mucopolysaccharidoses, and what are their key radiographic findings?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Mucopolysaccharidoses (MPS)', value: 'Lysosomal storage disorders (including Hurler, Hunter, Morquio)' },
            { label: 'Key radiographic findings (dysostosis multiplex)', value: ['Oval vertebral bodies with anterior beaking', 'Thickened ribs/clavicles', 'Madelung deformity of the wrists', 'J-shaped sella', 'Tall flared iliac wings'] },
          ],
          findings: [
            'Hurler features inferior anterior beaking of the vertebrae',
            'Morquio features beaking at the middle of the vertebral body (mnemonic: middle beaking), plus atlantoaxial instability and odontoid hypoplasia',
            'Hunter syndrome is X-linked, the only MPS affecting boys exclusively, and milder than Hurler',
          ],
          pearl: 'In Morquio syndrome, C1 to C2 cervical myelopathy from atlantoaxial instability is the leading cause of death.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/mucopolysaccharidoses',
          tags: ['XR', 'MSK', 'metabolic', 'pediatric', 'syndrome'],
        },
      },
      {
        id: 'peds-msk-021',
        front: {
          question: 'What is osteochondromatosis (multiple hereditary exostoses), and what is the risk of malignant transformation?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Osteochondromatosis (multiple hereditary exostoses)', value: 'An autosomal dominant disorder of multiple osteochondromas growing away from joints at the metaphyses' },
            { label: 'Risk of malignant transformation', value: '5 to 25% risk of transformation to chondrosarcoma (typically low-grade)' },
          ],
          findings: [
            'Bilateral, symmetric involvement of the distal femur, proximal femur, and proximal tibia',
            'Each osteochondroma shows corticomedullary continuity with the parent bone and points away from the joint',
            'Lesions stop growing at skeletal maturity',
          ],
          pearl: 'Malignant transformation is suggested by growth after skeletal maturity, new pain, or a cartilage cap over 2 cm on MRI.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hereditary-multiple-exostoses',
          tags: ['XR', 'MSK', 'tumor', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-022',
        front: {
          question: 'What is chronic recurrent multifocal osteomyelitis (CRMO) and what syndrome is it associated with?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Chronic recurrent multifocal osteomyelitis (CRMO)', value: 'A non-pyogenic inflammatory disorder mimicking osteomyelitis, with migratory multifocal lytic/sclerotic lesions' },
            { label: 'Associated syndrome', value: 'SAPHO syndrome (Synovitis, Acne, Pustulosis, Hyperostosis, Osteitis)' },
          ],
          findings: [
            'A diagnosis of exclusion: there is no abscess, sequestrum, or fistula (which would indicate true infection)',
            'Tends to affect lower extremity long bones and the clavicle',
            'Does not respond to antibiotics, unlike pyogenic osteomyelitis',
          ],
          pearl: 'MRI shows bone marrow edema similar to infection but without soft tissue abscess. Treatment: NSAIDs and bisphosphonates.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/chronic-recurrent-multifocal-osteomyelitis',
          tags: ['MRI', 'MSK', 'infection', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-023',
        front: {
          question: 'What is the Wimberger sign and what condition does it indicate?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Wimberger sign', value: 'Destructive erosion of the medial aspect of the proximal tibial metaphysis, indicating congenital syphilitic osteomyelitis (Treponema pallidum)' },
          ],
          findings: [
            'Syphilis also causes symmetric periosteal reaction in infants',
            'TORCH infections (toxoplasmosis, rubella, CMV, herpes) can also cause bone changes',
          ],
          pearl: 'Not to be confused with the Wimberger ring sign of scurvy (a dense ring around the epiphysis), a different location and disease.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/wimberger-sign-1',
          tags: ['XR', 'MSK', 'infection', 'pediatric'],
        },
      },
      {
        id: 'peds-msk-024',
        front: {
          question: 'What is Maffucci syndrome versus Ollier disease, and what is their risk of malignant transformation?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Ollier disease', 'Maffucci syndrome'],
            rows: [
              { label: 'Findings', values: ['Multiple enchondromas, no other anomalies', 'Enchondromas + venous malformations (phleboliths on XR)'] },
              { label: 'Chondrosarcoma risk', values: ['Elevated', 'Higher than Ollier'] },
            ],
          },
          pearl: 'Both are enchondromatoses with asymmetric distribution of intraosseous cartilaginous tumors, showing rings-and-arcs chondroid matrix on imaging.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/maffucci-syndrome',
          tags: ['XR', 'MSK', 'tumor', 'syndrome', 'pediatric'],
        },
      },
    ],
  },

  {
    id: 'peds-neuro',
    label: 'Pediatric Neuro',
    cards: [
      {
        id: 'peds-neuro-001',
        front: {
          question: 'What is germinal matrix hemorrhage and what is the grading system?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Germinal matrix hemorrhage (GMH)', value: 'Hemorrhage in the subependymal germinal matrix of premature infants under 32 weeks gestation' },
            { label: 'Grading system', value: ['Grade I: confined to the germinal matrix', 'Grade II: intraventricular, without ventriculomegaly', 'Grade III: intraventricular, with ventriculomegaly'] },
          ],
          findings: [
            'Parenchymal hemorrhagic infarction can coexist with any grade (previously called Grade IV; now recognized as venous obstruction, not extraventricular extension)',
          ],
          pearl: 'The germinal matrix regresses after the first trimester and is nearly completely involuted by 32 weeks. Cranial ultrasound is the primary screening modality, performed at the caudothalamic groove.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/germinal-matrix-haemorrhage',
          tags: ['ultrasound', 'neuro', 'neonatal', 'hemorrhage', 'pediatric'],
        },
      },
      {
        id: 'peds-neuro-002',
        front: {
          question: 'What structures are myelinated at birth, and on which MRI sequence is myelination most apparent?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Structures myelinated at birth', value: ['Posterior limb of the internal capsule', 'Middle cerebellar peduncle', 'Ventrolateral thalami', 'Dorsal brainstem', 'Perirolandic regions'] },
            { label: 'MRI sequence showing myelination best', value: 'T1 (myelin is T1 bright)' },
          ],
          findings: [
            'The mature pattern is reached by age 2, except the frontal lobes, which continue through adolescence',
            'Myelination follows a predictable pattern: central to peripheral, caudal to cranial, posterior to anterior, and sensory before motor pathways',
            'After 6 months, T2 becomes more useful as the adult pattern emerges (myelinated white matter becomes dark)',
          ],
          pearl: "Abnormal myelination is assessed by comparing the observed pattern to what's expected for the patient's age.",
          radiopaediaUrl: 'https://radiopaedia.org/articles/normal-myelination',
          tags: ['MRI', 'neuro', 'neonatal', 'anatomy', 'pediatric'],
        },
      },
      {
        id: 'peds-neuro-003',
        front: {
          question: 'What are the key imaging findings of lissencephaly, and what is the difference between Type I and Type II?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Type I (classical)', 'Type II (cobblestone/Walker-Warburg)'],
            rows: [
              { label: 'Cortex', values: ['Smooth, hour-glass/figure-of-8 hemispheres, thickened 4-layer cortex', 'Finely undulating, serrated gray-white junction'] },
              { label: 'Associations', values: ['Genes: LIS1, DCX, TUBA1A', 'Cerebellar/ocular anomalies, muscular dystrophy; worst prognosis'] },
            ],
          },
          pearl: 'Lissencephaly is a neuronal migration disorder. Type I results from arrested migration; Type II results from neuronal overmigration through gaps in the pial membrane, a completely different mechanism.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lissencephaly',
          tags: ['MRI', 'neuro', 'cortical malformation', 'pediatric'],
        },
      },
      {
        id: 'peds-neuro-004',
        front: {
          question: 'What is schizencephaly, and what is its key distinguishing feature from porencephaly?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Schizencephaly', 'Porencephaly'],
            rows: [
              { label: 'Lining', values: ['Gray matter (polymicrogyria)', 'No gray matter lining (smooth-walled)'] },
              { label: 'Nature', values: ['Cortical malformation', 'Destructive/encephaloclastic lesion'] },
            ],
          },
          pearl: 'Open-lip schizencephaly (cleft walls separated by CSF) causes more severe deficits than closed-lip (walls apposed). Schizencephaly is associated with septo-optic dysplasia (absent septum pellucidum, optic nerve hypoplasia, pituitary anomalies).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/schizencephaly',
          tags: ['MRI', 'neuro', 'cortical malformation', 'pediatric'],
        },
      },
      {
        id: 'peds-neuro-005',
        front: {
          question: 'What is holoprosencephaly, what are its three subtypes, and what are the associated facial anomalies?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Alobar', clarifier: 'Most severe: monoventricle + dorsal cyst, no interhemispheric fissure' },
            { label: 'Semilobar', clarifier: 'Partial posterior separation' },
            { label: 'Lobar', clarifier: 'Mildest: only rostral frontal fusion' },
          ],
          answer: 'Holoprosencephaly: failure of normal cleavage of the embryonic forebrain (prosencephalon) into two separate hemispheres.',
          findings: [
            '"The brain predicts the face": associated facial anomalies (hypotelorism, midline megaincisor) correlate in severity with the severity of holoprosencephaly',
          ],
          pearl: 'Trisomy 13 is the most common chromosomal association. A single azygous anterior cerebral artery is a vascular marker.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/holoprosencephaly',
          tags: ['MRI', 'neuro', 'congenital', 'pediatric'],
        },
      },
      {
        id: 'peds-neuro-006',
        front: {
          question: 'What is Chiari I malformation, what are the diagnostic criteria, and what is its main complication?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Chiari I malformation', value: 'Inferior displacement of the cerebellar tonsils more than 5 mm (single tonsil) or more than 3 mm (both) below the foramen magnum' },
            { label: 'Diagnostic criteria', value: 'The herniation threshold plus associated findings: pointed tonsil configuration, crowding of the posterior fossa, and/or complications (cervical syrinx, hydrocephalus)' },
            { label: 'Main complication', value: 'Cervical syringomyelia' },
          ],
          findings: [
            'Isolated tonsillar ectopia in an asymptomatic patient is termed "borderline tonsillar ectopia"',
          ],
          pearl: 'Syringomyelia in Chiari I does not communicate with the fourth ventricle. Treatment is posterior fossa decompression, which treats the syrinx.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/chiari-i-malformation',
          tags: ['MRI', 'neuro', 'posterior fossa', 'pediatric'],
        },
      },
      {
        id: 'peds-neuro-007',
        front: {
          question: 'What is Chiari II malformation and what is it always associated with?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Chiari II malformation', value: 'Herniation of the cerebellar vermis, tonsils, and medulla through the foramen magnum with tectal beaking' },
            { label: 'Always associated with', value: 'A lumbar myelomeningocele (80 to 90% also have hydrocephalus)' },
          ],
          findings: [
            'Results from a low craniospinal pressure difference from CSF egress through the open spinal defect',
            'Associated supratentorial anomalies include corpus callosal dysgenesis, heterotopias, and sulcation abnormalities',
            'The fourth ventricle is low, small, and elongated',
          ],
          pearl: 'Tectal beaking is pathognomonic. Chiari II is a completely different entity from Chiari I.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/chiari-ii-malformation',
          tags: ['MRI', 'neuro', 'posterior fossa', 'pediatric'],
        },
      },
      {
        id: 'peds-neuro-008',
        front: {
          question: 'What is the classic Dandy-Walker malformation and what are its imaging findings?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Classic Dandy-Walker malformation', value: ['Hypoplasia or absence of the cerebellar vermis', 'Hypoplastic cerebellar hemispheres', 'A large cystic fourth ventricle in an enlarged posterior fossa', 'Torcular-lambdoid inversion (torcular above the lambdoid suture)'] },
          ],
          findings: [
            'Results from fourth ventricular outflow obstruction in utero, causing cyst-like dilation of the fourth ventricle',
            'The enlarged posterior fossa with a high-riding tentorium pushes the torcular herophili above the lambdoid suture',
            'Most patients have hydrocephalus',
          ],
          pearl: 'Classic triad: vermian hypoplasia, enlarged fourth ventricle, enlarged posterior fossa.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/dandy-walker-malformation',
          tags: ['MRI', 'neuro', 'posterior fossa', 'pediatric'],
        },
      },
      {
        id: 'peds-neuro-009',
        front: {
          question: 'What are the imaging features of neurofibromatosis type 1 (NF1) and what chromosome is affected?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Chromosome affected', value: 'Chromosome 17' },
            { label: 'CNS imaging features', value: ['T2 unidentified bright objects (UBOs, myelin vacuolization)', 'Optic nerve glioma', 'Brainstem glioma', 'Juvenile pilocytic astrocytoma'] },
            { label: 'Other imaging features', value: ['Bone: sphenoid wing dysplasia, posterior vertebral scalloping, tibial bowing', 'Peripheral: plexiform neurofibromas, which show a target sign'] },
          ],
          findings: [
            'UBOs are seen in over 90% of children aged 4 to 12 and fade in adults',
          ],
          pearl: 'NF1 is the most common phakomatosis (autosomal dominant, 50% sporadic). Optic nerve glioma occurs in 15% of NF1 patients, and the target sign is seen in both neurofibromas and schwannomas. Malignant peripheral nerve sheath tumor occurs in 5% of plexiform neurofibromas.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/neurofibromatosis-type-1',
          tags: ['MRI', 'neuro', 'phakomatosis', 'pediatric'],
        },
      },
      {
        id: 'peds-neuro-010',
        front: {
          question: 'What is the MISME mnemonic for NF2 and what chromosome is involved?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Chromosome involved', value: 'Chromosome 22' },
            { label: 'MISME mnemonic', value: 'Multiple Inherited Schwannomas, Meningiomas, and Ependymomas' },
          ],
          findings: [
            'Bilateral vestibular schwannomas are pathognomonic',
            'Completely unrelated to NF1 despite the name; neurofibromas are not a component',
            'Presents with bilateral hearing loss',
            'Skin manifestations (café au lait spots) are minimal or absent, unlike NF1',
          ],
          pearl: 'NF2 is about 10 times less common than NF1, and has no UBOs.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/neurofibromatosis-type-2-3',
          tags: ['MRI', 'neuro', 'phakomatosis', 'pediatric'],
        },
      },
      {
        id: 'peds-neuro-011',
        front: {
          question: 'What are the imaging findings of Sturge-Weber syndrome and what is the underlying pathophysiology?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Underlying pathophysiology', value: 'Failure of regression of the embryonic cephalic venous plexus, causing leptomeningeal venous angiomatosis' },
            { label: 'Imaging findings', value: ['Cortical atrophy and subcortical calcification (CT)', 'Pial enhancement and choroid plexus enlargement (MRI)', 'Port-wine stain in the V1 distribution'] },
          ],
          findings: [
            'Sporadic (not hereditary), caused by a somatic GNAQ mutation',
            'CT is best for calcification, which develops with age',
            'Choroid plexus on the affected side is enlarged from compensatory hypertrophy',
          ],
          pearl: 'The vascular anomaly causes chronic cortical ischemia. Post-contrast MRI shows pial enhancement in the affected hemisphere.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/sturge-weber-syndrome',
          tags: ['CT', 'MRI', 'neuro', 'phakomatosis', 'pediatric'],
        },
      },
      {
        id: 'peds-neuro-012',
        front: {
          question: 'What are the neuroimaging and extracranial manifestations of tuberous sclerosis?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Neuroimaging manifestations', value: ['Cortical/subcortical tubers (T2 hyperintense)', 'Subependymal nodules', 'Subependymal giant cell astrocytoma (SEGA) at the foramen of Monro'] },
            { label: 'Extracranial manifestations', value: ['Renal angiomyolipomas', 'Cardiac rhabdomyoma', 'Pulmonary lymphangioleiomyomatosis (LAM)'] },
          ],
          findings: [
            'SEGA develops in 15% of patients, appearing as an enlarging or newly enhancing subependymal nodule at the foramen of Monro, and can cause obstructive hydrocephalus',
            'Cardiac rhabdomyoma is a common neonatal finding that typically involutes',
            'The classic clinical triad (adenoma sebaceum, seizures, intellectual disability) is not always present',
          ],
          pearl: 'Pulmonary LAM occurs almost exclusively in women.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/tuberous-sclerosis',
          tags: ['MRI', 'neuro', 'phakomatosis', 'pediatric'],
        },
      },
      {
        id: 'peds-neuro-013',
        front: {
          question: 'What is agenesis of the corpus callosum and what secondary brain changes result from it?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Agenesis of the corpus callosum', value: 'Partial or complete absence of the corpus callosum' },
            { label: 'Secondary brain changes', value: ['Colpocephaly (dilated occipital horns)', 'Parallel orientation of the lateral ventricles', 'Widely spaced ventricles', 'Probst bundles indenting the medial ventricles', 'A high-riding third ventricle', 'Sometimes a midline lipoma or interhemispheric cyst'] },
          ],
          findings: [
            'The corpus callosum develops anterior to posterior; the most common partial agenesis involves absence of the splenium',
            'Probst bundles are axons that would have formed the corpus callosum but instead run parallel to the interhemispheric fissure, indenting the medial walls of the lateral ventricles',
            'Colpocephaly results from decreased posterior white matter volume',
          ],
          pearl: 'Midline lipomas are T1-bright with susceptibility artifact on gradient echo.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/agenesis-of-the-corpus-callosum',
          tags: ['MRI', 'neuro', 'congenital', 'pediatric'],
        },
      },
      {
        id: 'peds-neuro-014',
        front: {
          question: 'What is isolated discitis in children, and how does it differ from discitis/osteomyelitis in adults?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Children', 'Adults'],
            rows: [
              { label: 'Site of onset', values: ['In the disc itself (direct disc blood vessels)', 'Vertebral endplates, secondarily involving the disc'] },
            ],
          },
          parts: [
            { label: 'Isolated discitis in children', value: 'Typical presentation is a child under 4 with back pain after a URI; MRI is the key modality, showing disc space narrowing, marrow edema of two adjacent vertebral bodies, and possible epidural extension' },
          ],
          findings: [
            'The lumbar spine is most commonly affected in young children, the thoracic spine in pre-teens',
          ],
          pearl: 'Pediatric discs have direct blood vessels (which involute in adulthood), allowing hematogenous seeding, unlike in adults.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/spondylodiscitis',
          tags: ['MRI', 'neuro', 'spine', 'infection', 'pediatric'],
        },
      },
      {
        id: 'peds-neuro-015',
        front: {
          question: 'What is the "molar tooth" sign and what syndrome does it indicate?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: '"Molar tooth" sign', value: 'An axial MRI configuration of the midbrain resembling a molar tooth, caused by deep cerebellar fissures and horizontal superior cerebellar peduncles; indicates Joubert syndrome and related disorders (JSRD)' },
          ],
          findings: [
            'Joubert syndrome features aplasia/hypoplasia of the cerebellar vermis with dysplastic cerebellar tissue, producing the molar tooth sign',
            'Unlike Dandy-Walker, there is no large posterior fossa cyst, and hydrocephalus is uncommon',
            'Clinically: hypotonia, developmental delay, ataxia, abnormal eye movements, and potential renal/retinal anomalies',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/joubert-syndrome-1',
          tags: ['MRI', 'neuro', 'posterior fossa', 'pediatric'],
        },
      },
      {
        id: 'peds-neuro-016',
        front: {
          question: 'What pediatric brain tumors are associated with each location: posterior fossa vs. supratentorial, and which is most common overall?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Typical tumors'],
            rows: [
              { label: 'Posterior fossa (most common in children)', values: [['Pilocytic astrocytoma (most common overall)', 'Medulloblastoma', 'Brainstem glioma', 'Ependymoma']] },
              { label: 'Supratentorial', values: [['Craniopharyngioma (suprasellar)', 'PNET', 'DNET', 'Ganglioglioma']] },
            ],
          },
          pearl: 'In children, 60 to 70% of brain tumors arise in the posterior fossa (opposite of adults). Medulloblastoma is the most common malignant pediatric brain tumor, arising from the vermis and causing fourth ventricle obstruction and hydrocephalus. Craniopharyngioma is the most common suprasellar tumor in children.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pilocytic-astrocytoma',
          tags: ['MRI', 'neuro', 'tumor', 'pediatric'],
        },
      },
    ],
  },

  {
    id: 'peds-congenital',
    label: 'Congenital & Syndromic',
    cards: [
      {
        id: 'peds-congenital-001',
        front: {
          question: 'What is VACTERL association and what are its components?',
        },
        back: {
          questionType: 'findings',
          answer: 'VACTERL association: a non-random association of congenital anomalies, not a true syndrome.',
          terms: [
            { label: 'Vertebral anomalies', clarifier: 'Hemivertebrae, butterfly vertebrae' },
            { label: 'Anorectal malformations' },
            { label: 'Cardiac defects', clarifier: 'Present in about 75%; VSD most common' },
            { label: 'Tracheo-Esophageal fistula/Esophageal atresia' },
            { label: 'Renal anomalies', clarifier: 'Unilateral renal agenesis' },
            { label: 'Limb defects', clarifier: 'Radial ray (radial aplasia, thumb anomalies)' },
          ],
          pearl: 'Finding one component mandates searching for the others. The most common combination is TEF/EA (Type C: proximal EA + distal TEF, 85% of cases).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/vacterl-association',
          tags: ['XR', 'congenital', 'syndrome', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-002',
        front: {
          question: 'What are the types of tracheoesophageal fistula (TEF), which is most common, and what is the classic radiographic finding?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Most common type', value: 'Type C (85%): proximal esophageal atresia with a distal TEF' },
            { label: 'Classic radiographic finding', value: 'A coiled nasogastric tube in the proximal esophageal pouch, with air in the stomach (via the distal TEF)' },
          ],
          findings: [
            'Type A: pure esophageal atresia without a distal fistula, suggested by absence of gastric air',
            'Type E ("H-type"): fistula without atresia, presenting later in life with recurrent aspiration pneumonia',
          ],
          pearl: 'Associated with VACTERL association.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/oesophageal-atresia-classification-1',
          tags: ['XR', 'congenital', 'chest', 'neonatal'],
        },
      },
      {
        id: 'peds-congenital-003',
        front: {
          question: 'What is CHARGE syndrome and what does the acronym stand for?',
        },
        back: {
          questionType: 'findings',
          answer: 'CHARGE syndrome: a genetic syndrome caused by CHD7 gene mutations, named for its acronym of congenital anomalies.',
          terms: [
            { label: 'Coloboma', clarifier: 'Gap in iris/retina' },
            { label: 'Heart defects' },
            { label: 'Atresia of choanae' },
            { label: 'Retardation of development' },
            { label: 'Genitourinary anomalies' },
            { label: 'Ear anomalies' },
          ],
          pearl: 'Choanal atresia is the most surgically urgent component; bilateral choanal atresia presents as respiratory distress in a neonate who only breathes comfortably when crying (obligate nasal breathers). CT of the nasopharynx confirms choanal atresia (mixed 70% > osseous 30% > membranous <1%).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/charge-syndrome',
          tags: ['CT', 'congenital', 'syndrome', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-004',
        front: {
          question: 'What are the imaging findings of Down syndrome (Trisomy 21)?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Cardiac', clarifier: 'AV canal defect (endocardial cushion defect), the most common cardiac anomaly' },
            { label: 'Airway', clarifier: 'Subglottic stenosis' },
            { label: 'Spine', clarifier: 'Atlantoaxial instability (C1-C2)' },
            { label: 'Abdomen', clarifier: 'Duodenal atresia (double bubble), Hirschsprung disease (about 5%)' },
            { label: 'Bone', clarifier: '11 pairs of ribs, hypoplastic middle phalanx of the 5th finger, wide iliac wings' },
          ],
          pearl: 'Atlantoaxial instability requires screening before contact sports or surgery.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/down-syndrome',
          tags: ['XR', 'congenital', 'syndrome', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-005',
        front: {
          question: 'What is the double bubble sign and what conditions cause it?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Double bubble sign', value: 'Two gas bubbles on plain film, a dilated stomach (left) and a dilated duodenum (right), indicating duodenal obstruction' },
            { label: 'Causes', value: ['Duodenal atresia (most common; associated with Down syndrome)', 'Duodenal stenosis', 'Annular pancreas', 'Malrotation with Ladd bands'] },
          ],
          findings: [
            'If gas is seen beyond the duodenum, the obstruction is incomplete',
          ],
          pearl: 'Duodenal atresia is strongly associated with trisomy 21 (30% of cases). Malrotation/volvulus must always be considered in bilious vomiting with a double bubble.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/duodenal-atresia',
          tags: ['XR', 'abdomen', 'neonatal', 'congenital', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-006',
        front: {
          question: 'What is cleidocranial dysostosis and what are its key radiographic findings?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Cleidocranial dysostosis', value: 'A skeletal dysplasia with normal intelligence and short stature' },
            { label: 'Key radiographic findings', value: ['Complete or partial absence of the clavicles', 'Wormian bones', 'Delayed skull ossification', 'Widened pubic symphysis'] },
          ],
          findings: [
            'Autosomal dominant, caused by RUNX2 mutations',
            'The absent clavicles allow patients to approximate their shoulders anteriorly',
            'Dental anomalies (supernumerary teeth, delayed eruption) are common',
          ],
          pearl: 'Wormian bones are nearly universal but nonspecific, also seen in OI, hypothyroidism, rickets, and Down syndrome.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cleidocranial-dysostosis',
          tags: ['XR', 'MSK', 'congenital', 'syndrome', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-007',
        front: {
          question: 'What is Jeune syndrome (asphyxiating thoracic dystrophy) and what are its key features?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Jeune syndrome (asphyxiating thoracic dystrophy)', value: 'An autosomal recessive skeletal dysplasia' },
            { label: 'Key features', value: ['Bell-shaped narrow thorax', 'Short ribs with bulbous anterior ends', 'High-riding handlebar clavicles', 'Trident acetabulum', 'Small flared iliac wings', 'Normal vertebral bodies (distinguishes it from thanatophoric dysplasia)'] },
          ],
          findings: [
            'Causes pulmonary hypoplasia and respiratory distress from the narrow chest',
            'Renal cystic disease develops later in survivors',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/asphyxiating-thoracic-dystrophy',
          tags: ['XR', 'chest', 'congenital', 'syndrome', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-008',
        front: {
          question: 'What is sacral agenesis/caudal regression syndrome and what maternal condition is it associated with?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Sacral agenesis (caudal regression syndrome)', value: 'Partial or complete absence of the sacrum (and sometimes lumbar vertebrae), with a characteristic "shield-shaped" or "scimitar sacrum" appearance' },
            { label: 'Maternal condition association', value: 'Strongly associated with maternal diabetes mellitus' },
          ],
          findings: [
            'The most common specific spinal cord anomaly in infants of diabetic mothers; the level of sacral absence determines functional impairment',
            'MRI is essential for characterizing the cord terminus (a blunt-ended conus is characteristic) and associated cord tethering',
          ],
          pearl: 'The Currarino triad (sacral defect, anorectal malformation, presacral mass) is a related syndrome.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/caudal-regression-syndrome',
          tags: ['MRI', 'spine', 'congenital', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-009',
        front: {
          question: 'What is imperforate anus and how does imaging determine management?',
        },
        back: {
          questionType: 'compare',
          parts: [
            { label: 'Imperforate anus', value: 'A congenital anorectal malformation in which the anus fails to form a normal opening' },
          ],
          comparisonTable: {
            columns: ['High lesion (above puborectalis sling)', 'Low lesion (below puborectalis sling)'],
            rows: [
              { label: 'Associated findings', values: ['Urogenital fistula + VACTERL association', 'Perineal fistula'] },
              { label: 'Clinical sign', values: ['Meconium in urine (boys) or vagina (girls)', 'No meconium in urine or vagina'] },
              { label: 'Management', values: ['Colostomy, then definitive repair + MRI for tethered cord', 'Single-stage perineal anoplasty'] },
            ],
          },
          pearl: 'The puborectalis sling is the key anatomic landmark. Infracoccygeal ultrasound is the most accurate imaging method for determining high versus low lesion.',
          radiopaediaUrl: 'https://radiopaedia.org/cases/anorectal-malformation',
          tags: ['ultrasound', 'MRI', 'congenital', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-010',
        front: {
          question: 'What is Alagille syndrome and what are its hepatic and cardiac findings?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Alagille syndrome', value: 'Hereditary cholestasis caused by JAG1 or NOTCH2 mutations' },
            { label: 'Hepatic findings', value: 'Paucity of intrahepatic bile ducts causing conjugated jaundice; HIDA typically shows some bile excretion into the GI tract, unlike biliary atresia' },
            { label: 'Cardiac findings', value: 'Peripheral pulmonary stenosis is the most common cardiac finding' },
          ],
          findings: [
            'Other features: butterfly vertebrae, posterior embryotoxon (eye), triangular face',
            'Enters the differential of neonatal conjugated jaundice alongside biliary atresia',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/alagille-syndrome',
          tags: ['XR', 'nuclear medicine', 'congenital', 'syndrome', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-011',
        front: {
          question: 'What is the Mayer-Rokitansky-Küster-Hauser (MRKH) syndrome and what imaging finding is associated with unilateral renal agenesis?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Mayer-Rokitansky-Küster-Hauser (MRKH) syndrome', value: 'Müllerian duct aplasia causing an absent uterus and upper vagina in a genetic female (46,XX)' },
            { label: 'Imaging finding with unilateral renal agenesis', value: 'The "lying down adrenal" sign: the adrenal gland adopts a horizontal disc shape when the kidney is congenitally absent' },
          ],
          findings: [
            'Renal agenesis and MRKH occur together because ureteric bud and Müllerian duct development are closely linked',
            'Unilateral renal agenesis is associated with ipsilateral absent epididymis/vas deferens in males, and a unicornuate uterus in females',
            'MRKH presents with primary amenorrhea and absence of the upper vagina and uterus on MRI',
          ],
          pearl: 'The lying down adrenal sign distinguishes congenital renal absence from surgical absence; a surgically absent kidney leaves the adrenal in its normal upright shape.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/mayer-rokitansky-kuster-hauser-syndrome',
          tags: ['MRI', 'ultrasound', 'genitourinary', 'congenital', 'syndrome'],
        },
      },
      {
        id: 'peds-congenital-012',
        front: {
          question: 'What is von Hippel-Lindau (VHL) disease and what are its imaging manifestations?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Von Hippel-Lindau (VHL) disease', value: 'A tumor suppressor gene syndrome from a chromosome 3p deletion, autosomal dominant' },
            { label: 'Imaging manifestations', value: ['CNS and retinal hemangioblastomas (cyst with enhancing mural nodule, typically cerebellum or spinal cord, mimicking pilocytic astrocytoma)', 'Clear cell renal cell carcinoma, often bilateral and multifocal (up to 30% die from RCC)', 'Pheochromocytoma, often bilateral', 'Pancreatic cysts and serous cystadenomas', 'Endolymphatic sac tumors'] },
          ],
          findings: [
            'RCC is the leading cause of death; annual surveillance imaging is essential',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/von-hippel-lindau-disease',
          tags: ['MRI', 'CT', 'neuro', 'genitourinary', 'syndrome'],
        },
      },
      {
        id: 'peds-congenital-013',
        front: {
          question: 'What are the congenital vascular anomaly categories, and what distinguishes vascular neoplasms from vascular malformations?',
        },
        back: {
          questionType: 'compare',
          parts: [
            { label: 'Congenital vascular anomaly categories', value: 'Vascular neoplasms (infantile hemangioma, hemangioendothelioma) and vascular malformations, further split into high-flow (AVM, AVF) and low-flow (venous, lymphatic) malformations' },
          ],
          comparisonTable: {
            columns: ['Vascular neoplasms', 'Vascular malformations'],
            rows: [
              { label: 'Cell behavior', values: ['Cell proliferation, GLUT-1 positive', 'Disorganized vasculature without cell growth'] },
              { label: 'Course', values: ['Involute (e.g. infantile hemangioma responds to propranolol)', 'Do NOT involute'] },
            ],
          },
          findings: [
            'The adult "hemangioma" (hepatic cavernous hemangioma) is actually a venous malformation, not a true neoplasm',
            'Kasabach-Merritt syndrome is associated with hemangioendothelioma, not typical infantile hemangioma',
            'Maffucci syndrome hemangiomas are actually venous malformations',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/vascular-malformations-and-tumours',
          tags: ['ultrasound', 'MRI', 'vascular', 'congenital', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-014',
        front: {
          question: 'What is the Juvenile Tillaux fracture and what is the triplane fracture, and why are these unique to adolescents?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Juvenile Tillaux fracture', value: 'A Salter-Harris III fracture of the anterolateral distal tibial epiphysis, still open' },
            { label: 'Triplane fracture', value: 'A three-plane fracture (sagittal epiphyseal fracture, axial physeal disruption, coronal metaphyseal fracture), a Salter-Harris IV equivalent' },
            { label: 'Why unique to adolescents', value: 'The distal tibial physis closes in a specific order (central, then anteromedial, then anterolateral); both fractures exploit this asymmetric closure pattern, occurring only in the window while the anterolateral physis remains open' },
          ],
          findings: [
            'Both require CT for characterization and surgical planning if displacement is more than 2 mm',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/tillaux-fracture',
          tags: ['XR', 'CT', 'MSK', 'fracture', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-015',
        front: {
          question: 'What is autosomal recessive polycystic kidney disease (ARPKD) and how does it differ from ADPKD on imaging?',
        },
        back: {
          questionType: 'compare',
          parts: [
            { label: 'ARPKD', value: 'Bilaterally enlarged kidneys with tiny cysts, too small to resolve individually, causing diffuse echogenicity on ultrasound' },
          ],
          comparisonTable: {
            columns: ['ARPKD', 'ADPKD'],
            rows: [
              { label: 'Cyst appearance', values: ['Microscopic, too small to resolve (diffusely echogenic kidneys)', 'Visible macroscopic cysts of varying sizes'] },
              { label: 'Presentation', values: ['Often fetal, with oligohydramnios and pulmonary hypoplasia', 'Adulthood (50% develop some cysts in the first decade)'] },
              { label: 'Liver involvement', values: ['Hepatic fibrosis (inversely related to renal severity)', 'Hepatic cysts'] },
            ],
          },
          radiopaediaUrl: 'https://radiopaedia.org/articles/autosomal-recessive-polycystic-kidney-disease',
          tags: ['ultrasound', 'genitourinary', 'congenital', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-016',
        front: {
          question: 'What is a ureterocele and how does it appear on imaging?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Ureterocele', value: 'Focal dilation of the distal ureter within the bladder wall' },
            { label: 'Imaging appearance', value: 'A cystic lesion within the bladder on ultrasound and VCUG, the "cobra head sign" on IVP or ultrasound' },
          ],
          findings: [
            'Ectopic ureterocele is almost always associated with the upper pole ureter of a duplex system, and in girls can prolapse into the urethra',
            'Simple ureterocele is orthotopic, with a single system',
            'Treatment is endoscopic puncture or surgical repair',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/ureterocele',
          tags: ['ultrasound', 'fluoroscopy', 'genitourinary', 'congenital', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-017',
        front: {
          question: 'What is rhabdomyosarcoma and where are the two most common primary sites in children?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Rhabdomyosarcoma', value: 'An embryonal skeletal muscle tumor, the most common sarcoma of childhood' },
            { label: 'Two most common primary sites', value: 'Head and neck (40%) and pelvis (40%, including bladder, vagina, cervix, uterus), together about 80% of cases' },
          ],
          findings: [
            'The botryoid variant (intracavitary) forms a polypoid, bunch-of-grapes mass within hollow organs (bladder, vagina)',
            'The paratesticular form is another important location',
            'MRI is best for local staging; metastases spread to lungs, bone marrow, and bone',
            'Treatment is surgery plus chemotherapy and radiation',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/rhabdomyosarcoma',
          tags: ['MRI', 'CT', 'tumor', 'congenital', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-018',
        front: {
          question: 'What is the Kasabach-Merritt syndrome and what vascular tumor is it associated with?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Kasabach-Merritt syndrome', value: 'A life-threatening coagulopathy from platelet trapping within a vascular tumor, causing hemolytic anemia and consumptive thrombocytopenia/coagulopathy' },
            { label: 'Associated vascular tumor', value: 'Hemangioendothelioma or kaposiform hemangioendothelioma, NOT typical infantile hemangioma' },
          ],
          findings: [
            'This distinction is clinically crucial: standard hemangioma management (watchful waiting or propranolol) is inadequate for Kasabach-Merritt',
            'Infantile hepatic hemangioma can separately cause high-output CHF in up to 25% of cases, but this is not Kasabach-Merritt',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/kasabach-merritt-syndrome',
          tags: ['ultrasound', 'vascular', 'tumor', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-019',
        front: {
          question: 'What is the Currarino triad and what three findings constitute it?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Currarino triad', value: ['Sacral defect (scimitar sacrum, a hemisacrum with a sickle-shaped defect)', 'Anorectal malformation', 'Presacral mass (mature teratoma most common, also anterior meningocele or enteric duplication cyst)'] },
          ],
          findings: [
            'A familial syndrome caused by MNX1 gene mutations',
            'Recognition of one component should prompt investigation for the other two',
            'MRI is the best imaging modality for characterizing the presacral mass and meningocele',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/currarino-syndrome',
          tags: ['MRI', 'spine', 'congenital', 'syndrome', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-020',
        front: {
          question: 'What are the key radiographic findings of leukemia in children, and what is the classic bone finding?',
        },
        back: {
          questionType: 'findings',
          answer: 'Leukemia is the most common pediatric malignancy with bone changes in more than 50% of patients; the classic bone finding is metaphyseal lucent bands.',
          findings: [
            'Generalized osteopenia',
            'Permeative lytic lesions',
            'Periosteal reaction may also occur',
            'Bone scintigraphy can show increased tracer uptake or cold defects from marrow infiltration',
          ],
          pearl: 'Differential for lucent metaphyseal bands: leukemia/lymphoma, neuroblastoma metastases, severe illness, TORCH infections, and endocrinopathies (scurvy, rickets).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/acute-lymphoblastic-leukaemia',
          tags: ['XR', 'MSK', 'tumor', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-021',
        front: {
          question: 'What is hypoxic-ischemic encephalopathy (HIE) and what are its two injury patterns based on the severity and timing of perinatal asphyxia?',
          hint: 'Perinatal asphyxia guides neonatal imaging workup',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Hypoxic-ischemic encephalopathy (HIE)', value: 'Brain injury from perinatal asphyxia; diffusion MRI is most sensitive at 2 to 5 days, and an MRS lactate peak is an early marker' },
            { label: 'Profound acute asphyxia pattern', value: 'Deep gray matter (basal ganglia and thalami) and perirolandic cortex injury, best seen on T1/T2 and DWI' },
            { label: 'Partial prolonged asphyxia pattern', value: 'Watershed (parasagittal) cortex and subcortical white matter injury' },
          ],
          findings: [
            'Therapeutic hypothermia (cooling) is the current standard treatment and may modify the imaging appearance',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/hypoxic-ischaemic-encephalopathy',
          tags: ['MRI', 'neuro', 'neonatal', 'pediatric'],
        },
      },
      {
        id: 'peds-congenital-022',
        front: {
          question: 'What are the two most common tarsal coalitions and what is the classic presenting age?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Two most common tarsal coalitions', value: 'Talocalcaneal and calcaneonavicular, together about 90% of all tarsal coalitions' },
            { label: 'Classic presenting age', value: 'Adolescence (typically 12 to 16 years), with foot pain as the coalition begins to ossify' },
          ],
          findings: [
            'Talocalcaneal coalition shows the C-sign on lateral radiograph',
            'Calcaneonavicular coalition is best seen on oblique radiograph (anteater nose sign, an elongated anterior calcaneal process)',
            'CT is best for characterization',
          ],
          pearl: 'Lunotriquetral is the most common carpal coalition.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/tarsal-coalition',
          tags: ['XR', 'CT', 'MSK', 'foot', 'pediatric'],
        },
      },
    ],
  },
]