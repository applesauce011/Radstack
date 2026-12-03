// ============================================================
// RadStack — Imaging Obstetrics Deck
// ============================================================
// Naming convention: ob-[section]-[###]
// ============================================================

export const obstetricsSubsections = [
  {
    id: 'ob-early-pregnancy',
    label: 'Early Pregnancy & Viability',
    cards: [
      {
        id: 'ob-early-001',
        front: {
          question: 'At what β-hCG level should a gestational sac be visible on transvaginal ultrasound, and what is the earliest gestational age it can be seen?',
          hint: 'Think discriminatory zone',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'beta-hCG threshold', value: 'Greater than 2000 mIU/mL, the discriminatory zone above which a gestational sac should be visible if the pregnancy is intrauterine.' },
          { label: 'Earliest gestational age visible', value: '~5 weeks.' },
          ],
          findings: [
            'The gestational sac is the first structure seen on TVUS, appearing as a small round or oval fluid collection. Exceptions to the discriminatory zone exist, such as multiple gestations. Gestational age is calculated from the last menstrual period, not conception.',
          ],
          pearl: 'If no intrauterine pregnancy is seen above the discriminatory zone, an ectopic pregnancy should be strongly suspected.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gestational-sac',
          tags: ['ultrasound', 'obstetrics', 'first-trimester', 'ectopic'],
        },
      },
      {
        id: 'ob-early-002',
        front: {
          question: 'What are the diagnostic criteria for failed pregnancy on TVUS using mean sac diameter (MSD)?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnostic criterion', value: 'Mean sac diameter (MSD) 25 mm or greater with no embryo visible is diagnostic of a failed (anembryonic) pregnancy.' },
          ],
          findings: [
            'The MSD is the average of three orthogonal planes of the gestational sac. If MSD is 8 mm or greater and no yolk sac is seen, the pregnancy is unlikely to succeed.',
          ],
          pearl: 'An MSD of 16-24 mm with no embryo is suspicious but not diagnostic of failure; only 25 mm or greater is definitive.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/anembryonic-pregnancy',
          tags: ['ultrasound', 'obstetrics', 'first-trimester', 'pregnancy-failure'],
        },
      },
      {
        id: 'ob-early-003',
        front: {
          question: 'What crown-rump length (CRL) threshold is diagnostic of failed pregnancy when no heartbeat is detected?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnostic criterion', value: 'Crown-rump length (CRL) 7 mm or greater with no heartbeat detected is diagnostic of a failed pregnancy.' },
          ],
          findings: [
            'The embryo is first visible at about 6 weeks, adjacent to the yolk sac. CRL is used for gestational age estimation from 6-12 weeks.',
          ],
          pearl: 'A CRL under 7 mm with no heartbeat is only suspicious for failure, not diagnostic; once CRL reaches 7 mm, a heartbeat must be present.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/embryonic-demise',
          tags: ['ultrasound', 'obstetrics', 'first-trimester', 'pregnancy-failure'],
        },
      },
      {
        id: 'ob-early-004',
        front: {
          question: 'What fetal heart rate thresholds are used to define bradycardia in early pregnancy, and what is its significance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'CRL <= 4 mm threshold', value: '90 bpm or less is slow (normal is 100 bpm or greater).' },
          { label: 'CRL >= 5 mm threshold', value: '110 bpm or less is slow (normal is 120 bpm or greater).' },
          { label: 'Significance', value: 'A heart rate under 90 bpm at any stage carries a very poor prognosis for pregnancy continuation.' },
          ],
          findings: [
            'Embryonic heart rate is measured with M-mode ultrasound.',
          ],
          pearl: 'There is no upper limit of normal for embryonic heart rate; faster rates are associated with better outcomes.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/fetal-bradycardia',
          tags: ['ultrasound', 'obstetrics', 'first-trimester', 'embryo'],
        },
      },
      {
        id: 'ob-early-005',
        front: {
          question: 'What is the significance of a yolk sac >5 mm on TVUS in early pregnancy?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Significance of yolk sac >5 mm', value: 'An abnormally large yolk sac increases the risk of a failed pregnancy.' },
          ],
          findings: [
            'The yolk sac is normally visible by 5.5 weeks and should measure 5 mm or less, round or oval, and fluid-filled. A small yolk sac (under 3 mm), or one that is solid or calcified, is similarly worrisome.',
          ],
          pearl: 'The yolk sac should always be visible once the mean sac diameter reaches 8 mm or greater.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/yolk-sac',
          tags: ['ultrasound', 'obstetrics', 'first-trimester', 'pregnancy-failure'],
        },
      },
      {
        id: 'ob-early-006',
        front: {
          question: 'What are the other sonographic findings suspicious for (but not diagnostic of) failed pregnancy, beyond CRL and MSD criteria?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Bradycardia', clarifier: 'under 90 bpm' },
            { label: 'Enlarged yolk sac', clarifier: 'over 5 mm' },
            { label: 'Subchorionic hematoma', clarifier: 'surrounding more than 50% of gestational sac circumference' },
            { label: 'Small gestational sac relative to embryo', clarifier: 'MSD minus CRL under 5 mm' },
            { label: 'Irregular heartbeat', clarifier: '' },
            { label: 'Lagging embryo size', clarifier: '' },
            { label: 'Sliding gestational sac', clarifier: '' },
          ],
          findings: [
            'These findings increase the risk of spontaneous loss even in the presence of cardiac activity; they are not individually diagnostic but warrant close follow-up.',
          ],
          pearl: 'Subchorionic hematoma surrounding more than 50% of the gestational sac circumference is more predictive of pregnancy loss than hematoma volume alone, roughly doubling the risk of abortion.',
          tags: ['ultrasound', 'obstetrics', 'first-trimester', 'pregnancy-failure'],
        },
      },
      {
        id: 'ob-early-007',
        front: {
          question: 'When is gestational age assigned by appearance alone (without CRL), and what are the cutoffs?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Gestational sac only', value: '5.0 weeks.' },
          { label: 'Gestational sac + yolk sac, no embryo', value: '5.5 weeks.' },
          { label: 'Gestational sac + embryo under 3 mm + heartbeat', value: '6.0 weeks.' },
          ],
          findings: [
            'For embryos 3 mm or larger, crown-rump length is used with established reference tables; CRL reliably dates pregnancy up to 12 weeks, after which composite measurements (BPD, HC, AC, FL) are used.',
          ],
          pearl: 'For IVF patients, 2 weeks are added to the embryo transfer date to align with LMP-based dating, and CRL is accurate to about +/-0.5 weeks in the first trimester.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/yolk-sac',
          tags: ['ultrasound', 'obstetrics', 'first-trimester', 'dating'],
        },
      },
      {
        id: 'ob-early-008',
        front: {
          question: 'What are the two early sonographic signs of intrauterine pregnancy before the yolk sac is visible?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Intradecidual sign', clarifier: 'the early gestational sac covered by echogenic decidua, visible at ~4.5 weeks' },
            { label: 'Double decidual sac sign', clarifier: 'two concentric echogenic rings (decidua vera and decidua capsularis) around the gestational sac' },
          ],
          findings: [
            'Both signs confirm an intrauterine pregnancy before the yolk sac appears and help distinguish early IUP from a pseudogestational sac.',
          ],
          pearl: 'A pseudogestational sac, seen in ectopic pregnancy, is blood in the uterine cavity without decidual layers, unlike a true gestational sac surrounded by echogenic decidua.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/double-decidual-sac-sign',
          tags: ['ultrasound', 'obstetrics', 'first-trimester', 'ectopic'],
        },
      },
    ],
  },
  {
    id: 'ob-ectopic',
    label: 'Ectopic Pregnancy',
    cards: [
      {
        id: 'ob-ectopic-001',
        front: {
          question: 'What is the most common location for an ectopic pregnancy, and which location carries the highest risk of catastrophic hemorrhage?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common location', value: 'Ampulla of the fallopian tube (~70%).' },
          { label: 'Highest risk of catastrophic hemorrhage', value: 'Interstitial (cornual) ectopic.' },
          ],
          findings: [
            'Approximately 95% of ectopic pregnancies are tubal: ampulla 70%, isthmus 12%, fimbria 11%, and interstitial 2-3%. Interstitial ectopics are especially dangerous because they are surrounded by the highly vascular myometrium, grow larger before rupturing, and can cause massive hemorrhage from proximity to the uterine and ovarian vessels when they do rupture.',
          ],
          pearl: 'An interstitial ectopic shows absent myometrium lateral to the ectopic and the "interstitial line sign," an echogenic line from the endometrium to the center of the mass.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/ectopic-pregnancy',
          tags: ['ultrasound', 'obstetrics', 'ectopic', 'first-trimester'],
        },
      },
      {
        id: 'ob-ectopic-002',
        front: {
          question: 'What ultrasound finding is 100% diagnostic of ectopic pregnancy, and what is the positive predictive value of an adnexal ring without an IUP?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: '100% diagnostic finding', value: 'An extrauterine gestational sac containing a yolk sac or embryo, with or without a heartbeat.' },
          { label: 'PPV of an adnexal ring without an IUP', value: '~95% for ectopic pregnancy.' },
          ],
          findings: [
            'An inhomogeneous adnexal mass without an IUP carries ~75-85% PPV. Pelvic free fluid alone in a rule-out ectopic patient has ~70% PPV, increasing to 97% when combined with an adnexal mass.',
          ],
          pearl: 'A corpus luteum moves WITH the ovary, while an ectopic mass moves separately from it, which helps distinguish the two.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/tubal-ectopic-pregnancy',
          tags: ['ultrasound', 'obstetrics', 'ectopic', 'first-trimester'],
        },
      },
      {
        id: 'ob-ectopic-003',
        front: {
          question: 'How does β-hCG pattern differentiate intrauterine pregnancy, ectopic pregnancy, and spontaneous abortion?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Intrauterine pregnancy', 'Ectopic pregnancy', 'Spontaneous abortion'],
          rows: [
            { label: 'beta-hCG pattern', values: ['Exponential rise, doubling about every 48 hours', 'Plateaus or rises abnormally slowly', 'Falls'] },
          ],
          },
          findings: [
            'Serial beta-hCG measurement is a key adjunct in the rule-out ectopic workup. At beta-hCG ~1500-2000 mIU/mL, a gestational sac should be visible on TVUS; at ~5000, a yolk sac should be visible.',
          ],
          pearl: 'No IUP seen on ultrasound combined with beta-hCG over 2000 should prompt suspicion for ectopic pregnancy.',
          tags: ['ultrasound', 'obstetrics', 'ectopic', 'first-trimester'],
        },
      },
      {
        id: 'ob-ectopic-004',
        front: {
          question: 'What is a heterotopic pregnancy, who is at increased risk, and what management principle follows?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Heterotopic pregnancy', value: 'Simultaneous intrauterine pregnancy plus ectopic pregnancy.' },
          { label: 'Increased risk group', value: 'Patients undergoing assisted reproductive techniques (ART).' },
          { label: 'Management principle', value: 'The adnexa must be carefully evaluated even when an IUP is confirmed.' },
          ],
          findings: [
            'Heterotopic pregnancy is rare in the general population (~1:30,000 spontaneous) but occurs in about 1% of ART pregnancies due to multiple embryo transfer.',
          ],
          pearl: 'The presence of a confirmed IUP does not exclude a simultaneous ectopic, especially in ART patients.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/heterotopic-pregnancy',
          tags: ['ultrasound', 'obstetrics', 'ectopic', 'first-trimester'],
        },
      },
      {
        id: 'ob-ectopic-005',
        front: {
          question: 'A patient with a positive pregnancy test has no IUP on TVUS but the adnexa appear normal. What is the correct management?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Pregnancy of unknown location (PUL).' },
          { label: 'Management', value: 'Serial beta-hCG every 48 hours and repeat TVUS in 48-72 hours, if the patient is hemodynamically stable.' },
          ],
          findings: [
            'This presentation could represent a very early IUP too small to see, an ectopic pregnancy, or a complete miscarriage.',
          ],
          pearl: 'An unstable patient instead requires emergent surgical exploration rather than serial monitoring.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pregnancy-of-unknown-location',
          tags: ['ultrasound', 'obstetrics', 'ectopic', 'first-trimester'],
        },
      },
      {
        id: 'ob-ectopic-006',
        front: {
          question: 'What is a Caesarean section scar implantation, and why is it clinically significant?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Cesarean section scar implantation', value: 'The embryo implants at the C-section scar in the anterior lower uterine segment.' },
          { label: 'Clinical significance', value: 'High risk for placenta accreta spectrum and uterine rupture.' },
          ],
          findings: [
            'This condition is not technically an ectopic since it remains intracavitary, but it is life-threatening: the deficient endometrium at the scar allows trophoblastic invasion of the myometrium. On ultrasound, a gestational sac is seen in the anterior lower uterine segment at the prior scar site.',
          ],
          pearl: 'This should be treated with the same urgency as an ectopic pregnancy given the risk of catastrophic hemorrhage.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cesarean-scar-ectopic-pregnancy',
          tags: ['ultrasound', 'obstetrics', 'ectopic', 'first-trimester'],
        },
      },
    ],
  },
  {
    id: 'ob-gtt',
    label: 'Gestational Trophoblastic Disease',
    cards: [
      {
        id: 'ob-gtt-001',
        front: {
          question: 'What is the classic clinical presentation and ultrasound appearance of a complete hydatidiform mole?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Clinical presentation', value: 'Hyperemesis, markedly elevated beta-hCG, painless vaginal bleeding, enlarged uterus.' },
          { label: 'Ultrasound appearance', value: 'A heterogeneous, multicystic "bunch of grapes" uterine mass in the second trimester; a "snowstorm" appearance in the first trimester.' },
          ],
          findings: [
            'A complete mole results from fertilization of an enucleate egg, producing a diploid karyotype (46,XX most commonly) with no fetal parts present. By the second trimester, individual vesicles enlarge to produce the classic bunch-of-grapes appearance.',
          ],
          pearl: 'Complete mole is associated with bilateral theca-lutein cysts, and treatment is suction curettage with 6-month beta-hCG surveillance.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hydatidiform-mole',
          tags: ['ultrasound', 'obstetrics', 'gestational-trophoblastic', 'first-trimester'],
        },
      },
      {
        id: 'ob-gtt-002',
        front: {
          question: 'How does a partial (incomplete) hydatidiform mole differ from a complete mole in terms of karyotype, fetal parts, and malignant potential?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Karyotype', value: 'Triploid, most commonly 69,XXY.' },
          { label: 'Fetal parts', value: 'Present, but severely anomalous and non-viable.' },
          { label: 'Malignant potential', value: 'Lower risk of progression to choriocarcinoma than a complete mole.' },
          ],
          findings: [
            'Partial mole results from fertilization of a normal ovum by two sperm (dispermy). The placenta is enlarged with diffuse anechoic lesions.',
          ],
          pearl: 'Both complete and partial moles may be associated with theca-lutein cysts.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/partial-hydatidiform-mole',
          tags: ['ultrasound', 'obstetrics', 'gestational-trophoblastic', 'first-trimester'],
        },
      },
      {
        id: 'ob-gtt-003',
        front: {
          question: 'What are theca-lutein cysts, and with what conditions are they associated?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Theca-lutein cysts', value: 'Bilateral multilocular ovarian cysts with a spoke-wheel appearance, arising from overstimulation by beta-hCG.' },
          { label: 'Associated conditions', value: [
              'Complete molar pregnancy',
              'Multifetal pregnancy',
              'Ovarian hyperstimulation syndrome (OHSS)',
            ] },
          ],
          findings: [
            'These cysts develop in response to markedly elevated beta-hCG, causing ovarian enlargement with multiple 2-3 cm cysts in a spoke-wheel pattern. They are bilateral and typically resolve after the source of elevated beta-hCG is treated.',
          ],
          pearl: 'The classic triad is gestational trophoblastic disease, theca-lutein cysts, and markedly elevated beta-hCG.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/theca-lutein-cysts',
          tags: ['ultrasound', 'obstetrics', 'gestational-trophoblastic', 'ovary'],
        },
      },
      {
        id: 'ob-gtt-004',
        front: {
          question: 'What is choriocarcinoma, how does it spread, and what is the treatment?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Choriocarcinoma', value: 'A highly malignant trophoblastic tumor consisting only of trophoblasts with no villous structure, which can arise after a molar pregnancy, normal pregnancy, ectopic, or spontaneous abortion.' },
          { label: 'How it spreads', value: 'Hematogenously, most commonly to the lungs (also brain, liver, kidneys).' },
          { label: 'Treatment', value: 'Methotrexate.' },
          ],
          findings: [
            'It is highly vascular and bleeds readily. The classic scenario is a rising beta-hCG 8-10 weeks after molar evacuation.',
          ],
          pearl: 'Unlike most other trophoblastic tumors, choriocarcinoma is highly chemosensitive.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/choriocarcinoma-of-the-uterus',
          tags: ['ultrasound', 'obstetrics', 'gestational-trophoblastic', 'malignancy'],
        },
      },
    ],
  },
  {
    id: 'ob-second-third',
    label: 'Second & Third Trimester Measurements',
    cards: [
      {
        id: 'ob-second-001',
        front: {
          question: 'At what level is the biparietal diameter (BPD) measured, and what is the key technical distinction from head circumference (HC)?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'BPD level', value: 'At the level of the thalami and cavum septum pellucidum, measured outer-to-inner edge of skull.' },
          { label: 'Key technical distinction from HC', value: 'HC is measured at the same plane but along the outer perimeter of the ossified skull, not including skin, and is less affected by skull shape than BPD.' },
          ],
          findings: [
            'Brachycephaly causes a falsely large BPD, while dolichocephaly causes a falsely small BPD. The corrected BPD incorporates the occipital-frontal diameter.',
          ],
          pearl: 'Composite gestational age should always be used in the second and third trimesters rather than any single measurement.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/biparietal-diameter',
          tags: ['ultrasound', 'obstetrics', 'biometry', 'second-trimester'],
        },
      },
      {
        id: 'ob-second-002',
        front: {
          question: 'At what anatomical level is abdominal circumference (AC) measured, and what structures must be visible in that plane?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Anatomical level', value: 'The junction of the umbilical vein and left portal vein (the "hockey-stick" portal confluence).' },
          { label: 'Structures that must be visible', value: 'The fetal stomach, in addition to the portal-umbilical venous confluence.' },
          ],
          findings: [
            'AC is measured as outer skin-to-skin in the transverse plane at this level. It is the most sensitive biometric parameter for detecting intrauterine growth restriction, since liver glycogen stores are the first to be depleted under nutritional stress.',
          ],
          pearl: 'Visualization of the stomach bubble is required to confirm the correct measurement plane.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/abdominal-circumference',
          tags: ['ultrasound', 'obstetrics', 'biometry', 'second-trimester'],
        },
      },
      {
        id: 'ob-second-003',
        front: {
          question: 'What is the nuchal fold, how is it measured, and what threshold is considered a major marker for trisomy 21?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Nuchal fold', value: 'Posterior soft tissue thickness measured at the level of the posterior fossa in the axial plane.' },
          { label: 'When measured', value: '16-20 weeks.' },
          { label: 'Threshold for major trisomy 21 marker', value: '6 mm or greater.' },
          ],
          findings: [
            'The nuchal fold is distinct from nuchal translucency (first trimester). Normal is under 5 mm, and borderline is 5-5.9 mm. A 6 mm or greater measurement is the single most sensitive and specific second-trimester ultrasound marker for Down syndrome.',
          ],
          pearl: 'A very thick nuchal fold may instead represent a cystic hygroma, which is associated with Turner syndrome.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/nuchal-fold',
          tags: ['ultrasound', 'obstetrics', 'aneuploidy', 'second-trimester'],
        },
      },
      {
        id: 'ob-second-004',
        front: {
          question: 'What is the nuchal translucency, when is it measured, and what threshold independently warrants further diagnostic workup?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Nuchal translucency', value: 'A fluid-filled space at the posterior fetal neck.' },
          { label: 'When measured', value: '11-14 weeks (CRL 45-85 mm).' },
          { label: 'Threshold warranting further workup', value: '3 mm or greater, conferring a 6-fold increased risk of aneuploidy regardless of gestational age correction.' },
          ],
          findings: [
            'NT must be measured with the neck in neutral position, amnion visible, high-contrast nuchal setting, and the fetal head filling most of the screen, measured inner-to-inner at the widest point. With a 5% false positive rate, NT alone detects about two-thirds of trisomy 21 cases, and it is combined with maternal serum free beta-hCG and PAPP-A for risk calculation.',
          ],
          pearl: 'An abnormally thick NT in a euploid fetus may indicate congenital heart disease.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/nuchal-translucency',
          tags: ['ultrasound', 'obstetrics', 'aneuploidy', 'first-trimester'],
        },
      },
      {
        id: 'ob-second-005',
        front: {
          question: 'How accurate is ultrasound dating at different gestational ages, and what is the most accurate measurement in each trimester?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'First trimester', value: 'Crown-rump length (CRL), accurate to +/-0.5 weeks; the most accurate dating tool overall.' },
          { label: 'Second trimester (12-18 weeks)', value: 'Composite of BPD, HC, AC, and FL, accurate to +/-1.2 weeks.' },
          { label: 'Third trimester (36-42 weeks)', value: 'Composite measurement, accurate to +/-3.1 weeks.' },
          ],
          findings: [
            'Ultrasound dating accuracy decreases with advancing gestational age due to increasing biological variation in fetal size. After 12 weeks, a composite GA using multiple measurements is used.',
          ],
          pearl: 'Once reliable early dating has been established, it should not be changed based on later measurements, since the biologic variability of later measurements is too high.',
          tags: ['ultrasound', 'obstetrics', 'biometry', 'dating'],
        },
      },
    ],
  },
  {
    id: 'ob-cervix',
    label: 'Cervix, Cord & Amniotic Fluid',
    cards: [
      {
        id: 'ob-cervix-001',
        front: {
          question: 'What cervical length is considered abnormal and a risk factor for preterm delivery, and what mnemonic describes the progression of cervical funneling?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Abnormal cervical length', value: 'Under 3 cm (some use under 2.5 cm).' },
          { label: 'Funneling mnemonic', value: '"Trust Your Vaginal Ultrasound": T, Y, V, U shapes, representing normal through progressive funneling.' },
          ],
          findings: [
            'Transvaginal ultrasound is the gold standard for cervical length measurement, performed in the sagittal plane with an empty bladder, since a full bladder or uterine contractions can cause false elongation.',
          ],
          pearl: 'Prior to viability (under 24 weeks), cerclage may be offered; after 24 weeks, conservative management is preferred.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cervical-length',
          tags: ['ultrasound', 'obstetrics', 'cervix', 'second-trimester'],
        },
      },
      {
        id: 'ob-cervix-002',
        front: {
          question: 'What is the normal umbilical cord composition, and what is the significance of a single umbilical artery?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Normal cord composition', value: 'Two umbilical arteries plus one umbilical vein (three vessels).' },
          { label: 'Significance of a single umbilical artery', value: 'A 2-vessel cord is associated with increased fetal anomalies, growth restriction, and trisomies 13 and 18.' },
          ],
          findings: [
            'The umbilical arteries carry deoxygenated blood from the fetus to the placenta, and the umbilical vein carries oxygenated blood to the fetus. A single umbilical artery, usually an absent left artery, occurs in about 1% of pregnancies.',
          ],
          pearl: 'Though it may be an isolated normal variant, a single umbilical artery should always prompt a thorough fetal anatomy survey.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/single-umbilical-artery',
          tags: ['ultrasound', 'obstetrics', 'umbilical-cord', 'second-trimester'],
        },
      },
      {
        id: 'ob-cervix-003',
        front: {
          question: 'What is vasa previa, what are its two types, and why is it clinically dangerous?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Vasa previa', value: 'Fetal vessels traversing the internal cervical os.' },
          { label: 'Type 1', value: 'Velamentous cord insertion to the main placenta.' },
          { label: 'Type 2', value: 'Vessels connecting a succenturiate lobe or bilobed placenta.' },
          { label: 'Why dangerous', value: 'The unprotected vessels can rupture during membrane rupture or delivery, causing fetal exsanguination.' },
          ],
          findings: [
            'These fetal vessels are not covered by Wharton\'s jelly. Color Doppler at the internal os is used to identify them, and prenatal diagnosis allows for a planned C-section before labor onset.',
          ],
          pearl: 'Vasa previa is associated with velamentous cord insertion and accessory placental lobes.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/vasa-praevia',
          tags: ['ultrasound', 'obstetrics', 'umbilical-cord', 'placenta'],
        },
      },
      {
        id: 'ob-cervix-004',
        front: {
          question: 'What are the definitions of oligohydramnios and polyhydramnios by amniotic fluid index (AFI)?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Oligohydramnios', value: 'AFI 5 cm or less (or deepest vertical pocket under 2 cm).' },
          { label: 'Polyhydramnios', value: 'AFI 20 cm or greater (or single vertical pocket over 8 cm).' },
          { label: 'Normal AFI', value: '5-20 cm.' },
          ],
          findings: [
            'AFI is calculated by summing the deepest vertical pocket in each of four uterine quadrants, used between 16-42 weeks. Amniotic fluid is produced by fetal urine (after 16 weeks) and absorbed by fetal swallowing.',
          ],
          pearl: 'Oligohydramnios points toward renal pathology or IUGR (kidneys not making enough urine), while polyhydramnios points toward impaired swallowing or maternal diabetes.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/amniotic-fluid-index',
          tags: ['ultrasound', 'obstetrics', 'amniotic-fluid', 'second-trimester'],
        },
      },
      {
        id: 'ob-cervix-005',
        front: {
          question: 'What are the key causes of oligohydramnios and polyhydramnios?',
          hint: 'Think production vs. reabsorption',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Causes of oligohydramnios', value: [
              'IUGR',
              'Bilateral renal agenesis',
              'Obstructive uropathy (posterior urethral valves)',
              'ARPKD',
              'Bilateral multicystic dysplastic kidney',
            ] },
          { label: 'Causes of polyhydramnios', value: [
              'GI obstruction (esophageal / duodenal atresia)',
              'Congenital diaphragmatic hernia',
              'CNS anomalies impairing swallowing',
              'Maternal diabetes',
              'Anencephaly',
              'Twin-twin transfusion (recipient twin)',
              'Chorioangioma',
            ] },
          ],
          findings: [
            'Amniotic fluid balance depends on fetal urine production and swallowing. Oligohydramnios results from decreased urine production or post-renal obstruction, while polyhydramnios results from impaired swallowing or overproduction. More than half of polyhydramnios cases are idiopathic with a normal fetus.',
          ],
          pearl: 'Proximal GI lesions, above the duodenum, tend to cause polyhydramnios, while distal lesions tend to leave fluid volume normal.',
          tags: ['ultrasound', 'obstetrics', 'amniotic-fluid', 'second-trimester'],
        },
      },
      {
        id: 'ob-cervix-006',
        front: {
          question: 'What is velamentous cord insertion and what complication is it associated with?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Velamentous cord insertion', value: 'The cord inserts into the fetal membranes outside the placental margin, so the vessels travel unprotected through the membranes to the placenta.' },
          { label: 'Associated complications', value: [
              'Vasa previa',
              'IUGR',
              'Fetal growth discordance in twins',
            ] },
          ],
          findings: [
            'The umbilical vessels lose Wharton\'s jelly protection as they traverse the free membranes before reaching the placenta, creating vulnerability to vessel compression and rupture.',
          ],
          pearl: 'Marginal cord insertion ("battledore placenta," within 2 cm of the placental edge) is a milder variant; both are more common in twin pregnancies.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/velamentous-cord-insertion',
          tags: ['ultrasound', 'obstetrics', 'umbilical-cord', 'placenta'],
        },
      },
    ],
  },
  {
    id: 'ob-placenta',
    label: 'Placenta',
    cards: [
      {
        id: 'ob-placenta-001',
        front: {
          question: 'What is the difference between a low-lying placenta and placenta previa, and what is the normal distance from the internal os?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Normal', value: 'Placenta more than 2 cm from the internal os.' },
          { label: 'Low-lying placenta', value: '2 cm or less from the os, without covering it.' },
          { label: 'Placenta previa', value: 'Covers the internal cervical os.' },
          ],
          findings: [
            'Placental position must be assessed in all pregnancies, with transvaginal ultrasound used when transabdominal imaging is uncertain. Most low-lying placentas migrate away from the os as the lower uterine segment develops in the second and third trimesters. Classic presentation of previa is painless vaginal bleeding.',
          ],
          pearl: 'An overfilled bladder or a uterine contraction compressing the lower segment is a common pitfall causing over-diagnosis of previa.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/placenta-praevia',
          tags: ['ultrasound', 'obstetrics', 'placenta', 'second-trimester'],
        },
      },
      {
        id: 'ob-placenta-002',
        front: {
          question: 'What are the three degrees of placenta accreta spectrum, and what are the characteristic ultrasound findings?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Accreta', 'Increta', 'Percreta'],
          rows: [
            { label: 'Degree of invasion', values: ['Villi attach to the myometrium', 'Villi invade into the myometrium', 'Villi penetrate through the serosa, +/- adjacent organs'] },
          ],
          },
          findings: [
            'Ultrasound findings across the spectrum include placental lacunae ("moth-eaten" or "Swiss cheese" appearance), thinning or absence of the retroplacental myometrium (under 1 mm), turbulent Doppler flow, and bladder wall irregularity in percreta. Placenta accreta spectrum results from deficient decidua basalis, usually from prior uterine scarring (C-section, D&C, endometritis).',
          ],
          pearl: 'Prior C-section combined with an anterior placenta previa is the highest-risk combination; MRI may be used for surgical planning when ultrasound is equivocal.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/placenta-accreta',
          tags: ['ultrasound', 'MRI', 'obstetrics', 'placenta'],
        },
      },
      {
        id: 'ob-placenta-003',
        front: {
          question: 'What are the characteristic ultrasound findings of placental abruption, and why can a negative ultrasound not exclude the diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Ultrasound findings', value: 'A retroplacental, subchorionic, or preplacental hematoma, which may be isoechoic (acute), heterogeneous, or hypoechoic (chronic).' },
          { label: 'Why a negative ultrasound cannot exclude the diagnosis', value: 'Acute abruption can appear entirely normal, since fresh blood is isoechoic to the placenta.' },
          ],
          findings: [
            'Placental abruption is premature placental separation, classically presenting with painful vaginal bleeding. Real-time scanning or cine loops may help detect subtle findings. Risk factors include hypertension, cocaine use, trauma, and rapid uterine decompression.',
          ],
          pearl: 'Abruption disrupts the retroplacental complex, while a fibroid or contraction instead displaces it, which helps distinguish the two.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/placental-abruption',
          tags: ['ultrasound', 'obstetrics', 'placenta', 'hemorrhage'],
        },
      },
      {
        id: 'ob-placenta-004',
        front: {
          question: 'What is a succenturiate placental lobe, and what complications is it associated with?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Succenturiate placental lobe', value: 'An island of placental tissue separated from the main placenta, connected by blood vessels.' },
          { label: 'Associated complications', value: [
              'Velamentous cord insertion',
              'Type 2 vasa previa',
              'Postpartum hemorrhage from retained placental tissue',
            ] },
          ],
          findings: [
            'The bridging vessels connecting the accessory lobe to the main placenta run through the membranes and can overlie the internal cervical os, creating risk of fetal hemorrhage if ruptured. A retained succenturiate lobe postpartum can cause hemorrhage and endometritis.',
          ],
          pearl: 'Bridging vessels should always be sought with color Doppler when a succenturiate lobe is identified.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/succenturiate-lobe',
          tags: ['ultrasound', 'obstetrics', 'placenta', 'vasa-previa'],
        },
      },
      {
        id: 'ob-placenta-005',
        front: {
          question: 'What is a placental chorioangioma, and when does it become clinically significant?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Placental chorioangioma', value: 'A hamartoma of the placenta, the most common benign placental tumor.' },
          { label: 'When clinically significant', value: 'When over 4 cm, or multiple (chorioangiomatosis): can cause hydrops, IUGR, hemolytic anemia, polyhydramnios, or thrombocytopenia.' },
          ],
          findings: [
            'Chorioangioma appears as a well-circumscribed hypoechoic mass near the cord insertion, with internal vascular flow pulsating at the fetal heart rate since it is perfused by fetal circulation; this flow pattern distinguishes it from a placental hematoma, which has no flow.',
          ],
          pearl: 'Large lesions act as arteriovenous shunts, causing high-output cardiac failure and fetal hydrops, while small lesions are clinically insignificant.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/placental-chorioangioma',
          tags: ['ultrasound', 'obstetrics', 'placenta', 'tumor'],
        },
      },
      {
        id: 'ob-placenta-006',
        front: {
          question: 'What are the variant placental morphologies and their associated risks?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Bilobed placenta', clarifier: 'two near-equal lobes; vasa previa risk and retained products of conception' },
            { label: 'Succenturiate lobe', clarifier: 'accessory lobe; type 2 vasa previa and retained products of conception' },
            { label: 'Circumvallate placenta', clarifier: 'rolled placental edges with a smaller chorionic plate; placental abruption and IUGR risk' },
          ],
          findings: [
            'Circumvallate placenta shows a ring-shaped membrane attachment at the placental margin, with the chorionic plate smaller than the basal plate and rolled-up edges; it is associated with abruption, preterm labor, and IUGR.',
          ],
          pearl: 'All variant morphologies increase the risk of postpartum hemorrhage from retained tissue and warrant color Doppler evaluation for vasa previa.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/circumvallate-placenta',
          tags: ['ultrasound', 'obstetrics', 'placenta', 'variant'],
        },
      },
    ],
  },
  {
    id: 'ob-twins',
    label: 'Multiple Gestations & Twin Complications',
    cards: [
      {
        id: 'ob-twins-001',
        front: {
          question: 'How does the timing of monozygotic twin splitting determine chorionicity and amnionicity?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: '0-4 days', clarifier: 'dichorionic/diamniotic (33%)' },
            { label: '4-8 days', clarifier: 'monochorionic/diamniotic (66%)' },
            { label: '>8 days', clarifier: 'monochorionic/monoamniotic (1%)' },
            { label: '>13 days', clarifier: 'conjoined twins' },
          ],
          findings: [
            'Dizygotic twins are always dichorionic/diamniotic. Monozygotic twins can be any type depending on when the blastocyst splits: early splitting before the chorion forms yields separate placentas, splitting after the chorion but before the amnion forms yields a shared placenta with separate sacs, and splitting after both form yields a single sac.',
          ],
          pearl: 'Earlier splitting is safer (more separate structures); later splitting carries more shared structures and more complications, with conjoined twins always being monochorionic/monoamniotic.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/twin-pregnancy-1',
          tags: ['ultrasound', 'obstetrics', 'twins', 'placentation'],
        },
      },
      {
        id: 'ob-twins-002',
        front: {
          question: 'What are the ultrasound signs that distinguish dichorionic/diamniotic (Di/Di) from monochorionic/diamniotic (Mono/Di) twins?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Dichorionic/diamniotic (Di/Di)', 'Monochorionic/diamniotic (Mono/Di)'],
          rows: [
            { label: 'Sign', values: ['Twin peak (lambda) sign: triangular placental tissue infolding at the membrane-placenta interface', 'T-sign: thin membrane meets placenta at a 90-degree T-shape'] },
            { label: 'Inter-twin membrane', values: ['Thick (4 layers)', 'Thin (2 layers)'] },
            { label: 'Placenta', values: ['Two placentas', 'Single placenta'] },
          ],
          },
          findings: [
            'The twin peak (lambda) sign is most useful when two placentas cannot be clearly separated, representing a wedge of placental tissue growing into the inter-twin membrane. The T-sign reflects the lack of this placental ingrowth, with just two amnion layers meeting.',
          ],
          pearl: 'Different fetal sexes always indicate dizygotic, and therefore Di/Di, twins; chorionicity assessment is most reliable in the first trimester.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/twin-peak-sign',
          tags: ['ultrasound', 'obstetrics', 'twins', 'placentation'],
        },
      },
      {
        id: 'ob-twins-003',
        front: {
          question: 'What are the three criteria to diagnose twin-twin transfusion syndrome (TTTS) on ultrasound?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Monochorionic placentation', clarifier: '' },
            { label: 'Discordant fetal sizes', clarifier: '25% or greater weight difference' },
            { label: 'Discordant amniotic fluid', clarifier: 'oligohydramnios in the donor, polyhydramnios in the recipient' },
          ],
          findings: [
            'TTTS results from unbalanced vascular communications in a shared monochorionic placenta. The donor twin is small with oligohydramnios (the "stuck twin," with amnion wrapped like shrink-wrap), while the recipient is large with polyhydramnios and at risk for hydrops from volume overload.',
          ],
          pearl: 'Treatment options include laser ablation of placental vascular communications, therapeutic amniocentesis, or selective fetal cord coagulation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/twin-to-twin-transfusion-syndrome',
          tags: ['ultrasound', 'obstetrics', 'twins', 'complication'],
        },
      },
      {
        id: 'ob-twins-004',
        front: {
          question: 'What is twin reversed arterial perfusion (TRAP) sequence, and what is the classic Doppler finding?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Mechanism', value: 'An arterial-arterial communication causes reversed flow in the acardiac twin\'s umbilical artery, so blood flows into the acardiac twin rather than out of it.' },
          { label: 'Classic Doppler finding', value: 'The umbilical arteries show flow toward the acardiac twin, while the umbilical vein shows flow away from the acardiac twin.' },
          ],
          findings: [
            'In TRAP (acardiac twinning), the pump twin\'s heart perfuses both itself and the acardiac twin via this reverse arterial connection; the acardiac twin has rudimentary or absent cardiac and upper body development. Treatment is coagulation of the acardiac twin\'s cord.',
          ],
          pearl: 'TRAP only occurs in monochorionic twins, and if the acardiac twin exceeds about 70% of the pump twin\'s weight, the pump twin is at increased risk.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/twin-reversed-arterial-perfusion-sequence',
          tags: ['ultrasound', 'obstetrics', 'twins', 'complication'],
        },
      },
      {
        id: 'ob-twins-005',
        front: {
          question: 'When one monochorionic twin dies in utero, what complication can occur in the surviving twin, and why does prognosis differ from dichorionic twin demise?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Monochorionic co-twin demise', 'Dichorionic co-twin demise'],
          rows: [
            { label: 'Complication risk', values: ['Twin embolization syndrome: necrotic emboli from the dead fetus cause CNS, GI, and renal infarcts in the survivor', 'No vascular communication, so no embolization risk'] },
            { label: 'Prognosis for survivor', values: ['Very poor', 'Generally good'] },
          ],
          },
          findings: [
            'In monochorionic twins, shared vascular connections allow passage of thrombogenic material from the dead fetus to the living twin, causing multi-organ infarction. In dichorionic twins, the placentas are separate, so the surviving twin is not at risk for embolization.',
          ],
          pearl: 'This distinction is critical for counseling after a single intrauterine fetal demise.',
          tags: ['ultrasound', 'obstetrics', 'twins', 'complication'],
        },
      },
    ],
  },
  {
    id: 'ob-iugr',
    label: 'Fetal Growth & Doppler',
    cards: [
      {
        id: 'ob-iugr-001',
        front: {
          question: 'What is the difference between symmetric and asymmetric IUGR, and what causes each type?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Asymmetric IUGR (more common)', 'Symmetric IUGR'],
          rows: [
            { label: 'Pattern', values: ['Head normal, abdomen small ("head-sparing")', 'Both head and body small'] },
            { label: 'Causes', values: ['Maternal hypertension, severe malnutrition, Ehlers-Danlos (extrinsic)', 'TORCH infection, fetal alcohol syndrome, chromosomal abnormalities (intrinsic)'] },
            { label: 'Timing', values: ['3rd trimester', 'Throughout pregnancy'] },
          ],
          },
          findings: [
            'Asymmetric IUGR results from uteroplacental insufficiency causing redistribution of blood flow to protect the brain at the expense of the liver, hence the small AC. Symmetric IUGR reflects global growth suppression from early insults affecting the fetus intrinsically.',
          ],
          pearl: 'Symmetric IUGR carries a worse prognosis, since the brain does not develop normally; EFW below the 10th percentile defines IUGR, and below the 3rd percentile is severe.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/intrauterine-growth-restriction',
          tags: ['ultrasound', 'obstetrics', 'IUGR', 'Doppler'],
        },
      },
      {
        id: 'ob-iugr-002',
        front: {
          question: 'What do absent or reversed diastolic flow in the umbilical artery indicate, and what is the normal S/D ratio at 34 weeks?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Significance of absent or reversed diastolic flow', value: 'Severe uteroplacental insufficiency with a very poor prognosis; reversed flow specifically means imminent fetal death.' },
          { label: 'Normal S/D ratio at 34 weeks', value: '3 or less.' },
          ],
          findings: [
            'Umbilical artery resistance normally decreases as gestation advances, so the S/D ratio should progressively fall with gestation; an elevated S/D ratio indicates increased downstream resistance. An S/D ratio over 4 at any gestational age is suggestive of IUGR.',
          ],
          pearl: 'Reversed end-diastolic flow combined with oligohydramnios (AFI under 5) portends an extremely poor outcome.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/umbilical-arterial-doppler-assessment',
          tags: ['ultrasound', 'obstetrics', 'Doppler', 'IUGR'],
        },
      },
      {
        id: 'ob-iugr-003',
        front: {
          question: 'What are the five components of the biophysical profile (BPP), and what score is considered normal?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Amniotic fluid', clarifier: 'AFI, one pocket over 2 cm (chronic hypoxia marker)' },
            { label: 'Fetal movement', clarifier: '3 or more discrete movements' },
            { label: 'Fetal tone', clarifier: 'one extension-flexion episode' },
            { label: 'Fetal breathing', clarifier: 'one episode lasting 30 seconds or more' },
            { label: 'Non-stress test', clarifier: '2 or more heart rate accelerations of 15 bpm or more, each lasting 30 seconds or more' },
          ],
          findings: [
            'The BPP assesses both acute markers (movement, tone, breathing, NST) and a chronic marker (amniotic fluid) of fetal hypoxia, since oligohydramnios develops over days while the acute markers reflect acute CNS suppression from hypoxia.',
          ],
          pearl: 'Each component is worth 2 points for a maximum of 10; a score of 8-10 is normal, 6 may warrant delivery or further evaluation, and 4 or less is associated with perinatal mortality. Observe for 30 minutes before calling a component abnormal.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/biophysical-profile',
          tags: ['ultrasound', 'obstetrics', 'Doppler', 'IUGR'],
        },
      },
      {
        id: 'ob-iugr-004',
        front: {
          question: 'What fetal condition is the most common cause of oligohydramnios in the third trimester, and how does macrosomia develop?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common cause of 3rd trimester oligohydramnios', value: 'Fetal growth restriction from placental insufficiency.' },
          { label: 'How macrosomia develops', value: 'Fetal hyperglycemia from maternal diabetes (gestational more than type 2) causes fetal hyperinsulinemia and increased adipose deposition.' },
          ],
          findings: [
            'Placental insufficiency leads to decreased renal perfusion, reduced fetal urine output, and oligohydramnios. Macrosomia risks include shoulder dystocia, brachial plexus injury (Erb\'s palsy, C5-C6), and neonatal hypoglycemia.',
          ],
          pearl: 'Type 1 diabetics can paradoxically have small babies, developing IUGR from microvascular placental disease rather than macrosomia.',
          tags: ['ultrasound', 'obstetrics', 'IUGR', 'macrosomia'],
        },
      },
    ],
  },
  {
    id: 'ob-hydrops',
    label: 'Fetal Hydrops & Retained Products',
    cards: [
      {
        id: 'ob-hydrops-001',
        front: {
          question: 'What is the definition of fetal hydrops, and how is immune distinguished from non-immune hydrops?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Hydrops definition', value: '2 or more of: ascites, pleural effusion, pericardial effusion, skin thickening (edema), polyhydramnios, placental enlargement.' },
          { label: 'Immune hydrops', value: 'Caused by Rh sensitization (most commonly anti-D), leading to fetal hemolytic anemia.' },
          { label: 'Non-immune hydrops', value: 'A diverse set of causes, generally with a poor prognosis.' },
          ],
          findings: [
            'Immune hydrops results from maternal antibodies crossing the placenta and destroying fetal red blood cells, causing anemia, high-output heart failure, and fluid overload. Non-immune causes include cardiac arrhythmias, arteriovenous shunts (vein of Galen, sacrococcygeal teratoma, TTTS), Parvovirus B19 (aplastic anemia), TORCH infections, Turner syndrome, and alpha-thalassemia.',
          ],
          pearl: 'Parvovirus B19 causes non-immune hydrops via aplastic anemia and is detected through an elevated MCA Doppler velocity.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hydrops-fetalis',
          tags: ['ultrasound', 'obstetrics', 'hydrops', 'second-trimester'],
        },
      },
      {
        id: 'ob-hydrops-002',
        front: {
          question: 'What is the most reliable sonographic finding for diagnosing fetal anemia (including in Parvovirus B19 infection), and what is the threshold for treatment?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most reliable sonographic finding', value: 'Middle cerebral artery (MCA) peak systolic velocity (PSV) greater than 1.5 MoM (multiples of the median) indicates severe fetal anemia.' },
          { label: 'Treatment threshold', value: 'MCA PSV over 1.5 MoM warrants intrauterine blood transfusion.' },
          ],
          findings: [
            'Fetal anemia causes high-output circulation with increased MCA flow velocity due to decreased blood viscosity. Parvovirus B19 infects erythroid precursors, causing aplastic crisis and hydrops.',
          ],
          pearl: 'This Doppler method has largely replaced amniocentesis for fetal anemia assessment.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/fetal-middle-cerebral-arterial-peak-systolic-velocity',
          tags: ['ultrasound', 'obstetrics', 'hydrops', 'Doppler'],
        },
      },
      {
        id: 'ob-hydrops-003',
        front: {
          question: 'What is retained products of conception (RPOC), and how is it distinguished from an endometrial blood clot on ultrasound?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Retained products of conception (RPOC)', value: 'An echogenic endometrial mass, with or without vascularity, after delivery, miscarriage, or termination.' },
          { label: 'Distinguishing from a blood clot', value: 'Internal Doppler flow within the mass is highly suggestive of RPOC (high specificity); a linear echogenic endometrium without flow has a high negative predictive value for RPOC, though RPOC itself may also lack flow.' },
          ],
          findings: [
            'RPOC is placental or fetal tissue remaining in the uterus, presenting clinically as persistent vaginal bleeding. An endometrial thickness over 10 mm with internal echogenicity after delivery is suggestive.',
          ],
          pearl: 'A blood clot can mimic RPOC in appearance, so vascularity on color Doppler is the most useful discriminator.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/retained-products-of-conception',
          tags: ['ultrasound', 'obstetrics', 'RPOC', 'postpartum'],
        },
      },
    ],
  },
  {
    id: 'ob-brain',
    label: 'Fetal Brain & Neural Tube',
    cards: [
      {
        id: 'ob-brain-001',
        front: {
          question: 'What is the normal upper limit for fetal lateral ventricle width (atrial diameter), and what are the degrees of ventriculomegaly?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Normal upper limit', value: 'Under 10 mm at the atrium, throughout gestation.' },
          { label: 'Mild ventriculomegaly', value: '10-12 mm.' },
          { label: 'Moderate ventriculomegaly', value: '12-15 mm.' },
          { label: 'Marked/severe ventriculomegaly', value: 'Over 15 mm.' },
          ],
          findings: [
            'The lateral ventricle is measured at the atrium, the confluence of the body, occipital horn, and temporal horn, the widest and most reproducible location. The "dangling choroid sign" (drooping of the choroid from the ventricle wall by over 3 mm) is another sign of an enlarged ventricle.',
          ],
          pearl: 'Ventriculomegaly is a sign of underlying pathology: structural (aqueductal stenosis, Chiari II, Dandy-Walker, holoprosencephaly, ACC), genetic (trisomies), or destructive (infection, hemorrhage, infarct), so a cause should always be sought.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/fetal-ventriculomegaly',
          tags: ['ultrasound', 'obstetrics', 'fetal-brain', 'second-trimester'],
        },
      },
      {
        id: 'ob-brain-002',
        front: {
          question: 'What are the banana sign and lemon sign in Chiari II malformation, and which is more specific?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Banana sign', 'Lemon sign'],
          rows: [
            { label: 'Finding', values: ['Flattened cerebellar hemispheres in a small posterior fossa (caudal cerebellar herniation)', 'Flattening of frontal bones, giving a lemon shape on axial view'] },
            { label: 'Specificity', values: ['More specific', 'Non-specific'] },
            { label: 'Timing', values: ['Seen in both 2nd and 3rd trimester', 'Seen only in the 2nd trimester'] },
          ],
          },
          findings: [
            'Chiari II is characterized by a small posterior fossa with caudal herniation of the hindbrain, due to low CSF pressure from the open neural tube defect. The lemon sign results from abnormal skull development from reduced intracranial pressure and disappears in the 3rd trimester as the brain grows.',
          ],
          pearl: 'Both signs should prompt careful evaluation of the entire spine for myelomeningocele.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/chiari-ii-malformation',
          tags: ['ultrasound', 'obstetrics', 'fetal-brain', 'neural-tube'],
        },
      },
      {
        id: 'ob-brain-003',
        front: {
          question: 'What is the Dandy-Walker malformation, with what is it associated, and how does it differ from mega cisterna magna and Blake\'s pouch cyst?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Dandy-Walker malformation', value: 'Hypogenesis of the cerebellar vermis plus fourth ventricular dilation.' },
          { label: 'Association', value: 'Agenesis of the corpus callosum.' },
          { label: 'Difference from mega cisterna magna and Blake\'s pouch cyst', value: 'Those are isolated findings with a good prognosis, unlike Dandy-Walker, which carries a poor prognosis.' },
          ],
          findings: [
            'Dandy-Walker is a spectrum of vermian hypoplasia with cystic dilation of the posterior fossa. Blake\'s pouch cyst is an embryological structure (contiguous with the 4th ventricle) that fails to regress, and mega cisterna magna is delayed fenestration of Blake\'s pouch.',
          ],
          pearl: 'Cisterna magna should normally measure 2-11 mm; isolated mega cisterna magna has an excellent prognosis unlike Dandy-Walker, though both are risk factors for associated anomalies when not isolated.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/dandy-walker-malformation',
          tags: ['ultrasound', 'obstetrics', 'fetal-brain', 'second-trimester'],
        },
      },
      {
        id: 'ob-brain-004',
        front: {
          question: 'What are the secondary sonographic features that suggest agenesis of the corpus callosum (ACC) on fetal ultrasound?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Colpocephaly', clarifier: 'teardrop-shaped lateral ventricles with dilated occipital horns' },
            { label: 'Absence of the cavum septum pellucidum', clarifier: '' },
            { label: 'Widely separated frontal horns', clarifier: 'steer-horn / Viking-helmet configuration' },
            { label: 'Parallel orientation of the lateral ventricles', clarifier: '' },
            { label: 'Midline interhemispheric cyst', clarifier: '' },
          ],
          findings: [
            'The normal corpus callosum forms by 20 weeks from body to splenium (rostrum last); direct visualization of the corpus callosum on ultrasound is unreliable, so these indirect signs are more important. The cavum septum pellucidum and corpus callosum form simultaneously, which is why its absence is such an important clue.',
          ],
          pearl: 'Absent CSP with a normal corpus callosum raises concern for septo-optic dysplasia instead, warranting fetal MRI.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/agenesis-of-the-corpus-callosum',
          tags: ['ultrasound', 'obstetrics', 'fetal-brain', 'second-trimester'],
        },
      },
      {
        id: 'ob-brain-005',
        front: {
          question: 'What is holoprosencephaly and with which trisomy and facial anomalies is it associated?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Holoprosencephaly', value: 'Failure of midline cleavage of the prosencephalon.' },
          { label: 'Alobar form (most severe)', value: 'Fused thalami, a single monoventricle, and a large dorsal cyst.' },
          { label: 'Trisomy association', value: 'Trisomy 13.' },
          { label: 'Facial anomalies', value: 'Hypotelorism, cyclopia, cleft lip/palate, absent nose, proboscis.' },
          ],
          findings: [
            'Holoprosencephaly exists on a spectrum: alobar (no interhemispheric fissure), semilobar (partial division), and lobar (near complete separation). The alobar form also shows absent falx, with brain tissue wrapping around the monoventricle in a characteristic boomerang shape.',
          ],
          pearl: 'Associated facial anomalies correlate with severity, with cyclopia being the most extreme; "the face predicts the brain."',
          radiopaediaUrl: 'https://radiopaedia.org/articles/holoprosencephaly',
          tags: ['ultrasound', 'obstetrics', 'fetal-brain', 'trisomy'],
        },
      },
      {
        id: 'ob-brain-006',
        front: {
          question: 'What is anencephaly, what is the earliest it can be diagnosed, and what is the differential diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Anencephaly', value: 'A lethal anomaly with absent calvarium and cerebral cortex above the orbits, due to an open neural tube.' },
          { label: 'Earliest diagnosis', value: '~11 weeks; AFP is elevated.' },
          { label: 'Differential diagnosis', value: 'Amniotic band syndrome (asymmetric defects) and acrania (early anencephaly with brain still intact).' },
          ],
          findings: [
            'Anencephaly results from failure of neural tube closure at the cephalic end; by 8 weeks, the prosencephalon and rhombencephalon are normally distinguishable, so their absence is the earliest sonographic clue. After exposure to amniotic fluid, the neural tissue is destroyed, and angiomatous stroma (residual neural tissue) above the head can mimic an encephalocele.',
          ],
          pearl: 'Anencephaly may cause polyhydramnios due to impaired swallowing, and AFP is elevated due to direct neural tissue exposure.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/anencephaly',
          tags: ['ultrasound', 'obstetrics', 'fetal-brain', 'neural-tube'],
        },
      },
      {
        id: 'ob-brain-007',
        front: {
          question: 'What is a cephalocele, and what is the most common differential for a posterior fetal head mass?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Cephalocele', value: 'A midline neural tube defect with protrusion of intracranial structures through a skull defect, most commonly occipital.' },
          { label: 'Meningocele vs encephalocele', value: 'Meningocele contains meninges only; encephalocele contains meninges plus neural tissue.' },
          { label: 'Most common differential for a posterior fetal head mass', value: 'Cystic hygroma, a lymphatic malformation and the most common fetal neck mass.' },
          ],
          findings: [
            'The key imaging distinction between meningocele and encephalocele is whether neural tissue can be traced into the sac. Cystic hygroma appears as a complex cystic posterior neck mass, often multiloculated.',
          ],
          pearl: 'Cystic hygroma is classically associated with Turner syndrome (45,X), Down syndrome, and other aneuploidies.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cephalocele',
          tags: ['ultrasound', 'obstetrics', 'fetal-brain', 'second-trimester'],
        },
      },
      {
        id: 'ob-brain-008',
        front: {
          question: 'What is the significance of a choroid plexus cyst (CPC) on fetal ultrasound?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Significance', value: 'Choroid plexus cysts are a hallmark of trisomy 18 but occur in about 1% of normal fetuses and can also be seen in trisomy 21, Turner, and Klinefelter syndrome.' },
          { label: 'Isolated finding', value: 'An isolated CPC with a normal maternal serum screen is considered an incidental finding.' },
          ],
          findings: [
            'Choroid plexus cysts appear as discrete round hypoechoic or anechoic lesions 3 mm or larger within the choroid plexus, visible in two planes, and usually resolve on follow-up. A heterogeneous "spongy" choroid is a normal variant and not a CPC.',
          ],
          pearl: 'In the presence of other anomalies, CPCs significantly increase concern for trisomy 18, so other T18 features (clenched hands, rocker-bottom feet, micrognathia) should always be sought.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/choroid-plexus-cyst',
          tags: ['ultrasound', 'obstetrics', 'fetal-brain', 'aneuploidy'],
        },
      },
    ],
  },
  {
    id: 'ob-spine',
    label: 'Fetal Spine & Musculoskeletal',
    cards: [
      {
        id: 'ob-spine-001',
        front: {
          question: 'What is a myelomeningocele and how does it differ from meningocele on imaging?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Myelomeningocele (more common)', 'Meningocele'],
          rows: [
            { label: 'Contents of herniation', values: ['Meninges plus neural tissue', 'Meninges only (CSF, no neural tissue)'] },
            { label: 'Shared ultrasound findings', values: ['Splayed posterior vertebral elements and a dorsal skin defect', 'Splayed posterior vertebral elements and a dorsal skin defect'] },
          ],
          },
          findings: [
            'This spinal dysraphism results from incomplete neural tube closure. Myelomeningocele is most common in the lumbar spine, followed by cervical, and is virtually always associated with Chiari II brain changes (banana and lemon signs).',
          ],
          pearl: 'The spinal level should be determined by counting down from the skull, since this correlates with functional outcome, and skin covering implies a better prognosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/myelomeningocele',
          tags: ['ultrasound', 'obstetrics', 'fetal-spine', 'neural-tube'],
        },
      },
      {
        id: 'ob-spine-002',
        front: {
          question: 'What is sacrococcygeal teratoma, and how is it distinguished from myelomeningocele?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Sacrococcygeal teratoma (SCT)', value: 'A germ cell tumor of the sacrum, the most common fetal/neonatal tumor, appearing as a mixed solid and cystic mass arising from the sacrococcyx.' },
          { label: 'Distinguishing from myelomeningocele', value: 'SCT has intact overlying skin and a normal brain, with a normally tapering spine, unlike myelomeningocele, which shows a dorsal defect with abnormal brain (Chiari II).' },
          ],
          findings: [
            'SCT is classified by extent: external only (47%), internal only (9%), or dumbbell (34%). It can cause high-output cardiac failure from large AV shunting, hydrops, polyhydramnios, and preterm labor.',
          ],
          pearl: 'Most SCTs are benign, but malignant potential increases in lesions presenting later in life (over 2 months).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/sacrococcygeal-teratoma',
          tags: ['ultrasound', 'obstetrics', 'fetal-spine', 'tumor'],
        },
      },
      {
        id: 'ob-spine-003',
        front: {
          question: 'What is thanatophoric dysplasia, and what are its classic imaging features?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Thanatophoric dysplasia', value: 'A lethal skeletal dysplasia, the most common lethal skeletal dysplasia overall.' },
          { label: 'Classic imaging features', value: [
              'Telephone-receiver-shaped femurs',
              'Severe rhizomelic limb shortening and bowing',
              'Platyspondyly (flattened vertebrae)',
              'Small chest',
              'Cloverleaf skull (from premature craniosynostosis)',
              'Normal bone mineralization',
            ] },
          ],
          findings: [
            'Severe chest hypoplasia leads to pulmonary hypoplasia and perinatal death. The cloverleaf skull results from premature fusion of the coronal and lambdoid sutures, causing the temporal and frontal lobes to bulge.',
          ],
          pearl: 'Type 2 thanatophoric dysplasia is associated with the cloverleaf skull, while Type 1 has curved "telephone receiver" femurs without the cloverleaf skull.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/thanatophoric-dysplasia',
          tags: ['ultrasound', 'obstetrics', 'skeletal-dysplasia', 'second-trimester'],
        },
      },
      {
        id: 'ob-spine-004',
        front: {
          question: 'How is osteogenesis imperfecta (OI) distinguished from thanatophoric dysplasia, and which OI type is lethal?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Osteogenesis imperfecta (OI)', 'Thanatophoric dysplasia'],
          rows: [
            { label: 'Bone mineralization', values: ['Decreased (skull unusually translucent)', 'Normal'] },
            { label: 'Long bone appearance', values: ['Wrinkled / angulated from multiple fractures', 'Telephone-receiver femurs, no fractures'] },
            { label: 'Small chest cause', values: ['Rib fractures', 'Chest hypoplasia (not fractures)'] },
          ],
          },
          findings: [
            'OI results from abnormal type I collagen causing bones that fracture with minimal trauma. The decreased calvarial mineralization is the key differentiating feature: the near-field brain, normally obscured by acoustic shadowing from the skull, becomes unusually visible due to poor skull ossification.',
          ],
          pearl: 'OI Type 2 is the most severe and lethal form, usually diagnosed in the second trimester; Types 1, 3, and 4 are milder and usually diagnosed later.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/osteogenesis-imperfecta-1',
          tags: ['ultrasound', 'obstetrics', 'skeletal-dysplasia', 'second-trimester'],
        },
      },
      {
        id: 'ob-spine-005',
        front: {
          question: 'What is clubfoot (talipes equinovarus), and how is it identified on fetal ultrasound?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Clubfoot (talipes equinovarus)', value: 'The plantar surface of the foot is visible in the same imaging plane as the tibia and fibula (foot fixed in plantar flexion, adducted forefoot, inverted heel).' },
          { label: 'Clinical significance', value: 'May be isolated (excellent prognosis) or associated with an underlying genetic disorder.' },
          ],
          findings: [
            'The ankle-foot relationship should be assessed in every fetal survey. Normally there is a 90-degree relationship between the foot and lower leg, which is lost in clubfoot.',
          ],
          pearl: 'When clubfoot is associated with other structural anomalies, workup for chromosomal abnormalities is indicated.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/clubfoot',
          tags: ['ultrasound', 'obstetrics', 'fetal-musculoskeletal', 'second-trimester'],
        },
      },
    ],
  },
  {
    id: 'ob-thorax',
    label: 'Fetal Thorax & Cardiac',
    cards: [
      {
        id: 'ob-thorax-001',
        front: {
          question: 'What is congenital diaphragmatic hernia (CDH), what is the most common location, and what is its most common serious complication?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'CDH', value: 'Herniation of abdominal organs through a diaphragmatic defect.' },
          { label: 'Most common location', value: 'Left posterior Bochdalek hernia (85%).' },
          { label: 'Most serious complication', value: 'Pulmonary hypoplasia.' },
          ],
          findings: [
            'Left-sided Bochdalek hernias (mnemonic: "back to the left") most commonly contain bowel, with or without stomach. The classic prenatal finding is a cystic intrathoracic mass, absent subdiaphragmatic stomach, and rightward cardiac displacement; pulmonary hypoplasia from compression of the developing lungs is the primary cause of mortality.',
          ],
          pearl: 'Right-sided hernias are Morgagni (anterior) and most commonly contain liver.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/congenital-diaphragmatic-hernia',
          tags: ['ultrasound', 'obstetrics', 'fetal-thorax', 'second-trimester'],
        },
      },
      {
        id: 'ob-thorax-002',
        front: {
          question: 'What is congenital pulmonary airway malformation (CPAM) and how does it differ from pulmonary sequestration?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['CPAM', 'Pulmonary sequestration'],
          rows: [
            { label: 'Origin', values: ['Hamartomatous proliferation of airways', 'Non-communicating aberrant lung tissue'] },
            { label: 'Bronchial communication', values: ['Communicates with the bronchial tree', 'Non-communicating'] },
            { label: 'Blood supply', values: ['Pulmonary', 'Systemic, usually from the aorta'] },
            { label: 'Typical location', values: ['Either lung', 'Most often left lower lobe'] },
          ],
          },
          findings: [
            'Both are bronchopulmonary foregut malformations, and hybrid lesions are common. CPAM may appear as a cystic or solid echogenic mass depending on cyst size, and many decrease in size during pregnancy, sometimes becoming invisible on postnatal ultrasound but visible on CT/MRI.',
          ],
          pearl: 'Color Doppler identification of a systemic feeding vessel is essential for diagnosing sequestration: an echogenic mass at the left lung base with a systemic feeding vessel is sequestration.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/congenital-pulmonary-airway-malformation',
          tags: ['ultrasound', 'obstetrics', 'fetal-thorax', 'second-trimester'],
        },
      },
      {
        id: 'ob-thorax-003',
        front: {
          question: 'What four sonographic views of the fetal heart are required in a standard second-trimester survey?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Four-chamber view', clarifier: 'cardiac situs, chamber size symmetry, and the crux of the heart' },
            { label: 'Left ventricular outflow tract (LVOT)', clarifier: 'aorta arising from the left ventricle with the anterior mitral leaflet' },
            { label: 'Right ventricular outflow tract (RVOT)', clarifier: 'pulmonary artery from the right ventricle crossing the aorta' },
            { label: 'Three-vessel view', clarifier: 'main pulmonary artery, ductus arteriosus, aortic arch, and SVC; assesses their relative sizes' },
          ],
          findings: [
            'CHD detected prenatally always warrants fetal karyotype due to its high aneuploidy association.',
          ],
          pearl: 'The right ventricle is identified by its moderator band and because the tricuspid valve inserts more apically than the mitral valve; the four-chamber view alone misses most conotruncal anomalies, so outflow tract views are essential.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/fetal-echocardiography-views',
          tags: ['ultrasound', 'obstetrics', 'fetal-cardiac', 'second-trimester'],
        },
      },
      {
        id: 'ob-thorax-004',
        front: {
          question: 'What is the most common congenital heart defect, and which CHD is most strongly associated with Down syndrome?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common CHD', value: 'Ventricular septal defect (VSD).' },
          { label: 'CHD most strongly associated with Down syndrome', value: 'Atrioventricular (AV) septal defect, also called endocardial cushion defect or AV canal defect.' },
          ],
          findings: [
            'VSD appears as a defect in the interventricular septum on the four-chamber view with bidirectional color Doppler flow. AVSD shows a central "hole" in the heart on the four-chamber view, an absence of the AV septum with a single common AV valve leaflet, occurring in about 40% of Down syndrome fetuses with CHD.',
          ],
          pearl: 'Other CHDs also seen in trisomy 21 include tetralogy of Fallot and an echogenic intracardiac focus.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/atrioventricular-septal-defect',
          tags: ['ultrasound', 'obstetrics', 'fetal-cardiac', 'aneuploidy'],
        },
      },
      {
        id: 'ob-thorax-005',
        front: {
          question: 'What are the classic fetal echocardiographic features of tetralogy of Fallot (TOF) and transposition of the great arteries (TGA)?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Tetralogy of Fallot (TOF)', 'Transposition of the great arteries (TGA)'],
          rows: [
            { label: 'Key finding', values: ['Overriding dilated aorta, subaortic VSD, hypoplastic RVOT (small PA)', 'Parallel (not crossing) orientation of PA and aorta on outflow views'] },
            { label: 'Three-vessel view', values: ['Not specifically diagnostic', 'Shows only 2 vessels (no PA)'] },
            { label: 'Four-chamber view', values: ['Can appear normal', 'Can appear normal'] },
          ],
          },
          findings: [
            'In normal development, the aorta and pulmonary artery cross each other at about 90 degrees. In TGA, they instead run parallel, with the aorta arising anteriorly from the right ventricle and the PA posteriorly from the left ventricle. In TOF, the aorta is large and overrides the ventricular septum, with a small PA.',
          ],
          pearl: 'A normal four-chamber view does not exclude either diagnosis, which is why outflow tract views are essential.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/tetralogy-of-fallot',
          tags: ['ultrasound', 'obstetrics', 'fetal-cardiac', 'second-trimester'],
        },
      },
    ],
  },
  {
    id: 'ob-abdomen',
    label: 'Fetal Abdomen & GI',
    cards: [
      {
        id: 'ob-abdomen-001',
        front: {
          question: 'What are the classic sonographic features of duodenal atresia, and what aneuploidy must be excluded?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Classic sonographic features', value: 'The "double bubble sign": a dilated stomach and a dilated proximal duodenum that communicate with each other, plus polyhydramnios.' },
          { label: 'Aneuploidy to exclude', value: 'Trisomy 21 (~30% association).' },
          ],
          findings: [
            'Duodenal atresia results from failure of recanalization of the duodenal lumen and is the most common cause of fetal duodenal obstruction. The two dilated structures communicating distinguishes it from two separate cysts, and since the obstruction is proximal to most GI absorption, polyhydramnios develops.',
          ],
          pearl: 'A thorough cardiac and anatomic survey, including nuchal fold assessment at 16-20 weeks, is mandatory given the strong trisomy 21 association; the differential includes duodenal web, stenosis, and annular pancreas.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/duodenal-atresia',
          tags: ['ultrasound', 'obstetrics', 'fetal-abdomen', 'trisomy'],
        },
      },
      {
        id: 'ob-abdomen-002',
        front: {
          question: 'How do omphalocele and gastroschisis differ in terms of location, covering, cord insertion, and associated anomalies?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Omphalocele', 'Gastroschisis'],
          rows: [
            { label: 'Location', values: ['Midline', 'Right paraumbilical'] },
            { label: 'Covering', values: ['Covered by peritoneal membrane', 'No covering'] },
            { label: 'Cord insertion', values: ['Inserts into the sac', 'Inserts normally, to the left of the defect'] },
            { label: 'Associated anomalies', values: ['50-75% (CHD, trisomies, Beckwith-Wiedemann)', 'Usually isolated'] },
          ],
          },
          findings: [
            'Both defects cause herniation of bowel through the anterior abdominal wall. Omphalocele is a persistence of the physiologic herniation process; gastroschisis results from a vascular insult right of the umbilicus, with bowel floating freely in amniotic fluid, causing chemical peritonitis and bowel injury.',
          ],
          pearl: 'Liver within an omphalocele sac paradoxically correlates with better prognosis and fewer chromosomal anomalies.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/omphalocele',
          tags: ['ultrasound', 'obstetrics', 'fetal-abdomen', 'second-trimester'],
        },
      },
      {
        id: 'ob-abdomen-003',
        front: {
          question: 'What is the difference between physiologic midgut herniation and a pathologic ventral wall defect, and when should a true defect be diagnosed?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Physiologic midgut herniation', value: 'A normal event at 9-12 weeks, in which the midgut rotates 270 degrees around the SMA into the cord, returning to the abdomen by 12-13 weeks.' },
          { label: 'When a true defect should be diagnosed', value: 'A pathologic defect (omphalocele, gastroschisis) should not be diagnosed before 13 weeks; a mass 7 mm or larger at the cord base before 13 weeks warrants follow-up.' },
          ],
          findings: [
            'During the first trimester, the rapidly growing midgut temporarily herniates into the umbilical cord and rotates 270 degrees counterclockwise around the SMA; this is a normal embryological event that must not be confused with omphalocele.',
          ],
          pearl: 'A large cord-base fullness before 13 weeks warrants repeat imaging at 13 weeks to assess for persistence rather than an immediate diagnosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/physiological-gut-herniation',
          tags: ['ultrasound', 'obstetrics', 'fetal-abdomen', 'first-trimester'],
        },
      },
      {
        id: 'ob-abdomen-004',
        front: {
          question: 'What are the causes and imaging appearances of hyperechoic fetal bowel?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Causes', value: [
              'Trisomy 21',
              'TORCH infection',
              'Cystic fibrosis',
              'Swallowed blood (subchorionic hemorrhage)',
              'IUGR',
              'Bowel atresia',
            ] },
          { label: 'Significance threshold', value: 'Significant when echogenicity equals or exceeds that of the iliac crest bone; mildly hyperechoic bowel (less than bone) with no mass effect may be a normal variant.' },
          ],
          findings: [
            'Echogenic bowel is a non-specific finding, and when associated with other Down syndrome markers, the risk is elevated. In cystic fibrosis, meconium becomes inspissated; TORCH infections cause bowel inflammation and calcification.',
          ],
          pearl: 'This finding should prompt a thorough search for other anomalies and consideration of amniocentesis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/echogenic-fetal-bowel',
          tags: ['ultrasound', 'obstetrics', 'fetal-abdomen', 'aneuploidy'],
        },
      },
      {
        id: 'ob-abdomen-005',
        front: {
          question: 'What are meconium peritonitis and meconium pseudocyst, and what do they indicate?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Meconium peritonitis', value: 'Chemical peritonitis from in utero bowel perforation, causing ascites, adhesions, and dystrophic calcifications.' },
          { label: 'Meconium pseudocyst', value: 'A walled-off perforation with a peripheral calcified rim.' },
          { label: 'Causes', value: 'Bowel atresia and cystic fibrosis.' },
          ],
          findings: [
            'When bowel perforates in utero, meconium spills into the peritoneal cavity, causing sterile chemical peritonitis, intense inflammation, adhesion formation, and eventually dystrophic calcifications (echogenic peritoneal foci on US). A pseudocyst forms when meconium is walled off by adhesions.',
          ],
          pearl: 'Meconium ileus (bowel obstruction from inspissated meconium) is nearly pathognomonic for cystic fibrosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/meconium-peritonitis',
          tags: ['ultrasound', 'obstetrics', 'fetal-abdomen', 'second-trimester'],
        },
      },
    ],
  },
  {
    id: 'ob-gu',
    label: 'Fetal Genitourinary',
    cards: [
      {
        id: 'ob-gu-001',
        front: {
          question: 'What is the 2014 UTD classification system for fetal hydronephrosis, and what anterior-posterior renal pelvis diameter (APRPD) thresholds are used?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Normal', value: 'APRPD under 4 mm (<28 weeks); under 7 mm (>=28 weeks).' },
          { label: 'Possibly abnormal', value: '4 to <7 mm (<28 weeks); 7 to <10 mm (>=28 weeks).' },
          { label: 'Abnormal', value: '7 mm or more (<28 weeks); 10 mm or more (>=28 weeks).' },
          { label: 'Also classified as abnormal', value: [
              'Calyceal dilation',
              'Abnormal parenchyma',
              'Dilated ureter',
              'Abnormal bladder',
              'Oligohydramnios from a urinary cause',
            ] },
          ],
          findings: [
            'The UTD (urinary tract dilation) classification replaced older pelvicaliectasis terminology. APRPD under 4 mm is always normal regardless of gestational age. Fetal kidneys grow about 1 mm per week.',
          ],
          pearl: 'Calyceal dilation or parenchymal changes can independently define an abnormal classification regardless of the APRPD measurement.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/fetal-hydronephrosis',
          tags: ['ultrasound', 'obstetrics', 'fetal-genitourinary', 'second-trimester'],
        },
      },
      {
        id: 'ob-gu-002',
        front: {
          question: 'What is the "keyhole sign" in fetal ultrasound, what does it represent, and what is the underlying diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Keyhole sign', value: 'A dilated posterior urethra plus a distended bladder forming a "keyhole" shape.' },
          { label: 'Underlying diagnosis', value: 'Posterior urethral valves (PUV), seen in male fetuses.' },
          ],
          findings: [
            'PUV are the most common cause of bladder outlet obstruction in male fetuses. A membranous flap in the posterior urethra blocks urinary outflow, causing progressive dilation of the posterior urethra (the "key"), the bladder (the "hole"), and retrograde dilation of the ureters and kidneys.',
          ],
          pearl: 'Severe oligohydramnios from inability to excrete urine normally leads to pulmonary hypoplasia and Potter sequence if untreated.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/posterior-urethral-valves',
          tags: ['ultrasound', 'obstetrics', 'fetal-genitourinary', 'second-trimester'],
        },
      },
      {
        id: 'ob-gu-003',
        front: {
          question: 'What are the characteristic ultrasound findings of ARPKD in utero, and what is the prognosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Characteristic ultrasound findings', value: 'Massively enlarged, hyperechoic (bright) bilateral kidneys with innumerable tiny cysts too small to resolve individually, plus severe oligohydramnios.' },
          { label: 'Prognosis', value: 'Poor: pulmonary hypoplasia and Potter sequence in utero; hepatic fibrosis in survivors.' },
          ],
          findings: [
            'ARPKD involves diffuse collecting tubule dilation; the cysts are microscopic, so the kidneys appear echogenic rather than showing discrete cysts. Markedly reduced renal function causes the severe oligohydramnios.',
          ],
          pearl: 'ARPKD should be distinguished from ADPKD, which is seen in older children or adults with discrete macroscopic cysts.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/autosomal-recessive-polycystic-kidney-disease',
          tags: ['ultrasound', 'obstetrics', 'fetal-genitourinary', 'cystic-renal'],
        },
      },
      {
        id: 'ob-gu-004',
        front: {
          question: 'What is multicystic dysplastic kidney (MCDK), how does it differ from hydronephrosis, and what is the clinical implication of bilateral involvement?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Multicystic dysplastic kidney (MCDK)', 'Hydronephrosis'],
          rows: [
            { label: 'Cyst pattern', values: ['Multiple non-communicating cysts interspersed with dysplastic parenchyma', 'Dilated, interconnected collecting system (cysts communicate)'] },
            { label: 'Cause', values: ['End result of severe obstructive uropathy', 'Obstruction (e.g., UPJ) without dysplastic replacement'] },
          ],
          },
          findings: [
            'In MCDK, the cysts do not communicate with each other or with the collecting system, the key distinction from hydronephrosis. MCDK may affect only the upper pole of a duplicated system.',
          ],
          pearl: 'Bilateral MCDK is fatal, resulting in absent renal function, severe oligohydramnios, pulmonary hypoplasia, and Potter sequence; unilateral MCDK with no other anomalies has an excellent prognosis with spontaneous involution common.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/multicystic-dysplastic-kidney',
          tags: ['ultrasound', 'obstetrics', 'fetal-genitourinary', 'cystic-renal'],
        },
      },
    ],
  },
  {
    id: 'ob-trisomies',
    label: 'Trisomies & Syndromes',
    cards: [
      {
        id: 'ob-trisomies-001',
        front: {
          question: 'A fetus is found to have holoprosencephaly, midline facial anomalies (hypotelorism, cleft lip), omphalocele, polydactyly, and horseshoe kidney. What is the most likely diagnosis?',
        },
        back: {
          questionType: 'differential',
          ranked: [
            { label: 'Trisomy 13 (Patau syndrome)', clarifier: 'classic head-to-toe pattern: IUGR, holoprosencephaly, midline facial defects, encephalocele, CHD, omphalocele, horseshoe kidney, polydactyly' },
            { label: 'Trisomy 18 (Edwards syndrome)', clarifier: 'strawberry skull, clenched overlapping fingers, rocker-bottom feet; lacks the holoprosencephaly/midline-face combination' },
            { label: 'Meckel-Gruber syndrome', clarifier: 'encephalocele, polydactyly, echogenic kidneys; lacks midline facial anomalies' },
          ],
          findings: [
            'Trisomy 13 has a classic head-to-toe pattern: IUGR, holoprosencephaly, midline facial defects (cyclopia, cleft lip/palate, proboscis, hypotelorism), encephalocele, congenital heart disease, omphalocele, horseshoe kidney, polycystic kidneys, and polydactyly.',
          ],
          pearl: 'Holoprosencephaly plus midline facial anomalies is the hallmark combination: "the face predicts the brain," and the condition is lethal.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/trisomy-13',
          tags: ['ultrasound', 'obstetrics', 'aneuploidy', 'trisomy'],
        },
      },
      {
        id: 'ob-trisomies-002',
        front: {
          question: 'A fetus at 22 weeks has IUGR, strawberry-shaped calvarium, choroid plexus cysts, micrognathia, clenched hands with overlapping fingers, rocker bottom feet, and omphalocele. What is the diagnosis?',
        },
        back: {
          questionType: 'differential',
          ranked: [
            { label: 'Trisomy 18 (Edwards syndrome)', clarifier: 'IUGR, strawberry skull, choroid plexus cysts, micrognathia, clenched overlapping fingers, rocker-bottom feet, omphalocele' },
            { label: 'Trisomy 13 (Patau syndrome)', clarifier: 'would show holoprosencephaly and midline facial defects instead' },
            { label: 'Trisomy 21 (Down syndrome)', clarifier: 'would show a thickened nuchal fold and AV septal defect rather than this constellation' },
          ],
          findings: [
            'Trisomy 18 shows a pathognomonic combination of IUGR, polyhydramnios, strawberry skull (inward bowing of frontal bones on axial view), choroid plexus cysts, micrognathia, clenched hands that never open with overlapping fingers, cardiac anomalies, omphalocele, CDH, horseshoe kidney, hydronephrosis, and rocker-bottom feet.',
          ],
          pearl: 'The clenched/overlapping hand and strawberry skull are the most characteristic features; single umbilical artery is also associated, and the condition is nearly universally lethal.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/trisomy-18',
          tags: ['ultrasound', 'obstetrics', 'aneuploidy', 'trisomy'],
        },
      },
      {
        id: 'ob-trisomies-003',
        front: {
          question: 'What are the most important sonographic markers for Down syndrome (trisomy 21), listed from most specific to less specific?',
        },
        back: {
          questionType: 'differential',
          ranked: [
            { label: 'Thickened nuchal fold (>=6 mm, 16-20 weeks)', clarifier: 'the single most sensitive and specific second-trimester marker' },
            { label: 'Absent or hypoplastic nasal bone', clarifier: 'the most useful isolated marker in at-risk fetuses' },
            { label: 'Duodenal atresia (double bubble)', clarifier: 'the most common T21 intra-abdominal finding' },
            { label: 'AV septal defect', clarifier: 'the CHD with the strongest T21 association' },
            { label: 'Echogenic intracardiac focus (EIF)', clarifier: 'calcified papillary muscle; occurs in 5% of normal fetuses but 12% of T21 fetuses' },
            { label: 'Echogenic bowel', clarifier: '' },
            { label: 'Short femur / humerus', clarifier: '' },
            { label: 'Clinodactyly, pyelectasis, sandal-gap toes, cystic hygroma', clarifier: '' },
          ],
          findings: [
            'Nuchal translucency (first trimester) is less specific than the second-trimester nuchal fold measurement.',
          ],
          pearl: 'An echogenic intracardiac focus confers about a 4-fold increased risk when present.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/trisomy-21',
          tags: ['ultrasound', 'obstetrics', 'aneuploidy', 'trisomy'],
        },
      },
      {
        id: 'ob-trisomies-004',
        front: {
          question: 'What is the VACTERL association, and what are its components?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Vertebral anomalies', clarifier: '' },
            { label: 'Anal atresia', clarifier: '' },
            { label: 'Cardiac', clarifier: 'most commonly VSD' },
            { label: 'Tracheoesophageal fistula', clarifier: '' },
            { label: 'Esophageal atresia', clarifier: '' },
            { label: 'Renal anomalies', clarifier: '' },
            { label: 'Limb defects', clarifier: 'radial ray malformation' },
          ],
          findings: [
            'VACTERL is a non-random association of structural anomalies, not a syndrome with a single unifying cause; at least 3 components must be present for the diagnosis. Esophageal atresia with TEF (usually Type C with fistula) causes polyhydramnios and an absent stomach bubble.',
          ],
          pearl: 'Recognition of any component prompts a thorough search for all the others, since VACTERL is not chromosomal and has no single gene cause.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/vacterl',
          tags: ['ultrasound', 'obstetrics', 'syndrome', 'second-trimester'],
        },
      },
      {
        id: 'ob-trisomies-005',
        front: {
          question: 'What is Beckwith-Wiedemann syndrome (BWS), what are its imaging features, and what cancer screening does it require?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Beckwith-Wiedemann syndrome (BWS)', value: 'An overgrowth, genomic imprinting disorder with variable expression.' },
          { label: 'Imaging features', value: [
              'Omphalocele',
              'Macroglossia',
              'Hemihypertrophy / asymmetric organomegaly',
              'Visceromegaly',
            ] },
          { label: 'Cancer screening required', value: 'Abdominal ultrasound every 3 months until age 8, screening for Wilms tumor (most common) and hepatoblastoma.' },
          ],
          findings: [
            'Prenatal features include omphalocele, a large tongue, and organomegaly, and perinatal hypoglycemia from beta-cell hyperplasia is characteristic.',
          ],
          pearl: 'An omphalocele containing liver, without other chromosomal markers, should raise consideration of BWS, since hemihypertrophy is a strong cancer risk factor.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/beckwith-wiedemann-syndrome',
          tags: ['ultrasound', 'obstetrics', 'syndrome', 'second-trimester'],
        },
      },
      {
        id: 'ob-trisomies-006',
        front: {
          question: 'What is Meckel-Gruber syndrome and what is its classic triad?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Meckel-Gruber syndrome', value: 'An autosomal recessive, always-lethal ciliopathy.' },
          { label: 'Classic triad', value: [
              'Occipital encephalocele',
              'Polydactyly',
              'Renal dysplasia (echogenic kidneys from tiny cysts)',
            ] },
          ],
          findings: [
            'The renal changes mimic ARPKD, with massively echogenic kidneys from microcystic dysplasia. Severe oligohydramnios from the renal involvement can obscure visualization of the encephalocele and polydactyly.',
          ],
          pearl: 'When kidneys appear identical to ARPKD with oligohydramnios, always check for associated CNS and limb anomalies to exclude Meckel-Gruber syndrome.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/meckel-gruber-syndrome',
          tags: ['ultrasound', 'obstetrics', 'syndrome', 'second-trimester'],
        },
      },
      {
        id: 'ob-trisomies-007',
        front: {
          question: 'What is amniotic band syndrome and how does it present on imaging?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Amniotic band syndrome', value: 'Disruption of the amnion before 10 weeks, causing fibrous bands that trap fetal parts.' },
          { label: 'Imaging presentation', value: 'Fibrous bands with limb/digit amputations or facial clefts, characteristically asymmetric rather than midline, producing asymmetric amputations, craniofacial defects, and body wall defects.' },
          ],
          findings: [
            'ABS occurs when the amnion ruptures early, allowing the fetus to enter the chorionic space and become entangled in fibrous bands; the bands themselves may be visible on ultrasound.',
          ],
          pearl: 'ABS can mimic anencephaly, but anencephaly shows symmetric calvarial absence, while ABS produces asymmetric defects; it occurs in about 1 in 1300-2000 births.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/amniotic-band-syndrome',
          tags: ['ultrasound', 'obstetrics', 'syndrome', 'first-trimester'],
        },
      },
    ],
  },
  {
    id: 'ob-maternal',
    label: 'Maternal Disorders & Postpartum',
    cards: [
      {
        id: 'ob-maternal-001',
        front: {
          question: 'A 32-year-old woman at 34 weeks presents with severe hypertension, RUQ pain, and elevated liver enzymes. She is found to have a subcapsular hepatic hematoma on ultrasound. What is the diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'HELLP syndrome (Hemolysis, Elevated Liver enzymes, Low Platelets), the most severe form of pre-eclampsia.' },
          ],
          findings: [
            'HELLP syndrome typically occurs in young primigravid women in the third trimester, and DIC develops in 20-40% of cases. The subcapsular hepatic hematoma is the classic imaging finding, a crescent-shaped fluid collection beneath the liver capsule on CT or US; in severe cases, hepatic rupture can occur.',
          ],
          pearl: 'HELLP can also occur postpartum, and management often requires urgent delivery.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hellp-syndrome',
          tags: ['ultrasound', 'obstetrics', 'maternal-complication', 'third-trimester'],
        },
      },
      {
        id: 'ob-maternal-002',
        front: {
          question: 'What is Sheehan syndrome and what is the classic MRI appearance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Sheehan syndrome', value: 'Postpartum pituitary infarct/apoplexy from acute hypotension after massive hemorrhage, since the pituitary enlarges during pregnancy and becomes vulnerable to ischemia.' },
          { label: 'Acute MRI appearance', value: 'T1-bright hemorrhage.' },
          { label: 'Late MRI appearance', value: 'Empty sella with ring enhancement.' },
          ],
          findings: [
            'The pituitary enlarges during pregnancy due to lactotroph hyperplasia. Clinically it presents with failure of lactation (first symptom), amenorrhea, and hypopituitarism.',
          ],
          pearl: 'Failure to lactate postpartum is the first and most characteristic symptom.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/sheehan-syndrome',
          tags: ['MRI', 'obstetrics', 'maternal-complication', 'postpartum'],
        },
      },
      {
        id: 'ob-maternal-003',
        front: {
          question: 'What is ovarian vein thrombophlebitis, and what are its characteristic imaging features?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Ovarian vein thrombophlebitis', value: 'Ovarian vein thrombosis in postpartum women, more common after C-section.' },
          { label: 'Characteristic imaging features', value: 'A tubular structure with an enhancing wall and low-attenuation thrombus in the location of the ovarian vein on CT, right-sided in 80% of cases.' },
          ],
          findings: [
            'This condition typically presents as postpartum fever unresponsive to antibiotics. The right ovarian vein is more commonly affected because it drains directly into the IVC, while the left drains into the left renal vein. Risk factors include C-section, endometritis, and prolonged labor.',
          ],
          pearl: 'The main complication to watch for is pulmonary embolism, and treatment is anticoagulation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/ovarian-vein-thrombosis',
          tags: ['CT', 'ultrasound', 'obstetrics', 'postpartum'],
        },
      },
      {
        id: 'ob-maternal-004',
        front: {
          question: 'What is peripartum cardiomyopathy and what are its cardiac MRI features?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Peripartum cardiomyopathy', value: 'A dilated cardiomyopathy occurring from the last month of pregnancy to 5 months postpartum, diagnosed by exclusion in a previously healthy woman.' },
          { label: 'Cardiac MRI features', value: 'Globally depressed function plus non-vascular-territory subepicardial late gadolinium enhancement (LGE), corresponding to lymphocytic myocarditis.' },
          ],
          findings: [
            'The subepicardial LGE in a non-coronary distribution distinguishes this from ischemic cardiomyopathy; inflammatory lymphocytic infiltration causes the myocarditis pattern.',
          ],
          pearl: 'Recovery of cardiac function occurs in about 50% within 6 months, though recurrence risk in subsequent pregnancies is significant.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/peripartum-cardiomyopathy',
          tags: ['MRI', 'obstetrics', 'maternal-complication', 'postpartum'],
        },
      },
      {
        id: 'ob-maternal-005',
        front: {
          question: 'What conditions cause splenic artery aneurysm growth during pregnancy, and what other vascular/lesion types are known to enlarge with pregnancy?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Splenic artery aneurysm', clarifier: 'highest rupture risk in the third trimester, accounting for 70% of pregnancy-related ruptures' },
            { label: 'Renal angiomyolipoma (AML)', clarifier: 'enlarges due to hormonal stimulation; significant bleeding risk if over 4 cm' },
            { label: 'Uterine fibroids', clarifier: 'grow early under elevated estrogen, may later undergo red (carneous) degeneration from venous thrombosis' },
          ],
          findings: [
            'Splenic artery aneurysms are the most common visceral aneurysm and have a strong predilection for pregnancy-related rupture.',
          ],
          pearl: 'Fibroid degeneration, especially red degeneration, causes acute pain in pregnancy and should be considered in that setting.',
          tags: ['ultrasound', 'obstetrics', 'maternal-complication', 'vascular'],
        },
      },
    ],
  },
  {
    id: 'ob-fetal-face',
    label: 'Fetal Face & Soft Markers',
    cards: [
      {
        id: 'ob-face-001',
        front: {
          question: 'What is the significance of an absent or hypoplastic nasal bone on fetal ultrasound, and at what gestational ages is it assessed?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'First trimester significance', value: 'A strong, specific marker for trisomy 21.' },
          { label: 'Second/third trimester significance', value: 'Associated with aneuploidy generally when seen together with other markers.' },
          { label: 'Assessment timing', value: '11-14 weeks (first trimester survey) and on the standard second-trimester anatomy scan.' },
          ],
          findings: [
            'The nasal bone is evaluated in the sagittal profile view, appearing as two echogenic lines (skin and bone). An absent or significantly hypoplastic nasal bone in the first trimester has a high likelihood ratio for trisomy 21.',
          ],
          pearl: 'A common pitfall is mistaking the skin-reflected echoes alone for bone; the nasal bone should be clearly distinct from the nasal skin, and in the second trimester, absence alone in a high-risk fetus warrants amniocentesis consideration.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/absent-nasal-bone',
          tags: ['ultrasound', 'obstetrics', 'fetal-face', 'aneuploidy'],
        },
      },
      {
        id: 'ob-face-002',
        front: {
          question: 'What is an echogenic intracardiac focus (EIF), where is it located, and what is its clinical significance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Echogenic intracardiac focus (EIF)', value: 'Calcification of a papillary muscle, most commonly in the left ventricle.' },
          { label: 'Clinical significance', value: 'Present in ~5% of normal fetuses and ~12% of trisomy 21 fetuses; an isolated EIF confers a 4-fold increased T21 risk but a low absolute risk, warranting a thorough search for other T21 markers.' },
          ],
          findings: [
            'EIF appears as a discrete echogenic focus in the cardiac ventricle, equal in echogenicity to bone, and is not a structural cardiac defect.',
          ],
          pearl: 'As an isolated finding with a normal serum screen and anatomy, many guidelines consider EIF a soft marker requiring no intervention, since it is not associated with structural cardiac disease.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/echogenic-intracardiac-focus',
          tags: ['ultrasound', 'obstetrics', 'fetal-cardiac', 'aneuploidy'],
        },
      },
      {
        id: 'ob-face-003',
        front: {
          question: 'A second-trimester fetus has a complex cystic posterior neck mass with multiple septations. What is the most likely diagnosis, and what chromosomal abnormalities are associated?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most likely diagnosis', value: 'Cystic hygroma, a congenital lymphatic malformation.' },
          { label: 'Associated chromosomal abnormalities', value: 'Turner syndrome (45,X), most commonly; also trisomy 21, trisomy 18, and Noonan syndrome.' },
          ],
          findings: [
            'Cystic hygroma results from failure of lymphatic drainage into the jugular venous system, appearing as a large, posterior nuchal complex cystic mass with internal septations. In the first trimester, a very large version may represent a massive nuchal translucency.',
          ],
          pearl: 'Cystic hygroma can be associated with hydrops, including pleural effusions and ascites.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cystic-hygroma',
          tags: ['ultrasound', 'obstetrics', 'fetal-face', 'aneuploidy'],
        },
      },
      {
        id: 'ob-face-004',
        front: {
          question: 'What are the normal and abnormal measurements for the cisterna magna?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Normal', value: '2-11 mm.' },
          { label: 'Too small (<2 mm)', value: 'Chiari II malformation.' },
          { label: 'Too large (>11 mm)', value: 'Dandy-Walker spectrum, with an absent or small vermis.' },
          { label: 'Isolated prominence without vermian pathology', value: 'Mega cisterna magna.' },
          ],
          findings: [
            'The cisterna magna is measured in the axial plane of the posterior fossa, at the same level used for nuchal fold measurement, lying posterior to the cerebellum and vermis. A small cisterna magna obliterated by the downward-herniated cerebellum is the classic Chiari II finding.',
          ],
          pearl: 'Mega cisterna magna with a normal vermis is a benign variant, unlike Dandy-Walker, which shows an abnormal vermis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cisterna-magna',
          tags: ['ultrasound', 'obstetrics', 'fetal-brain', 'second-trimester'],
        },
      },
    ],
  },
  {
    id: 'ob-first-trimester-anatomy',
    label: 'First Trimester Embryo Anatomy',
    cards: [
      {
        id: 'ob-fta-001',
        front: {
          question: 'What structures should be evaluated on a 11–14 week fetal survey?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Falx cerebri', clarifier: 'confirms appropriate intracranial development' },
            { label: 'Stomach bubble', clarifier: 'absence suggests esophageal atresia or swallowing impairment' },
            { label: 'Bladder', clarifier: 'visibility confirms normal renal function at this stage' },
            { label: 'Ventral abdominal wall (cord base)', clarifier: 'helps exclude major ventral defects, after 13 weeks' },
            { label: 'Four extremities', clarifier: '' },
            { label: 'Nuchal translucency', clarifier: 'the major soft marker measured at this scan' },
          ],
          findings: [
            'The 11-14 week scan ("dating and NT scan") combines gestational age determination, NT measurement, and early anatomy assessment; placentation, cervix, and adnexa are also assessed.',
          ],
          pearl: 'Omphalocele and gastroschisis cannot be diagnosed before 13 weeks, since physiologic midgut herniation is normal before that point.',
          tags: ['ultrasound', 'obstetrics', 'first-trimester', 'anatomy'],
        },
      },
      {
        id: 'ob-fta-002',
        front: {
          question: 'What is the double bleb sign and what does it represent?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Double bleb sign', value: 'Two adjacent fluid-filled sacs, the amniotic sac and yolk sac, with the embryonic disc between them.' },
          { label: 'What it represents', value: 'The earliest visualization of the embryo, at approximately 5-6 weeks.' },
          ],
          findings: [
            'At this stage, only the amniotic and yolk sacs are distinguishable, with a thin flat disc of embryonic tissue between them. The amniotic sac remains separated from the chorionic space until 14-16 weeks, when normal fusion occurs.',
          ],
          pearl: 'Early amnion disruption, before 10 weeks, allows the fetus to cross into the chorionic space where it can become entangled in fibrous septa, causing amniotic band syndrome.',
          tags: ['ultrasound', 'obstetrics', 'first-trimester', 'embryo'],
        },
      },
    ],
  },
]