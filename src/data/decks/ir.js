// ============================================================
// RadStack: Interventional Radiology Deck
// ============================================================
// Naming convention: ir-[section]-[###]
// ============================================================

export const irSubsections = [
  {
    id: 'ir-vasc-anatomy',
    label: 'Vascular Anatomy',
    cards: [
      {
        id: 'ir-vasc-anatomy-001',
        front: {
          question: 'What are the three main branches of the celiac artery, and in what percentage of patients is this normal anatomy seen?',
        },
        back: {
          questionType: 'findings',
          answer: 'Seen in about 75% of patients.',
          terms: [
            { label: 'Left gastric artery' },
            { label: 'Common hepatic artery' },
            { label: 'Splenic artery' },
          ],
          pearl: 'Mnemonic: Celiac = Left Gastric + Common Hepatic + Splenic, arising at T12. The left gastric artery can be the bleeding source in Mallory-Weiss tears; celiac axis anatomy is highly variable, so know the common variants before hepatic or splenic interventions.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/celiac-trunk',
          tags: ['anatomy', 'vascular', 'celiac', 'angiography', 'abdominal'],
        },
      },
      {
        id: 'ir-vasc-anatomy-002',
        front: {
          question: 'What is a replaced right hepatic artery (RRHA), what is its prevalence, and why is it clinically important?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Replaced right hepatic artery (RRHA)', value: 'Right hepatic artery arising from the SMA instead of the proper hepatic artery' },
            { label: 'Prevalence', value: '10–18% of patients (the most common hepatic arterial variant)' },
            { label: 'Why clinically important', value: ['Laparoscopic cholecystectomy: risk of inadvertent arterial injury', 'Hepatic transplantation: the RRHA is longer and larger, facilitating donor anastomosis', 'Hepatic embolization: SMA stenosis can threaten right lobe perfusion'] },
          ],
          pearl: 'Contrast: a replaced LEFT hepatic artery arises from the left gastric artery instead (11–12% of patients).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/variant-hepatic-arterial-anatomy',
          tags: ['anatomy', 'hepatic artery', 'variant', 'angiography', 'abdominal'],
        },
      },
      {
        id: 'ir-vasc-anatomy-003',
        front: {
          question: 'What is a replaced left hepatic artery (RLHA), what is its prevalence, and from where does it arise?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Replaced left hepatic artery (RLHA)', value: 'Left hepatic artery arising from the left gastric artery instead of the proper hepatic artery' },
            { label: 'Prevalence', value: '11–12% of patients' },
          ],
          findings: [
            'Matters during gastrectomy: resecting the left gastric artery (as in partial gastrectomy) can inadvertently sacrifice the RLHA, risking left lobe ischemia',
            'During TACE, embolizing via the left gastric artery may be needed to treat left lobe tumors',
          ],
          pearl: 'Contrast: a replaced RIGHT hepatic artery arises from the SMA instead.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/variant-hepatic-arterial-anatomy',
          tags: ['anatomy', 'hepatic artery', 'variant', 'angiography', 'abdominal'],
        },
      },
      {
        id: 'ir-vasc-anatomy-004',
        front: {
          question: 'At what vertebral levels do the celiac artery, SMA, renal arteries, and IMA arise from the aorta?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Celiac artery', clarifier: 'T12' },
            { label: 'SMA', clarifier: 'T12–L1 disc' },
            { label: 'Renal arteries', clarifier: 'L1–L2 disc' },
            { label: 'IMA', clarifier: 'L3, left of midline' },
          ],
          pearl: 'Mnemonic, descending order: "Can Selectively Remember It", Celiac, SMA, Renals, IMA.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/abdominal-aorta',
          tags: ['anatomy', 'aorta', 'vascular', 'angiography', 'abdominal'],
        },
      },
      {
        id: 'ir-vasc-anatomy-005',
        front: {
          question: 'What is the femoral triangle mnemonic for structures from lateral to medial, and where is the ideal puncture site for femoral arterial access?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Femoral triangle, lateral to medial (NAVL)', value: ['Nerve', 'Artery', 'Vein', 'Lymphatics'] },
            { label: 'Ideal puncture site', value: 'Inferomedial margin of the femoral head' },
          ],
          findings: [
            'The femoral head gives a firm surface for manual compression',
            'At this level the artery and nerve sit side-by-side, not vein-over-artery, which happens more distally',
          ],
          pearl: 'Puncture too high: retroperitoneal hematoma risk. Too low: arteriovenous fistula risk.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/femoral-artery',
          tags: ['anatomy', 'femoral artery', 'vascular access', 'angiography', 'IR technique'],
        },
      },
      {
        id: 'ir-vasc-anatomy-006',
        front: {
          question: 'What are the branches of the anterior versus posterior divisions of the internal iliac artery?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Anterior division', 'Posterior division'],
            rows: [
              { label: 'Branches', values: [['Inferior gluteal', 'Obturator', 'Internal pudendal', 'Uterine/prostatic', 'Vesical', 'Inferior/middle rectal'], ['Iliolumbar', 'Lateral sacral', 'Superior gluteal']] },
              { label: 'Supplies', values: ['Pelvic viscera, main target for pelvic trauma / fibroid embolization', 'Gluteal muscles'] },
            ],
          },
          pearl: 'Posterior division mnemonic, "I Love Sex": Iliolumbar, Lateral sacral, Superior gluteal. Corona mortis: the obturator artery arising from the external iliac instead, a surgical danger in pelvic trauma.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/internal-iliac-artery',
          tags: ['anatomy', 'internal iliac', 'pelvic vessels', 'angiography', 'vascular'],
        },
      },
      {
        id: 'ir-vasc-anatomy-007',
        front: {
          question: 'What are the major SMA–IMA anastomotic pathways in the colon, and what is the Cannon-Böhm point?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Major SMA–IMA anastomoses', value: ['Marginal artery of Drummond (lateral, major pathway)', 'Arc of Riolan (medial, inconstant)'] },
            { label: 'Cannon-Böhm point', value: 'The watershed zone at the splenic flexure, between SMA and IMA territory' },
          ],
          findings: [
            'The marginal artery of Drummond runs along the mesenteric border of the whole colon: the major SMA–IMA collateral',
            'The splenic flexure watershed zone is the most ischemia-prone site in low-flow states',
            'At least two of the three mesenteric vessels must be diseased before chronic mesenteric ischemia becomes symptomatic',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/marginal-artery-of-drummond',
          tags: ['anatomy', 'mesenteric vessels', 'SMA', 'IMA', 'vascular', 'ischemia'],
        },
      },
      {
        id: 'ir-vasc-anatomy-008',
        front: {
          question: 'What is the arc of Buhler and how does it differ from the marginal artery of Drummond?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Arc of Buhler', 'Marginal artery of Drummond'],
            rows: [
              { label: 'What it is', values: ['Direct embryologic remnant connecting celiac to SMA', 'True anastomotic collateral between SMA and IMA'] },
              { label: 'A true collateral?', values: ['No: persistent embryologic connection, uncommon', 'Yes: the major lateral SMA–IMA pathway'] },
            ],
          },
          pearl: 'The arc of Riolan is the other true SMA–IMA collateral, running more medially through the colonic mesentery.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/arc-of-buhler',
          tags: ['anatomy', 'vascular', 'mesenteric', 'collateral', 'abdominal'],
        },
      },
      {
        id: 'ir-vasc-anatomy-009',
        front: {
          question: 'What is the normal aortic arch branching pattern and what percentage of the population has it? What is the most common variant?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Normal pattern (66% of people)', value: ['Brachiocephalic trunk', 'Left common carotid artery', 'Left subclavian artery'] },
            { label: 'Most common variant (13%)', value: 'Shared origin of the brachiocephalic trunk and left common carotid ("bovine arch")' },
          ],
          findings: [
            '"Bovine arch" is a misnomer: a true bovine arch has a single great vessel from the aorta',
            'This shared-origin variant is more common in Black patients and is usually incidental, but relevant for endovascular arch repair',
          ],
          pearl: 'The true bovine arch pattern has only ONE branch: the common name for the human variant is a misnomer.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/aortic-arch-variants',
          tags: ['anatomy', 'aortic arch', 'variant', 'CT', 'vascular'],
        },
      },
      {
        id: 'ir-vasc-anatomy-010',
        front: {
          question: 'What is an aberrant right subclavian artery, what structure is commonly present at its origin, and what symptom can it cause?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Aberrant right subclavian artery', value: 'Arises directly from the aortic arch distal to the left subclavian, passing posterior to the esophagus' },
            { label: 'Structure often at its origin', value: 'Diverticulum of Kommerell (focal dilation)' },
            { label: 'Symptom it can cause', value: 'Dysphagia lusoria, from esophageal compression' },
          ],
          findings: [
            'Causes a posterior esophageal indentation on barium swallow',
            'The recurrent laryngeal nerve takes an aberrant, non-recurrent course here, raising thyroid surgery risk',
          ],
          pearl: 'Seen in about 1% of patients. Symptoms are rare despite the anatomy; a large diverticulum of Kommerell may rarely need treatment.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/aberrant-right-subclavian-artery',
          tags: ['anatomy', 'aortic arch', 'variant', 'CT', 'vascular'],
        },
      },
      {
        id: 'ir-vasc-anatomy-011',
        front: {
          question: 'What is the pathway of venous drainage from the lower extremity, distinguishing the superficial and deep systems?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Superficial system', 'Deep system'],
            rows: [
              { label: 'Pathway', values: ['Great saphenous → common femoral vein; small saphenous → popliteal vein', 'Anterior tibial, peroneal, posterior tibial → popliteal → femoral → common femoral → external iliac'] },
            ],
          },
          pearl: 'The "superficial femoral vein" is a deprecated name: it is actually part of the DEEP system. Treat GSV clots near the saphenofemoral junction; isolated small-saphenous clots are typically not treated.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/great-saphenous-vein',
          tags: ['anatomy', 'venous', 'lower extremity', 'DVT', 'ultrasound'],
        },
      },
      {
        id: 'ir-vasc-anatomy-012',
        front: {
          question: 'What are the three portions of the subclavian artery and their key branches?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Portion 1 (medial to anterior scalene)', clarifier: ['Vertebral artery', 'Internal thoracic artery', 'Thyrocervical trunk'] },
            { label: 'Portion 2 (behind anterior scalene)', clarifier: 'Costocervical trunk' },
            { label: 'Portion 3 (lateral to anterior scalene)', clarifier: 'Dorsal scapular artery' },
          ],
          pearl: 'Branch count decreases by portion, 3 → 1 → 1. The right subclavian arises from the brachiocephalic trunk; the left arises directly from the aortic arch.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/subclavian-artery',
          tags: ['anatomy', 'subclavian artery', 'upper extremity', 'vascular', 'thoracic outlet'],
        },
      },
      {
        id: 'ir-vasc-anatomy-013',
        front: {
          question: 'From medial to lateral, what are the three infrapopliteal arteries, and which gives rise to the dorsalis pedis?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Posterior tibial', clarifier: 'Most medial' },
            { label: 'Peroneal', clarifier: 'Middle, from the tibioperoneal trunk' },
            { label: 'Anterior tibial', clarifier: 'Most lateral, continues as the dorsalis pedis' },
          ],
          pearl: 'Mnemonic, medial to lateral: "Please Pour Alcohol", Posterior tibial, Peroneal, Anterior tibial. The popliteal artery bifurcates into the tibioperoneal trunk (peroneal + posterior tibial) and the anterior tibial artery, which lies lateral because of the anterior tibialis muscle bulk.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/popliteal-artery',
          tags: ['anatomy', 'lower extremity', 'tibial arteries', 'vascular', 'PAD'],
        },
      },
      {
        id: 'ir-vasc-anatomy-014',
        front: {
          question: 'What is the path of Winslow (rectal arcade) and what vessels does it connect?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Path of Winslow', value: 'IMA → superior rectal artery → middle/inferior rectal arteries (internal iliac, anterior division)' },
            { label: 'Clinical role', value: 'Collateral bypassing an occluded IMA, connecting it to the internal iliac artery' },
          ],
          findings: [
            'Relevant in pelvic trauma, aortic occlusion (Leriche syndrome), and pre-surgical ligation planning',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/inferior-mesenteric-artery',
          tags: ['anatomy', 'IMA', 'collateral', 'vascular', 'pelvic vessels'],
        },
      },
      {
        id: 'ir-vasc-anatomy-015',
        front: {
          question: 'Where does the cystic artery typically arise, and why does its origin matter for hepatic artery embolization?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Cystic artery origin', value: 'Right hepatic artery' },
            { label: 'Why it matters for embolization', value: 'Embolizing proximal to it risks ischemic cholecystitis (up to 10% of cases)' },
          ],
          findings: [
            'During hepatic artery embolization (e.g. for an aneurysm or TACE), embolize distal to the cystic artery takeoff to preserve gallbladder perfusion',
            'Ischemic cholecystitis can be serious enough to require cholecystectomy',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/cystic-artery',
          tags: ['anatomy', 'hepatic artery', 'embolization', 'cholecystitis', 'IR technique'],
        },
      },
    ],
  },

  {
    id: 'ir-vascular',
    label: 'Vascular Intervention',
    cards: [
      {
        id: 'ir-vascular-001',
        front: {
          question: 'What are the five endoleak types after EVAR, and which is most common?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Type I', clarifier: 'Inadequate seal at graft ends (IA proximal, IB distal): high pressure, needs intervention' },
            { label: 'Type II', clarifier: 'Collateral flow from the IMA or lumbar arteries: most common, usually benign but watch sac size' },
            { label: 'Type III', clarifier: 'Device failure or graft defect: high pressure, needs intervention' },
            { label: 'Type IV', clarifier: 'Porous graft: rare, transient, not visible on imaging' },
            { label: 'Type V (endotension)', clarifier: 'Sac enlargement with no identifiable leak: diagnosis of exclusion, not visible on imaging' },
          ],
          pearl: 'Types I and III are high-pressure leaks needing urgent treatment; type II is watched unless the sac grows.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/endoleak',
          tags: ['endoleak', 'EVAR', 'aorta', 'CT', 'vascular intervention'],
        },
      },
      {
        id: 'ir-vascular-002',
        front: {
          question: 'What are the AAA size thresholds for ultrasound surveillance versus surgical repair?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Action'],
            rows: [
              { label: '< 4 cm', values: ['6-month follow-up, then annual'] },
              { label: '4–4.5 cm', values: ['6-month follow-up, then 6-monthly'] },
              { label: '5–5.5 cm', values: ['Consider surgery'] },
              { label: '> 5.5 cm', values: ['Surgery recommended'] },
            ],
          },
          pearl: 'Also repair for growth >5 mm/year or a symptomatic aneurysm. EVAR is preferred when anatomically feasible; rupture mortality is ≥50%.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/abdominal-aortic-aneurysm',
          tags: ['AAA', 'aorta', 'ultrasound', 'CT', 'EVAR', 'vascular intervention'],
        },
      },
      {
        id: 'ir-vascular-003',
        front: {
          question: 'What is the Stanford classification of aortic dissection and how does it guide management?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Stanford A', 'Stanford B'],
            rows: [
              { label: 'Involves', values: ['Ascending aorta (± descending)', 'Non-ascending aorta only'] },
              { label: 'Management', values: ['Surgery: emergency', 'Medical: blood pressure control'] },
            ],
          },
          pearl: 'Complicated type B (malperfusion, rupture, rapid expansion) is treated with TEVAR despite being "type B."',
          radiopaediaUrl: 'https://radiopaedia.org/articles/stanford-classification-of-aortic-dissection',
          tags: ['aortic dissection', 'Stanford classification', 'CT', 'vascular', 'aorta'],
        },
      },
      {
        id: 'ir-vascular-004',
        front: {
          question: 'How do you distinguish the true lumen from the false lumen in aortic dissection on CTA?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['True lumen', 'False lumen'],
            rows: [
              { label: 'Size', values: ['Smaller', 'Larger'] },
              { label: 'Enhancement', values: ['Brighter, earlier (arterial phase)', 'Slower opacification'] },
              { label: 'Other signs', values: ['Outer wall calcifications', ['Beak sign', 'Cobweb sign', 'May thrombose']] },
            ],
          },
          radiopaediaUrl: 'https://radiopaedia.org/articles/aortic-dissection',
          tags: ['aortic dissection', 'CT', 'CTA', 'vascular', 'aorta'],
        },
      },
      {
        id: 'ir-vascular-005',
        front: {
          question: 'What distinguishes intramural hematoma (IMH) from aortic dissection, and what is the key imaging finding of IMH?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'What distinguishes IMH from dissection', value: 'No intimal flap, no communication between the hematoma and the aortic lumen' },
            { label: 'Key imaging finding', value: 'Peripheral hyperattenuating (60–70 HU) crescent on non-contrast CT, with displaced intimal calcifications' },
          ],
          findings: [
            'Caused by rupture of the vasa vasorum: hemorrhage into the aortic media without an intimal tear',
            'Best seen on non-contrast CT',
            'Treated with the same algorithm as dissection: ascending = surgery, descending = medical',
          ],
          pearl: 'An ulcer-like projection (focal contrast extending into the IMH with a neck >3 mm) is a poor prognostic sign.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/aortic-intramural-haematoma',
          tags: ['IMH', 'aorta', 'CT', 'acute aortic syndrome', 'vascular'],
        },
      },
      {
        id: 'ir-vascular-006',
        front: {
          question: 'What is a penetrating atherosclerotic ulcer (PAU), how does it differ from IMH, and what does it look like on CT?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Penetrating atherosclerotic ulcer (PAU)', value: 'Atherosclerotic plaque ulcerating through the intima into the media' },
            { label: 'How it differs from IMH', value: 'Caused by atherosclerosis, not hypertension or vasa vasorum rupture' },
            { label: 'CT appearance', value: 'Contrast-filled outpouching extending BEYOND the expected aortic contour' },
          ],
          findings: [
            'Differs from an ulcerated atherosclerotic plaque, which does not extend beyond the aortic contour',
            'Can lead to saccular aneurysm formation; multiple PAUs may be present',
          ],
          pearl: 'If one PAU is found, image the full aorta: more may be present.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/penetrating-aortic-ulcer',
          tags: ['PAU', 'aorta', 'CT', 'acute aortic syndrome', 'vascular'],
        },
      },
      {
        id: 'ir-vascular-007',
        front: {
          question: 'What is the most common site for traumatic aortic injury, and what are the direct CT signs?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Most common site of traumatic aortic injury', value: 'Aortic isthmus, just distal to the left subclavian artery' },
          ],
          findings: [
            'Direct CT signs: intimal irregularity',
            'Dissection flap',
            'Pseudoaneurysm',
            'Intramural hematoma',
            'Two other vulnerable levels: the aortic root and the diaphragmatic hiatus',
            'Mediastinal hemorrhage separated from an intact aorta by a fat plane suggests a venous source: conservative management',
            'Hemorrhage contacting the aortic wall suggests aortic injury: needs surgical/TEVAR treatment',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/traumatic-aortic-injury',
          tags: ['aortic trauma', 'CT', 'CTA', 'vascular', 'trauma'],
        },
      },
      {
        id: 'ir-vascular-008',
        front: {
          question: 'What are the surgical thresholds for thoracic aortic aneurysm (TAA) repair, and when is a lower threshold applied?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Standard threshold', 'Lower threshold'],
            rows: [
              { label: 'Ascending TAA', values: ['> 5.5 cm', '> 4.5 cm with connective tissue disease (Marfan, Ehlers-Danlos) or bicuspid valve aortopathy meeting repair criteria'] },
              { label: 'Descending TAA', values: ['> 6 cm', 'N/A'] },
            ],
          },
          pearl: 'Growth >1 cm/year also triggers repair regardless of size.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/thoracic-aortic-aneurysm',
          tags: ['TAA', 'aorta', 'CT', 'vascular intervention', 'aneurysm'],
        },
      },
      {
        id: 'ir-vascular-009',
        front: {
          question: 'What is fibromuscular dysplasia (FMD), which vessels does it preferentially affect, and what is its characteristic imaging appearance?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Fibromuscular dysplasia (FMD)', value: 'Non-inflammatory, non-atherosclerotic vascular disease mainly affecting young/middle-aged women' },
            { label: 'Vessels preferentially affected', value: 'Mid/distal renal and carotid arteries' },
            { label: 'Characteristic imaging appearance', value: '"String of beads" on angiography from alternating stenoses and aneurysmal dilations' },
          ],
          findings: [
            'Bilateral in about 2/3 of cases',
            'Treat with angioplasty ALONE: stenting is not recommended, since it complicates retreatment and risks in-stent stenosis',
            'Responds well to angioplasty: about 97% improvement in blood pressure, 42% cure',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/fibromuscular-dysplasia',
          tags: ['FMD', 'renal artery', 'angioplasty', 'CTA', 'vascular'],
        },
      },
      {
        id: 'ir-vascular-010',
        front: {
          question: 'What is Leriche syndrome and what is the classic clinical triad?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Leriche syndrome', value: 'Atherosclerotic occlusion of the distal abdominal aorta, at or near the bifurcation' },
            { label: 'Classic triad', value: ['Bilateral buttock/thigh claudication', 'Impotence', 'Absent or diminished femoral pulses'] },
          ],
          findings: [
            'Cold lower extremities from reduced perfusion is also commonly seen',
            'Typically occurs in men from aortoiliac atherosclerosis',
            'Collateral pathway (anterior): internal thoracic → epigastric → external iliac',
            'Collateral pathway (middle): SMA → IMA → rectal → internal iliac',
            'Collateral pathway (posterior): intercostal/lumbar → iliolumbar → external iliac',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/leriche-syndrome',
          tags: ['Leriche syndrome', 'aorta', 'PAD', 'CTA', 'vascular'],
        },
      },
      {
        id: 'ir-vascular-011',
        front: {
          question: 'What is the ankle-brachial index (ABI), what values indicate claudication vs. rest pain, and what does an elevated ABI suggest?',
        },
        back: {
          questionType: 'compare',
          parts: [
            { label: 'Ankle-brachial index (ABI)', value: 'Ratio of ankle systolic BP to brachial systolic BP, used to assess for peripheral arterial disease' },
          ],
          comparisonTable: {
            columns: ['Meaning'],
            rows: [
              { label: '≥ 0.9', values: ['Normal'] },
              { label: '0.5–0.9', values: ['Intermittent claudication'] },
              { label: '< 0.4', values: ['Ischemic rest pain'] },
              { label: '> 1.3', values: ['Arterial calcification: falsely elevated, common in diabetics'] },
            ],
          },
          pearl: 'In diabetics or dialysis patients with calcified vessels, use the toe-brachial index (TBI) instead.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/ankle-brachial-index',
          tags: ['ABI', 'PAD', 'ultrasound', 'vascular', 'lower extremity'],
        },
      },
      {
        id: 'ir-vascular-012',
        front: {
          question: 'What is May-Thurner syndrome, what causes it, and how is it treated?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'May-Thurner syndrome', value: 'Compression of the left common iliac vein, predisposing to left-sided DVT' },
            { label: 'What causes it', value: 'The right common iliac artery compressing the vein against the lumbar vertebra' },
            { label: 'Treatment', value: 'Catheter-directed thrombolysis followed by venous stenting' },
          ],
          findings: [
            'Chronic arterial pulsation against the vein creates a fibrous adhesion that promotes thrombosis',
            'Explains the higher prevalence of left-sided DVT in young women',
            'Diagnosed with CT or MR venography',
          ],
          pearl: 'Unlike Paget-Schroetter syndrome, stenting IS effective here.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/may-thurner-syndrome-2',
          tags: ['May-Thurner', 'DVT', 'venous', 'CT', 'vascular intervention'],
        },
      },
      {
        id: 'ir-vascular-013',
        front: {
          question: 'What is Paget-Schroetter syndrome, and how does management differ from May-Thurner syndrome?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Paget-Schroetter syndrome', value: 'Effort thrombosis of the subclavian vein in young, muscular men from thoracic outlet compression' },
            { label: 'Treatment', value: 'Thrombolysis followed by SURGICAL thoracic outlet decompression' },
          ],
          findings: [
            'Stents should NOT be placed: high risk of device fracture and failure if the compression isn\'t corrected first',
            'Both subclavian veins are often compressed even if only one is symptomatic',
          ],
          pearl: 'Contrast with May-Thurner syndrome, where venous stenting is the definitive treatment.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/paget-schroetter-syndrome',
          tags: ['Paget-Schroetter', 'subclavian vein', 'thoracic outlet', 'DVT', 'vascular intervention'],
        },
      },
      {
        id: 'ir-vascular-014',
        front: {
          question: 'What is the most common visceral artery aneurysm, who is at risk, and when is treatment indicated?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Most common visceral artery aneurysm', value: 'Splenic artery aneurysm' },
            { label: 'At risk', value: ['Multiparous women', 'Patients with portal hypertension'] },
            { label: 'Treatment indicated when', value: 'Symptomatic, >2 cm, or before a planned pregnancy' },
          ],
          findings: [
            'Preferred treatment: coil embolization, distal then proximal to the aneurysm neck ("back door, front door")',
            'Rupture risk increases during pregnancy from increased blood volume and hormonal effects on the vessel wall',
          ],
          pearl: 'Hepatic artery aneurysm is the second most common visceral aneurysm.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/splenic-artery-aneurysm',
          tags: ['splenic artery', 'aneurysm', 'embolization', 'vascular intervention', 'angiography'],
        },
      },
      {
        id: 'ir-vascular-015',
        front: {
          question: 'What is Takayasu arteritis, how does it differ from giant cell arteritis, and what are the imaging findings?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Takayasu arteritis', 'Giant cell arteritis'],
            rows: [
              { label: 'Age / sex', values: ['Young women', 'Older patients (> 50y)'] },
              { label: 'Vessels', values: ['Aorta and its branches', 'Upper extremity medium vessels, rarely the aorta'] },
              { label: 'Imaging', values: ['Long smooth wall thickening, more often occlusions', 'Long smooth wall thickening, smooth stenoses'] },
            ],
          },
          pearl: 'Age is the key imaging differentiator. Treat Takayasu with steroids; endovascular intervention only once the ESR normalizes.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/takayasu-arteritis',
          tags: ['Takayasu', 'vasculitis', 'aorta', 'MRA', 'CTA'],
        },
      },
      {
        id: 'ir-vascular-016',
        front: {
          question: 'What is subclavian steal syndrome, what causes it, and what is the imaging finding on angiography?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Subclavian steal syndrome', value: 'Retrograde flow from the ipsilateral vertebral artery into the subclavian artery, distal to a proximal lesion' },
            { label: 'What causes it', value: 'Proximal subclavian artery stenosis or occlusion' },
            { label: 'Imaging finding on angiography', value: 'Early phase shows the proximal stenosis; late phase shows retrograde vertebral flow' },
          ],
          findings: [
            'Most commonly involves the left subclavian artery',
            'Produces vertebrobasilar insufficiency symptoms, triggered by arm exercise',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/subclavian-steal-syndrome',
          tags: ['subclavian steal', 'vertebral artery', 'CTA', 'angiography', 'vascular'],
        },
      },
      {
        id: 'ir-vascular-017',
        front: {
          question: 'What is Buerger disease (thromboangiitis obliterans), who is affected, and what are the characteristic imaging findings?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Buerger disease (thromboangiitis obliterans)', value: 'Inflammatory, thrombotic arteritis of small/medium vessels' },
            { label: 'Who is affected', value: 'Adult male smokers' },
            { label: 'Classic angiographic findings', value: 'Segmental occlusions of small/medium arteries with corkscrew collaterals from the vasa vasorum' },
          ],
          findings: [
            'Larger arteries (CFA, SFA, popliteal) are typically spared',
            'Affects both upper and lower extremities',
            'Definitive treatment is smoking cessation: there is no other treatment',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/thromboangiitis-obliterans',
          tags: ['Buerger disease', 'angiography', 'small vessel', 'vascular', 'lower extremity'],
        },
      },
      {
        id: 'ir-vascular-018',
        front: {
          question: 'What is the ultrasound appearance of a femoral artery pseudoaneurysm, and what is the treatment of choice?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Ultrasound appearance', value: 'Yin-yang sign (swirling flow within the sac) with high-velocity flow at the neck communicating with the femoral artery' },
            { label: 'Treatment of choice', value: 'Ultrasound-guided thrombin injection, for pseudoaneurysms >1 cm' },
          ],
          findings: [
            '< 1 cm: watchful waiting',
            'Occurs in about 1% of arterial punctures',
            'Thrombin injection has >95% success and has largely replaced compression therapy',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/femoral-artery-pseudoaneurysm',
          tags: ['pseudoaneurysm', 'ultrasound', 'femoral artery', 'vascular access', 'IR technique'],
        },
      },
      {
        id: 'ir-vascular-019',
        front: {
          question: 'What are the carotid artery Doppler criteria for >50% and >70% ICA stenosis?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Finding'],
            rows: [
              { label: '> 50% stenosis', values: ['ICA PSV > 125 cm/sec; ICA:CCA ratio > 2'] },
              { label: '> 70% stenosis', values: ['ICA PSV > 230 cm/sec, or EDV > 100 cm/sec; ICA:CCA ratio > 4'] },
            ],
          },
          pearl: 'These are the SRU 2003 criteria. Normal PSV in large arteries is 60–100 cm/sec.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/ultrasound-assessment-of-carotid-arterial-atherosclerotic-disease',
          tags: ['carotid artery', 'ultrasound', 'Doppler', 'PSV', 'stenosis'],
        },
      },
      {
        id: 'ir-vascular-020',
        front: {
          question: 'What is nutcracker syndrome, what compresses the vein, and what is the posterior variant?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Nutcracker syndrome', value: 'Compression of the left renal vein between the aorta and the SMA' },
            { label: 'Posterior variant', value: 'Compression of a retroaortic or circumaortic left renal vein between the aorta and the vertebral body' },
            { label: 'Clinical features', value: ['Hematuria', 'Flank/pelvic pain', 'Varicocele (males)', 'Pelvic congestion (females)'] },
          ],
          findings: [
            'Asymptomatic cases are called nutcracker phenomenon',
            'Most hematuria resolves within two years of observation',
            'If treatment is needed: angioplasty and stenting of the left renal vein',
          ],
          pearl: 'Varicocele in males can be a clue to underlying left renal vein compression.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/nutcracker-syndrome',
          tags: ['nutcracker syndrome', 'renal vein', 'CTA', 'venous', 'ultrasound'],
        },
      },
      {
        id: 'ir-vascular-021',
        front: {
          question: 'What is aortic coarctation, what cardiovascular anomalies are associated, and what are the classic radiographic findings?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Aortic coarctation', value: 'Congenital focal narrowing of the proximal descending aorta, usually juxtaductal' },
            { label: 'Associated cardiovascular anomalies', value: ['Bicuspid aortic valve (75–80%)', 'VSD', 'Parachute mitral valve', 'PDA', 'Shone syndrome'] },
            { label: 'Classic radiographic findings', value: ['"3 sign" on the left upper cardiac border', 'Rib notching from enlarged intercostal collaterals'] },
          ],
          findings: [
            'Adult coarctation causes upper extremity hypertension with absent/reduced lower extremity pulses',
            'Phase-contrast MRI can quantify the hemodynamic gradient',
          ],
          pearl: 'Shone syndrome = 4 left-sided obstructive lesions: supravalvular mitral membrane, parachute mitral valve, subaortic stenosis, and coarctation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/aortic-coarctation',
          tags: ['coarctation', 'aorta', 'XR', 'MRI', 'congenital'],
        },
      },
      {
        id: 'ir-vascular-022',
        front: {
          question: 'What are the GI bleeding detection thresholds for Tc-99m RBC scintigraphy, CTA, and DSA?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Detection threshold'],
            rows: [
              { label: 'Tc-99m RBC scintigraphy', values: ['< 0.1 mL/min: most sensitive'] },
              { label: 'CTA', values: ['0.3–0.5 mL/min'] },
              { label: 'DSA', values: ['0.5–1.0 mL/min'] },
            ],
          },
          pearl: 'CTA localizes bleeding better than scintigraphy despite being less sensitive. Perform CTA within 4 hours of the last bleeding episode for the best yield.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gastrointestinal-bleeding',
          tags: ['GI bleed', 'CTA', 'nuclear medicine', 'angiography', 'embolization'],
        },
      },
      {
        id: 'ir-vascular-023',
        front: {
          question: 'What is polyarteritis nodosa (PAN) and what is its classic angiographic appearance?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Polyarteritis nodosa (PAN)', value: 'Systemic necrotizing vasculitis of small/medium arteries causing multiple small visceral aneurysms (renal, hepatic, mesenteric end-arterioles)' },
            { label: 'Classic angiographic appearance', value: 'Multiple small peripheral aneurysms' },
          ],
          findings: [
            'P-ANCA is usually elevated',
            'Treatment is steroids, not embolization',
            'Associated with CLASH conditions: Cryoglobulinemia, Leukemia, rheumatoid Arthritis, Sjögren syndrome, Hepatitis B',
          ],
          pearl: 'The differential for multiple renal artery aneurysms also includes septic emboli, "speed kidney" (methamphetamine abuse), and Ehlers-Danlos syndrome.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/polyarteritis-nodosa',
          tags: ['PAN', 'vasculitis', 'angiography', 'mesenteric', 'renal artery'],
        },
      },
      {
        id: 'ir-vascular-024',
        front: {
          question: 'What is the DVT ultrasound examination protocol, and what are signs of acute versus chronic DVT?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Acute DVT', 'Chronic DVT'],
            rows: [
              { label: 'Compressibility', values: ['Non-compressible', 'Only partial compressibility'] },
              { label: 'Thrombus', values: ['Homogeneous, hypoechoic', ['Echogenic', 'Thickened walls', 'Clot retraction', 'Collateral veins']] },
            ],
          },
          pearl: 'The hallmark of DVT overall is non-compressibility. Lack of augmentation on calf squeeze suggests distal obstruction; lack of respiratory variation suggests proximal obstruction. Wall echogenicity is NOT reliable for dating the clot.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/deep-vein-thrombosis',
          tags: ['DVT', 'ultrasound', 'venous', 'lower extremity', 'Doppler'],
        },
      },
      {
        id: 'ir-vascular-025',
        front: {
          question: 'What is popliteal artery entrapment syndrome, who is typically affected, and how is it diagnosed and treated?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Popliteal artery entrapment syndrome', value: 'Compression of the popliteal artery by an aberrant or hypertrophied medial gastrocnemius head' },
            { label: 'Typically affects', value: 'Young athletes' },
            { label: 'Diagnosed and treated', value: ['Diagnosed with MRA during dynamic plantar/dorsiflexion: the popliteal artery occludes with plantar flexion', 'Treated with surgical release of the offending muscle'] },
          ],
          findings: [
            'Angiography is for diagnosis only, not therapy',
          ],
          pearl: 'Must be distinguished from cystic adventitial disease, which is treated with surgical cyst resection instead.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/popliteal-artery-entrapment-syndrome',
          tags: ['popliteal entrapment', 'MRA', 'lower extremity', 'vascular', 'IR technique'],
        },
      },
    ],
  },

  {
    id: 'ir-techniques',
    label: 'IR Techniques & Tools',
    cards: [
      {
        id: 'ir-techniques-001',
        front: {
          question: 'What is the Seldinger technique and what is the difference between a sheath and a catheter with regard to French sizing?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Seldinger technique', value: 'Needle puncture → guidewire through the needle → needle removed → catheter/sheath advanced over the wire' },
            { label: 'Catheter vs. sheath French sizing', value: ['Catheter Fr = OUTER diameter', 'Sheath Fr = INNER (luminal) diameter'] },
          ],
          findings: [
            '1 Fr = 0.33 mm',
            'A 6 Fr sheath fits a 6 Fr catheter but has an outer diameter of 7–8 Fr',
          ],
          pearl: 'The sheath placed in a vessel is always larger than its stated French size: this matters for selecting the access needle and planning hemostasis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/seldinger-technique',
          tags: ['IR technique', 'Seldinger', 'vascular access', 'catheter', 'angiography'],
        },
      },
      {
        id: 'ir-techniques-002',
        front: {
          question: 'What is the difference between balloon-expandable and self-expandable stents, and when is each preferred?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Balloon-expandable', 'Self-expandable'],
            rows: [
              { label: 'Radial force', values: ['Higher on deployment', 'Lower, but more flexible'] },
              { label: 'Weakness', values: ['Deforms if crushed: avoid at joints/adductor canal', 'None: trackable through tortuous vessels'] },
              { label: 'Best for', values: ['Precise placement in rigid structures (renal ostia, biliary, TIPS)', 'Longer lesions in tortuous or compressible sites (iliac, femoral, subclavian)'] },
            ],
          },
          pearl: 'Oversize stents 10% for arteries, 20% for veins. Drug-eluting stents deliver antiproliferative agents to reduce in-stent restenosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/stent',
          tags: ['stent', 'angioplasty', 'IR technique', 'vascular intervention', 'balloon'],
        },
      },
      {
        id: 'ir-techniques-003',
        front: {
          question: 'What are the two categories of embolic materials, and what is the most commonly used temporary embolic agent?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Permanent materials', clarifier: ['Coils', 'Plugs', 'Particles', 'Liquid agents', 'Sclerosants'] },
            { label: 'Temporary materials', clarifier: 'Gelfoam (absorbable gelatin sponge) is the most common, lasting 2–6 weeks; used for emergent traumatic bleeding' },
          ],
          pearl: 'Post-Gelfoam CT shows gas locules in the embolized organ: an expected finding, not an abscess. Coil embolization rule: coil distal, then proximal, to the lesion.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/embolisation-coils',
          tags: ['embolization', 'Gelfoam', 'coils', 'IR technique', 'embolic agents'],
        },
      },
      {
        id: 'ir-techniques-004',
        front: {
          question: 'What is post-embolization syndrome and how is it treated?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Post-embolization syndrome', value: 'Pain, fever, and nausea/vomiting in the first 24 hours after embolization, from inflammatory mediators released by infarcted tissue' },
            { label: 'Treatment', value: ['NSAIDs', 'Opioids as needed', 'IV fluids'] },
          ],
          findings: [
            'An expected consequence of embolization, not a sign of infection or complication',
            'Most common after large-volume embolizations (uterine fibroid embolization, hepatic chemoembolization)',
          ],
          pearl: 'Distinguish from sepsis or non-target embolization, which are true complications.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/post-embolization-syndrome',
          tags: ['embolization', 'complications', 'IR technique', 'post-procedure', 'vascular intervention'],
        },
      },
      {
        id: 'ir-techniques-005',
        front: {
          question: 'What are the SIR bleeding risk categories for IR procedures, and what INR/platelet thresholds apply to each?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Low bleeding risk', 'High bleeding risk'],
            rows: [
              { label: 'Examples', values: [['Angiography', 'IVC filter', 'Venous access', 'Thoracentesis/paracentesis', 'Dialysis'], ['Ablations', 'TIPS', 'Nephrostomy', 'Cholecystostomy', 'Catheter-directed thrombolysis']] },
              { label: 'INR threshold', values: ['> 2.0–3.0', '> 1.5–1.8'] },
              { label: 'Platelet threshold', values: ['> 20 × 10⁹/L', '> 50 × 10⁹/L'] },
            ],
          },
          pearl: 'Vitamin K antagonist reversal: IV vitamin K (6–12 hrs) + FFP or prothrombin complex concentrate. Andexanet alfa reverses apixaban/rivaroxaban.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/interventional-radiology',
          tags: ['bleeding risk', 'INR', 'platelets', 'IR technique', 'pre-procedure'],
        },
      },
      {
        id: 'ir-techniques-006',
        front: {
          question: 'What is the Barbeau test, when is it used, and what result contraindicates transradial catheterization?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Barbeau test', value: 'Assesses collateral hand circulation to the hand, using pulse oximetry on the thumb before/after manual radial artery occlusion' },
            { label: 'When it is used', value: 'Before radial artery access' },
            { label: 'Result that contraindicates transradial access', value: 'Type D waveform (absent, non-recruitable flow)' },
          ],
          findings: [
            "An alternative to the Allen's test",
            'Types A/B (normal or mildly dampened with recovery) permit radial access; type C shows dampening with recovery >2 minutes',
          ],
          pearl: 'The reverse Barbeau test uses a 5th-finger oximeter to assess ulnar artery access instead.',
          tags: ['transradial access', 'Barbeau test', 'radial artery', 'IR technique', 'vascular access'],
        },
      },
      {
        id: 'ir-techniques-007',
        front: {
          question: 'What is the correct position to place a patient suspected of air embolism during a vascular procedure, and why?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Position for suspected air embolism', value: 'Left lateral decubitus (left side down)' },
            { label: 'Why', value: 'Keeps the air bubble antidependent in the right heart, preventing it from entering the pulmonary artery' },
          ],
          findings: [
            'Administer 100% oxygen; consider catheter aspiration for large air bubbles',
            'A rare but life-threatening complication of venous access',
            'Most dangerous step: inserting a catheter into a peel-away sheath, since air enters the low-pressure venous system there',
          ],
          tags: ['air embolism', 'IR complication', 'vascular access', 'IR technique', 'emergency'],
        },
      },
      {
        id: 'ir-techniques-008',
        front: {
          question: 'What catheter shapes are used for basic visceral selection versus difficult bronchial, intercostal, and lumbar artery selection?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'C2 / SOS', clarifier: 'Basic visceral selection (reverse curved-tip catheters)' },
            { label: 'Mickelson', clarifier: 'Difficult selections: bronchial, intercostal, lumbar arteries (must be reformed in a large vessel)' },
            { label: 'Simmons', clarifier: 'Stable difficult selections: also requires reforming' },
            { label: 'Pigtail / OmniFlush', clarifier: 'High-flow flush catheters for large-vessel angiography (aorta, IVC): multiple sideholes' },
          ],
          pearl: 'Angled-tip catheters (Berenstein, Kumpe, MPA) are simpler and used for straightforward selections.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/selective-access-catheters',
          tags: ['catheter', 'angiography', 'IR technique', 'vascular access', 'selective catheterization'],
        },
      },
    ],
  },

  {
    id: 'ir-oncology',
    label: 'Oncologic Intervention',
    cards: [
      {
        id: 'ir-oncology-001',
        front: {
          question: 'What is transarterial chemoembolization (TACE) and what are its indications?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Transarterial chemoembolization (TACE)', value: 'Chemotherapy (doxorubicin, cisplatin, mitomycin C) mixed with Lipiodol and embolic particles, delivered directly to a tumor via its feeding artery, followed by embolization' },
            { label: 'Primary indication', value: 'Unresectable hepatocellular carcinoma (HCC), especially BCLC intermediate stage (B)' },
          ],
          findings: [
            'HCC is uniquely suited to TACE: it is supplied predominantly by the hepatic artery, while normal liver is 75% portal / 25% arterial',
            'Conventional TACE (cTACE) uses Lipiodol + chemotherapy; drug-eluting bead TACE (DEB-TACE) uses doxorubicin-loaded microspheres',
          ],
          pearl: 'Contraindicated with Child-Pugh C cirrhosis, biliary obstruction, or portal vein occlusion.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/transarterial-chemoembolisation',
          tags: ['TACE', 'HCC', 'embolization', 'oncology', 'hepatic artery'],
        },
      },
      {
        id: 'ir-oncology-002',
        front: {
          question: 'What is the difference between radiofrequency ablation (RFA) and microwave ablation (MWA), and what are the advantages of MWA?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['RFA', 'MWA'],
            rows: [
              { label: 'Mechanism', values: ['Alternating current → ionic friction/heat', 'Electromagnetic energy → agitates water molecules'] },
              { label: 'Heat sink effect', values: ['Susceptible: incomplete ablation near large vessels', 'Less susceptible'] },
              { label: 'Other', values: ['Impeded by charred/desiccated tissue', 'Faster, larger ablation zones'] },
            ],
          },
          pearl: 'Both are used for HCC, renal cell carcinoma, lung tumors, and liver metastases.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/microwave-ablation',
          tags: ['ablation', 'RFA', 'MWA', 'HCC', 'oncology'],
        },
      },
      {
        id: 'ir-oncology-003',
        front: {
          question: 'What is cryoablation and what are its specific advantages over thermal ablation modalities?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Cryoablation', value: 'Compressed argon gas freezes tissue, creating an ice ball that destroys cells by ice crystal formation and osmotic injury' },
            { label: 'Key advantage over thermal ablation', value: 'The ice ball is directly visible on CT/MRI and ultrasound, enabling real-time monitoring' },
          ],
          findings: [
            'Also less painful during the procedure, and better preserves adjacent structures like bile ducts and nerves',
            'Particularly useful for renal tumors (RCC), lung lesions near sensitive structures, and musculoskeletal tumors',
            'Helium gas is used for rewarming in the freeze-thaw-freeze cycle',
          ],
          pearl: 'Main complication: cryoshock, a systemic inflammatory response after large ablations.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cryoablation',
          tags: ['cryoablation', 'ablation', 'RCC', 'oncology', 'IR technique'],
        },
      },
      {
        id: 'ir-oncology-004',
        front: {
          question: 'What is radioembolization (TARE/SIRT), which isotope is used, and how does it differ from TACE?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Radioembolization (TARE/SIRT)', value: 'Intraarterial delivery of radioactive microspheres for internal radiation to liver tumors' },
            { label: 'Isotope used', value: 'Yttrium-90 (Y-90)' },
            { label: 'How it differs from TACE', value: 'Minimal embolization effect, acting primarily as radiation; usable with portal vein thrombosis (unlike TACE)' },
          ],
          findings: [
            'Y-90 is a beta emitter, half-life ~64 hours, penetration depth ~2.5 mm',
            'Pre-treatment mapping with Tc-99m MAA (macroaggregated albumin) is mandatory to assess hepatopulmonary shunting and ensure lung dose <30 Gy',
          ],
          pearl: 'Pulmonary fibrosis from shunting is the major dose-limiting toxicity.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/selective-internal-radiation-therapy',
          tags: ['Y-90', 'radioembolization', 'SIRT', 'HCC', 'oncology', 'nuclear medicine'],
        },
      },
      {
        id: 'ir-oncology-005',
        front: {
          question: 'What is the modified Response Evaluation Criteria in Solid Tumors (mRECIST) and why is it used for HCC assessment after locoregional therapy?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'mRECIST', value: 'Measures only the enhancing (viable) component of a tumor, not total tumor diameter' },
            { label: 'Why used for HCC', value: 'Lipiodol deposition and necrosis after TACE/ablation increase apparent tumor size despite a true treatment response' },
          ],
          findings: [
            'Complete response = no arterial enhancement',
            'Partial response = ≥30% decrease in the sum of viable tumor diameters',
          ],
          pearl: 'Standard RECIST is unreliable here since Lipiodol and necrosis can falsely look like an "increase in size."',
          radiopaediaUrl: 'https://radiopaedia.org/articles/transcatheter-arterial-chemoembolisation',
          tags: ['mRECIST', 'HCC', 'TACE', 'response assessment', 'oncology'],
        },
      },
      {
        id: 'ir-oncology-006',
        front: {
          question: 'What is the safety margin required around a tumor during image-guided ablation, and what CT/MRI finding confirms adequate ablation?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Required ablation margin', value: '5–10 mm beyond the tumor, to ensure destruction of microscopic extension' },
            { label: 'Finding confirming adequate ablation', value: 'The ablation zone completely encompasses the tumor with a circumferential non-enhancing margin of 5 mm or more' },
          ],
          findings: [
            'Residual/recurrent enhancement at the periphery means incomplete ablation',
            'Peripheral rim enhancement at 24–48 hours is expected hyperemia, not tumor: true recurrence shows nodular arterial-phase enhancement',
            'Follow-up imaging at 1 month assesses technical success',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/tumour-ablation',
          tags: ['ablation', 'HCC', 'RCC', 'oncology', 'CT'],
        },
      },
      {
        id: 'ir-oncology-007',
        front: {
          question: 'What is bronchial artery embolization (BAE) and what are its major risks?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Bronchial artery embolization (BAE)', value: 'Catheter-directed embolization of the bronchial arteries for life-threatening hemoptysis (>150–200 mL/24 hrs or hemodynamically significant)' },
            { label: 'Major risk', value: 'Non-target embolization of the anterior spinal artery (artery of Adamkiewicz), causing spinal cord ischemia/paralysis' },
          ],
          findings: [
            'Most common adult causes: TB',
            'Bronchiectasis',
            'Aspergilloma',
            'Lung cancer',
            'Bronchial arteries typically arise from the descending thoracic aorta at T5–T6; in about 5% they share a common trunk with the spinal artery',
            'Use Gelfoam or PVA particles: avoid coils, which prevent re-access',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/bronchial-artery-embolisation',
          tags: ['bronchial artery', 'embolization', 'hemoptysis', 'oncology', 'IR technique'],
        },
      },
      {
        id: 'ir-oncology-008',
        front: {
          question: 'What is uterine fibroid embolization (UFE), what arteries are embolized, and what are the key complications to know?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Uterine fibroid embolization (UFE)', value: 'Bilateral uterine artery embolization with microspheres/particles to infarct fibroids' },
            { label: 'Arteries embolized', value: 'Uterine arteries (anterior division of the internal iliac artery), bilaterally since fibroids have bilateral supply' },
            { label: 'Key complications', value: ['Post-embolization syndrome (expected in nearly all patients)', 'Premature menopause (1–2%)', 'Submucosal fibroid expulsion', 'Non-target embolization to the ovaries', 'Uterine infection or necrosis'] },
          ],
          pearl: 'Submucosal fibroid expulsion is a unique complication of UFE requiring its own management.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/uterine-artery-embolisation',
          tags: ['UFE', 'uterine artery', 'embolization', 'fibroid', 'oncology'],
        },
      },
    ],
  },

  {
    id: 'ir-biliary',
    label: 'Biliary & GI Intervention',
    cards: [
      {
        id: 'ir-biliary-001',
        front: {
          question: 'What is a TIPS (transjugular intrahepatic portosystemic shunt), what are its primary indications, and what serious complication must be monitored?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'TIPS (transjugular intrahepatic portosystemic shunt)', value: 'Percutaneous creation of an intrahepatic channel (usually a PTFE-covered stent) between the hepatic vein and portal vein, to decompress portal hypertension' },
            { label: 'Primary indications', value: ['Variceal bleeding refractory to endoscopic therapy', 'Refractory ascites'] },
            { label: 'Serious complication to monitor', value: 'Hepatic encephalopathy (20–30%)' },
          ],
          findings: [
            'Target portosystemic gradient: 8–12 mmHg',
            'Encephalopathy risk worsens with too low a pressure gradient (ammonia bypasses the liver)',
            'Contraindicated with severe hepatic failure (Child-Pugh C, MELD >18)',
            'Contraindicated with right heart failure',
            'Contraindicated with polycystic liver disease',
            'Contraindicated with pulmonary hypertension',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/transjugular-intrahepatic-portosystemic-shunt-tips',
          tags: ['TIPS', 'portal hypertension', 'venous intervention', 'biliary', 'IR technique'],
        },
      },
      {
        id: 'ir-biliary-002',
        front: {
          question: 'What is percutaneous transhepatic cholangiography (PTC) and what are the indications and major risks?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Percutaneous transhepatic cholangiography (PTC)', value: 'Fluoroscopy-guided needle puncture of the intrahepatic bile ducts to opacify the biliary tree and allow drainage or stenting' },
            { label: 'Indications', value: 'Biliary obstruction not amenable to ERCP (failed ERCP, surgically altered anatomy, hilar obstruction)' },
            { label: 'Major risks', value: ['Biliary sepsis/cholangitis (most serious)', 'Bile leak', 'Bleeding', 'Pneumothorax'] },
          ],
          findings: [
            'Mandatory pre-procedure antibiotics (dirty procedure)',
            'Right-sided access is more common; hilar obstruction typically needs bilateral access',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/percutaneous-transhepatic-cholangiography',
          tags: ['PTC', 'biliary', 'cholangitis', 'IR technique', 'fluoroscopy'],
        },
      },
      {
        id: 'ir-biliary-003',
        front: {
          question: 'What is a biliary drain and how do internal-external drains differ from external-only drains?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['External-only drain', 'Internal-external drain'],
            rows: [
              { label: 'Tip position', values: ['Above the obstruction', 'Crosses the obstruction into bowel'] },
              { label: 'Drainage', values: ['External only', 'Internal (physiologic) + external'] },
              { label: 'When used', values: ['Obstruction cannot be crossed initially', 'Preferred: restores bile flow, reduces electrolyte loss'] },
            ],
          },
          pearl: 'Bile production is ~1 L/day; external-only drainage risks significant fluid/electrolyte imbalance. A second crossing attempt is often made after a few days of decompression.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/biliary-drainage',
          tags: ['biliary drainage', 'PTC', 'biliary', 'IR technique', 'fluoroscopy'],
        },
      },
      {
        id: 'ir-biliary-004',
        front: {
          question: 'What is the most common cause of lower GI bleeding in older adults, and what is the interventional approach?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Most common cause of lower GI bleeding in older adults', value: 'Diverticulosis' },
            { label: 'Interventional approach for refractory bleeding', value: 'Angiography with superselective embolization (coils preferred) or vasopressin infusion' },
          ],
          findings: [
            'Bleeding is arterial, from erosion of the vasa recta at the dome of the diverticulum',
            'CTA with active extravasation identifies the bleeding site and guides superselective embolization',
          ],
          pearl: 'Vasopressin is less durable and carries ischemic side effects compared to embolization.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/diverticular-disease',
          tags: ['GI bleed', 'diverticulosis', 'embolization', 'angiography', 'colon'],
        },
      },
      {
        id: 'ir-biliary-005',
        front: {
          question: 'What is median arcuate ligament syndrome (MALS), who is typically affected, and why is angioplasty ineffective?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Median arcuate ligament syndrome (MALS)', value: 'Compression of the celiac artery by the median arcuate ligament (diaphragmatic crus), worsening with expiration' },
            { label: 'Typically affects', value: 'Young, thin women' },
            { label: 'Why angioplasty fails', value: 'The extrinsic compression recurs (stents also have high fracture rates from repeated respiratory compression)' },
          ],
          findings: [
            'CTA/MRA: hook-shaped proximal celiac stenosis with post-stenotic dilation',
            'Definitive treatment: surgical release of the ligament',
            'Often asymptomatic; when symptomatic, causes crampy postprandial pain',
          ],
          pearl: 'Dynamic expiratory imaging confirms the diagnosis by showing worsening stenosis; collaterals develop from the GDA to the SMA.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/median-arcuate-ligament-syndrome',
          tags: ['MALS', 'celiac artery', 'CTA', 'vascular', 'abdominal'],
        },
      },
      {
        id: 'ir-biliary-006',
        front: {
          question: 'What is acute mesenteric ischemia, what is the most common cause, and what CT findings distinguish arterial from venous causes?',
        },
        back: {
          questionType: 'compare',
          parts: [
            { label: 'Acute mesenteric ischemia', value: 'Insufficient blood flow to the bowel, risking infarction if untreated' },
            { label: 'Most common cause', value: 'SMA embolism, often from a cardiac source (AFib)' },
          ],
          comparisonTable: {
            columns: ['Arterial (SMA embolism)', 'Venous (SMV/portal vein thrombosis)'],
            rows: [
              { label: 'CT findings', values: [['SMA filling defect', 'Bowel wall thinning', 'Pneumatosis', 'Portal venous gas'], ['SMV/portal vein thrombosis', 'Bowel wall thickening', 'Mesenteric edema']] },
            ],
          },
          findings: [
            'Pneumatosis together with portal venous gas indicates transmural infarction (late, dire)',
          ],
          pearl: 'NOMI (non-occlusive mesenteric ischemia) shows diffusely attenuated/small mesenteric arteries with a patent arterial tree, and carries 70–100% mortality.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/acute-mesenteric-ischaemia',
          tags: ['mesenteric ischemia', 'SMA', 'CT', 'CTA', 'abdominal'],
        },
      },
    ],
  },

  {
    id: 'ir-gu',
    label: 'Genitourinary IR',
    cards: [
      {
        id: 'ir-gu-001',
        front: {
          question: 'What are the indications for percutaneous nephrostomy (PCN) and what is the principal risk?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Indications', value: ['Obstructive uropathy (urosepsis, acute renal failure, stone, tumor, ureteral injury)', 'Antegrade ureteral stent placement', 'Nephroscopy access', 'Renal access for stone treatment'] },
            { label: 'Principal risk', value: 'Urosepsis: PCN is a dirty procedure requiring pre-procedure antibiotics' },
          ],
          findings: [
            'Access is typically posterior/posterolateral under ultrasound guidance, targeting the posterior calyx in the lower pole',
            'The collecting system is punctured in the Brödel avascular zone to minimize bleeding',
          ],
          pearl: 'For an infected obstructed kidney, PCN is urgent even with coagulopathy, since sepsis is immediately life-threatening.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/percutaneous-nephrostomy',
          tags: ['nephrostomy', 'GU', 'urosepsis', 'IR technique', 'fluoroscopy'],
        },
      },
      {
        id: 'ir-gu-002',
        front: {
          question: 'What is a varicocele, why are most left-sided, and what warrants urgent workup for a right-sided varicocele?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Varicocele', value: 'Dilation of the pampiniform venous plexus (>2 mm) from incompetent gonadal vein valves' },
            { label: 'Why left-sided predominance', value: 'The left gonadal vein drains into the left renal vein at a 90° angle (vs. the right, which drains directly into the IVC at an acute angle)' },
            { label: 'Right-sided varicocele warrants workup for', value: 'A retroperitoneal obstructing mass' },
          ],
          findings: [
            'A common and treatable cause of male infertility',
            'Ultrasound: dilated pampiniform plexus with a "bag of worms" appearance, worsening with Valsalva',
            'Treatment: coil embolization of the gonadal vein or surgical ligation, with equivalent outcomes',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/varicocele',
          tags: ['varicocele', 'GU', 'embolization', 'ultrasound', 'vascular'],
        },
      },
      {
        id: 'ir-gu-003',
        front: {
          question: 'What is pelvic congestion syndrome, how is it diagnosed, and how is it treated?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Pelvic congestion syndrome', value: 'Chronic pelvic pain from dilated pelvic and ovarian veins, due to incompetent ovarian vein valves or venous obstruction' },
            { label: 'Diagnosed with', value: ['Pelvic ultrasound (dilated veins >5 mm with reversed flow on Valsalva)', 'CT, MRI, or venography'] },
            { label: 'Treated with', value: 'Ovarian vein embolization with coils or sclerosants' },
          ],
          findings: [
            'An underrecognized cause of chronic pelvic pain in multiparous women',
            'Bilateral ovarian vein embolization is often required',
            'May be secondary to May-Thurner syndrome (venous obstruction causing reflux)',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/pelvic-congestion-syndrome',
          tags: ['pelvic congestion', 'ovarian vein', 'embolization', 'GU', 'venous'],
        },
      },
      {
        id: 'ir-gu-004',
        front: {
          question: 'What are the AAST OIS grades for renal trauma and how do they guide management?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['Finding', 'Management'],
            rows: [
              { label: 'Grade I–III', values: ['Contusion/laceration <1 cm depth, no collecting system involvement', 'Conservative'] },
              { label: 'Grade IV', values: ['Deep laceration into collecting system OR vascular injury with contained hemorrhage', 'Often IR embolization'] },
              { label: 'Grade V', values: ['Shattered kidney or renal hilum avulsion', 'Surgery'] },
            ],
          },
          pearl: 'Grade IV collecting-system injury shows urine extravasation on delayed-phase CT. IR embolization is indicated for active extravasation, dissection, or pseudoaneurysm.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/aast-kidney-injury-scale',
          tags: ['renal trauma', 'GU', 'AAST', 'embolization', 'CT'],
        },
      },
      {
        id: 'ir-gu-005',
        front: {
          question: 'What is a duplicated IVC and how does it affect IVC filter placement?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Duplicated IVC', value: 'Persistence of both left and right supracardinal veins' },
            { label: 'Effect on filter placement', value: 'Either a single filter above the IVC confluence, or one filter in each IVC limb' },
          ],
          findings: [
            'Clue on cavography: absence of iliac vein inflow from the contralateral side',
            'A single filter placed below the confluence lets a left-iliac clot bypass it by draining into the left IVC',
            'Associated with congenital heart disease',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/duplication-of-the-inferior-vena-cava-1',
          tags: ['IVC filter', 'duplicated IVC', 'vascular anatomy', 'venous intervention', 'GU'],
        },
      },
    ],
  },

  {
    id: 'ir-venous',
    label: 'Venous & Lymphatic Intervention',
    cards: [
      {
        id: 'ir-venous-001',
        front: {
          question: 'What are the indications for IVC filter placement, and what are the filter-related complications?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Absolute indications', value: ['DVT or PE with a contraindication to anticoagulation', 'Failure of anticoagulation'] },
            { label: 'Relative indications', value: ['Massive PE with poor cardiopulmonary reserve', 'Free-floating proximal DVT'] },
          ],
          findings: [
            'Filter migration',
            'IVC perforation',
            'IVC thrombosis',
            'Filter fracture',
            'Retrieval failure',
            'Retrievable filters should be removed once the indication resolves and anticoagulation can resume: longer dwell time raises retrieval-failure risk',
          ],
          pearl: 'IVC filter placement itself is a low-bleeding-risk procedure.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/inferior-vena-cava-filter',
          tags: ['IVC filter', 'DVT', 'PE', 'venous intervention', 'IR technique'],
        },
      },
      {
        id: 'ir-venous-002',
        front: {
          question: 'What is SVC syndrome, what causes it, and what is the classic cross-sectional imaging finding in the abdomen?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'SVC syndrome', value: 'Acute obstruction of the SVC, causing facial and upper extremity edema with cyanosis' },
            { label: 'Most common causes', value: ['Thoracic malignancy compression', 'Catheter-associated thrombosis', 'Mediastinal fibrosis (post-histoplasmosis)'] },
            { label: 'Classic abdominal CT finding', value: 'Increased enhancement of hepatic segment IVa from collateral opacification via the vein of Sappey' },
          ],
          findings: [
            'The vein of Sappey drains the liver near the falciform ligament and communicates with the internal thoracic veins, which become collateral pathways',
            'Chronic SVC syndrome may be asymptomatic; facial edema may improve with standing',
          ],
          pearl: 'Treatment includes stenting for malignant SVC obstruction.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/superior-vena-cava-syndrome',
          tags: ['SVC syndrome', 'venous', 'CT', 'collateral', 'intervention'],
        },
      },
      {
        id: 'ir-venous-003',
        front: {
          question: 'What is a left-sided (persistent left) SVC, how common is it, and where does it drain?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Left-sided (persistent left) SVC', value: 'Persistence of the left anterior cardinal vein, which normally regresses' },
            { label: 'How common', value: 'Most common congenital venous anomaly in the chest (0.5% of the general population, 4% of congenital heart disease)' },
            { label: 'Where it drains', value: 'Usually the right atrium via the coronary sinus; rarely directly into the left atrium (right-to-left shunt)' },
          ],
          findings: [
            'Most often an incidental finding: a vascular structure left of the aortic arch draining into the coronary sinus',
            'Clinically significant when it drains into the left atrium (causes cyanosis), or when a central line inserted there courses left of midline into the coronary sinus',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/persistent-left-superior-vena-cava',
          tags: ['left SVC', 'congenital', 'CT', 'venous', 'cardiac'],
        },
      },
      {
        id: 'ir-venous-004',
        front: {
          question: 'What are the sclerosant agents used in IR and what conditions are they used to treat?',
        },
        back: {
          questionType: 'findings',
          answer: 'Used for varicose veins, venous and lymphatic malformations, and varicoceles.',
          terms: [
            { label: 'Sodium tetradecyl sulfate (STS)' },
            { label: 'Polidocanol' },
            { label: 'Ethanol', clarifier: 'the most potent agent, reserved for AVMs and lymphatic malformations given its higher complication risk (necrosis, hemolysis)' },
          ],
          findings: [
            'Mechanism: damages endothelial cells, causing vessel sclerosis and shrinkage over weeks',
            'Foam sclerotherapy (sclerosant mixed with air/CO2) increases contact time with the endothelium and is widely used for varicose veins',
          ],
          pearl: 'Sclerosants are the treatment of choice for venous malformations.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/varicose-veins',
          tags: ['sclerotherapy', 'venous malformation', 'varicose veins', 'IR technique', 'embolization'],
        },
      },
      {
        id: 'ir-venous-005',
        front: {
          question: 'What is catheter-directed thrombolysis (CDT) and what are its risks compared to systemic thrombolysis?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Catheter-directed thrombolysis (CDT)', value: 'Direct infusion of a thrombolytic agent (tPA) through a catheter placed within the thrombus' },
            { label: 'Advantages over systemic thrombolysis', value: ['Lower dose requirement', 'Higher local concentration', 'Lower systemic bleeding risk'] },
          ],
          findings: [
            'Used for ilio-femoral DVT, to prevent post-thrombotic syndrome',
            'Also used for pulmonary embolism and arterial thromboembolic occlusion',
            'Major risk: bleeding, including cerebral hemorrhage',
            'Major risk: distal embolization',
            'Major risk: reperfusion syndrome',
          ],
          pearl: 'A high-bleeding-risk IR procedure requiring INR <1.5–1.8 and platelets >50. Absolute contraindications include active intracranial pathology or recent CNS surgery.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/catheter-directed-thrombolysis',
          tags: ['thrombolysis', 'CDT', 'DVT', 'venous intervention', 'IR technique'],
        },
      },
    ],
  },

  {
    id: 'ir-msk',
    label: 'MSK & Spine IR',
    cards: [
      {
        id: 'ir-msk-001',
        front: {
          question: 'What is vertebroplasty versus kyphoplasty, and what are the indications and contraindications?',
        },
        back: {
          questionType: 'compare',
          parts: [
            { label: 'Indications', value: 'Painful osteoporotic/pathologic vertebral compression fracture refractory to conservative management' },
            { label: 'Contraindications', value: ['Posterior wall disruption (canal retropulsion)', 'Active infection', 'Coagulopathy'] },
          ],
          comparisonTable: {
            columns: ['Vertebroplasty', 'Kyphoplasty'],
            rows: [
              { label: 'Technique', values: ['Bone cement (PMMA) injected directly into the vertebral body', 'Balloon inflated first (creates cavity, restores height), then cement injected'] },
              { label: 'Extravasation risk', values: ['Higher (higher injection pressure)', 'Lower (lower injection pressure)'] },
            ],
          },
          radiopaediaUrl: 'https://radiopaedia.org/articles/vertebroplasty',
          tags: ['vertebroplasty', 'kyphoplasty', 'spine', 'MSK', 'fluoroscopy'],
        },
      },
      {
        id: 'ir-msk-002',
        front: {
          question: 'What is image-guided tumor ablation in bone (osteoid osteoma), and what modality is used for planning and guidance?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Treatment of choice for osteoid osteoma', value: 'CT-guided radiofrequency ablation (RFA)' },
            { label: 'Role of CT', value: 'Precisely identifies the nidus and guides real-time probe placement within it' },
          ],
          findings: [
            'Success rate >90%, less invasive than surgical curettage with equivalent outcomes',
            'Osteoid osteoma: a painful benign cortical bone lesion with a central nidus (<2 cm), classically causing nocturnal pain relieved by aspirin/NSAIDs',
            'On CT, the nidus appears as a small lucency surrounded by reactive cortical thickening',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/osteoid-osteoma',
          tags: ['osteoid osteoma', 'RFA', 'CT', 'MSK', 'ablation'],
        },
      },
      {
        id: 'ir-msk-003',
        front: {
          question: 'What is hypothenar hammer syndrome and what are the classic history and imaging findings?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Hypothenar hammer syndrome', value: 'Repetitive trauma to the ulnar artery over the hamate bone, causing intimal injury, thrombosis, aneurysm, or pseudoaneurysm' },
            { label: 'Classic history', value: 'Jackhammer operator with ischemia of the 4th and 5th digits' },
            { label: 'Classic imaging findings', value: 'CTA/MRA: corkscrew/tortuous distal ulnar artery at the hook of the hamate, with aneurysmal dilation and distal embolic occlusions' },
          ],
          findings: [
            "The distal ulnar artery is uniquely vulnerable crossing the hamate with minimal soft tissue protection (Guyon's canal)",
          ],
          pearl: 'Treatment is typically surgical, not endovascular, since vessel wall injury is often not apparent on imaging.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hypothenar-hammer-syndrome',
          tags: ['hypothenar hammer', 'ulnar artery', 'CTA', 'upper extremity', 'vascular'],
        },
      },
    ],
  },

  {
    id: 'ir-neuro',
    label: 'Neuro IR & Access Devices',
    cards: [
      {
        id: 'ir-neuro-001',
        front: {
          question: 'What is the artery of Adamkiewicz, where does it typically arise, and why is it critical in aortic and bronchial interventions?',
        },
        back: {
          questionType: 'define',
          parts: [
            { label: 'Artery of Adamkiewicz (great radicular artery)', value: 'Dominant blood supply to the anterior spinal cord' },
            { label: 'Typical origin', value: 'Left posterior intercostal or lumbar artery, T9–L2 (most commonly T10–T12)' },
            { label: 'Why critical', value: 'Inadvertent embolization during bronchial artery embolization or thoracic aortic repair can cause anterior spinal cord ischemia and paraplegia' },
          ],
          findings: [
            'Shares a common origin with a bronchial artery in about 5% of cases',
            'In thoracic EVAR, graft coverage of its origin risks spinal cord ischemia: managed with CSF drainage',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/artery-of-adamkiewicz',
          tags: ['artery of Adamkiewicz', 'spinal cord', 'bronchial artery', 'TEVAR', 'anatomy'],
        },
      },
      {
        id: 'ir-neuro-002',
        front: {
          question: 'What are the types of central venous access devices, and how do PICCs, ports, and tunneled catheters differ in terms of indication and longevity?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
            columns: ['PICC', 'Tunneled catheter', 'Implanted port'],
            rows: [
              { label: 'Insertion', values: ['Antecubital/upper arm vein, tip in SVC/CAJ', 'Surgically tunneled subcutaneous tract, cuffed', 'Subcutaneous reservoir + catheter'] },
              { label: 'Longevity', values: ['Weeks to months', 'Months to years', 'Years, intermittent access'] },
              { label: 'Best for', values: ['Short-term IV therapy', 'Daily access (hemodialysis, TPN)', 'Intermittent access (chemo cycles); needs a Huber needle'] },
            ],
          },
          pearl: 'Catheter tip target: cavoatrial junction (CAJ) on CXR, at the right tracheobronchial angle. Too distal (right atrium) risks arrhythmia; too proximal (subclavian) risks thrombosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/central-venous-catheter',
          tags: ['central venous access', 'PICC', 'port', 'tunneled catheter', 'IR technique'],
        },
      },
      {
        id: 'ir-neuro-003',
        front: {
          question: 'What is a gastrostomy tube (G-tube) and what is the difference between a PEG and an IR-placed gastrostomy?',
        },
        back: {
          questionType: 'compare',
          parts: [
            { label: 'Gastrostomy tube (G-tube)', value: 'A tube placed through the abdominal wall directly into the stomach for enteral feeding' },
          ],
          comparisonTable: {
            columns: ['PEG', 'IR-placed gastrostomy'],
            rows: [
              { label: 'Technique', values: ['Endoscopic pull-through', 'Fluoroscopic, with gastropexy anchors: no endoscopy'] },
              { label: 'Preferred when', values: ['Endoscopy is feasible', 'Endoscopy is not possible (head/neck tumors, esophageal obstruction)'] },
            ],
          },
          pearl: 'Tube malposition into the peritoneum or colon is the key complication ("dirty" IR procedure). The stomach must be adequately distended (NG tube or air) and anchored with gastropexy sutures; contrast injection confirms intragastric position if in doubt.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/radiologically-inserted-gastrostomy-rig',
          tags: ['gastrostomy', 'G-tube', 'fluoroscopy', 'IR technique', 'nutrition'],
        },
      },
      {
        id: 'ir-neuro-004',
        front: {
          question: 'What is thoracic outlet syndrome (TOS), what are the three types, and how is dynamic imaging performed?',
        },
        back: {
          questionType: 'findings',
          answer: 'Thoracic outlet syndrome (TOS): compression of neurovascular structures passing through the thoracic outlet.',
          terms: [
            { label: 'Neurogenic', clarifier: 'Most common: brachial plexus compression' },
            { label: 'Arterial', clarifier: 'Subclavian artery compression' },
            { label: 'Venous', clarifier: 'Subclavian vein compression: Paget-Schroetter syndrome' },
          ],
          findings: [
            'Dynamic imaging: CTA/MRA acquired with arms up (hyperabduction) and arms down (neutral), with two contrast injections, to assess both arterial and venous compression',
          ],
          pearl: "Over 70% of arterial TOS patients have a cervical rib; Adson's maneuver tests for it (radial pulse diminishes with contralateral head rotation and inhalation).",
          radiopaediaUrl: 'https://radiopaedia.org/articles/thoracic-outlet-syndrome',
          tags: ['thoracic outlet', 'TOS', 'CTA', 'MRA', 'subclavian artery'],
        },
      },
    ],
  },
]