// ============================================================
// src/data/decks/msk.js
// MSK Radiology — Royal College / ABR Board Exam Deck
// ============================================================

export const mskSubsections = [
  {
    id: 'msk-shoulder-anatomy',
    label: 'Shoulder Anatomy',
    cards: [ 

      {
        id: 'msk-shoulder-anat-001',
        front: {
          question: 'Axial shoulder MRI. What structure is indicated by label A?',
          image: {
            src: '/images_msk/shoulder01.png',
            alt: 'Axial shoulder MRI with labeled structures',
            caption: 'Identify structure A',
          },
          hint: 'Anterior compartment; two-headed muscle',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Biceps brachii (short head)' },
          ],
          findings: [
            'The short head of the biceps brachii originates from the coracoid process alongside the coracobrachialis. On axial MRI it lies anteromedial to the long head at the level of the proximal humerus. It does not pass through the bicipital groove.',
          ],
          pearl: 'Short head = coracoid origin (with coracobrachialis). Long head = supraglenoid tubercle, travels through bicipital groove.',
          tags: ['MRI', 'shoulder', 'anatomy', 'MSK', 'biceps', 'muscle'],
        },
      },

      {
        id: 'msk-shoulder-anat-002',
        front: {
          question: 'Axial shoulder MRI. What structure is indicated by label B?',
          image: {
            src: '/images_msk/shoulder01.png',
            alt: 'Axial shoulder MRI with labeled structures',
            caption: 'Identify structure B',
          },
          hint: 'Anterior deltoid; clavicular origin',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Deltoid, clavicular part (anterior deltoid)' },
          ],
          findings: [
            'The deltoid has three parts: clavicular (anterior), acromial (middle), and spinal (posterior). The clavicular fibers originate from the anterior border of the lateral clavicle and are visible anterolaterally on axial shoulder MRI.',
          ],
          pearl: 'Deltoid: C (clavicular/anterior) → A (acromial/middle) → S (spinal/posterior) from front to back.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/deltoid-muscle',
          tags: ['MRI', 'shoulder', 'anatomy', 'MSK', 'deltoid', 'muscle'],
        },
      },

      {
        id: 'msk-shoulder-anat-003',
        front: {
          question: 'Axial shoulder MRI. What structure is indicated by label C?',
          image: {
            src: '/images_msk/shoulder01.png',
            alt: 'Axial shoulder MRI with labeled structures',
            caption: 'Identify structure C',
          },
          hint: 'Rotator cuff tendon; anterior insertion',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Subscapularis tendon' },
          ],
          findings: [
            'The subscapularis tendon inserts onto the lesser tuberosity of the humerus. It is the only rotator cuff tendon that lies anterior to the glenohumeral joint. On axial MRI it appears as a low-signal band anterior to the humeral head, superficial to the subscapularis muscle.',
          ],
          pearl: 'Subscapularis = only ANTERIOR rotator cuff tendon; inserts lesser tuberosity; best evaluated on axial MRI.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/subscapularis-muscle',
          tags: ['MRI', 'shoulder', 'anatomy', 'MSK', 'rotator cuff', 'subscapularis', 'tendon'],
        },
      },

      {
        id: 'msk-shoulder-anat-004',
        front: {
          question: 'Axial shoulder MRI. What structure is indicated by label D?',
          image: {
            src: '/images_msk/shoulder01.png',
            alt: 'Axial shoulder MRI with labeled structures',
            caption: 'Identify structure D',
          },
          hint: 'Intra-articular tendon within the bicipital groove',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Long head of biceps tendon' },
          ],
          findings: [
            'The long head biceps tendon (LHBT) originates from the supraglenoid tubercle and superior labrum, courses intra-articularly over the humeral head, then exits through the bicipital groove between the lesser and greater tuberosities. It is held in the groove by the transverse humeral ligament.',
          ],
          pearl: 'LHBT is intra-articular but extrasynovial; tenosynovitis appears as fluid around the tendon within the groove on axial MRI.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/long-head-of-biceps-tendon',
          tags: ['MRI', 'shoulder', 'anatomy', 'MSK', 'biceps', 'tendon', 'bicipital groove'],
        },
      },

      {
        id: 'msk-shoulder-anat-005',
        front: {
          question: 'Axial shoulder MRI. What structure is indicated by label E?',
          image: {
            src: '/images_msk/shoulder01.png',
            alt: 'Axial shoulder MRI with labeled structures',
            caption: 'Identify structure E',
          },
          hint: 'Holds the biceps tendon in its groove',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Transverse humeral ligament' },
          ],
          findings: [
            'The transverse humeral ligament is a fibrous band spanning the bicipital groove between the lesser and greater tuberosities. It acts as a retinaculum that keeps the LHBT within the groove. Disruption leads to medial subluxation or dislocation of the LHBT, commonly associated with subscapularis tears.',
          ],
          pearl: 'Transverse humeral ligament tear → medial LHBT subluxation/dislocation; almost always associated with subscapularis tendon tear.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/transverse-humeral-ligament',
          tags: ['MRI', 'shoulder', 'anatomy', 'MSK', 'bicipital groove', 'ligament', 'biceps'],
        },
      },

      {
        id: 'msk-shoulder-anat-006',
        front: {
          question: 'Axial shoulder MRI. What structure is indicated by label F?',
          image: {
            src: '/images_msk/shoulder01.png',
            alt: 'Axial shoulder MRI with labeled structures',
            caption: 'Identify structure F',
          },
          hint: 'Capsuloligamentous structure; seen on superior axial cuts',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Superior glenohumeral ligament (SGHL)' },
          ],
          findings: [
            'The SGHL runs from the superior labrum (near the biceps anchor) to the lesser tuberosity, forming the roof of the rotator interval. It is the primary restraint to inferior translation and external rotation with the arm adducted. It also stabilizes the LHBT within the groove.',
          ],
          pearl: 'SGHL = roof of rotator interval; primary stabilizer of LHBT at groove entrance; injury seen with rotator interval tears.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/glenohumeral-ligaments',
          tags: ['MRI', 'shoulder', 'anatomy', 'MSK', 'glenohumeral ligament', 'rotator interval', 'ligament'],
        },
      },

      {
        id: 'msk-shoulder-anat-007',
        front: {
          question: 'Axial shoulder MRI. What structure is indicated by label G?',
          image: {
            src: '/images_msk/shoulder01.png',
            alt: 'Axial shoulder MRI with labeled structures',
            caption: 'Identify structure G',
          },
          hint: 'Middle portion of a three-part muscle',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Deltoid, acromial part (middle deltoid)' },
          ],
          findings: [
            'The acromial part of the deltoid originates from the acromion and is the largest and most powerful of the three parts, responsible for the majority of shoulder abduction. It lies lateral on axial cuts between the clavicular and spinal parts.',
          ],
          pearl: 'Middle/acromial deltoid = primary abductor; denervation (axillary nerve, C5-C6) causes atrophy seen as fatty infiltration on MRI.',
          tags: ['MRI', 'shoulder', 'anatomy', 'MSK', 'deltoid', 'muscle'],
        },
      },

      {
        id: 'msk-shoulder-anat-008',
        front: {
          question: 'Axial shoulder MRI. What structure is indicated by label H?',
          image: {
            src: '/images_msk/shoulder01.png',
            alt: 'Axial shoulder MRI with labeled structures',
            caption: 'Identify structure H',
          },
          hint: 'Posterior rotator cuff tendon inserting on the greater tuberosity',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Infraspinatus tendon' },
          ],
          findings: [
            'The infraspinatus tendon inserts on the middle facet of the greater tuberosity. It is a primary external rotator of the shoulder. On axial MRI it is seen posterolaterally, superficial to the posterior joint capsule. Tears appear as signal abnormality or discontinuity at the footprint.',
          ],
          pearl: 'Infraspinatus = external rotation; middle facet of greater tuberosity; best seen on axial and oblique sagittal MRI.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/infraspinatus-muscle',
          tags: ['MRI', 'shoulder', 'anatomy', 'MSK', 'rotator cuff', 'infraspinatus', 'tendon'],
        },
      },

      {
        id: 'msk-shoulder-anat-009',
        front: {
          question: 'Axial shoulder MRI. What structure is indicated by label I?',
          image: {
            src: '/images_msk/shoulder01.png',
            alt: 'Axial shoulder MRI with labeled structures',
            caption: 'Identify structure I',
          },
          hint: 'Posterior deltoid; scapular spine origin',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Deltoid, spinal part (posterior deltoid)' },
          ],
          findings: [
            'The spinal part of the deltoid originates from the scapular spine and is responsible for shoulder extension and external rotation. It is the most posterior of the three deltoid parts, seen posterolaterally on axial MRI.',
          ],
          pearl: 'Posterior deltoid = scapular spine origin; extension + external rotation; all three parts innervated by axillary nerve (C5-C6).',
          tags: ['MRI', 'shoulder', 'anatomy', 'MSK', 'deltoid', 'muscle'],
        },
      },

      {
        id: 'msk-shoulder-anat-010',
        front: {
          question: 'Axial shoulder MRI. What structure is indicated by label J?',
          image: {
            src: '/images_msk/shoulder01.png',
            alt: 'Axial shoulder MRI with labeled structures',
            caption: 'Identify structure J',
          },
          hint: 'Shares coracoid origin with short head biceps; anterior medial compartment',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Coracobrachialis (muscle of Casserio)' },
          ],
          findings: [
            'The coracobrachialis originates from the coracoid process alongside the short head of biceps, forming the medial boundary of the anterior compartment. It is a weak arm flexor and adductor. The musculocutaneous nerve penetrates it to reach the anterior compartment.',
          ],
          pearl: 'Musculocutaneous nerve pierces coracobrachialis; coracoid origin shared with short head biceps (both avulse in coracoid fractures).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/coracobrachialis-muscle',
          tags: ['MRI', 'shoulder', 'anatomy', 'MSK', 'coracobrachialis', 'muscle', 'coracoid'],
        },
      },

      {
        id: 'msk-shoulder-anat-011',
        front: {
          question: 'Axial shoulder MRI. What structure is indicated by label K?',
          image: {
            src: '/images_msk/shoulder01.png',
            alt: 'Axial shoulder MRI with labeled structures',
            caption: 'Identify structure K',
          },
          hint: 'Large anterior chest wall muscle; broad fan-shaped',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Pectoralis major' },
          ],
          findings: [
            'Pectoralis major has clavicular and sternocostal heads that converge to insert on the lateral lip of the bicipital groove. On axial MRI it is seen as the large anterior chest wall muscle. Tears occur at the musculotendinous junction or humeral insertion, typically during weight-lifting.',
          ],
          pearl: 'Pec major tears: most common at musculotendinous junction; mechanism = eccentric bench press load; MRI shows gap or retraction of fibers.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pectoralis-major-muscle',
          tags: ['MRI', 'shoulder', 'anatomy', 'MSK', 'pectoralis major', 'muscle', 'chest wall'],
        },
      },

      {
        id: 'msk-shoulder-anat-012',
        front: {
          question: 'Axial shoulder MRI. What structure is indicated by label L?',
          image: {
            src: '/images_msk/shoulder01.png',
            alt: 'Axial shoulder MRI with labeled structures',
            caption: 'Identify structure L',
          },
          hint: 'Small muscle directly inferior to clavicle; costoclavicular space',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Subclavius muscle' },
          ],
          findings: [
            'The subclavius originates from the first rib and costal cartilage and inserts on the inferior surface of the clavicle. It depresses and protracts the clavicle and provides minor protection to the subclavian vessels. On axial MRI it is seen as a small muscle directly inferior to the clavicle.',
          ],
          pearl: 'Subclavius = 1st rib → undersurface of clavicle; enlargement or calcification can compress the costoclavicular space causing TOS.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/subclavius-muscle',
          tags: ['MRI', 'shoulder', 'anatomy', 'MSK', 'subclavius', 'muscle', 'clavicle'],
        },
      },

      {
        id: 'msk-shoulder-anat-013',
        front: {
          question: 'Axial shoulder MRI. What structure is indicated by label M?',
          image: {
            src: '/images_msk/shoulder01.png',
            alt: 'Axial shoulder MRI with labeled structures',
            caption: 'Identify structure M',
          },
          hint: 'Deep to pectoralis major; medial chest wall; rib origin',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Pectoralis minor' },
          ],
          findings: [
            'Pectoralis minor originates from the anterior surfaces of ribs 3-5 and inserts on the coracoid process. It lies deep to pectoralis major and acts to protract and depress the scapula. It forms the anterior wall of the axilla and lies anterior to the brachial plexus and axillary vessels.',
          ],
          pearl: 'Pec minor inserts on coracoid; forms anterior axillary wall; key landmark for brachial plexus and axillary vessel anatomy.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pectoralis-minor-muscle',
          tags: ['MRI', 'shoulder', 'anatomy', 'MSK', 'pectoralis minor', 'muscle', 'coracoid'],
        },
      },

      {
        id: 'msk-shoulder-anat-014',
        front: {
          question: 'Axial shoulder MRI. What structure is indicated by label N?',
          image: {
            src: '/images_msk/shoulder01.png',
            alt: 'Axial shoulder MRI with labeled structures',
            caption: 'Identify structure N',
          },
          hint: 'Anterior rotator cuff muscle belly; subscapular fossa',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Subscapularis muscle' },
          ],
          findings: [
            'The subscapularis muscle fills the subscapular fossa on the anterior surface of the scapula. It is the largest and strongest rotator cuff muscle and is the primary internal rotator of the shoulder. Its tendon inserts on the lesser tuberosity. Fatty infiltration is graded using the Goutallier classification.',
          ],
          pearl: 'Subscapularis = largest rotator cuff muscle; primary internal rotator; Goutallier grade ≥3 (>50% fat) predicts poor surgical outcome.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/subscapularis-muscle',
          tags: ['MRI', 'shoulder', 'anatomy', 'MSK', 'subscapularis', 'rotator cuff', 'muscle'],
        },
      },

      {
        id: 'msk-shoulder-anat-015',
        front: {
          question: 'Axial shoulder MRI. What structure is indicated by label O?',
          image: {
            src: '/images_msk/shoulder01.png',
            alt: 'Axial shoulder MRI with labeled structures',
            caption: 'Identify structure O',
          },
          hint: 'Lateral chest wall muscle; scapular stabilizer; "boxer\'s muscle"',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Serratus anterior' },
          ],
          findings: [
            'Serratus anterior originates from the lateral surfaces of ribs 1-8 and inserts on the medial border of the scapula. It is innervated by the long thoracic nerve (C5-C7). It is the primary protractor of the scapula and rotates it upward during arm elevation. Palsy causes winging of the scapula.',
          ],
          pearl: 'Serratus anterior palsy (long thoracic nerve) = medial scapular winging; "Saturday night palsy" misnomer (more often from radical neck dissection or backpack neuritis).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/serratus-anterior-muscle',
          tags: ['MRI', 'shoulder', 'anatomy', 'MSK', 'serratus anterior', 'muscle', 'scapular winging'],
        },
      },

      {
        id: 'msk-shoulder-anat-016',
        front: {
          question: 'Axial shoulder MRI. What structure is indicated by label P?',
          image: {
            src: '/images_msk/shoulder01.png',
            alt: 'Axial shoulder MRI with labeled structures',
            caption: 'Identify structure P',
          },
          hint: 'Superior rotator cuff muscle belly; supraspinous fossa',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Supraspinatus muscle' },
          ],
          findings: [
            'The supraspinatus muscle belly occupies the supraspinous fossa above the scapular spine. Its tendon passes under the coracoacromial arch to insert on the superior facet of the greater tuberosity. It is the most commonly torn rotator cuff tendon. The critical zone near the insertion is relatively avascular.',
          ],
          pearl: 'Supraspinatus = most commonly torn rotator cuff tendon; critical zone 1 cm proximal to insertion is avascular, the site of most full-thickness tears.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/supraspinatus-muscle',
          tags: ['MRI', 'shoulder', 'anatomy', 'MSK', 'supraspinatus', 'rotator cuff', 'muscle'],
        },
      },

      {
        id: 'msk-shoulder-anat-017',
        front: {
          question: 'Axial shoulder MRI. What structure is indicated by label Q?',
          image: {
            src: '/images_msk/shoulder01.png',
            alt: 'Axial shoulder MRI with labeled structures',
            caption: 'Identify structure Q',
          },
          hint: 'Posterior rotator cuff muscle belly; infraspinous fossa',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Infraspinatus muscle' },
          ],
          findings: [
            'The infraspinatus muscle fills the infraspinous fossa below the scapular spine. It is innervated by the suprascapular nerve (C5-C6) in the spinoglenoid notch. Its tendon inserts on the middle facet of the greater tuberosity. Isolated atrophy suggests suprascapular neuropathy at the spinoglenoid notch.',
          ],
          pearl: 'Isolated infraspinatus atrophy (supraspinatus normal) = spinoglenoid notch compression of suprascapular nerve (e.g. paralabral cyst).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/infraspinatus-muscle',
          tags: ['MRI', 'shoulder', 'anatomy', 'MSK', 'infraspinatus', 'rotator cuff', 'suprascapular nerve'],
        },
      },
 ],
  },

    {
    id: 'msk-knee-anatomy',
    label: 'Knee Anatomy',
    cards: [ 
// ============================================================
// MSK Knee MRI Anatomy — Axial Cross-Section Cards
// Image: /images_msk/knee01.png
// Labels A–M on axial knee MRI
// ============================================================

{
  id: 'msk-knee-anat-001',
  front: {
    question: 'Identify structure A on this axial knee MRI.',
    image: {
      src: '/images_msk/knee01.png',
      alt: 'Axial knee MRI with labeled structures A–M',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Vastus lateralis' },
          ],
          findings: [
            'The vastus lateralis is the largest of the four quadriceps muscles, lying on the lateral aspect of the thigh. It originates from the greater trochanter and lateral lip of the linea aspera, inserting via the quadriceps tendon into the patella. On axial MRI it appears as a large muscle belly lateral to the femur in the suprapatellar region.',
          ],
          pearl: 'Largest quadriceps muscle; lateral thigh; part of the extensor mechanism.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/vastus-lateralis-muscle',
          tags: ['MRI', 'knee', 'anatomy', 'muscle', 'msk', 'quadriceps'],
        },
},

{
  id: 'msk-knee-anat-002',
  front: {
    question: 'Identify structure B on this axial knee MRI.',
    image: {
      src: '/images_msk/knee01.png',
      alt: 'Axial knee MRI with labeled structures A–M',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Iliotibial (IT) band' },
          ],
          findings: [
            'The iliotibial band is a thick longitudinal band of fascia lata running along the lateral thigh and knee, inserting on Gerdy\'s tubercle of the tibia. On axial MRI it appears as a low-signal linear structure at the lateral aspect of the knee. IT band syndrome causes lateral knee pain from repetitive friction over the lateral femoral epicondyle.',
          ],
          pearl: 'IT band inserts on Gerdy\'s tubercle; IT band syndrome = lateral knee pain at 30° flexion.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/iliotibial-band',
          tags: ['MRI', 'knee', 'anatomy', 'fascia', 'msk', 'lateral'],
        },
},

{
  id: 'msk-knee-anat-003',
  front: {
    question: 'Identify structure C on this axial knee MRI.',
    image: {
      src: '/images_msk/knee01.png',
      alt: 'Axial knee MRI with labeled structures A–M',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Biceps femoris (short and long heads)' },
          ],
          findings: [
            'The biceps femoris has two heads: the long head originates from the ischial tuberosity (common hamstring origin with semitendinosus), and the short head from the lateral lip of the linea aspera. Both insert on the fibular head. It is the lateral hamstring and a key landmark in the posterolateral corner of the knee.',
          ],
          pearl: 'Only hamstring with dual heads; inserts on fibular head; lateral hamstring. Short head supplied by common peroneal nerve (not tibial).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/biceps-femoris',
          tags: ['MRI', 'knee', 'anatomy', 'hamstring', 'muscle', 'msk', 'posterolateral'],
        },
},

{
  id: 'msk-knee-anat-004',
  front: {
    question: 'Identify structure D on this axial knee MRI.',
    image: {
      src: '/images_msk/knee01.png',
      alt: 'Axial knee MRI with labeled structures A–M',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Common peroneal nerve' },
          ],
          findings: [
            'The common peroneal (fibular) nerve is a branch of the sciatic nerve, coursing lateral to the popliteal fossa along the medial border of the biceps femoris tendon, then wrapping around the fibular neck. It is the most commonly injured nerve at the knee due to its superficial position at the fibular neck. Injury causes foot drop and loss of dorsiflexion/eversion.',
          ],
          pearl: 'Winds around fibular neck → vulnerable to injury → foot drop. Most commonly injured nerve at the knee.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/common-fibular-nerve',
          tags: ['MRI', 'knee', 'anatomy', 'nerve', 'msk', 'peroneal', 'popliteal fossa'],
        },
},

{
  id: 'msk-knee-anat-005',
  front: {
    question: 'Identify structure E on this axial knee MRI.',
    image: {
      src: '/images_msk/knee01.png',
      alt: 'Axial knee MRI with labeled structures A–M',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Tibial nerve' },
          ],
          findings: [
            'The tibial nerve is the larger terminal branch of the sciatic nerve, running through the center of the popliteal fossa superficial to the popliteal vessels. It supplies the posterior compartment of the leg and plantar foot. On axial MRI it appears as a small round structure in the posterior popliteal fat, most superficial of the neurovascular structures.',
          ],
          pearl: 'Tibial nerve is most superficial in popliteal fossa (superficial to artery and vein); supplies plantar flexors and foot intrinsics.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/tibial-nerve',
          tags: ['MRI', 'knee', 'anatomy', 'nerve', 'msk', 'popliteal fossa', 'tibial'],
        },
},

{
  id: 'msk-knee-anat-006',
  front: {
    question: 'Identify structure F on this axial knee MRI.',
    image: {
      src: '/images_msk/knee01.png',
      alt: 'Axial knee MRI with labeled structures A–M',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Popliteal artery and vein' },
          ],
          findings: [
            'The popliteal artery and vein course through the popliteal fossa between the femoral condyles, deep to the tibial nerve and popliteal vein. The artery is the deepest structure in the fossa, directly posterior to the knee joint capsule, making it vulnerable in posterior knee dislocations. On MRI, the artery appears as a flow-void (dark) structure.',
          ],
          pearl: 'Popliteal artery is deepest structure in fossa, at risk in posterior knee dislocation; always assess vascular status after knee dislocation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/popliteal-artery',
          tags: ['MRI', 'knee', 'anatomy', 'vascular', 'msk', 'popliteal fossa', 'artery'],
        },
},

{
  id: 'msk-knee-anat-007',
  front: {
    question: 'Identify structure G on this axial knee MRI.',
    image: {
      src: '/images_msk/knee01.png',
      alt: 'Axial knee MRI with labeled structures A–M',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Semitendinosus' },
          ],
          findings: [
            'The semitendinosus is a posteromedial hamstring muscle arising from the ischial tuberosity. It has a long tendon that inserts on the medial surface of the proximal tibia as part of the pes anserinus (with gracilis and sartorius). On axial MRI it appears as a round tendon-like structure in the posteromedial compartment, medial to semimembranosus.',
          ],
          pearl: 'Semitendinosus = medial hamstring; pes anserinus = Sartorius + Gracilis + Semitendinosus (Say Grace before Supper); used as graft for ACL reconstruction.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/semitendinosus',
          tags: ['MRI', 'knee', 'anatomy', 'hamstring', 'muscle', 'msk', 'posteromedial', 'pes anserinus'],
        },
},

{
  id: 'msk-knee-anat-008',
  front: {
    question: 'Identify structure H on this axial knee MRI.',
    image: {
      src: '/images_msk/knee01.png',
      alt: 'Axial knee MRI with labeled structures A–M',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Semimembranosus' },
          ],
          findings: [
            'The semimembranosus is the deeper and more anterior of the two posteromedial hamstrings, identifiable by its flat membranous proximal tendon (hence the name). It inserts primarily on the posterior medial tibial condyle with expansions forming the posteromedial capsule and oblique popliteal ligament. On axial MRI it lies deep to semitendinosus and anterolateral to it.',
          ],
          pearl: 'Semimembranosus lies anterior/deep to semitendinosus on axial MRI; its bursa (between semimembranosus and medial gastrocnemius) is the most common cause of a popliteal (Baker\'s) cyst.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/semimembranosus',
          tags: ['MRI', 'knee', 'anatomy', 'hamstring', 'muscle', 'msk', 'posteromedial'],
        },
},

{
  id: 'msk-knee-anat-009',
  front: {
    question: 'Identify structure I on this axial knee MRI.',
    image: {
      src: '/images_msk/knee01.png',
      alt: 'Axial knee MRI with labeled structures A–M',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Gracilis' },
          ],
          findings: [
            'The gracilis is a long slender muscle of the medial thigh, arising from the inferior pubic ramus and inserting on the medial tibial surface as part of the pes anserinus. It is an adductor of the hip and weak flexor of the knee. On axial MRI it appears as a small round structure on the medial aspect, medial to semitendinosus.',
          ],
          pearl: 'Part of pes anserinus (Say Grace before Supper); gracilis tendon used as autograft for ACL reconstruction alongside semitendinosus.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gracilis-muscle',
          tags: ['MRI', 'knee', 'anatomy', 'muscle', 'msk', 'medial', 'pes anserinus'],
        },
},

{
  id: 'msk-knee-anat-010',
  front: {
    question: 'Identify structure J on this axial knee MRI.',
    image: {
      src: '/images_msk/knee01.png',
      alt: 'Axial knee MRI with labeled structures A–M',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Sartorius' },
          ],
          findings: [
            'The sartorius is the longest muscle in the body, running obliquely from the ASIS across the anterior thigh to insert on the medial tibia as the most superficial component of the pes anserinus. On axial MRI at the knee level it appears as a small superficial oval structure on the anteromedial aspect. It flexes, abducts, and externally rotates the hip.',
          ],
          pearl: 'Most superficial pes anserinus tendon; longest muscle in body (ASIS → medial tibia). Pes anserinus bursitis: pain/swelling over medial proximal tibia, common in obese patients with OA.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/sartorius-muscle',
          tags: ['MRI', 'knee', 'anatomy', 'muscle', 'msk', 'medial', 'pes anserinus'],
        },
},

{
  id: 'msk-knee-anat-011',
  front: {
    question: 'Identify structure K on this axial knee MRI.',
    image: {
      src: '/images_msk/knee01.png',
      alt: 'Axial knee MRI with labeled structures A–M',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Gastrocnemius medial head' },
          ],
          findings: [
            'The medial head of gastrocnemius originates from the posterior medial femoral condyle and is larger than the lateral head. It forms the posteromedial boundary of the popliteal fossa. The semimembranosus-gastrocnemius bursa lies between it and the semimembranosus tendon, and when distended communicates with the joint to form a Baker\'s cyst.',
          ],
          pearl: 'Baker\'s cyst arises between medial gastrocnemius and semimembranosus tendons, best seen on axial/sagittal MRI in posteromedial popliteal fossa.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gastrocnemius',
          tags: ['MRI', 'knee', 'anatomy', 'muscle', 'msk', 'posteromedial', 'gastrocnemius'],
        },
},

{
  id: 'msk-knee-anat-012',
  front: {
    question: 'Identify structure L on this axial knee MRI.',
    image: {
      src: '/images_msk/knee01.png',
      alt: 'Axial knee MRI with labeled structures A–M',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Vastus medialis' },
          ],
          findings: [
            'The vastus medialis is the most medial of the quadriceps muscles, with its distal fibers (vastus medialis oblique, VMO) running obliquely to insert on the superomedial patella. The VMO is critical for maintaining patellar tracking; weakness leads to lateral patellar maltracking and patellofemoral syndrome. On axial MRI it lies anteromedial to the femur.',
          ],
          pearl: 'VMO (oblique fibers) maintains medial patellar stability; VMO atrophy → lateral patellar tilt/subluxation. Last to recover after knee injury/surgery.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/vastus-medialis-muscle',
          tags: ['MRI', 'knee', 'anatomy', 'muscle', 'msk', 'quadriceps', 'medial', 'patella'],
        },
},

{
  id: 'msk-knee-anat-013',
  front: {
    question: 'Identify structure M on this axial knee MRI.',
    image: {
      src: '/images_msk/knee01.png',
      alt: 'Axial knee MRI with labeled structures AM',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Quadriceps femoris tendon' },
          ],
          findings: [
            'The quadriceps tendon is the combined tendon of all four quadriceps muscles (rectus femoris, vastus lateralis, vastus medialis, vastus intermedius), inserting on the superior pole of the patella. It has a trilaminar structure on MRI. Tears typically occur at the patellar insertion in patients >40 years old and are associated with systemic conditions (renal failure, hyperparathyroidism, fluoroquinolone use).',
          ],
          pearl: 'Quadriceps tendon tears: >40 yo, at superior patellar pole, patella baja; vs patellar tendon tears: <40 yo, at inferior pole, patella alta.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/quadriceps-tendon',
          tags: ['MRI', 'knee', 'anatomy', 'tendon', 'msk', 'quadriceps', 'extensor mechanism'],
        },
},

{
  id: 'msk-knee-anat-014',
  front: {
    question: 'Identify structure A on this axial knee MRI.',
    image: {
      src: '/images_msk/knee02.png',
      alt: 'Axial knee MRI with structures labeled A through J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Soleus' },
          ],
          findings: [
            'The soleus arises from the posterior head and proximal shaft of the fibula and the soleal line of the tibia. It lies deep to the gastrocnemius and together they form the triceps surae. On axial MRI at the level of the proximal tibia/fibula, the soleus is the broad, flat muscle posterior to the tibiofibular interosseous membrane.',
          ],
          pearl: 'Soleus is deep to gastrocnemius; soleal veins are a common site of DVT.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/soleus-muscle',
          tags: ['MRI', 'knee', 'anatomy', 'msk', 'posterior compartment', 'identification'],
        },
},

{
  id: 'msk-knee-anat-015',
  front: {
    question: 'Identify structure B on this axial knee MRI.',
    image: {
      src: '/images_msk/knee02.png',
      alt: 'Axial knee MRI with structures labeled A through J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Gastrocnemius (lateral head)' },
          ],
          findings: [
            'The lateral head of gastrocnemius originates from the lateral femoral condyle. On axial MRI at the level of the knee joint or proximal leg, it is the posterolateral muscle belly. It is separated from the medial head by a fat plane through which the popliteal vessels and tibial nerve course.',
          ],
          pearl: 'Lateral gastrocnemius origin (lateral femoral condyle) is a common site for the fabella and for periosteal ganglion cysts.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gastrocnemius-muscle',
          tags: ['MRI', 'knee', 'anatomy', 'msk', 'posterior compartment', 'identification'],
        },
},

{
  id: 'msk-knee-anat-016',
  front: {
    question: 'Identify structure C on this axial knee MRI.',
    image: {
      src: '/images_msk/knee02.png',
      alt: 'Axial knee MRI with structures labeled A through J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Popliteal artery and vein' },
          ],
          findings: [
            'The popliteal artery is the deepest (most anterior) neurovascular structure in the popliteal fossa, lying directly against the posterior joint capsule. The popliteal vein is posterior to the artery. This relationship is clinically important as posterior knee dislocations can injure the artery.',
          ],
          pearl: 'Popliteal fossa from superficial to deep: Nerve → Vein → Artery (NVA). Artery is most anterior and most vulnerable in knee dislocation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/popliteal-artery',
          tags: ['MRI', 'knee', 'anatomy', 'msk', 'vascular', 'popliteal fossa', 'identification'],
        },
},

{
  id: 'msk-knee-anat-017',
  front: {
    question: 'Identify structure D on this axial knee MRI.',
    image: {
      src: '/images_msk/knee02.png',
      alt: 'Axial knee MRI with structures labeled A through J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Tibial nerve' },
          ],
          findings: [
            'The tibial nerve is the most superficial (posterior) neurovascular structure in the popliteal fossa. It runs superficial and lateral to the popliteal vessels before passing deep to the soleus. It supplies all muscles of the posterior leg and plantar foot.',
          ],
          pearl: 'Popliteal fossa from superficial to deep: Nerve → Vein → Artery. The tibial nerve is the larger terminal branch of the sciatic nerve (vs. common peroneal).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/tibial-nerve',
          tags: ['MRI', 'knee', 'anatomy', 'msk', 'nerve', 'popliteal fossa', 'identification'],
        },
},

{
  id: 'msk-knee-anat-018',
  front: {
    question: 'Identify structure E on this axial knee MRI.',
    image: {
      src: '/images_msk/knee02.png',
      alt: 'Axial knee MRI with structures labeled A through J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Plantaris' },
          ],
          findings: [
            'The plantaris is a small, inconstant muscle with a long thin tendon originating from the lateral supracondylar line of the femur. It runs obliquely between the gastrocnemius and soleus before inserting on the calcaneus. On axial MRI it appears as a small oval structure between the lateral gastrocnemius and soleus.',
          ],
          pearl: 'Plantaris tendon rupture ("tennis leg") mimics DVT clinically. Absent in ~7% of people; its tendon is a common autograft source for ligament reconstruction.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/plantaris-muscle-2',
          tags: ['MRI', 'knee', 'anatomy', 'msk', 'posterior compartment', 'identification'],
        },
},

{
  id: 'msk-knee-anat-019',
  front: {
    question: 'Identify structure F on this axial knee MRI.',
    image: {
      src: '/images_msk/knee02.png',
      alt: 'Axial knee MRI with structures labeled A through J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Popliteus' },
          ],
          findings: [
            'The popliteus originates from the lateral femoral condyle and inserts on the posterior tibia above the soleal line. It forms the floor of the popliteal fossa. Its tendon passes through the popliteal hiatus, a gap in the lateral meniscus attachment that should not be mistaken for a meniscal tear.',
          ],
          pearl: 'Popliteus injury is a key marker of posterolateral corner injury. The popliteal hiatus (where the tendon passes) is a normal gap in the lateral meniscus; do not overcall as a tear.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/popliteus-muscle',
          tags: ['MRI', 'knee', 'anatomy', 'msk', 'posterolateral corner', 'identification'],
        },
},

{
  id: 'msk-knee-anat-020',
  front: {
    question: 'Identify structure G on this axial knee MRI.',
    image: {
      src: '/images_msk/knee02.png',
      alt: 'Axial knee MRI with structures labeled A through J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Gastrocnemius (medial head)' },
          ],
          findings: [
            'The medial head of gastrocnemius originates from the medial femoral condyle and is larger than the lateral head. A bursa between its tendon and the semimembranosus tendon, when distended, forms a Baker\'s (popliteal) cyst.',
          ],
          pearl: 'Baker\'s cyst forms between the medial gastrocnemius tendon and the semimembranosus tendon; posteromedial location is the key to identifying it on MRI.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gastrocnemius-muscle',
          tags: ['MRI', 'knee', 'anatomy', 'msk', 'posterior compartment', 'baker\'s cyst', 'identification'],
        },
},

{
  id: 'msk-knee-anat-021',
  front: {
    question: 'Identify structure H on this axial knee MRI.',
    image: {
      src: '/images_msk/knee02.png',
      alt: 'Axial knee MRI with structures labeled A through J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Semitendinosus tendon' },
          ],
          findings: [
            'The semitendinosus tendon is long and slender, inserting on the medial surface of the proximal tibia as part of the pes anserinus. On axial MRI it appears as a small round low-signal structure in the posteromedial soft tissues, posterior to gracilis and sartorius.',
          ],
          pearl: 'Pes anserinus from anterior to posterior: Sartorius → Gracilis → Semitendinosus ("Say Grace before Tea"). Semitendinosus is commonly harvested for ACL reconstruction.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/semitendinosus-muscle',
          tags: ['MRI', 'knee', 'anatomy', 'msk', 'hamstring', 'pes anserinus', 'identification'],
        },
},

{
  id: 'msk-knee-anat-022',
  front: {
    question: 'Identify structure I on this axial knee MRI.',
    image: {
      src: '/images_msk/knee02.png',
      alt: 'Axial knee MRI with structures labeled A through J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Sartorius tendon' },
          ],
          findings: [
            'The sartorius is the longest muscle in the body, originating from the ASIS and inserting via a broad aponeurosis on the medial proximal tibia. It is the most anterior of the pes anserinus tendons, curving anteromedially as a thin low-signal structure on axial MRI.',
          ],
          pearl: 'Pes anserinus order anterior to posterior: Sartorius → Gracilis → Semitendinosus. Pes anserine bursitis causes medial knee pain below the joint line, classically in obese patients with OA.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/sartorius-muscle',
          tags: ['MRI', 'knee', 'anatomy', 'msk', 'pes anserinus', 'medial knee', 'identification'],
        },
},

{
  id: 'msk-knee-anat-023',
  front: {
    question: 'Identify structure J on this axial knee MRI.',
    image: {
      src: '/images_msk/knee02.png',
      alt: 'Axial knee MRI with structures labeled A through J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Gracilis tendon' },
          ],
          findings: [
            'The gracilis is a thin strap muscle of the medial thigh (adductor group) inserting on the medial proximal tibia between the sartorius and semitendinosus as part of the pes anserinus. Its tendon is slender and lies between sartorius anteriorly and semitendinosus posteriorly on axial MRI.',
          ],
          pearl: 'Gracilis is the middle pes anserinus tendon (Sartorius → Gracilis → Semitendinosus). Co-harvested with semitendinosus for hamstring-graft ACL reconstruction.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gracilis-muscle',
          tags: ['MRI', 'knee', 'anatomy', 'msk', 'pes anserinus', 'medial knee', 'identification'],
        },
},

    ]
  },

      {
    id: 'msk-ankle-anatomy',
    label: 'Ankle Anatomy',
    cards: [ 
// ============================================================
// MSK — Ankle MRI Anatomy: Image-Based Identification Cards
// ankle01.png — Axial MRI ankle, structures A–G
// IDs: msk-ankle-anat-001 to msk-ankle-anat-007
// ============================================================

{
  id: 'msk-ankle-anat-001',
  front: {
    question: 'Ankle MRI axial image: identify structure A.',
    image: {
      src: '/images_msk/ankle01.png',
      alt: 'Axial ankle MRI with labeled structures A–G',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Tibialis posterior tendon' },
          ],
          findings: [
            'The tibialis posterior tendon is the most medial and largest of the three medial ankle tendons. It runs posterior to the medial malleolus and inserts primarily onto the navicular tuberosity. It is the most commonly torn tendon in the ankle, causing adult-acquired flatfoot deformity.',
          ],
          pearl: 'Tom, Dick, And Nervous Harry: Tibialis posterior → Flexor Digitorum Longus → Artery/Vein → Nerve → Flexor Hallucis Longus, from anterior to posterior behind the medial malleolus.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/tibialis-posterior-muscle',
          tags: ['MRI', 'ankle', 'anatomy', 'tendon', 'medial', 'msk'],
        },
},

{
  id: 'msk-ankle-anat-002',
  front: {
    question: 'Ankle MRI axial image: identify structure B.',
    image: {
      src: '/images_msk/ankle01.png',
      alt: 'Axial ankle MRI with labeled structures A–G',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Flexor digitorum longus tendon' },
          ],
          findings: [
            'The flexor digitorum longus (FDL) tendon is the middle of the three medial compartment tendons. It lies between tibialis posterior anteriorly and the neurovascular bundle posteriorly. Isolated FDL tears are uncommon and often associated with tibialis posterior pathology.',
          ],
          pearl: 'FDL is the "D" in Tom, Dick, And Nervous Harry; second from anterior in the medial retromalleolar groove.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/flexor-digitorum-longus-muscle',
          tags: ['MRI', 'ankle', 'anatomy', 'tendon', 'medial', 'msk'],
        },
},

{
  id: 'msk-ankle-anat-003',
  front: {
    question: 'Ankle MRI axial image: identify structure C.',
    image: {
      src: '/images_msk/ankle01.png',
      alt: 'Axial ankle MRI with labeled structures A–G',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Flexor hallucis longus tendon' },
          ],
          findings: [
            'The flexor hallucis longus (FHL) tendon is the most posterior and lateral of the medial compartment tendons. It runs in a fibro-osseous tunnel between the medial and lateral talar tubercles. FHL tenosynovitis is common in ballet dancers ("dancer\'s tendinitis") and presents with posteromedial ankle pain.',
          ],
          pearl: 'FHL is the most posterior medial tendon ("Harry" in the mnemonic); runs between the talar tubercles. Stenosing tenosynovitis = classic ballet dancer injury.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/flexor-hallucis-longus-tendon',
          tags: ['MRI', 'ankle', 'anatomy', 'tendon', 'medial', 'msk'],
        },
},

{
  id: 'msk-ankle-anat-004',
  front: {
    question: 'Ankle MRI axial image: identify structure D.',
    image: {
      src: '/images_msk/ankle01.png',
      alt: 'Axial ankle MRI with labeled structures A–G',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Peroneus longus tendon' },
          ],
          findings: [
            'The peroneus longus tendon lies posterior to peroneus brevis at the level of the lateral malleolus, then crosses the plantar foot to insert on the medial cuneiform and base of the first metatarsal. On axial MRI, peroneus longus is typically posterolateral to peroneus brevis in the retromalleolar groove.',
          ],
          pearl: 'Peroneus longus is posterior/lateral to brevis at the fibular groove. Longitudinal split tears of peroneus longus often occur at the peroneal tubercle of the calcaneus.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/peroneus-longus-muscle',
          tags: ['MRI', 'ankle', 'anatomy', 'tendon', 'lateral', 'peroneal', 'msk'],
        },
},

{
  id: 'msk-ankle-anat-005',
  front: {
    question: 'Ankle MRI axial image: identify structure E.',
    image: {
      src: '/images_msk/ankle01.png',
      alt: 'Axial ankle MRI with labeled structures A–G',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Peroneus brevis tendon' },
          ],
          findings: [
            'The peroneus brevis tendon is anteromedial to peroneus longus in the retromalleolar groove and inserts on the base of the 5th metatarsal. It is more commonly torn than peroneus longus, typically showing a C-shaped or split morphology wrapping around the fibula. Peroneus brevis tears are strongly associated with superior peroneal retinaculum tears.',
          ],
          pearl: 'Brevis is anterior/medial to longus at the fibula; inserts on base of 5th MT. C-shaped or split tendon on axial MRI = longitudinal split tear of peroneus brevis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/peroneus-brevis-muscle',
          tags: ['MRI', 'ankle', 'anatomy', 'tendon', 'lateral', 'peroneal', 'msk'],
        },
},

{
  id: 'msk-ankle-anat-006',
  front: {
    question: 'Ankle MRI axial image: identify structure F.',
    image: {
      src: '/images_msk/ankle01.png',
      alt: 'Axial ankle MRI with labeled structures A–G',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Posterior tibial artery and vein' },
          ],
          findings: [
            'The posterior tibial neurovascular bundle (artery, paired veins, and tibial nerve) runs between the FDL and FHL tendons in the medial compartment. The artery is the "A" in "Tom, Dick, And Nervous Harry." It provides the dominant blood supply to the plantar foot and heel.',
          ],
          pearl: '"And" in Tom, Dick, And Nervous Harry = Artery (posterior tibial) + paired veins, between FDL and FHL. Tarsal tunnel syndrome compresses the tibial nerve here.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/posterior-tibial-artery',
          tags: ['MRI', 'ankle', 'anatomy', 'vascular', 'medial', 'msk'],
        },
},

{
  id: 'msk-ankle-anat-007',
  front: {
    question: 'Ankle MRI axial image: identify structure G.',
    image: {
      src: '/images_msk/ankle01.png',
      alt: 'Axial ankle MRI with labeled structures A–G',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Posterior tibial vein' },
          ],
          findings: [
            'The posterior tibial veins (typically paired) accompany the posterior tibial artery in the medial compartment tarsal tunnel. They are identified as low-signal tubular structures flanking the artery on MRI. Deep vein thrombosis of the posterior tibial veins is a recognized cause of medial ankle pain and tarsal tunnel syndrome.',
          ],
          pearl: 'Paired posterior tibial veins bracket the artery in the medial compartment; DVT here can mimic or cause tarsal tunnel syndrome.',
          tags: ['MRI', 'ankle', 'anatomy', 'vascular', 'medial', 'msk'],
        },
},

{
  id: 'msk-ankle-anat-008',
  front: {
    question: 'Name the structure labeled A on this ankle MRI axial image.',
    image: {
      src: '/images_msk/ankle02.png',
      alt: 'Axial ankle MRI with labeled tendons A-J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Tibialis posterior tendon' },
          ],
          findings: [
            'The tibialis posterior is the largest and most medial tendon in the posteromedial compartment, immediately posterior to the medial malleolus. It is the most commonly injured ankle tendon. On MRI it should be round and 2× the size of the adjacent FDL. Rupture causes adult-acquired flatfoot deformity.',
          ],
          pearl: 'TP tendon is the most common tendon to rupture at the ankle; look for it medial to FDL (mnemonic "Tom, Dick, AND Very Nervous Harry": TP, FDL, posterior tibial artery/vein, nerve, FHL).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/tibialis-posterior-muscle',
          tags: ['MRI', 'ankle', 'tendon', 'anatomy', 'msk'],
        },
},
{
  id: 'msk-ankle-anat-009',
  front: {
    question: 'Name the structure labeled B on this ankle MRI axial image.',
    image: {
      src: '/images_msk/ankle02.png',
      alt: 'Axial ankle MRI with labeled tendons A-J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Flexor digitorum longus (FDL) tendon' },
          ],
          findings: [
            'FDL lies in the posteromedial compartment, between tibialis posterior and the neurovascular bundle. It passes behind the medial malleolus and divides to insert into the distal phalanges of digits 2-5. It is the thinnest of the three posteromedial tendons.',
          ],
          pearl: 'Mnemonic for posteromedial order (medial → lateral), "Tom, Dick, AND Very Nervous Harry": Tibialis posterior, Digitorum longus, posterior tibial Artery, Vein, Nerve, Hallucis longus.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/flexor-digitorum-longus-muscle',
          tags: ['MRI', 'ankle', 'tendon', 'anatomy', 'msk'],
        },
},
{
  id: 'msk-ankle-anat-010',
  front: {
    question: 'Name the structure labeled C on this ankle MRI axial image.',
    image: {
      src: '/images_msk/ankle02.png',
      alt: 'Axial ankle MRI with labeled tendons A-J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Flexor hallucis longus (FHL) tendon' },
          ],
          findings: [
            'FHL is the most lateral of the posteromedial tendons, running in a groove on the posterior talus and sustentaculum tali before inserting on the distal phalanx of the great toe. It is the largest posteromedial tendon. FHL tenosynovitis is common in ballet dancers ("dancer\'s tendinitis").',
          ],
          pearl: 'FHL runs in a fibro-osseous tunnel between the medial and lateral talar tubercles; a os trigonum can compress it posteriorly, a key association with posterior ankle impingement.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/flexor-hallucis-longus',
          tags: ['MRI', 'ankle', 'tendon', 'anatomy', 'msk'],
        },
},
{
  id: 'msk-ankle-anat-011',
  front: {
    question: 'Name the structure labeled D on this ankle MRI axial image.',
    image: {
      src: '/images_msk/ankle02.png',
      alt: 'Axial ankle MRI with labeled tendons A-J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Plantaris tendon' },
          ],
          findings: [
            'The plantaris is a small, vestigial muscle with a long thin tendon that runs medial to the Achilles between the gastrocnemius and soleus. On MRI it appears as a tiny round low-signal focus anteromedial to the Achilles. It is absent in ~10% of individuals and is commonly harvested for tendon grafts.',
          ],
          pearl: 'Plantaris rupture can mimic a partial Achilles tear clinically; on MRI, look for fluid/hematoma between the Achilles and soleus with an intact Achilles, the plantaris is the culprit.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/plantaris-muscle-2',
          tags: ['MRI', 'ankle', 'tendon', 'anatomy', 'msk'],
        },
},
{
  id: 'msk-ankle-anat-012',
  front: {
    question: 'Name the structure labeled E on this ankle MRI axial image.',
    image: {
      src: '/images_msk/ankle02.png',
      alt: 'Axial ankle MRI with labeled tendons A-J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Achilles tendon' },
          ],
          findings: [
            'The Achilles is the largest and strongest tendon in the body, formed by the gastrocnemius and soleus. It lacks a true synovial sheath (surrounded instead by a paratenon). Normal MRI appearance: uniform low T2 signal, flat or concave anterior margin. The critical zone of relative avascularity is 2-6 cm proximal to insertion.',
          ],
          pearl: 'Achilles tendon rupture most often occurs 2-6 cm proximal to the calcaneal insertion (watershed zone); MRI shows discontinuity, T2 hyperintensity, and tendon thickening or gap.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/achilles-tendon',
          tags: ['MRI', 'ankle', 'tendon', 'anatomy', 'msk'],
        },
},
{
  id: 'msk-ankle-anat-013',
  front: {
    question: 'Name the structure labeled F on this ankle MRI axial image.',
    image: {
      src: '/images_msk/ankle02.png',
      alt: 'Axial ankle MRI with labeled tendons A-J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Peroneus brevis tendon' },
          ],
          findings: [
            'Peroneus brevis lies anterior to peroneus longus in the retromalleolar groove posterior to the lateral malleolus, and inserts on the base of the 5th metatarsal. It is the more medial/anterior of the two peroneal tendons at the level of the lateral malleolus. Brevis tears are more common than longus tears.',
          ],
          pearl: 'Peroneus brevis tears classically appear as a C-shaped or split tendon ("boomerang" sign) wrapping around the peroneus longus on axial MRI; most common site is at the lateral malleolus.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/peroneus-brevis',
          tags: ['MRI', 'ankle', 'tendon', 'anatomy', 'msk', 'lateral'],
        },
},
{
  id: 'msk-ankle-anat-014',
  front: {
    question: 'Name the structure labeled G on this ankle MRI axial image.',
    image: {
      src: '/images_msk/ankle02.png',
      alt: 'Axial ankle MRI with labeled tendons A-J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Peroneus longus tendon' },
          ],
          findings: [
            'Peroneus longus lies posterior to peroneus brevis in the retromalleolar groove at the level of the lateral malleolus, then passes inferior to the peroneal trochlea and under the cuboid to insert on the base of the 1st metatarsal and medial cuneiform. It everts and plantarflexes the foot.',
          ],
          pearl: 'Peroneus longus is the posterior/lateral peroneal tendon at the fibula; it passes under the cuboid. An "os peroneum" (sesamoid in the tendon) that fractures is a clue to a peroneus longus tear.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/peroneus-longus',
          tags: ['MRI', 'ankle', 'tendon', 'anatomy', 'msk', 'lateral'],
        },
},
{
  id: 'msk-ankle-anat-015',
  front: {
    question: 'Name the structure labeled H on this ankle MRI axial image.',
    image: {
      src: '/images_msk/ankle02.png',
      alt: 'Axial ankle MRI with labeled tendons A-J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Extensor digitorum longus (EDL) tendon' },
          ],
          findings: [
            'EDL is in the anterior compartment, lateral to extensor hallucis longus. It passes under the superior and inferior extensor retinacula and inserts via four slips into the dorsal aspects of digits 2-5. On axial MRI it appears as multiple small oval tendons lateral to EHL.',
          ],
          pearl: 'Anterior compartment order (medial → lateral): Tibialis anterior, EHL, EDL, peroneus tertius. Anterior tendons rarely tear in isolation; injury usually follows severe ankle trauma or forced plantarflexion.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/extensor-digitorum-longus',
          tags: ['MRI', 'ankle', 'tendon', 'anatomy', 'msk', 'anterior'],
        },
},
{
  id: 'msk-ankle-anat-016',
  front: {
    question: 'Name the structure labeled I on this ankle MRI axial image.',
    image: {
      src: '/images_msk/ankle02.png',
      alt: 'Axial ankle MRI with labeled tendons A-J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Extensor hallucis longus (EHL) tendon' },
          ],
          findings: [
            'EHL lies in the anterior compartment between tibialis anterior (medially) and EDL (laterally). It passes under the extensor retinacula and inserts on the dorsal base of the distal phalanx of the great toe. EHL tenosynovitis is associated with tight footwear and overuse.',
          ],
          pearl: 'EHL is the middle anterior tendon (between tibialis anterior and EDL). Isolated EHL rupture is rare but can occur from lacerations or direct trauma to the dorsum of the foot.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/extensor-hallucis-longus',
          tags: ['MRI', 'ankle', 'tendon', 'anatomy', 'msk', 'anterior'],
        },
},
{
  id: 'msk-ankle-anat-017',
  front: {
    question: 'Name the structure labeled J on this ankle MRI axial image.',
    image: {
      src: '/images_msk/ankle02.png',
      alt: 'Axial ankle MRI with labeled tendons A-J',
    },
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Tibialis anterior tendon' },
          ],
          findings: [
            'Tibialis anterior is the largest and most medial anterior compartment tendon. It passes under the superior and inferior extensor retinacula and inserts on the medial cuneiform and base of the 1st metatarsal. It is the primary dorsiflexor of the foot. Rupture causes foot drop and a palpable gap at the ankle.',
          ],
          pearl: 'Tibialis anterior is the most commonly ruptured anterior ankle tendon; spontaneous rupture occurs in older patients (>60) with minimal trauma, presenting with foot drop and a visible bulge from tendon retraction.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/tibialis-anterior',
          tags: ['MRI', 'ankle', 'tendon', 'anatomy', 'msk', 'anterior'],
        },
},
    ]
  },


      {
    id: 'msk-wrist-anatomy',
    label: 'Wrist Anatomy',
    cards: [
       // ============================================================
// MSK — Wrist MRI Anatomy: Extensor Compartments
// Cards: msk-wrist-anat-001 to msk-wrist-anat-006
// ============================================================

{
  id: 'msk-wrist-anat-001',
  front: {
    question: 'Name the structure(s) labeled I on this wrist MRI axial image.',
    image: {
      src: '/images_msk/wrist01.png',
      alt: 'Axial wrist MRI with extensor compartments labeled I–VI',
      caption: 'Identify label I',
    },
    hint: 'First extensor compartment (radial side)',
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Extensor Pollicis Brevis (EPB) & Abductor Pollicis Longus (APL)' },
          ],
          findings: [
            'The 1st extensor compartment lies over the radial styloid and contains APL and EPB. These tendons travel through a shared fibro-osseous tunnel and are the structures involved in de Quervain tenosynovitis. On axial MRI they appear as two small oval low-signal tendons at the radial margin of the wrist.',
          ],
          pearl: '1st compartment = APL + EPB → de Quervain tenosynovitis. APL is the more volar/radial of the two.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/de-quervain-tenosynovitis',
          tags: ['MRI', 'wrist', 'anatomy', 'extensor tendons', 'MSK'],
        },
},

{
  id: 'msk-wrist-anat-002',
  front: {
    question: 'Name the structure(s) labeled II on this wrist MRI axial image.',
    image: {
      src: '/images_msk/wrist01.png',
      alt: 'Axial wrist MRI with extensor compartments labeled I–VI',
      caption: 'Identify label II',
    },
    hint: 'Second extensor compartment, just ulnar to the radial styloid',
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Extensor Carpi Radialis Longus (ECRL) & Extensor Carpi Radialis Brevis (ECRB)' },
          ],
          findings: [
            'The 2nd extensor compartment contains ECRL and ECRB, which insert on the bases of the 2nd and 3rd metacarpals respectively. They run dorsal to the radial styloid in the groove between the radial styloid and Lister\'s tubercle. ECRB is the more ulnar and slightly more volar tendon.',
          ],
          pearl: '2nd compartment = ECRL + ECRB. ECRL → 2nd MC base; ECRB → 3rd MC base.',
          tags: ['MRI', 'wrist', 'anatomy', 'extensor tendons', 'MSK'],
        },
},

{
  id: 'msk-wrist-anat-003',
  front: {
    question: 'Name the structure labeled III on this wrist MRI axial image.',
    image: {
      src: '/images_msk/wrist01.png',
      alt: 'Axial wrist MRI with extensor compartments labeled I–VI',
      caption: 'Identify label III',
    },
    hint: 'Passes around Lister\'s tubercle',
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Extensor Pollicis Longus (EPL)' },
          ],
          findings: [
            'The 3rd extensor compartment contains only EPL. It uses Lister\'s tubercle as a pulley to change direction radially toward the thumb. EPL rupture is a classic complication of non-displaced distal radius fractures and long-term corticosteroid use, due to ischemia at the tubercle.',
          ],
          pearl: 'EPL wraps around Lister\'s tubercle → rupture after distal radius fracture (even non-displaced). Sole occupant of 3rd compartment.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/extensor-pollicis-longus',
          tags: ['MRI', 'wrist', 'anatomy', 'extensor tendons', 'MSK', 'EPL rupture'],
        },
},

{
  id: 'msk-wrist-anat-004',
  front: {
    question: 'Name the structure(s) labeled IV on this wrist MRI axial image.',
    image: {
      src: '/images_msk/wrist01.png',
      alt: 'Axial wrist MRI with extensor compartments labeled I–VI',
      caption: 'Identify label IV',
    },
    hint: 'Largest extensor compartment (central dorsum)',
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Extensor Digitorum (ED) & Extensor Indicis (EI)' },
          ],
          findings: [
            'The 4th extensor compartment is the largest and most central, lying just ulnar to Lister\'s tubercle. It contains the four slips of extensor digitorum communis and the extensor indicis, which lies ulnar and deep to ED. EI allows independent index finger extension.',
          ],
          pearl: '4th compartment = ED (×4 slips) + EI. EI is ulnar and deep to ED; enables independent index extension.',
          tags: ['MRI', 'wrist', 'anatomy', 'extensor tendons', 'MSK'],
        },
},

{
  id: 'msk-wrist-anat-005',
  front: {
    question: 'Name the structure labeled V on this wrist MRI axial image.',
    image: {
      src: '/images_msk/wrist01.png',
      alt: 'Axial wrist MRI with extensor compartments labeled I–VI',
      caption: 'Identify label V',
    },
    hint: 'Overlies the distal radioulnar joint',
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Extensor Digiti Minimi (EDM)' },
          ],
          findings: [
            'The 5th extensor compartment contains the extensor digiti minimi, which runs over the distal radioulnar joint (DRUJ). Its position directly over the DRUJ makes it a landmark on axial wrist MRI. EDM tenosynovitis or tears are associated with rheumatoid arthritis.',
          ],
          pearl: '5th compartment = EDM, overlies the DRUJ. Landmark for DRUJ on axial wrist MRI; affected early in RA.',
          tags: ['MRI', 'wrist', 'anatomy', 'extensor tendons', 'MSK', 'DRUJ'],
        },
},

{
  id: 'msk-wrist-anat-006',
  front: {
    question: 'Name the structure labeled VI on this wrist MRI axial image.',
    image: {
      src: '/images_msk/wrist01.png',
      alt: 'Axial wrist MRI with extensor compartments labeled I–VI',
      caption: 'Identify label VI',
    },
    hint: 'Most ulnar extensor compartment (groove on the ulnar head)',
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Extensor Carpi Ulnaris (ECU)' },
          ],
          findings: [
            'The 6th extensor compartment contains only the ECU, held in a groove on the dorsum of the ulnar head by the ECU subsheath. ECU instability or subsheath tears cause painful snapping on forearm rotation and are common in racquet sport athletes. The tendon inserts at the base of the 5th metacarpal.',
          ],
          pearl: '6th compartment = ECU. Held by ECU subsheath in ulnar groove. Subsheath tear → ECU instability (snapping, ulnar-sided wrist pain in athletes).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/extensor-carpi-ulnaris',
          tags: ['MRI', 'wrist', 'anatomy', 'extensor tendons', 'MSK', 'ECU instability'],
        },
},
// ============================================================
// MSK Wrist Anatomy — Hand XR Carpal Bones (hand01.jpg)
// Cards: msk-wrist-anat-007 through msk-wrist-anat-013
// ============================================================

{
  id: 'msk-wrist-anat-007',
  front: {
    question: 'Name the carpal bone labeled #1 on this hand XR.',
  image: {
      src: '/images_msk/wrist02.png',
    },  
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Scaphoid' },
          ],
          findings: [
            'The scaphoid is the largest bone of the proximal carpal row and the most commonly fractured carpal bone. It articulates with the radius proximally and bridges both carpal rows, making it biomechanically vulnerable. Its blood supply enters distally, so waist/proximal pole fractures risk avascular necrosis.',
          ],
          pearl: 'Most commonly fractured carpal bone; proximal pole AVN risk due to retrograde blood supply.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/scaphoid',
          tags: ['XR', 'wrist', 'anatomy', 'carpals', 'msk'],
        },
},
{
  id: 'msk-wrist-anat-008',
  front: {
    question: 'Name the carpal bone labeled #2 on this hand XR.',
    image: {
      src: '/images_msk/wrist02.png',
    },  
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Lunate' },
          ],
          findings: [
            'The lunate is the central bone of the proximal carpal row and is the most commonly dislocated carpal bone. On lateral XR, it has a crescent (moon-like) shape. Perilunate and lunate dislocations are high-yield trauma findings; in lunate dislocation the lunate tilts volarly and loses its articulation with the capitate.',
          ],
          pearl: 'Most commonly dislocated carpal bone; "spilled teacup" sign on lateral XR indicates lunate dislocation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lunate',
          tags: ['XR', 'wrist', 'anatomy', 'carpals', 'msk'],
        },
},
{
  id: 'msk-wrist-anat-009',
  front: {
    question: 'Name the carpal bone(s) labeled #3 on this hand XR.',
    image: {
      src: '/images_msk/wrist02.png',
    },  
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Triquetrum (+ Pisiform)' },
          ],
          findings: [
            'The triquetrum is the most ulnar bone of the proximal carpal row, best seen on oblique views. The pisiform is a sesamoid bone embedded in the flexor carpi ulnaris tendon and overlies the triquetrum on PA views. Triquetral chip fractures (dorsal cortical avulsions) are the second most common carpal fracture.',
          ],
          pearl: 'Triquetral dorsal chip fracture = 2nd most common carpal fracture; best seen on lateral XR.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/triquetrum',
          tags: ['XR', 'wrist', 'anatomy', 'carpals', 'msk'],
        },
},
{
  id: 'msk-wrist-anat-010',
  front: {
    question: 'Name the carpal bone labeled #4 on this hand XR.',
    image: {
      src: '/images_msk/wrist02.png',
    },  
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Trapezium' },
          ],
          findings: [
            'The trapezium is the most radial bone of the distal carpal row, articulating with the first metacarpal at the carpometacarpal (CMC) joint, the most mobile CMC joint. This joint is the classic site of basal joint osteoarthritis (Bennett/Rolando fractures occur here). The trapezium also forms the lateral wall of the carpal tunnel.',
          ],
          pearl: 'Trapezium = thumb CMC joint; site of Bennett fracture-dislocation and basal joint OA.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/trapezium',
          tags: ['XR', 'wrist', 'anatomy', 'carpals', 'msk'],
        },
},
{
  id: 'msk-wrist-anat-011',
  front: {
    question: 'Name the carpal bone labeled #5 on this hand XR.',
    image: {
      src: '/images_msk/wrist02.png',
    },  
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Trapezoid' },
          ],
          findings: [
            'The trapezoid is the smallest distal carpal bone, wedge-shaped and tightly articulating with the second metacarpal. It is the least commonly fractured carpal bone due to its protected position. It lies between the trapezium radially and the capitate ulnarly.',
          ],
          pearl: 'Trapezoid = least commonly fractured carpal bone; articulates with 2nd metacarpal.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/trapezoid',
          tags: ['XR', 'wrist', 'anatomy', 'carpals', 'msk'],
        },
},
{
  id: 'msk-wrist-anat-012',
  front: {
    question: 'Name the carpal bone labeled #6 on this hand XR.',
    image: {
      src: '/images_msk/wrist02.png',
    },  
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Capitate' },
          ],
          findings: [
            'The capitate is the largest carpal bone and the keystone of the wrist, located centrally in the distal row. It articulates with the lunate proximally and the third metacarpal distally. In perilunate dislocations, the capitate dislocates relative to the lunate. The capitate is also a site of avascular necrosis (though rarer than the scaphoid).',
          ],
          pearl: 'Largest carpal bone; central keystone of the wrist; involved in perilunate dislocation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/capitate',
          tags: ['XR', 'wrist', 'anatomy', 'carpals', 'msk'],
        },
},
{
  id: 'msk-wrist-anat-013',
  front: {
    question: 'Name the carpal bone labeled #7 on this hand XR.',
    image: {
      src: '/images_msk/wrist02.png',
    },  
  },
  back: {
          questionType: 'define',
          parts: [
          { label: 'Identified structure', value: 'Hamate' },
          ],
          findings: [
            'The hamate is the most ulnar bone of the distal carpal row, identifiable by its hook (hamulus) projecting volarly. Hook of hamate fractures occur in racket/club sports (golf, tennis, baseball) and are occult on PA XR, best seen on carpal tunnel view or CT. The ulnar nerve and artery pass through Guyon\'s canal immediately adjacent to the hook.',
          ],
          pearl: 'Hook of hamate fracture = racket/club sports; occult on PA XR, use CT or carpal tunnel view.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hamate',
          tags: ['XR', 'wrist', 'anatomy', 'carpals', 'msk'],
        },
},

    ]
  },


  {
    id: 'msk-trauma-named',
    label: 'Named Fractures & Eponyms',
    cards: [
      {
        id: 'msk-trauma-named-001',
        front: {
          question: 'What is a Colles fracture and what is the typical mechanism?',
          hint: 'Most common distal forearm injury',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Colles fracture', value: 'Distal radius fracture with dorsal angulation, typically intra-articular.' },
          { label: 'Typical mechanism', value: 'Fall on outstretched hand (FOOSH).' },
          ],
          findings: [
            'Colles fracture is the most common injury to the distal forearm, usually occurring in older patients after low-energy falls. An associated ulnar styloid fracture is common. Volar tilt of the distal radius is lost, which is important to correct surgically. Normal volar tilt is approximately 11°.',
          ],
          pearl: 'Colles = dorsal angulation ("Collie Dogs like it Outside"). Smith = volar angulation (reverse Colles). Barton = oblique intra-articular rim fracture with radiocarpal dislocation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/colles-fracture',
          tags: ['trauma', 'wrist', 'distal-radius', 'eponym'],
        },
      },
      {
        id: 'msk-trauma-named-002',
        front: {
          question: 'What is a Monteggia fracture-dislocation and what is its hallmark?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Monteggia fracture-dislocation', value: 'Proximal ulnar fracture combined with radial head dislocation at the elbow.' },
          { label: 'Hallmark', value: 'The direction of radial head dislocation follows the direction of ulnar fracture angulation; most commonly seen with anterior radial head dislocation.' },
          ],
          findings: [
            'Monteggia fracture is a classic forearm ring/pretzel injury: the forearm breaks in two places. The radiograph of the elbow must always be included when a forearm fracture is seen.',
          ],
          pearl: 'Mnemonic MUGR: Monteggia = Ulna fracture + radial head dislocation. Galeazzi = distal Radius fracture + DRUJ dislocation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/monteggia-fracture-dislocation',
          tags: ['trauma', 'forearm', 'eponym', 'elbow'],
        },
      },
      {
        id: 'msk-trauma-named-003',
        front: {
          question: 'What is a Galeazzi fracture-dislocation?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Galeazzi fracture-dislocation', value: 'Fracture of the distal third of the radial shaft with dislocation of the distal radioulnar joint (DRUJ).' },
          ],
          findings: [
            'The Galeazzi injury is the counterpart to Monteggia. It involves the radial shaft (typically the junction of the middle and distal thirds) plus disruption of the DRUJ. The distal ulna dislocates, usually anteriorly. It requires operative fixation given the high rate of mal-union with conservative treatment.',
          ],
          pearl: 'MUGR mnemonic: Galeazzi = Radius fracture + DRUJ dislocation. Essex-Lopresti = radial head fracture + DRUJ dislocation + interosseous membrane tear.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/galeazzi-fracture-dislocation',
          tags: ['trauma', 'forearm', 'eponym', 'wrist'],
        },
      },
      {
        id: 'msk-trauma-named-004',
        front: {
          question: 'What is a Jones fracture and why does it carry a worse prognosis than a metatarsal base avulsion?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Jones fracture', value: 'A fracture at the metaphyseal-diaphyseal junction of the fifth metatarsal (zone 2).' },
          { label: 'Why it carries a worse prognosis', value: 'Zone 2 has reduced blood supply compared to the zone 1 avulsion, leading to a higher risk of non-union and often requiring operative fixation.' },
          ],
          findings: [
            'The proximal fifth metatarsal is divided into three zones. Zone 1 (avulsion at the most proximal base) is caused by the peroneus brevis/plantar aponeurosis and heals well with conservative treatment. Zone 3 is the diaphysis and is typically a stress fracture.',
          ],
          pearl: 'Jones fracture = zone 2 = metaphyseal-diaphyseal junction = poor blood supply = high non-union risk. Zone 1 avulsion = conservative. Zone 3 stress fracture = common in athletes.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/jones-fracture',
          tags: ['trauma', 'foot', 'metatarsal', 'eponym'],
        },
      },
      {
        id: 'msk-trauma-named-005',
        front: {
          question: 'What is a Lisfranc fracture-dislocation and what is the key radiographic alignment sign?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Lisfranc fracture-dislocation', value: 'A fracture-dislocation of the tarsometatarsal (Lisfranc) joint, stabilized primarily by the Lisfranc ligament (medial cuneiform to 2nd metatarsal base).' },
          { label: 'Key radiographic alignment sign', value: 'On the frontal view, the medial border of the 2nd metatarsal must align with the medial border of the 2nd cuneiform. On the oblique view, the medial border of the 4th metatarsal must align with the medial border of the cuboid. A "fleck sign" (small avulsion at the 2nd metatarsal base) is pathognomonic.' },
          ],
          findings: [
            'Lisfranc injuries range from subtle ligamentous tears to frank dislocations. Weight-bearing views are most sensitive.',
          ],
          pearl: 'If the gap between the 1st and 2nd metatarsal bases is >2 mm on weight-bearing, suspect Lisfranc injury. Missed Lisfranc = debilitating osteoarthritis. Unstable injuries need surgical fixation.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lisfranc-fracture-dislocation',
          tags: ['trauma', 'foot', 'midfoot', 'eponym'],
        },
      },
      {
        id: 'msk-trauma-named-006',
        front: {
          question: 'What is a Maisonneuve fracture and why can it be missed on ankle radiographs?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Maisonneuve fracture', value: 'High proximal fibular fracture associated with interosseous membrane tear and medial malleolar fracture or deltoid ligament disruption.' },
          { label: 'Why it can be missed', value: 'Ankle radiographs show only widening of the medial clear space or a medial malleolar fracture; the proximal fibular fracture (at or above the fibular neck) is far from the ankle and not included on standard ankle views.' },
          ],
          findings: [
            'The Maisonneuve fracture results from an external rotation force on the talus. If the ankle mortise is widened without a visible fibular fracture, full-length tibia-fibula radiographs are mandatory.',
          ],
          pearl: 'Always image the full fibula if the medial clear space is widened but no distal fibular fracture is seen. The fibular fracture may be at the fibular neck, far from the ankle.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/maisonneuve-fracture',
          tags: ['trauma', 'ankle', 'fibula', 'eponym'],
        },
      },
      {
        id: 'msk-trauma-named-007',
        front: {
          question: 'What is a Bennett fracture and what tendon causes the characteristic deformity?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Bennett fracture', value: 'Intra-articular fracture of the base of the first metacarpal with dorsolateral dislocation of the metacarpal.' },
          { label: 'Tendon causing the deformity', value: 'Abductor pollicis longus (APL), which pulls the metacarpal shaft dorsally.' },
          ],
          findings: [
            'The Bennett fracture has a small volar-ulnar fragment that remains attached to the trapezium by the volar oblique ligament, while the thumb metacarpal subluxes dorsally and radially. Rolando fracture is the comminuted (3-part or T-shaped) variant and carries a worse prognosis.',
          ],
          pearl: 'Bennett = intra-articular thumb base fracture + APL subluxation. Rolando = comminuted Bennett. Both require surgical fixation due to intra-articular involvement.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/bennett-fracture',
          tags: ['trauma', 'hand', 'thumb', 'eponym'],
        },
      },
      {
        id: 'msk-trauma-named-008',
        front: {
          question: 'What is a Tillaux fracture and in what age group does it occur?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Tillaux fracture', value: 'Salter-Harris type III fracture of the anterolateral distal tibial epiphysis.' },
          { label: 'Age group', value: 'Adolescents, typically 12-15 years.' },
          ],
          findings: [
            'The distal tibial physis closes in a specific order: central, then medial, then lateral (over 18 months). In adolescents, when only the anterolateral physis remains open, an external rotation force avulses this fragment via the anterior tibiofibular ligament. CT is required for fracture characterization and surgical planning.',
          ],
          pearl: 'Tillaux = SH III of the lateral distal tibia in an adolescent (12-15 y). Triplane fracture = SH IV equivalent with 3 fracture planes (sagittal epiphysis, horizontal physis, oblique metaphysis).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/tillaux-fracture',
          tags: ['trauma', 'ankle', 'pediatric', 'eponym'],
        },
      },
      {
        id: 'msk-trauma-named-009',
        front: {
          question: 'What is a Segond fracture and what is its critical association?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Segond fracture', value: 'Avulsion fracture of the lateral tibial plateau.' },
          { label: 'Critical association', value: 'ACL tear (about 75%) and iliotibial band injury.' },
          ],
          findings: [
            'The Segond fracture is a small elliptical or curvilinear bone fragment avulsed from the lateral tibial plateau, just distal to the Gerdy tubercle, representing avulsion of the lateral capsular ligament/ALL (anterolateral ligament) under internal rotation and varus stress. It is a strong marker of ACL disruption; MRI must be obtained to evaluate the full extent of injury.',
          ],
          pearl: 'Segond fracture on knee radiograph = ACL tear until proven otherwise. Reverse Segond (medial tibial plateau avulsion) is associated with PCL and posteromedial capsule injury.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/segond-fracture',
          tags: ['trauma', 'knee', 'acl', 'eponym'],
        },
      },
      {
        id: 'msk-trauma-named-010',
        front: {
          question: 'What is a Pilon fracture and what is the mechanism?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Pilon fracture', value: 'Comminuted fracture of the distal tibia involving the tibial plafond (articular surface).' },
          { label: 'Mechanism', value: 'High-energy axial compression (fall from height, motor vehicle collision) driving the talus upward into the tibial plafond.' },
          ],
          findings: [
            'Pilon (from the French for "pestle") fractures cause variable degrees of comminution; the Rüedi-Allgöwer and AO classifications are used. Associated calcaneal fractures, lumbar spine injuries, and pelvic injuries must be excluded. Surgical fixation is usually required.',
          ],
          pearl: 'Pilon fracture = axial loading + tibial plafond disruption. Always look for associated calcaneal fracture (lover\'s fracture pattern) and lumbar spine fracture when axial loading mechanism is identified.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pilon-fracture',
          tags: ['trauma', 'ankle', 'tibia', 'axial-loading'],
        },
      },
      {
        id: 'msk-trauma-named-011',
        front: {
          question: 'What are the radiographic features of a Boxer\'s fracture?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Boxer\'s fracture features', value: [
              'Fracture of the metacarpal neck, most commonly the fifth',
              'Volar angulation of the metacarpal head (distal fragment)',
            ] },
          ],
          findings: [
            'Boxer\'s fractures result from a direct blow to the clenched fist. Up to 40° of angulation may be acceptable in the ring and small fingers; less is tolerated in the index and middle fingers due to functional requirements. Most are treated conservatively but significant angulation or rotational deformity may require fixation.',
          ],
          pearl: 'Boxer\'s fracture = 5th metacarpal neck fracture with volar angulation. Up to 40° acceptable in the 5th finger. Assess for rotational deformity clinically.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/boxers-fracture',
          tags: ['trauma', 'hand', 'metacarpal', 'eponym'],
        },
      },
      {
        id: 'msk-trauma-named-012',
        front: {
          question: 'What is a mallet finger and what is a boutonnière deformity?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Mallet finger', value: 'Disruption of the extensor tendon at the distal phalanx → DIP flexion with inability to extend DIP.' },
          { label: 'Boutonnière deformity', value: 'Disruption of the central slip of the extensor tendon at the middle phalanx → PIP flexion + DIP hyperextension.' },
          ],
          findings: [
            'Mallet finger results from direct impact on the fingertip (e.g., catching a ball). An avulsion fragment of the dorsal distal phalanx may be seen. Boutonnière deformity occurs when the central extensor slip tears, causing the PIP to herniate through the lateral slips; these retract and produce paradoxical DIP extension. Most common cause of boutonnière deformity is rheumatoid arthritis; trauma is less common.',
          ],
          pearl: 'Mallet = DIP won\'t extend (extensor tendon avulsed distally). Boutonnière = PIP flexion + DIP extension (central slip tear). Jersey finger = DIP won\'t flex (FDP avulsion from volar phalanx).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/mallet-finger',
          tags: ['trauma', 'hand', 'finger', 'tendon'],
        },
      },
      {
        id: 'msk-trauma-named-013',
        front: {
          question: 'What is a Gamekeeper\'s (Skier\'s) thumb, and what is a Stener lesion?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Gamekeeper\'s (Skier\'s) thumb', value: 'Ulnar collateral ligament (UCL) injury at the 1st MCP joint from forced thumb abduction.' },
          { label: 'Stener lesion', value: 'Complete UCL tear with the adductor aponeurosis interposed, preventing healing.' },
          ],
          findings: [
            'The UCL stabilizes the thumb MCP against radial stress. Complete tears require surgery; incomplete tears can be treated conservatively. MRI shows the "yo-yo on a string" sign: the balled-up UCL (yo-yo) above the aponeurosis (string). Stress radiographs are contraindicated as they can convert a partial tear to a Stener lesion.',
          ],
          pearl: 'If a Stener lesion is present, surgery is mandatory. MRI (not stress views) is the correct next step when Gamekeeper\'s thumb is suspected. Stener = surgical; no Stener = conservative.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gamekeepers-thumb',
          tags: ['trauma', 'hand', 'thumb', 'ligament'],
        },
      },
      {
        id: 'msk-trauma-named-014',
        front: {
          question: 'What is the Boehler angle, what is the normal range, and what does a decreased angle signify?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Boehler angle', value: 'Formed between two lines on the lateral calcaneal radiograph: (1) from the superior aspect of the posterior tuberosity to the superior aspect of the posterior subtalar facet, and (2) from the superior aspect of the anterior calcaneal process to the same point.' },
          { label: 'Normal range', value: '20-40°.' },
          { label: 'Significance of a decreased angle', value: 'Less than 20° is diagnostic of a calcaneal fracture.' },
          ],
          findings: [
            'The Boehler angle is the most important radiographic measurement in calcaneal fracture assessment. When the subtalar joint is depressed by the talus (in a high-energy axial load), the posterior facet collapses and the angle decreases. A normal Boehler angle does not exclude fracture; CT is required for complete evaluation. The Sanders classification (based on CT coronal images) guides surgical planning.',
          ],
          pearl: 'Boehler angle <20° = calcaneal fracture. Normal angle does NOT exclude fracture. Sanders CT classification determines operative planning. Calcaneal fractures associated with lumbar spine and contralateral calcaneal injuries.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/bohler-angle',
          tags: ['trauma', 'calcaneus', 'foot', 'measurement'],
        },
      },
      {
        id: 'msk-trauma-named-015',
        front: {
          question: 'What are the Hawkins classification stages of talar neck fractures, and what is the significance of the Hawkins sign?',
        },
        back: {
          questionType: 'findings',
          answer: 'Hawkins sign: a subchondral lucent band in the talar dome at 6-8 weeks, indicating intact blood supply and a good prognosis.',
          terms: [
            { label: 'Type I', clarifier: 'non-displaced; AVN risk ~0-10%' },
            { label: 'Type II', clarifier: 'displaced + subtalar dislocation; AVN risk ~20-50%' },
            { label: 'Type III', clarifier: 'displaced + subtalar + tibiotalar dislocation; AVN risk ~50-100%' },
            { label: 'Type IV', clarifier: 'all above + talonavicular dislocation; AVN risk ~100%' },
          ],
          findings: [
            'The blood supply to the talus is tenuous; it enters primarily from the sinus tarsi and the deltoid ligament. Displaced talar neck fractures can disrupt these vessels, causing AVN. The Hawkins sign reflects active hyperemia. Its absence does not confirm AVN but warrants MRI evaluation.',
          ],
          pearl: 'Hawkins sign present = viable talar dome (good news). Higher Hawkins type = greater displacement = higher AVN risk. Type III/IV: nearly universal AVN.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hawkins-classification-of-talar-neck-fractures',
          tags: ['trauma', 'talus', 'foot', 'avn', 'classification'],
        },
      },
      {
        id: 'msk-trauma-named-016',
        front: {
          question: 'Describe the Danis-Weber (Weber) classification of ankle fractures.',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Weber A', clarifier: 'fibular fracture below the syndesmosis; syndesmosis intact; usually conservative' },
            { label: 'Weber B', clarifier: 'fibular fracture at the level of the syndesmosis; syndesmosis status indeterminate; stability-dependent treatment' },
            { label: 'Weber C', clarifier: 'fibular fracture above the syndesmosis; functional syndesmotic disruption; usually surgical' },
          ],
          findings: [
            'The Weber classification is based solely on the level of the fibular fracture relative to the syndesmosis. Weber B is the most common but least useful clinically because syndesmotic stability is uncertain. The Lauge-Hansen system adds etiological information, and ~90% of ankle fractures are the supination-external rotation (SER) pattern.',
          ],
          pearl: 'Weber C = syndesmotic disruption = surgical. Weber A = below syndesmosis = usually stable. Widening of the medial clear space (>4 mm) or tibiofibular overlap loss implies syndesmotic injury regardless of Weber type.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/weber-classification-of-ankle-fractures',
          tags: ['trauma', 'ankle', 'fibula', 'classification'],
        },
      },
      {
        id: 'msk-trauma-named-017',
        front: {
          question: 'What is the Lauge-Hansen classification and which pattern accounts for ~90% of ankle fractures?',
        },
        back: {
          questionType: 'findings',
          answer: 'Supination-external rotation (SER) accounts for approximately 90% of ankle fractures. The Lauge-Hansen system classifies ankle fractures based on foot position at injury (supination vs. pronation) and the deforming force (external rotation vs. abduction/adduction).',
          terms: [
            { label: 'SER Stage I', clarifier: 'anterior tibiofibular (syndesmotic) ligament tear' },
            { label: 'SER Stage II', clarifier: 'oblique fibular fracture at joint level' },
            { label: 'SER Stage III', clarifier: 'posterior tibiofibular ligament tear or posterior malleolus fracture' },
            { label: 'SER Stage IV', clarifier: 'deltoid ligament tear or medial malleolar fracture' },
          ],
          findings: [
            'Knowing SER staging predicts co-existing ligamentous injuries. A stage IV SER injury (widened medial clear space) implies the anterior tibiofibular ligament and the posterior tibiofibular ligament (or posterior malleolus) are also injured.',
          ],
          pearl: 'SER IV (medial clear space widening or medial malleolus fracture) means stage III also happened: a posterior tibiofibular ligament tear or a posterior malleolus fracture.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/weber-classification-of-ankle-fractures',
          tags: ['trauma', 'ankle', 'classification', 'syndesmosis'],
        },
      },
      {
        id: 'msk-trauma-named-018',
        front: {
          question: 'What is the Schatzker classification of tibial plateau fractures, and which type is most common?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Schatzker I', clarifier: 'lateral plateau split (no depression); younger patients, high energy' },
            { label: 'Schatzker II', clarifier: 'lateral split + depression; most common overall' },
            { label: 'Schatzker III', clarifier: 'lateral plateau depression only' },
            { label: 'Schatzker IV', clarifier: 'medial plateau fracture; highest association with neurovascular injury' },
            { label: 'Schatzker V', clarifier: 'bicondylar fracture' },
            { label: 'Schatzker VI', clarifier: 'bicondylar + diaphyseal dissociation' },
          ],
          findings: [
            'Lateral tibial plateau fractures (Schatzker I-III) are more common and generally more stable than medial plateau fractures. Schatzker IV (medial) is the most dangerous because the medial femoral condyle can drive into the medial plateau, causing neurovascular injury. Schatzker V and VI are high-energy injuries with the highest complication rates. CT is essential for characterization and operative planning.',
          ],
          pearl: 'Schatzker IV (medial) = highest risk of popliteal artery and peroneal nerve injury. Lateral plateau (I-III) = more stable, better prognosis. CT is mandatory for all tibial plateau fractures.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/schatzker-classification-of-tibial-plateau-fractures-1',
          tags: ['trauma', 'knee', 'tibia', 'classification'],
        },
      },
      {
        id: 'msk-trauma-named-019',
        front: {
          question: 'What is the Salter-Harris classification and which type has the highest risk of growth arrest?',
        },
        back: {
          questionType: 'findings',
          answer: 'Highest growth arrest risk: SH V (crush) and SH IV (crossing all zones).',
          terms: [
            { label: 'SH I', clarifier: 'through the physis only' },
            { label: 'SH II', clarifier: 'through the physis + metaphysis (most common, ~75%)' },
            { label: 'SH III', clarifier: 'through the physis + epiphysis (intra-articular)' },
            { label: 'SH IV', clarifier: 'through the metaphysis, physis, AND epiphysis' },
            { label: 'SH V', clarifier: 'compression/crush of the physis' },
          ],
          findings: [
            'Salter-Harris fractures involve the physis (growth plate) in skeletally immature patients. SH III and IV are intra-articular and require anatomic reduction. SH V is often diagnosed retrospectively after growth arrest occurs, as it may be radiographically occult acutely. Any fracture involving the germinal (reserve) zone of the physis risks premature physeal closure.',
          ],
          pearl: 'Mnemonic: SALTR, Straight through (I), Above (metaphysis II), Lower (epiphysis III), Through (all IV), Rammed/crushed (V). Higher number generally = worse prognosis. SH V most likely to cause growth arrest.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/salter-harris-classification',
          tags: ['trauma', 'pediatric', 'physis', 'classification'],
        },
      },
      {
        id: 'msk-trauma-named-020',
        front: {
          question: 'What is the Garden classification of femoral neck fractures and what determines treatment?',
        },
        back: {
          questionType: 'findings',
          answer: 'Treatment is determined by displacement: non-displaced (I/II) → ORIF; displaced (III/IV) → arthroplasty in elderly, ORIF in young.',
          terms: [
            { label: 'Garden I', clarifier: 'incomplete/valgus impacted; non-displaced' },
            { label: 'Garden II', clarifier: 'complete, non-displaced' },
            { label: 'Garden III', clarifier: 'complete, partially displaced' },
            { label: 'Garden IV', clarifier: 'complete, fully displaced' },
          ],
          findings: [
            'Femoral neck fractures are intracapsular and risk disrupting the medial femoral circumflex artery, leading to AVN of the femoral head. Displacement (varus angulation) is the key prognostic factor: nondisplaced = valgus impacted, displaced = varus angulated.',
          ],
          pearl: 'Displaced femoral neck fracture (varus) in elderly = arthroplasty. In young patient = urgent ORIF (joint preservation). Garden I/II = nondisplaced = ORIF regardless of age. AVN is the feared complication of displaced intracapsular fractures.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/garden-classification-of-subcapital-femoral-neck-fractures',
          tags: ['trauma', 'hip', 'femoral-neck', 'classification'],
        },
      },
      {
        id: 'msk-trauma-named-021',
        front: {
          question: 'What are the defining features of an atypical femoral fracture, and what medication class is implicated?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Defining features (4 of 5 criteria required)', value: [
              'Minimal trauma',
              'Substantially transverse orientation',
              'Lateral cortex involvement',
              'No/minimal comminution',
              'Endosteal or periosteal lateral cortical thickening',
            ] },
          { label: 'Medication class implicated', value: 'Bisphosphonates.' },
          ],
          findings: [
            'Bisphosphonates inhibit osteoclast-mediated bone remodeling. Paradoxically, with prolonged use the lateral femoral cortex (under tensile stress) accumulates microfractures that cannot be remodeled. The "dreaded black line" is the earliest radiographic sign: a focal cortical lucency in the lateral femoral diaphysis. Bilateral films must always be obtained, as these fractures are bilateral in up to 28% of cases.',
          ],
          pearl: 'Lateral cortical thickening (or "dreaded black line") of the proximal femur in a bisphosphonate user = atypical femoral fracture until proven otherwise. Always image the contralateral femur.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/atypical-femoral-fracture',
          tags: ['trauma', 'femur', 'bisphosphonate', 'insufficiency'],
        },
      },
      {
        id: 'msk-trauma-named-022',
        front: {
          question: 'What is a "terrible triad" of the elbow?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Terrible triad of the elbow', value: 'Posterior elbow dislocation + radial head fracture + coronoid process fracture.' },
          ],
          findings: [
            'The terrible triad represents a highly unstable elbow injury pattern. Posterior dislocation is by far the most common elbow dislocation (>90%). If even a tiny coronoid fracture is present with a radial head fracture in the setting of instability, CT should be performed.',
          ],
          pearl: 'Terrible triad = posterior dislocation + radial head fracture + coronoid fracture = unstable, usually needs surgery. Lateral UCL is first structure torn in posterior elbow dislocation (LUCL → LCL → capsule → MCL).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/terrible-triad-of-the-elbow',
          tags: ['trauma', 'elbow', 'dislocation', 'eponym'],
        },
      },
      {
        id: 'msk-trauma-named-023',
        front: {
          question: 'What is the Neer classification of proximal humerus fractures?',
        },
        back: {
          questionType: 'findings',
          answer: 'Based on the number of displaced segments (>1 cm or >45° angulation) among the 4 possible segments: humeral head, greater tuberosity, lesser tuberosity, and shaft.',
          terms: [
            { label: '1-part', clarifier: 'undisplaced; most common (~80%); treated conservatively' },
            { label: '2-part', clarifier: 'one displaced fragment' },
            { label: '3-part', clarifier: 'higher humeral head AVN risk' },
            { label: '4-part', clarifier: 'highest AVN risk; head deprived of all soft-tissue attachments; usually needs arthroplasty in elderly' },
          ],
          findings: [
            'Greater tuberosity fracture is associated with anterior shoulder dislocation in patients >40 years (10-15% incidence).',
          ],
          pearl: 'Neer 4-part fracture = highest AVN risk = usually arthroplasty in elderly. 1-part = conservative.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/neer-classification-of-proximal-humeral-fractures-1',
          tags: ['trauma', 'shoulder', 'humerus', 'classification'],
        },
      },
      {
        id: 'msk-trauma-named-024',
        front: {
          question: 'Distal radius fracture with the distal fragment tipped toward the palm. Name and mechanism?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Fracture', value: 'Smith fracture ("reverse Colles")' },
          { label: 'Mechanism', value: 'Fall onto a flexed wrist' },
          ],
          pearl: 'Colles tips dorsal (dinner-fork look). Smith tips volar (garden-spade look).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/smith-fracture',
        },
      },
      {
        id: 'msk-trauma-named-025',
        front: {
          question: 'Intra-articular fracture of the distal radial rim, with the carpus displaced along with the fragment. Name?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Fracture', value: 'Barton fracture (dorsal rim)' },
          { label: 'Volar rim version', value: 'Reverse Barton' },
          ],
          findings: [
            'The carpus moves with the rim fragment, so this is a radiocarpal fracture-dislocation and is unstable.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/barton-fracture',
        },
      },
      {
        id: 'msk-trauma-named-026',
        front: {
          question: 'Oblique fracture through the radial styloid into the radiocarpal joint. Name, and which ligament should you check?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Fracture', value: 'Chauffeur (Hutchinson) fracture' },
          { label: 'Check', value: 'Scapholunate ligament' },
          ],
          findings: [
            'Named for crank-start engines that kicked back into drivers\' wrists.',
            'The same force often tears the scapholunate ligament, so look for a widened SL gap.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/chauffeur-fracture',
        },
      },
      {
        id: 'msk-trauma-named-027',
        front: {
          question: 'Bennett vs Rolando: how do these thumb-base fractures differ?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Bennett', 'Rolando'],
          rows: [
            { label: 'Pattern', values: ['Two parts: small volar-ulnar fragment, shaft dislocates', 'Comminuted, Y or T shape'] },
            { label: 'Prognosis', values: ['Better', 'Worse'] },
          ],
          },
          findings: [
            'Both are intra-articular fractures of the 1st metacarpal base.',
            'In Bennett, a ligament holds the small fragment while the APL tendon pulls the shaft away.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/rolando-fracture',
        },
      },
      {
        id: 'msk-trauma-named-028',
        front: {
          question: 'Radial head fracture plus DRUJ dislocation. Name, and what else is torn?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Injury', value: 'Essex-Lopresti' },
          { label: 'Also torn', value: 'Interosseous membrane' },
          ],
          pearl: 'The forearm fails as a ring. With a radial head fracture and wrist pain, image the wrist.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/essex-lopresti-fracture-dislocation',
        },
      },
      {
        id: 'msk-trauma-named-029',
        front: {
          question: 'Can\'t bend the fingertip after grabbing a jersey. Injury, and the classic finger?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Injury', value: 'FDP tendon avulsion from the volar base of the distal phalanx' },
          { label: 'Classic finger', value: 'Ring finger' },
          ],
          pearl: 'Jersey finger can\'t flex. Mallet finger can\'t extend.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/jersey-finger',
        },
      },
      {
        id: 'msk-trauma-named-030',
        front: {
          question: 'Adolescent ankle fracture that looks like Salter-Harris III on the AP view but Salter-Harris II on the lateral. Name?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Fracture', value: 'Triplane fracture' },
          { label: 'Behaves like', value: 'Salter-Harris IV; get CT' },
          ],
          findings: [
            'Three planes: sagittal through the epiphysis, axial through the physis, coronal through the metaphysis.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/triplane-fracture',
        },
      },
      {
        id: 'msk-trauma-named-031',
        front: {
          question: 'Bilateral calcaneal fractures after a jump or fall from height. What do you check next?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Next', value: 'Thoracolumbar spine (T12 to L2) for a compression or burst fracture' },
          ],
          pearl: 'Nicknamed the lover\'s (Casanova) fracture: jumping out of a window lands on both heels.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lovers-fracture-2',
        },
      },
      {
        id: 'msk-trauma-named-032',
        front: {
          question: 'New military recruit with forefoot pain after long marches. Fracture, and the usual bone?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Fracture', value: 'March fracture (metatarsal stress fracture)' },
          { label: 'Usual bone', value: '2nd metatarsal shaft, then the 3rd' },
          ],
          findings: [
            'The 2nd metatarsal is the longest and is locked in at its base, so it takes the most load.',
            'Early films are often normal; MRI shows it sooner.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/march-fracture',
        },
      },
      {
        id: 'msk-trauma-named-033',
        front: {
          question: 'Lisfranc injury: homolateral vs divergent?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Homolateral', 'Divergent'],
          rows: [
            { label: '1st metatarsal', values: ['Shifts lateral', 'Shifts medial'] },
            { label: '2nd to 5th metatarsals', values: ['Shift lateral', 'Shift lateral'] },
          ],
          },
          findings: [
            'Homolateral means all five move the same way. Divergent means the 1st splits away from the rest.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/lisfranc-injury',
        },
      },
      {
        id: 'msk-trauma-named-034',
        front: {
          question: 'Midfoot fracture-dislocation through the talonavicular and calcaneocuboid joints. Name?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Injury', value: 'Chopart (midtarsal) fracture-dislocation' },
          ],
          pearl: 'Lisfranc = tarsometatarsal joints. Chopart = the joint line one row further back.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/chopart-fracture-dislocation-1',
        },
      },
      {
        id: 'msk-trauma-named-035',
        front: {
          question: 'Dashboard injury to the hip: which way does it dislocate, and which fracture goes with it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Direction', value: 'Posterior (about 90%)' },
          { label: 'Fracture', value: 'Posterior acetabular wall' },
          ],
          findings: [
            'The knee strikes the dashboard with the hip flexed, driving the head backward.',
            'Check the sciatic nerve, which can be stretched.',
          ],
          pearl: 'Hips go posterior, shoulders go anterior.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/posterior-dislocation-of-the-hip',
        },
      },
      {
        id: 'msk-trauma-named-036',
        front: {
          question: 'Teen athlete with a pelvic apophyseal avulsion. Which muscle pulls off each site?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Muscle'],
          rows: [
            { label: 'ASIS', values: ['Sartorius'] },
            { label: 'AIIS', values: ['Rectus femoris'] },
            { label: 'Ischial tuberosity', values: ['Hamstrings'] },
            { label: 'Lesser trochanter', values: ['Iliopsoas'] },
            { label: 'Greater trochanter', values: ['Gluteus medius and minimus'] },
            { label: 'Inferior pubic ramus', values: ['Adductors'] },
          ],
          },
          findings: [
            'In children the apophysis is weaker than the tendon, so bone pulls off. Adults tear the tendon instead.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/apophyseal-avulsion-fractures-of-the-pelvis-and-hip',
        },
      },
      {
        id: 'msk-trauma-named-037',
        front: {
          question: 'Adult with an isolated lesser trochanter avulsion after minor trauma. What must you exclude?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Exclude', value: 'Pathologic fracture, usually from a metastasis' },
          ],
          findings: [
            'Adult bone is stronger than tendon, so a bony avulsion means the bone is weakened.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/apophyseal-avulsion-fractures-of-the-pelvis-and-hip',
        },
      },
      {
        id: 'msk-trauma-named-038',
        front: {
          question: 'Avulsion fracture off the medial tibial plateau. Name, and two associated injuries?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Name', value: 'Reverse Segond fracture' },
          { label: 'Associated', value: 'PCL tear; medial meniscus tear' },
          ],
          pearl: 'Segond = lateral plateau, internal rotation, ACL. Reverse Segond = medial plateau, external rotation, PCL.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/reverse-segond-fracture',
        },
      },
      {
        id: 'msk-trauma-named-039',
        front: {
          question: 'Small fragment avulsed from the fibular head (styloid). Sign, and what does it mean?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Sign', value: 'Arcuate sign' },
          { label: 'Meaning', value: 'Posterolateral corner injury; a cruciate tear in about 90%, usually the PCL' },
          ],
          findings: [
            'The fibular styloid anchors the arcuate ligament complex, so the fragment means the posterolateral corner gave way.',
            'A missed corner injury is a common reason cruciate grafts fail.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/arcuate-sign-knee',
        },
      },
      {
        id: 'msk-trauma-named-040',
        front: {
          question: 'On a lateral knee film, the notch in the lateral femoral condyle is too deep. Which ligament is torn, and why?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Ligament', value: 'ACL' },
          { label: 'Why', value: 'The condyle slams into the posterior tibial plateau during the pivot injury' },
          ],
          findings: [
            'A depth over about 1.5 mm is the usual cutoff.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/lateral-femoral-notch-sign-knee',
        },
      },
      {
        id: 'msk-trauma-named-041',
        front: {
          question: 'Scaphoid waist fracture: which pole is at risk of AVN, and why?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'At risk', value: 'Proximal pole' },
          { label: 'Why', value: 'Blood enters distally and flows backward (retrograde)' },
          ],
          findings: [
            'The waist is the most common site (about 70%). The first sign of AVN is a sclerotic proximal pole.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/scaphoid-fracture',
        },
      },
      {
        id: 'msk-trauma-named-042',
        front: {
          question: 'Distal phalanx tuft fracture with a torn nail bed. How is it managed?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Managed as', value: 'An open fracture (antibiotics)' },
          ],
          findings: [
            'The nail bed sits right on the bone, so a tear opens the fracture to the outside and risks osteomyelitis.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/distal-phalanx-fracture',
        },
      },
      {
        id: 'msk-trauma-named-043',
        front: {
          question: 'Fatigue vs insufficiency stress fracture?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Fatigue', 'Insufficiency'],
          rows: [
            { label: 'Stress', values: ['Abnormal', 'Normal'] },
            { label: 'Bone', values: ['Normal', 'Weakened'] },
            { label: 'Classic patient', values: ['Runner or recruit', 'Elderly woman with osteoporosis'] },
          ],
          },
          findings: [
            'Fatigue = too much load on good bone. Insufficiency = ordinary load on bad bone.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/stress-fracture-2',
        },
      },
      {
        id: 'msk-trauma-named-044',
        front: {
          question: 'Stress fractures on the compressive vs tensile side: where are they, and which heals poorly?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Compressive side', 'Tensile side'],
          rows: [
            { label: 'Tibia', values: ['Posteromedial cortex', 'Anterior cortex ("dreaded black line")'] },
            { label: 'Femoral neck', values: ['Medial (inferior)', 'Lateral (superior)'] },
            { label: 'Healing', values: ['Usually heals', 'Prone to nonunion'] },
          ],
          },
          findings: [
            'Compression pushes the fracture edges together; tension pulls them apart.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/stress-fracture-2',
        },
      },
      {
        id: 'msk-trauma-named-045',
        front: {
          question: 'Why does a report suggest repeat films in 7 to 10 days for a possible occult fracture?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Reason', value: 'The fracture edges resorb over 1 to 2 weeks, so the line gets more lucent and easier to see' },
          ],
          findings: [
            'Classic examples are the scaphoid and the femoral neck.',
            'If the answer can\'t wait, MRI shows the fracture right away.',
          ],
        },
      },
      {
        id: 'msk-trauma-named-046',
        front: {
          question: 'Which fractures heal fastest and slowest, and roughly how long do they take?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Fastest', value: 'Phalanges, about 3 weeks' },
          { label: 'Slowest', value: 'Tibia, about 10 weeks' },
          ],
          findings: [
            'Most bones take 6 to 8 weeks.',
            'The tibia is slow because much of it has a thin soft-tissue cover and a poor blood supply.',
          ],
        },
      },
      {
        id: 'msk-trauma-named-047',
        front: {
          question: 'Name the classic nonunion sites.',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Scaphoid' },
            { label: 'Anterior tibial cortex' },
            { label: 'Lateral femoral neck' },
          ],
          findings: [
            'Scaphoid: poor blood supply. Anterior tibia and lateral femoral neck: tension side, so the gap is pulled open.',
            'Smoking, NSAIDs, steroids and low vitamin D add risk.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/fracture-non-union-1',
        },
      },
      {
        id: 'msk-trauma-named-048',
        front: {
          question: 'Tiny fragment off the volar base of the middle phalanx after a hyperextended finger. Injury?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Injury', value: 'Volar plate avulsion fracture' },
          ],
          findings: [
            'The volar plate is the thick ligament on the palm side of the PIP joint that stops it bending backward.',
            'Check the lateral view for dorsal subluxation.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/volar-plate-avulsion-injury',
        },
      },
      {
        id: 'msk-trauma-named-049',
        front: {
          question: 'Knee dislocation: which structure is most at risk, and what imaging comes next?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'At risk', value: 'Popliteal artery' },
          { label: 'Next', value: 'CT angiography' },
          ],
          findings: [
            'The popliteal artery is tethered above and below the knee, so it tears or clots when the joint dislocates.',
            'Many dislocations reduce before imaging, so normal films don\'t rule it out.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/knee-dislocation',
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // ARTHRITIS & CRYSTAL DISEASE
  // ──────────────────────────────────────────────────────────
  {
    id: 'msk-arthritis',
    label: 'Arthritis & Crystal Disease',
    cards: [
      {
        id: 'msk-arthritis-001',
        front: {
          question: 'What are the four radiographic hallmarks of osteoarthritis, and which finding determines OA severity vs. presence?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Four radiographic hallmarks', value: [
              'Joint space narrowing',
              'Subchondral sclerosis',
              'Osteophytes',
              'Subchondral cysts',
            ] },
          { label: 'Severity vs. presence', value: 'Osteophytes determine OA presence; degree of joint space narrowing determines OA severity.' },
          ],
          findings: [
            'Osteoarthritis results from cartilage breakdown due to altered local mechanical factors. Unlike inflammatory arthritis, periarticular osteopenia and erosions are absent. OA of the knee preferentially affects the medial tibiofemoral compartment. Standing weight-bearing views are required to accurately assess tibiofemoral narrowing, as supine films underestimate the degree of cartilage loss.',
          ],
          pearl: 'The 4 OA signs: Sclerosis, Osteophytes, Narrowing, Cysts (SONC). No erosions, no periarticular osteopenia. Osteophytes = OA present. Joint space narrowing = OA severity.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/osteoarthritis',
          tags: ['arthritis', 'oa', 'radiograph', 'knee'],
        },
      },
      {
        id: 'msk-arthritis-002',
        front: {
          question: 'What is the classic distribution of OA in the hand, and what are Heberden and Bouchard nodes?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Distribution of OA in the hand (frequency order)', value: 'DIP joints > first CMC joint > PIP joints. MCPs are relatively spared.' },
          { label: 'Heberden and Bouchard nodes', value: 'Heberden nodes = soft-tissue swelling (osteophytes) at the DIP. Bouchard nodes = soft-tissue swelling at the PIP.' },
          ],
          findings: [
            'This distribution contrasts sharply with rheumatoid arthritis, which favors MCPs, PIPs, and carpals while sparing DIPs. Erosive OA (inflammatory OA) affects the same distribution as conventional OA but has a distinctive gull-wing appearance of the DIP from central erosion flanked by marginal osteophytes.',
          ],
          pearl: 'OA hand: DIP > 1st CMC > PIP (DIPs are involved, opposite of RA). Erosive OA = gull-wing deformity at DIP. Heberden = DIP, Bouchard = PIP.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hand-osteoarthritis',
          tags: ['arthritis', 'oa', 'hand', 'distribution'],
        },
      },
      {
        id: 'msk-arthritis-003',
        front: {
          question: 'How does hip OA differ from hip RA in terms of femoral head migration pattern?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['OA', 'RA'],
          rows: [
            { label: 'Migration pattern', values: ['Superolateral femoral head migration (most common)', 'Axial (concentric) migration; may progress to protrusio acetabuli'] },
            { label: 'Osteophytes', values: ['Present', 'Absent (absence helps suggest RA when migration is axial)'] },
          ],
          },
          findings: [
            'In hip OA, cartilage loss is greatest at the weight-bearing superolateral surface. However, axial migration with osteophytes still suggests OA (since OA is far more common than RA). Protrusio is defined as >3 mm medial deviation of the femoral head beyond the ilioischial line in males and >6 mm in females.',
          ],
          pearl: 'OA hip = superolateral migration. RA hip = axial/concentric migration → protrusio. Osteophytes with axial migration = probably OA. No osteophytes + axial migration = think RA.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hip-osteoarthritis',
          tags: ['arthritis', 'hip', 'oa', 'ra'],
        },
      },
      {
        id: 'msk-arthritis-004',
        front: {
          question: 'What are the imaging hallmarks of rheumatoid arthritis (RA) on radiography?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Imaging hallmarks of RA', value: [
              'Marginal erosions',
              'Periarticular osteopenia',
              'Symmetric joint space narrowing',
              'Soft-tissue swelling',
              'No osteophytes',
            ] },
          ],
          findings: [
            'RA is an autoimmune synovitis that starts at the "bare area": exposed bone just inside the joint capsule not covered by cartilage. First radiographic changes are periarticular osteopenia and soft-tissue swelling from synovitis and hyperemia. Erosions follow at the radial aspects of the 2nd and 3rd metacarpal heads and ulnar styloid.',
          ],
          pearl: 'RA radiograph mnemonic LOSS: Loss of joint space (symmetric), Osteopenia (periarticular), Soft-tissue swelling, erosionS. No osteophytes = RA (not OA).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/rheumatoid-arthritis',
          tags: ['arthritis', 'ra', 'radiograph', 'hand'],
        },
      },
      {
        id: 'msk-arthritis-005',
        front: {
          question: 'What is the classic distribution of RA in the hand, and what deformities can occur?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Distribution', value: 'MCPs, PIPs, and carpals. DIPs are spared.' },
          { label: 'Deformities', value: [
              'Boutonnière (PIP flexion + DIP extension)',
              'Swan neck (PIP hyperextension + DIP flexion)',
              'Ulnar drift at MCPs',
              'Late carpal ankylosis',
            ] },
          ],
          findings: [
            'Earliest erosions occur at the radial aspects of the 2nd and 3rd MCP heads and the ulnar styloid. Ulnar subluxation of the fingers at the MCPs is characteristic of advanced RA. Ankylosis (fibro-osseous joint fusion) is more common in juvenile idiopathic arthritis than adult RA.',
          ],
          pearl: 'RA spares the DIP ("Rest At" the DIP). OA = DIP involved. Earliest RA erosions: radial aspects of 2nd/3rd MCP heads and ulnar styloid.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/rheumatoid-arthritis-musculoskeletal-manifestations-2',
          tags: ['arthritis', 'ra', 'hand', 'deformity'],
        },
      },
      {
        id: 'msk-arthritis-006',
        front: {
          question: 'What is the characteristic finding of RA in the cervical spine, and what measurement defines atlantoaxial subluxation?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Characteristic finding', value: 'Anterior atlantoaxial (C1-C2) subluxation caused by transverse ligament laxity.' },
          { label: 'Measurement defining subluxation', value: 'Atlanto-dental interval (ADI) >2.5 mm in adults (>5 mm in children).' },
          ],
          findings: [
            'RA affects the cervical spine in up to 70% of patients with severe disease. Vertical subluxation (atlantoaxial impaction) results from erosion of the C1-C2 facets, driving the odontoid toward the foramen magnum and potentially compressing the brainstem. Flexion views may be needed to unmask anterior subluxation not evident on neutral radiographs.',
          ],
          pearl: 'ADI >2.5 mm in adults = atlantoaxial instability from RA. Vertical subluxation: C1 anterior arch drops below C2 body level. Always perform flexion views in RA patients with neck pain before any procedures requiring neck positioning.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/atlanto-axial-subluxation',
          tags: ['arthritis', 'ra', 'spine', 'cervical'],
        },
      },
      {
        id: 'msk-arthritis-007',
        front: {
          question: 'What are the 4 seronegative spondyloarthropathies and how does sacroiliitis symmetry differentiate them?',
        },
        back: {
          questionType: 'findings',
          answer: 'The four seronegative spondyloarthropathies are: Ankylosing spondylitis (AS), Psoriatic arthritis, Reactive arthritis (Reiter\'s), and Inflammatory bowel disease (IBD) arthropathy.',
          terms: [
            { label: 'Symmetric sacroiliitis', clarifier: 'AS and IBD (both start with vowels)' },
            { label: 'Asymmetric sacroiliitis', clarifier: 'Psoriatic and Reactive (both start with consonants)' },
          ],
          findings: [
            'All four are HLA-B27 positive (in varying degrees) and rheumatoid factor negative. Sacroiliitis is a hallmark; only the inferior synovial portion of the SI joint is affected, with erosions first occurring on the iliac (not sacral) side. Unilateral sacroiliitis in an immunocompromised or IV drug user should raise concern for septic arthritis.',
          ],
          pearl: 'Vowel = Symmetric SI (AS, IBD). Consonant = Asymmetric SI (Psoriatic, Reactive). Unilateral sacroiliitis = septic arthritis until proven otherwise in the right clinical context.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/seronegative-spondyloarthropathy',
          tags: ['arthritis', 'spondyloarthropathy', 'sacroiliac', 'hla-b27'],
        },
      },
      {
        id: 'msk-arthritis-008',
        front: {
          question: 'What are the characteristic radiographic signs of ankylosing spondylitis in the spine?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: '1. Romanus lesions', clarifier: 'erosions at anterior vertebral body corners' },
            { label: '2. Shiny corner sign', clarifier: 'sclerosis of prior Romanus lesions' },
            { label: '3. Vertebral squaring', clarifier: 'erosion of the normal concave anterior profile' },
            { label: '4. Syndesmophytes', clarifier: 'fine delicate bony bridging arising from vertebral margins, leading to bamboo spine' },
            { label: '5. Dagger sign', clarifier: 'fused spinous processes' },
          ],
          findings: [
            'Ankylosing spondylitis causes enthesitis at the annulus fibrosus-vertebral body junction, producing these sequential changes ascending L→C spine. The fully ankylosed spine is at extremely high fracture risk with even minor trauma; CT is essential for any suspected injury.',
          ],
          pearl: 'AS: Romanus (corner erosion) → Shiny corner (sclerosis) → Squaring → Syndesmophytes → Bamboo spine. An ankylosed spine + minimal trauma = assume fracture until CT proves otherwise.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/ankylosing-spondylitis',
          tags: ['arthritis', 'ankylosing-spondylitis', 'spine', 'sacroiliac'],
        },
      },
      {
        id: 'msk-arthritis-009',
        front: {
          question: 'What is the classic radiographic appearance of psoriatic arthritis in the hands, and what is the "pencil-in-cup" deformity?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Classic radiographic appearance', value: [
              'Sausage digit (diffuse soft-tissue swelling of a whole digit)',
              'Pencil-in-cup erosion at DIPs',
              'Fluffy periostitis',
              'Preserved mineralization',
            ] },
          { label: 'Pencil-in-cup deformity', value: 'A whittled "pencil" of the distal bone tip pointing into a cup-shaped erosion of the proximal bone.' },
          ],
          findings: [
            'Psoriatic arthritis primarily affects the hands, causing asymmetric DIP involvement (unlike RA which spares DIPs). The ivory phalanx (osteosclerosis of a single phalanx) is relatively specific for psoriatic arthritis. The arthritis mutilans variant causes telescoping digits (main-en-lorgnette or opera-glass hand).',
          ],
          pearl: 'Psoriatic arthritis: DIPs involved (opposite of RA) + sausage digit + pencil-in-cup erosion + preserved bone density. Asymmetric sacroiliitis (consonant rule). Ivory phalanx = specific for PSA.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/psoriatic-arthritis',
          tags: ['arthritis', 'psoriatic', 'hand', 'dip'],
        },
      },
      {
        id: 'msk-arthritis-010',
        front: {
          question: 'What are the radiographic hallmarks of gout, and how is tophaceous gout distinguished from other erosive arthropathies?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Radiographic hallmarks', value: [
              'Sharply marginated erosions with overhanging edges ("rat bite" erosions)',
              'Preserved joint spaces until late disease',
              'Preserved bone density',
              'Periarticular soft-tissue tophi (high-attenuation on CT)',
            ] },
          { label: 'Distinguishing from other erosive arthropathies', value: 'Erosions are not strictly periarticular (can be some distance from the joint margin) with overhanging "rat bite" margins, and bone density is preserved, unlike RA\'s periarticular osteopenia.' },
          ],
          findings: [
            'Gout results from monosodium urate crystal deposition (negatively birefringent needle-shaped crystals). The great toe first MTP is the most common site. Dual-energy CT can color-code urate crystals (typically green on gout algorithm).',
          ],
          pearl: 'Gout = overhanging edge erosions + preserved joint space + preserved density + tophi. Crystals are needle-shaped, negatively birefringent. Dual-energy CT is highly specific. CPPD crystals = positively birefringent rhomboid crystals.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gout',
          tags: ['arthritis', 'gout', 'crystal', 'urate'],
        },
      },
      {
        id: 'msk-arthritis-011',
        front: {
          question: 'What is chondrocalcinosis, which modality best detects it, and what joints are examined?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Chondrocalcinosis', value: 'Calcification of hyaline or fibrocartilage from calcium pyrophosphate (CPPD) crystal deposition.' },
          { label: 'Best detecting modality', value: 'Radiography (nearly 100% sensitive).' },
          { label: 'Joints examined', value: 'Knees, wrists, and pubic symphysis.' },
          ],
          findings: [
            'On radiograph: thin linear calcification of articular cartilage (parallel to subchondral bone) or thick shaggy calcification of fibrocartilage (menisci, TFCC, labra). CPPD crystals are positively birefringent and deposit preferentially in fibrocartilage. Classic associations include hemochromatosis, hyperparathyroidism, and hypophosphatasia, though idiopathic CPPD is by far the most common.',
          ],
          pearl: 'CPPD = chondrocalcinosis + hook-like osteophytes of the 2nd/3rd MCPs (can mimic hemochromatosis). Think CPPD with any atypical arthritis pattern, especially patellofemoral predominance or isolated SLAC wrist.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/calcium-pyrophosphate-dihydrate-deposition-disease',
          tags: ['arthritis', 'cppd', 'crystal', 'chondrocalcinosis'],
        },
      },
      {
        id: 'msk-arthritis-012',
        front: {
          question: 'What is neuropathic (Charcot) arthropathy, what are its 5 Ds, and what causes it in different anatomic sites?',
        },
        back: {
          questionType: 'findings',
          answer: 'Neuropathic (Charcot) arthropathy results from loss of protective sensation leading to chronic, repetitive joint injury. The 5 Ds: Destruction, Dislocation, Debris, Disorganization, and no Demineralization.',
          terms: [
            { label: 'Foot/ankle', clarifier: 'diabetes (most common)' },
            { label: 'Shoulder/upper extremity', clarifier: 'syringomyelia' },
            { label: 'Lower extremity (rare)', clarifier: 'syphilis (tabes dorsalis)' },
          ],
          findings: [
            'The hypertrophic variant (more common) features dramatic bony destruction, fragmentation, subluxation, and sclerosis without osteopenia: "anarchy in a joint." The atrophic variant (most common in the shoulder) shows smooth, surgical-like bone resorption with sharp margins. In diabetic patients, Charcot typically affects the midfoot (tarsometatarsal joints), while osteomyelitis favors the forefoot.',
          ],
          pearl: 'Charcot = 5 Ds: Destruction, Dislocation, Debris, Disorganization, no Demineralization. Diabetic Charcot = midfoot. Diabetic osteomyelitis = forefoot (at ulcer sites). Syringomyelia = upper extremity Charcot.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/charcot-joint',
          tags: ['arthritis', 'neuropathic', 'charcot', 'diabetes'],
        },
      },
      {
        id: 'msk-arthritis-013',
        front: {
          question: 'What is the classic radiographic appearance of calcium hydroxyapatite deposition (calcific tendinopathy), and where is it most common?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Classic radiographic appearance', value: 'Amorphous, globular, cloud-like calcification within a tendon, without internal trabeculation or cortication.' },
          { label: 'Most common location', value: 'The supraspinatus tendon at the shoulder.' },
          ],
          findings: [
            'Calcium hydroxyapatite deposits appear as amorphous, featureless calcification; any cortication or internal trabeculation suggests an alternative diagnosis (intra-articular body, enthesophyte, osteochondromatosis). Ultrasound shows hyperechoic shadowing foci; MRI shows low signal on all sequences. Milwaukee shoulder is the rare destructive intra-articular variant.',
          ],
          pearl: 'Hydroxyapatite = amorphous calcification, NO cortication, NO trabeculation. Supraspinatus most common (critical zone, 1-2 cm from footprint). Longus colli calcification can mimic prevertebral abscess.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/calcific-tendinopathy',
          tags: ['arthritis', 'crystal', 'hydroxyapatite', 'shoulder'],
        },
      },
      {
        id: 'msk-arthritis-014',
        front: {
          question: 'What is the classic radiographic presentation of systemic lupus erythematosus (SLE) arthropathy?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Classic radiographic presentation', value: 'Reducible subluxations of the MCPs and PIPs without erosions, with possible periarticular osteopenia. The Norgaard (ballcatcher\'s oblique) view best demonstrates the subluxations.' },
          ],
          findings: [
            'SLE arthropathy is non-erosive; this is the critical distinguishing feature from RA. The underlying pathophysiology is ligamentous laxity, not synovitis with cartilage destruction. Swan neck deformities are the most common. Jaccoud arthropathy (from rheumatic fever or SLE) has the same imaging appearance.',
          ],
          pearl: 'SLE arthropathy = reducible subluxations WITHOUT erosions (unlike RA). Swan neck deformity is most common. Ballcatcher view unmasks the subluxations. Non-erosive = key differentiator from RA.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lupus-arthropathy',
          tags: ['arthritis', 'lupus', 'sle', 'hand'],
        },
      },
      {
        id: 'msk-arthritis-015',
        front: {
          question: 'What are the radiographic features of scleroderma in the hand?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Radiographic features of scleroderma in the hand', value: [
              'Acro-osteolysis (resorption of the distal phalangeal tufts)',
              'Soft-tissue and periarticular calcifications',
              'Skin/soft-tissue atrophy of the fingertips',
            ] },
          ],
          findings: [
            'Scleroderma (systemic sclerosis) causes collagen deposition in skin and soft tissues. Acro-osteolysis of the distal phalanges is characteristic but not specific; the differential includes other collagen vascular diseases, neuropathy, hyperparathyroidism, frostbite, polyvinyl chloride exposure, and psoriasis. In frostbite, the thumb is typically spared.',
          ],
          pearl: 'Scleroderma hand = acro-osteolysis (tuft resorption) + soft-tissue calcifications. Differential of acro-osteolysis: Scleroderma, Hyperparathyroidism, Injury (thermal), Neuropathy, Polyvinyl chloride (SHINP mnemonic).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/scleroderma-musculoskeletal-manifestations',
          tags: ['arthritis', 'scleroderma', 'hand', 'acro-osteolysis'],
        },
      },
      {
        id: 'msk-arthritis-016',
        front: {
          question: 'Long-term dialysis patient with disc space loss and endplate erosions in the cervical spine that mimic infection. Diagnosis and cause?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Destructive spondyloarthropathy' },
          { label: 'Cause', value: 'Amyloid deposition' },
          ],
          findings: [
            'A low T2 disc signal favors amyloid over infection. Amyloid also erodes both shoulders and hips.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/dialysis-related-spondyloarthropathy',
        },
      },
      {
        id: 'msk-arthritis-017',
        front: {
          question: 'Psoriatic vs reactive arthritis?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Psoriatic', 'Reactive (Reiter)'],
          rows: [
            { label: 'Favors', values: ['Hands (DIPs)', 'Feet'] },
            { label: 'Classic clue', values: ['Pencil-in-cup, nail disease', 'Heel enthesitis, fluffy calcaneal periostitis'] },
          ],
          },
          findings: [
            'Both are seronegative, with fluffy periostitis and asymmetric sacroiliitis, so location is the main clue: hands for psoriatic, feet for reactive.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/reactive-arthritis',
        },
      },
      {
        id: 'msk-arthritis-018',
        front: {
          question: 'DIP erosions: erosive OA vs psoriatic arthritis?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Erosive OA', 'Psoriatic'],
          rows: [
            { label: 'Erosion position', values: ['Central ("gull wing")', 'Marginal ("mouse ears", then pencil-in-cup)'] },
            { label: 'Other clues', values: ['Osteophytes, middle-aged woman', 'Periostitis, sausage digit'] },
          ],
          },
          findings: [
            'Erosive OA erodes the center of the joint while osteophytes build the edges, giving gull wings.',
            'Psoriatic erodes the margins first and adds fluffy new bone.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/erosive-osteoarthritis',
        },
      },
      {
        id: 'msk-arthritis-019',
        front: {
          question: 'In rheumatoid arthritis, where do the earliest foot erosions appear?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Site', value: 'Lateral side of the 5th metatarsal head' },
          ],
          findings: [
            'The feet can erode before the hands, so image both.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/rheumatoid-arthritis',
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // BONE & SOFT TISSUE TUMORS
  // ──────────────────────────────────────────────────────────
  {
    id: 'msk-tumors',
    label: 'Bone & Soft Tissue Tumors',
    cards: [
      {
        id: 'msk-tumors-001',
        front: {
          question: 'What are the aggressive radiographic features of a bone lesion that should prompt concern for malignancy?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Aggressive radiographic features', value: [
              'Indistinct margins / wide zone of transition',
              'Permeative or moth-eaten pattern',
              'Aggressive periosteal reaction (lamellated, sunburst, Codman triangle)',
              'Soft-tissue mass',
              'Endosteal scalloping',
              'Cortical destruction',
            ] },
          ],
          findings: [
            'A wide zone of transition implies rapid growth. Periosteal reaction morphology reflects rate of growth: solid (slow growing) → lamellated/onion-skin → sunburst → Codman triangle (fastest). In patients >40 years, aggressive lytic bone lesion = metastasis or myeloma until proven otherwise. In patients <20 years: eosinophilic granuloma, infection, or Ewing sarcoma.',
          ],
          pearl: 'Age rule: >40 with aggressive bone lesion = mets/myeloma. <20 with aggressive lytic lesion = Ewing/EG/infection. Codman triangle = most aggressive periosteal reaction = malignancy.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/aggressive-vs-non-aggressive-bone-lesions-radiographs',
          tags: ['tumor', 'bone', 'malignant', 'radiograph'],
        },
      },
      {
        id: 'msk-tumors-002',
        front: {
          question: 'What is the matrix type and what does it imply for chondroid vs. osteoid vs. fibrous lesions?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Chondroid matrix', clarifier: 'ring-and-arc or popcorn calcifications → chondroid tumor (enchondroma, chondrosarcoma)' },
            { label: 'Osteoid matrix', clarifier: 'fluffy, cloud-like, amorphous density → osteoblastic tumor (osteosarcoma)' },
            { label: 'Fibrous/ground-glass matrix', clarifier: 'smudged trabeculae without discrete calcification → fibrous dysplasia' },
          ],
          findings: [
            'Matrix type is one of the most testable features of bone tumors. Identifying matrix type allows a targeted differential diagnosis.',
          ],
          pearl: 'Ring-and-arc = chondroid. Fluffy cloud = osteoid (osteosarcoma). Ground glass = fibrous dysplasia. No matrix = fibrous cortical defect/NOF, GCT, simple bone cyst.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/bone-tumors-overview',
          tags: ['tumor', 'bone', 'matrix', 'classification'],
        },
      },
      {
        id: 'msk-tumors-003',
        front: {
          question: 'What is the classic presentation and radiographic appearance of osteoid osteoma?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Classic presentation', value: 'Night pain relieved by aspirin in a teenager or young adult.' },
          { label: 'Radiographic appearance', value: 'Lucent nidus (<1.5 cm) surrounded by reactive bone sclerosis, often with central calcification. Located in the diaphysis of the femur or tibia (~20% in posterior spinal elements).' },
          ],
          findings: [
            'Osteoid osteoma is a benign osteoid-producing lesion whose prostaglandin production causes pain. The double density sign on bone scan = intense uptake in the nidus surrounded by less intense reactive uptake. CT is the best modality to identify the nidus (often occult on MRI due to surrounding reactive marrow edema).',
          ],
          pearl: 'Night pain + aspirin relief + lucent nidus + surrounding sclerosis = osteoid osteoma. Bone scan: double density sign. CT best for nidus. Treatment: radiofrequency ablation (first line).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/osteoid-osteoma',
          tags: ['tumor', 'bone', 'benign', 'osteoblastic'],
        },
      },
      {
        id: 'msk-tumors-004',
        front: {
          question: 'What differentiates osteoblastoma from osteoid osteoma?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Osteoid osteoma', 'Osteoblastoma'],
          rows: [
            { label: 'Size', values: ['<1.5 cm nidus', '>2 cm'] },
            { label: 'Aspirin relief', values: ['Yes', 'No'] },
            { label: 'Common location', values: ['Diaphysis of femur/tibia', 'Posterior spinal elements'] },
          ],
          },
          findings: [
            'Osteoblastoma is histologically identical to osteoid osteoma but larger. It can be locally aggressive without metastatic potential, and is more commonly lytic with variable mineralization. Secondary aneurysmal bone cyst can develop within osteoblastoma, especially in spinal locations.',
          ],
          pearl: 'Osteoblastoma = osteoid osteoma >2 cm. No aspirin relief. Posterior spinal elements most common. If mineralization seen in a posterior element lesion → favor osteoblastoma over ABC.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/osteoblastoma',
          tags: ['tumor', 'bone', 'benign', 'spine'],
        },
      },
      {
        id: 'msk-tumors-005',
        front: {
          question: 'What are the four most important subtypes of osteosarcoma and their distinguishing features?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Conventional (75%)', clarifier: 'adolescents, distal femoral/proximal tibial metaphysis, osteoid matrix + aggressive periosteal reaction + soft-tissue mass' },
            { label: 'Telangiectatic', clarifier: 'purely lytic, fluid-fluid levels on MRI (mimics ABC), NO matrix; solid nodular enhancement differentiates from ABC' },
            { label: 'Parosteal', clarifier: 'arises from outer periosteum, posterior distal femur, cauliflower morphology, lucent line from cortex; least malignant (~90% 5-yr survival)' },
            { label: 'Periosteal', clarifier: 'inner periosteum, diaphysis, chondroid differentiation, <20 y' },
          ],
          findings: [
            'All subtypes can metastasize to lung (calcified or non-calcified pulmonary nodules). Secondary osteosarcoma can arise in Paget disease or post-radiation. The parosteal subtype is the least malignant.',
          ],
          pearl: 'Conventional OS: adolescent + distal femur/proximal tibia metaphysis + cloud-like matrix + sunburst/Codman periosteal reaction. Parosteal: posterior distal femur + cauliflower shape. Telangiectatic: lytic + fluid levels + nodular enhancement (unlike ABC).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/osteosarcoma',
          tags: ['tumor', 'bone', 'malignant', 'osteosarcoma'],
        },
      },
      {
        id: 'msk-tumors-006',
        front: {
          question: 'What is an enchondroma and what features would raise concern for malignant transformation to chondrosarcoma?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Enchondroma', value: 'A benign medullary hyaline cartilage tumor.' },
          { label: 'Concerning features for malignant transformation', value: [
              'New pain without fracture',
              'Progressive endosteal scalloping',
              'Cortical destruction',
              'Soft-tissue mass',
              'Progressive decrease in ring-and-arc mineralization',
            ] },
          ],
          findings: [
            'Enchondromas are common incidental findings in the small bones of the hands (where they lack visible chondroid matrix) and long bones (where they show ring-and-arc calcification). Ollier disease (multiple enchondromas) and Maffucci syndrome (enchondromas + venous malformations/phleboliths) carry increased malignant transformation risk, higher in Maffucci.',
          ],
          pearl: 'New pain in a known enchondroma (without fracture) = malignant transformation until proven otherwise. Maffucci > Ollier in malignant transformation risk. In pelvic bones/shoulder girdle, enchondromas more likely to transform.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/enchondroma',
          tags: ['tumor', 'bone', 'benign', 'chondroid'],
        },
      },
      {
        id: 'msk-tumors-007',
        front: {
          question: 'What is the most common benign bone lesion, and what are its key radiographic features?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most common benign bone lesion', value: 'Osteochondroma (exostosis).' },
          { label: 'Key radiographic features', value: [
              'Continuity of the host bone cortex and medullary cavity with the lesion',
              'Arises from the metaphysis',
              'Grows away from the epiphysis',
            ] },
          ],
          findings: [
            'Osteochondromas are cartilage-capped bony outgrowths, typically pedunculated or sessile. A cartilage cap thicker than 1.5 to 2 cm in an adult raises concern for malignant transformation to chondrosarcoma (sources differ on the exact cutoff) (as does new pain in the absence of fracture, or a new soft-tissue mass). Multiple hereditary exostoses (MHE) is an autosomal dominant condition with higher malignant transformation risk.',
          ],
          pearl: 'Osteochondroma: cortical and medullary continuity with host bone. Cartilage cap thicker than 1.5 to 2 cm in an adult = suspect chondrosarcoma (sources differ on the exact cutoff). Points away from epiphysis. MHE = familial, autosomal dominant.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/osteochondroma',
          tags: ['tumor', 'bone', 'benign', 'chondroid'],
        },
      },
      {
        id: 'msk-tumors-008',
        front: {
          question: 'Where does chondroblastoma occur and what is its unique MRI characteristic?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Location', value: 'Eccentric in the epiphysis of a long bone in a skeletally immature patient (most common: around the knee or proximal humerus).' },
          { label: 'Unique MRI characteristic', value: 'T2 hypointense signal (most chondroid lesions are T2 bright).' },
          ],
          findings: [
            'Calcified chondroid matrix is seen on CT in nearly all cases but on radiography only ~50% of the time. Treatment is curettage ± cryosurgery. The mnemonic GEIChA helps recall lucent epiphyseal lesions: Giant cell tumor, Eosinophilic granuloma, Infection, Chondroblastoma, Aneurysmal bone cyst.',
          ],
          pearl: 'Chondroblastoma = epiphysis of a skeletally IMMATURE patient + T2 DARK on MRI (opposite of other chondroid lesions). Classic sites: distal femur, proximal tibia, proximal humerus.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/chondroblastoma',
          tags: ['tumor', 'bone', 'benign', 'epiphysis'],
        },
      },
      {
        id: 'msk-tumors-009',
        front: {
          question: 'What are the key features of giant cell tumor (GCT), and what conditions can produce multifocal GCTs?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Key features of GCT', value: 'Eccentric epiphyseal lucent lesion in a skeletally MATURE patient (20-40 years), extending to the articular surface. Usually benign but locally aggressive (~5% malignant).' },
          { label: 'Conditions producing multifocal GCTs', value: [
              'Paget disease',
              'Hyperparathyroidism (brown tumors)',
            ] },
          ],
          findings: [
            'GCT arises from the metaphysis but crosses the fused physis to involve the epiphysis. Skeletally mature means the epiphysis is CLOSED, which distinguishes GCT from chondroblastoma (immature). Secondary aneurysmal bone cyst can occur within GCT. Brown tumors of hyperparathyroidism are histologically indistinguishable from GCT.',
          ],
          pearl: 'GCT mnemonic: "Gigantic, Eccentric, Articular, Mature" (GEAM). 20-40 y, skeletally mature, eccentric, subarticular. Multifocal GCT = hyperparathyroidism or Paget. Brown tumor = identical histology to GCT.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/giant-cell-tumour-of-bone',
          tags: ['tumor', 'bone', 'benign', 'epiphysis'],
        },
      },
      {
        id: 'msk-tumors-010',
        front: {
          question: 'What is Ewing sarcoma and how does it differ from osteomyelitis on imaging?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Ewing sarcoma', value: 'A malignant small round cell tumor in children/adolescents, with permeative bone destruction + lamellated periosteal reaction + large soft-tissue mass.' },
          { label: 'Key differentiator from osteomyelitis', value: 'Ewing has a proportionally large soft-tissue mass relative to bone destruction, despite both causing systemic symptoms, fever, and elevated ESR.' },
          ],
          findings: [
            'Ewing sarcoma is the second most common pediatric primary bone tumor after osteosarcoma. It typically involves the diaphysis (or metadiaphysis) of long bones and flat bones (pelvis is common). The lamellated "onion-skin" periosteal reaction is classic but not specific. Bone biopsy is essential.',
          ],
          pearl: 'Ewing: child/adolescent + diaphysis + permeative + onion-skin periosteal reaction + LARGE soft-tissue mass. Aggressive pediatric lesion DDx: Ewing, Osteomyelitis, Eosinophilic granuloma, Neuroblastoma mets.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/ewing-sarcoma',
          tags: ['tumor', 'bone', 'malignant', 'pediatric'],
        },
      },
      {
        id: 'msk-tumors-011',
        front: {
          question: 'What are the classic radiographic features of multiple myeloma, and how does it differ from metastatic disease on bone scan?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Classic radiographic features', value: 'Multiple lytic "punched-out" lesions or diffuse myelomatosis; most common primary malignant bone tumor in adults >40.' },
          { label: 'Difference from metastatic disease on bone scan', value: 'Myeloma may be NEGATIVE (cold) on Tc-99m MDP bone scan, since the scan measures osteoblastic activity, which is absent in purely lytic lesions.' },
          ],
          findings: [
            'Myeloma originates from red marrow and therefore involves areas of active hematopoiesis (axial skeleton, proximal long bones). Pedicles are often spared (in contrast to metastases which can involve pedicles). Whole-body PET/CT and MRI are preferred for staging.',
          ],
          pearl: 'Myeloma vs. mets: Myeloma spares pedicles, may be bone scan negative (cold). Mets often involve pedicles, usually bone scan positive (hot). Myeloma = most common primary malignant bone tumor >40 years.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/multiple-myeloma',
          tags: ['tumor', 'bone', 'malignant', 'myeloma'],
        },
      },
      {
        id: 'msk-tumors-012',
        front: {
          question: 'What are the major sources of lytic vs. sclerotic osseous metastases?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Purely lytic', clarifier: 'lung (most common purely lytic), kidney, thyroid, GI (colon, stomach)' },
            { label: 'Sclerotic', clarifier: 'prostate, carcinoid, medullary thyroid, mucinous tumors' },
            { label: 'Both lytic and sclerotic', clarifier: 'breast, bladder (transitional cell)' },
          ],
          findings: [
            'Bone metastases are 10× more common than primary bone tumors. They preferentially occur in the red marrow distribution (vertebrae, pelvis, ribs, skull, proximal long bones). Vertebral pedicle involvement on a frontal radiograph (the "winking owl" sign: one pedicle absent) suggests metastatic disease. Breast cancer mets are the most common cause of blastic mets in women; prostate is the most common cause in men.',
          ],
          pearl: 'Classic purely lytic: renal and thyroid (often expansile, "blown out"). Classic sclerotic: prostate, also breast. Absent pedicle on the frontal view (winking owl) = met until proven otherwise.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/skeletal-metastases',
          tags: ['tumor', 'bone', 'metastasis', 'lytic', 'sclerotic'],
        },
      },
      {
        id: 'msk-tumors-013',
        front: {
          question: 'What is a nonossifying fibroma (NOF), and what is the classic radiographic appearance?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Nonossifying fibroma (NOF)', value: 'A common, benign, asymptomatic radiolucent lesion in the cortex of long bones in children/adolescents.' },
          { label: 'Classic radiographic appearance', value: 'Eccentric, cortical-based, lucent lesion with a sclerotic margin and narrow zone of transition; no matrix. Most commonly at the distal femur or tibia.' },
          ],
          findings: [
            'NOF (also called fibrous cortical defect when smaller; <2 cm) is so characteristic radiographically that biopsy is rarely needed. It arises from the periosteum and replaces the cortex with fibrous tissue, undergoing spontaneous sclerotic involution as the patient reaches adulthood.',
          ],
          pearl: 'NOF = eccentric, metaphyseal, cortical-based, lucent, sclerotic rim, NO matrix, adolescents. Most common sites: distal femur, distal tibia. "Do not touch" lesion; biopsy not needed.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/non-ossifying-fibroma',
          tags: ['tumor', 'bone', 'benign', 'fibrous'],
        },
      },
      {
        id: 'msk-tumors-014',
        front: {
          question: 'What is fibrous dysplasia and what are its characteristic locations and imaging features?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Fibrous dysplasia', value: 'A benign, central, metadiaphyseal lesion with ground-glass matrix.' },
          { label: 'Characteristic locations and behavior', value: 'Long bones may develop shepherd\'s crook deformity (femoral neck bowing). Monostotic (most common) or polyostotic.' },
          { label: 'McCune-Albright syndrome', value: 'Polyostotic FD + precocious puberty + café-au-lait spots.' },
          ],
          findings: [
            'Fibrous dysplasia results from replacement of normal medullary bone by fibrous stroma with woven bone. The ground-glass matrix is the radiographic hallmark. Mazabraud syndrome = fibrous dysplasia + intramuscular myxomas.',
          ],
          pearl: 'Fibrous dysplasia = ground-glass matrix + central metadiaphyseal location. Shepherd\'s crook = femoral neck bowing. McCune-Albright: polyostotic FD + precocious puberty + café-au-lait spots (coast of Maine border). Mazabraud: FD + myxomas.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/fibrous-dysplasia',
          tags: ['tumor', 'bone', 'benign', 'fibrous'],
        },
      },
      {
        id: 'msk-tumors-015',
        front: {
          question: 'What are the imaging features of a simple bone cyst (SBC/UBC), and what is the fallen fragment sign?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Simple bone cyst (SBC/UBC) imaging features', value: 'Central, lucent, proximal diaphyseal lesion of humerus or femur in children. No periosteal reaction.' },
          { label: 'Fallen fragment sign', value: 'A cortical fracture fragment sinks to the dependent portion of the cyst, pathognomonic for SBC in the appropriate setting.' },
          ],
          findings: [
            'SBCs are always centrally located within bone; eccentricity would suggest an alternative diagnosis (e.g., ABC). They lack periosteal reaction unless fractured. Up to 66% are complicated by pathologic fracture.',
          ],
          pearl: 'Fallen fragment sign = pathognomonic for SBC (fluid-filled cyst). SBC: central + proximal diaphysis of humerus or femur + children + no periosteal reaction. ABC is different: eccentric, can be posterior spine, has periosteal reaction ("buttressing").',
          radiopaediaUrl: 'https://radiopaedia.org/articles/simple-bone-cyst',
          tags: ['tumor', 'bone', 'benign', 'pediatric'],
        },
      },
      {
        id: 'msk-tumors-016',
        front: {
          question: 'What is chordoma, where does it arise, and what are its MRI characteristics?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Chordoma', value: 'A malignant midline axial tumor arising from notochordal remnants.' },
          { label: 'Classic locations', value: 'Sacrococcygeal (most common) > clivus/spheno-occipital > C2 vertebral body.' },
          { label: 'MRI characteristics', value: 'Lobulated, T2 hyperintense, heterogeneously enhancing, destructive lytic mass.' },
          ],
          findings: [
            'Chordomas arise at either end of the notochord: spheno-occipital (35%) and sacrococcygeal (50%). They are locally aggressive with a high recurrence rate after surgery. Calcifications within the tumor represent necrosis, not bone formation.',
          ],
          pearl: 'Chordoma = MIDLINE axial skeleton + notochordal remnant + T2 hyperintense lobulated mass. Locations: sacrum > clivus > C2. Calcifications = necrosis (not bone formation). High local recurrence.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/chordoma',
          tags: ['tumor', 'bone', 'malignant', 'notochord'],
        },
      },
      {
        id: 'msk-tumors-017',
        front: {
          question: 'What MRI features distinguish a benign lipoma from a well-differentiated liposarcoma (ALT)?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Lipoma', 'Well-differentiated liposarcoma (ALT)'],
          rows: [
            { label: 'Fat signal', values: ['Nearly entirely fat signal (T1 bright, saturates on fat-sat)', 'Fat present, with increased T2 signal on fluid-sensitive sequences'] },
            { label: 'Septations', values: ['Thin wispy septations only', 'Thickened or irregular septae (>2 mm)'] },
            { label: 'Enhancement', values: ['No nodular enhancement', 'Nodular enhancing foci'] },
          ],
          },
          findings: [
            'Lipoma is the most common soft-tissue tumor and most common palpable mass. Well-differentiated liposarcoma (ALT) is locally aggressive but rarely metastasizes. Size alone cannot distinguish lipoma from ALT.',
          ],
          pearl: 'Lipoma = pure fat + wispy septations only. ALT = fat + thick septae + nodular enhancement + elevated T2 elements. Any "lipoma" with these features → biopsy. Size alone is insufficient.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/well-differentiated-liposarcoma',
          tags: ['tumor', 'soft-tissue', 'lipoma', 'liposarcoma'],
        },
      },
      {
        id: 'msk-tumors-018',
        front: {
          question: 'What is pigmented villonodular synovitis (PVNS), what joint is most commonly affected, and what are the characteristic MRI findings?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Pigmented villonodular synovitis (PVNS)', value: 'A benign but locally aggressive synovial proliferative disorder.' },
          { label: 'Most commonly affected joint', value: 'Knee.' },
          { label: 'Characteristic MRI findings', value: 'Diffuse low signal on T1 and T2 (with blooming on gradient echo) from hemosiderin deposition. Dense, brown joint effusion is classic.' },
          ],
          findings: [
            'Recurrent intra-articular hemorrhage deposits hemosiderin in the synovium, which is paramagnetic and causes T2 shortening ("blooming" artifact on gradient-echo sequences). The same process extra-articularly is called giant cell tumor of the tendon sheath. Treatment is synovectomy; recurrence is common.',
          ],
          pearl: 'PVNS = knee + dark on T1 AND T2 + blooming on GRE = hemosiderin. Dense brown effusion. DDx for multiple low-signal intra-articular foci: PVNS vs. synovial osteochondromatosis (osteochondromatosis shows calcified round bodies on radiograph).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pigmented-villonodular-synovitis',
          tags: ['tumor', 'soft-tissue', 'synovium', 'knee'],
        },
      },
      {
        id: 'msk-tumors-019',
        front: {
          question: 'What is myositis ossificans, how does it evolve radiographically, and what is the key differentiating feature from parosteal osteosarcoma?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Myositis ossificans (MO)', value: 'Heterotopic bone formation in muscle post-trauma.' },
          { label: 'Radiographic evolution', value: [
              'Soft-tissue mass (weeks 1-2)',
              'Amorphous calcification (weeks 3-4)',
              'Peripheral ossification (weeks 5-8)',
            ] },
          { label: 'Key differentiator from parosteal osteosarcoma', value: 'MO ossifies PERIPHERALLY; parosteal osteosarcoma ossifies CENTRALLY.' },
          ],
          findings: [
            'In MO, the peripheral zone matures first into compact bone, while the center remains immature. In parosteal osteosarcoma, the densest bone is central with a lucent cleavage plane from the cortex. Biopsy of early MO should be avoided as histology can resemble sarcoma and lead to unnecessary surgery.',
          ],
          pearl: 'MO: peripheral ossification (eggshell pattern). Parosteal OS: central ossification + cauliflower shape + posterior distal femur. Do NOT biopsy suspected MO early; histology mimics sarcoma.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/myositis-ossificans',
          tags: ['tumor', 'soft-tissue', 'benign', 'ossification'],
        },
      },
      {
        id: 'msk-tumors-020',
        front: {
          question: 'What are the MRI features of synovial sarcoma and why is its name misleading?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'MRI features', value: 'Relatively homogeneous T2 hyperintensity near fluid signal intensity in proximity to (but not arising from) a joint. Triple signal on MRI: hemorrhage + cysts + solid components.' },
          { label: 'Why the name is misleading', value: 'Synovial sarcoma has nothing to do with synovial tissue or joints, despite its name; it is a high-grade mesenchymal tumor of adolescents/young adults.' },
          ],
          findings: [
            'Synovial sarcoma is one of the few soft-tissue tumors that can calcify (in ~30% of cases). It most commonly occurs around the knee and foot. The T2 near-fluid signal can mimic a benign cystic lesion, but contrast shows solid enhancement.',
          ],
          pearl: 'Synovial sarcoma: adolescent/young adult + near a joint + T2 bright near-fluid signal but ENHANCES. Triple signal: solid + cystic + hemorrhagic. May calcify (~30%). NOT from synovium, the name is misleading.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/synovial-sarcoma',
          tags: ['tumor', 'soft-tissue', 'malignant', 'knee'],
        },
      },
      {
        id: 'msk-tumors-021',
        front: {
          question: 'Bone lesion containing a sequestrum. Differential?',
        },
        back: {
          questionType: 'differential',
          ranked: [
            { label: 'Osteomyelitis', clarifier: '' },
            { label: 'Eosinophilic granuloma', clarifier: '' },
            { label: 'Lymphoma', clarifier: '' },
            { label: 'Fibrosarcoma', clarifier: '' },
          ],
          pearl: 'Infection is the classic cause, but EG and lymphoma can make one too. An osteoid osteoma nidus can mimic a sequestrum.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/bony-sequestrum',
        },
      },
      {
        id: 'msk-tumors-022',
        front: {
          question: 'Bone lesion with fluid-fluid levels on MRI. Differential?',
        },
        back: {
          questionType: 'differential',
          ranked: [
            { label: 'Aneurysmal bone cyst', clarifier: 'the most common cause' },
            { label: 'Telangiectatic osteosarcoma', clarifier: 'thick nodular enhancing tissue' },
            { label: 'Giant cell tumor', clarifier: 'often with secondary ABC change' },
          ],
          pearl: 'Fluid-fluid levels are just blood settling in cysts, so they aren\'t specific. Thick, nodular enhancing tissue around the cysts suggests telangiectatic osteosarcoma.',
        },
      },
      {
        id: 'msk-tumors-023',
        front: {
          question: 'Lucent epiphyseal lesion. Differential?',
        },
        back: {
          questionType: 'differential',
          ranked: [
            { label: 'Chondroblastoma', clarifier: 'physis still open' },
            { label: 'Giant cell tumor', clarifier: 'physis closed, reaches the articular surface' },
            { label: 'Infection', clarifier: 'any age' },
            { label: 'Clear cell chondrosarcoma', clarifier: 'the malignant one, in adults' },
          ],
          pearl: 'Epiphyseal equivalents carry the same differential: carpals, patella, greater trochanter, calcaneus.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/epiphyseal-lesions-differential',
        },
      },
      {
        id: 'msk-tumors-024',
        front: {
          question: 'Vertebra plana. Differential?',
        },
        back: {
          questionType: 'differential',
          ranked: [
            { label: 'Mets / Myeloma', clarifier: '' },
            { label: 'Eosinophilic granuloma', clarifier: 'the top choice in a child' },
            { label: 'Lymphoma / Leukemia', clarifier: '' },
            { label: 'Trauma / TB', clarifier: '' },
          ],
          pearl: 'Mnemonic MELT. In a child, EG is the answer; in an adult, think mets or myeloma first.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/vertebra-plana',
        },
      },
      {
        id: 'msk-tumors-025',
        front: {
          question: 'Eccentric, expansile lytic lesion with fluid-fluid levels in someone under 30. Diagnosis, and what can it arise within?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Aneurysmal bone cyst' },
          { label: 'Can arise within', value: 'Another lesion (GCT, osteoblastoma, chondroblastoma, fibrous dysplasia)' },
          ],
          findings: [
            'About a third arise within another lesion, so look for a solid, enhancing part.',
            'Common sites: tibia, spine (posterior elements), femur.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/aneurysmal-bone-cyst',
        },
      },
      {
        id: 'msk-tumors-026',
        front: {
          question: 'Ollier disease vs Maffucci syndrome?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Ollier', 'Maffucci'],
          rows: [
            { label: 'Lesions', values: ['Multiple enchondromas', 'Multiple enchondromas + soft-tissue venous malformations (phleboliths)'] },
            { label: 'Malignant risk', values: ['Raised', 'Higher'] },
          ],
          },
          findings: [
            'Maffucci = More: extra vascular lesions and more cancer risk.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/maffucci-syndrome',
        },
      },
      {
        id: 'msk-tumors-027',
        front: {
          question: 'Lucent, bubbly lesion in the anterior tibial cortex: child vs adult?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Child (10 or under)', 'Adult'],
          rows: [
            { label: 'Diagnosis', values: ['Osteofibrous dysplasia', 'Adamantinoma'] },
            { label: 'Behavior', values: ['Benign, with anterior bowing', 'Low-grade malignant'] },
          ],
          },
          findings: [
            'Both are bubbly lesions of the anterior tibial cortex, so age is the main clue.',
            'Imaging can\'t reliably tell them apart.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/osteofibrous-dysplasia-2',
        },
      },
      {
        id: 'msk-tumors-028',
        front: {
          question: 'Scoop-like irregularity of the posteromedial distal femoral metaphysis, often on both sides, in a teenager. Diagnosis, and what do you do?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Cortical desmoid (tendon tug lesion)' },
          { label: 'Action', value: 'Leave it alone; no biopsy, no MRI' },
          ],
          findings: [
            'Caused by the pull of the adductor magnus or medial gastrocnemius.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/cortical-desmoid',
        },
      },
      {
        id: 'msk-tumors-029',
        front: {
          question: 'Name the classic "don\'t touch" lesions that can look aggressive.',
        },
        back: {
          questionType: 'findings',
          answer: 'Leave these alone, since their histology can mimic sarcoma:',
          terms: [
            { label: 'Myositis ossificans' },
            { label: 'Healing avulsion injury' },
            { label: 'Cortical desmoid' },
            { label: 'Synovial herniation pit' },
          ],
          findings: [
            'Healing tissue looks busy and immature under the microscope and can be mistaken for sarcoma.',
            'Location and history usually make the diagnosis.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/leave-alone-lesions-skeletal',
        },
      },
      {
        id: 'msk-tumors-030',
        front: {
          question: 'Lucent lesion in the anterior calcaneus containing fat and a central calcification. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Intraosseous lipoma' },
          ],
          findings: [
            'Shares its spot with the simple bone cyst (no fat) and the normal pseudocyst (thin trabeculae still cross it).',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/intraosseous-lipoma',
        },
      },
      {
        id: 'msk-tumors-031',
        front: {
          question: 'Small sclerotic focus in a man with prostate cancer: bone island or met? Best next test, and how does a bone island look on it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Test', value: 'Bone scan' },
          { label: 'Bone island', value: 'Little or no uptake (a met is usually hot)' },
          ],
          findings: [
            'A bone island is quiet compact bone, so it shows little turnover.',
            'Spiky, brush-like edges on CT also favor a bone island.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/bone-island',
        },
      },
      {
        id: 'msk-tumors-032',
        front: {
          question: 'Older adult with a "spontaneous hematoma" in the thigh and no trauma. What must you exclude, and how?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Exclude', value: 'Hemorrhagic sarcoma, classically undifferentiated pleomorphic sarcoma (old name MFH)' },
          { label: 'How', value: 'Contrast MRI for enhancing nodules; follow it until it resolves' },
          ],
          findings: [
            'Sarcomas can bleed and hide inside a hematoma.',
            'A true hematoma shrinks over weeks; an enhancing nodule or a mass that doesn\'t shrink needs a biopsy.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/undifferentiated-pleomorphic-sarcoma-1',
        },
      },
      {
        id: 'msk-tumors-033',
        front: {
          question: 'Bone tumor biopsy: what is the key rule for the needle path?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Rule', value: 'Plan it with the orthopedic surgeon so the tract stays in one compartment and inside the planned resection' },
          ],
          pearl: 'Don\'t cross into the knee joint. At the shoulder, go through the anterior deltoid, because the axillary nerve runs back to front.',
        },
      },
      {
        id: 'msk-tumors-034',
        front: {
          question: 'Osteochondroma-like growth arising from an epiphysis, deforming the ankle or knee. Name?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Name', value: 'Trevor disease (dysplasia epiphysealis hemimelica)' },
          ],
          findings: [
            'Think of it as an osteochondroma growing off an epiphysis, usually the medial side, in a young child.',
            'It grows toward the joint and can deform it.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/dysplasia-epiphysealis-hemimelica-1',
        },
      },
      {
        id: 'msk-tumors-035',
        front: {
          question: 'Finger mass: glomus tumor vs giant cell tumor of the tendon sheath?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Glomus tumor', 'GCT of tendon sheath'],
          rows: [
            { label: 'Site', values: ['Under the nail', 'Along a flexor tendon (volar)'] },
            { label: 'T2 signal', values: ['Very bright', 'Dark (hemosiderin)'] },
            { label: 'Clue', values: ['Painful, cold sensitive', 'Painless'] },
          ],
          },
          findings: [
            'Glomus is a tiny vascular tumor, so it is T2 bright and can scallop the bone under the nail.',
            'GCT of tendon sheath is a local form of PVNS, dark from hemosiderin.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/glomangioma',
        },
      },
      {
        id: 'msk-tumors-036',
        front: {
          question: 'Young adult thigh mass that is T2 bright and T1 dark like a cyst, but it enhances and shows little fat. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Myxoid liposarcoma' },
          ],
          findings: [
            'The most common liposarcoma under age 20. An enhancing "cyst" is never just a cyst.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/myxoid-liposarcoma',
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // INFECTION & OSTEOMYELITIS
  // ──────────────────────────────────────────────────────────
  {
    id: 'msk-infection',
    label: 'Infection & Osteomyelitis',
    cards: [
      {
        id: 'msk-infection-001',
        front: {
          question: 'What are the three main routes of osteomyelitis, and how does age affect the pattern of hematogenous osteomyelitis?',
        },
        back: {
          questionType: 'findings',
          answer: 'The three main routes of osteomyelitis are hematogenous spread, contiguous focus, and direct inoculation.',
          terms: [
            { label: 'Infants (<12 mo)', clarifier: 'physis-crossing vessels → metaphysis + epiphysis + joint all at risk' },
            { label: 'Children', clarifier: 'metaphysis only (physeal barrier)' },
            { label: 'Adults', clarifier: 'metaphysis uncommon; spine most common site' },
          ],
          findings: [
            'In children, the highly vascularized metaphyseal venules have sluggish flow facilitating bacterial invasion. In infants, bridging vessels across the physis allow infection to involve the epiphysis and joint. In adults, hematogenous osteomyelitis is uncommon in long bones but common in the vertebral bodies (via arterial or Batson\'s venous plexus spread).',
          ],
          pearl: 'Infant: metaphysis + epiphysis + joint at risk (bridging vessels). Child: metaphysis only. Adult hematogenous osteomyelitis → spine. Adult contiguous osteomyelitis → diabetic foot (forefoot ulcers).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/osteomyelitis',
          tags: ['infection', 'osteomyelitis', 'hematogenous', 'pediatric'],
        },
      },
      {
        id: 'msk-infection-002',
        front: {
          question: 'What are the MRI findings of osteomyelitis and which T1 pattern is most specific?',
        },
        back: {
          questionType: 'findings',
          answer: 'Hallmark: replacement of normal fatty marrow signal. T2/STIR shows high signal (edema/exudates); gadolinium helps identify non-enhancing necrotic bone (sequestrum) and delineate fluid collections.',
          terms: [
            { label: 'Confluent intramedullary (most specific)', clarifier: 'strongly associated with osteomyelitis' },
            { label: 'Hazy reticular', clarifier: 'not reliably diagnostic' },
            { label: 'Subcortical', clarifier: 'not associated with osteomyelitis' },
          ],
          findings: [
            'MRI becomes positive within 3-5 days of infection onset (vs. 10-14 days for radiographs). MRI has very high negative predictive value: a normal MRI essentially excludes osteomyelitis.',
          ],
          pearl: 'MRI for osteomyelitis: Confluent intramedullary T1 signal loss = most specific. Hazy reticular and subcortical T1 patterns are NOT specific for osteomyelitis. Negative MRI = essentially excludes osteomyelitis (high NPV).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/osteomyelitis',
          tags: ['infection', 'osteomyelitis', 'mri', 'diagnosis'],
        },
      },
      {
        id: 'msk-infection-003',
        front: {
          question: 'What is a Brodie abscess and how does it differ from osteoid osteoma radiographically?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Brodie abscess', value: 'Subacute osteomyelitis presenting as a walled-off intra-osseous abscess, a central lucency surrounded by sclerotic bone.' },
          { label: 'Differences from osteoid osteoma', value: 'Brodie abscess is larger, may have a serpentine lucent tract toward the physis, and clinical features of infection are usually present (vs. aspirin-responsive night pain in osteoid osteoma).' },
          ],
          findings: [
            'Brodie abscess is a form of subacute osteomyelitis where the host forms a fibrous and sclerotic wall around a walled-off infection, most common in the distal tibial metaphysis. The serpentine channel extending toward the physis is a classic feature that distinguishes it from the nidus of osteoid osteoma.',
          ],
          pearl: 'Brodie abscess = subacute osteomyelitis = central lucency + surrounding sclerosis (looks like osteoid osteoma). Differentiating feature: serpentine channel toward physis + clinical infection signs. Osteoid osteoma: <1.5 cm nidus + aspirin-responsive pain.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/brodie-abscess',
          tags: ['infection', 'osteomyelitis', 'subacute', 'eponym'],
        },
      },
      {
        id: 'msk-infection-004',
        front: {
          question: 'What organisms are classically associated with osteomyelitis in specific clinical scenarios?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Staphylococcus aureus', clarifier: 'most common overall (hematogenous osteomyelitis)' },
            { label: 'Salmonella', clarifier: 'sickle cell disease (diaphysis)' },
            { label: 'Pseudomonas aeruginosa', clarifier: 'puncture wound through a sneaker (foot)' },
            { label: 'Mycobacterium tuberculosis', clarifier: 'spine (Pott disease)' },
            { label: 'Streptococcus', clarifier: 'neonatal' },
            { label: 'Polymicrobial', clarifier: 'diabetic foot (contiguous spread)' },
          ],
          findings: [
            'Sickle cell patients have ~100× increased risk of osteomyelitis and Salmonella is disproportionately represented. Pseudomonas colonizes the inner foam of sneakers, hence the classic puncture wound association. TB spine (Pott disease) features disc space narrowing, vertebral body destruction, and paraspinal abscess formation.',
          ],
          pearl: 'Sickle cell osteomyelitis = Salmonella. Sneaker puncture wound = Pseudomonas. Hematogenous pediatric = Staph aureus. Spine = TB (Pott disease) until proven otherwise in endemic areas.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/osteomyelitis',
          tags: ['infection', 'osteomyelitis', 'organism', 'clinical'],
        },
      },
      {
        id: 'msk-infection-005',
        front: {
          question: 'How do you differentiate diabetic foot osteomyelitis from Charcot neuropathic arthropathy on MRI?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Osteomyelitis', 'Charcot arthropathy'],
          rows: [
            { label: 'Location', values: ['Forefoot (under pressure points)', 'Midfoot'] },
            { label: 'Cortex', values: ['Disrupted', 'Intact'] },
            { label: 'Ulcer/sinus tract', values: ['Present', 'Absent'] },
            { label: 'Distribution/MRI', values: ['Confluent T1 marrow signal loss', 'Polyarticular'] },
          ],
          },
          findings: [
            'Both can show abnormal marrow signal on fluid-sensitive MRI sequences. Confluent intramedullary T1 loss is the most specific MRI sign for osteomyelitis in this context.',
          ],
          pearl: 'Diabetic foot: Osteomyelitis = forefoot + ulcer + sinus tract. Charcot = midfoot + no ulcer + polyarticular + cortex intact. T1 confluent signal loss at bone adjacent to an ulcer = osteomyelitis.',
          radiopaediaUrl: 'https://radiopaedia.org/cases/charcots-arthropathy-diabetic-foot',
          tags: ['infection', 'diabetic-foot', 'charcot', 'mri'],
        },
      },
      {
        id: 'msk-infection-006',
        front: {
          question: 'What are the scintigraphic (nuclear medicine) approaches for diagnosing osteomyelitis and when is each preferred?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Tc-99m MDP bone scan', clarifier: 'positive in all 3 phases (flow, blood pool, delayed) in osteomyelitis, within 24-48 hours; cellulitis is positive on flow + blood pool only (negative delayed)' },
            { label: 'WBC scan (In-111 or Tc-99m HMPAO)', clarifier: 'more specific than bone scan; NOT sensitive for spinal osteomyelitis' },
            { label: 'Combined WBC + sulfur colloid scan', clarifier: 'highest specificity (discordant activity in infected marrow)' },
          ],
          findings: [
            'Three-phase bone scan is highly sensitive but not specific. Combining WBC scan with sulfur colloid scan improves specificity: in infected marrow, WBC scan shows increased activity while sulfur colloid shows decreased activity (discordant = osteomyelitis).',
          ],
          pearl: 'Three-phase bone scan: all 3 phases positive = osteomyelitis. Flow + blood pool only = cellulitis. WBC scan: not sensitive for spinal osteomyelitis. Combined WBC + sulfur colloid = most specific scintigraphic method.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/osteomyelitis',
          tags: ['infection', 'osteomyelitis', 'nuclear-medicine', 'scintigraphy'],
        },
      },
      {
        id: 'msk-infection-007',
        front: {
          question: 'What is necrotizing fasciitis and what is the key CT finding?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Necrotizing fasciitis', value: 'A rapidly progressive, life-threatening soft-tissue infection (usually Group A Streptococcus or Clostridium).' },
          { label: 'Key CT finding', value: 'Gas bubbles within the fascial planes (subcutaneous or deep soft-tissue gas).' },
          ],
          findings: [
            'Necrotizing fasciitis is a surgical emergency requiring immediate debridement. CT is the imaging modality of choice for rapid diagnosis. MRI is more sensitive but too time-consuming in an emergency setting.',
          ],
          pearl: 'Necrotizing fasciitis = gas in soft-tissue fascial planes on CT = surgical emergency. Do not delay surgery for imaging if clinical suspicion is high. Gas = key CT finding.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/necrotising-fasciitis',
          tags: ['infection', 'soft-tissue', 'necrotizing-fasciitis', 'ct'],
        },
      },
      {
        id: 'msk-infection-008',
        front: {
          question: 'Chronic osteomyelitis: what are a sequestrum, an involucrum and a cloaca?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Meaning'],
          rows: [
            { label: 'Sequestrum', values: ['Fragment of dead bone'] },
            { label: 'Involucrum', values: ['Shell of new periosteal bone around it'] },
            { label: 'Cloaca', values: ['Opening in the involucrum where pus drains out'] },
          ],
          },
          findings: [
            'A sequestrum (best seen on CT) means the chronic infection is still active.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/bony-sequestrum',
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // SPORTS & TENDONS
  // ──────────────────────────────────────────────────────────
  {
    id: 'msk-sports',
    label: 'Sports & Tendons',
    cards: [
      {
        id: 'msk-sports-001',
        front: {
          question: 'What is the most commonly torn rotator cuff tendon, where does it tear, and what is a "massive" rotator cuff tear?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Most commonly torn tendon', value: 'Supraspinatus.' },
          { label: 'Where it tears', value: 'At the "critical zone," approximately 1 cm proximal to the footprint (insertion on the greater tuberosity).' },
          { label: '"Massive" rotator cuff tear', value: 'Involves ≥2 of the 4 rotator cuff muscles/tendons.' },
          ],
          findings: [
            'The critical zone is relatively hypovascular and prone to degeneration. Partial tears are more common than full-thickness tears, and articular surface (undersurface) partial tears are ~3× more common than bursal surface partial tears. A complete rotator cuff tear allows communication between the glenohumeral joint and the subacromial-subdeltoid bursa; if gadolinium injected into the joint appears in the bursa, a full-thickness tear is confirmed.',
          ],
          pearl: 'Supraspinatus tears most common at critical zone (1 cm from footprint). Full-thickness tear: GH joint and subacromial bursa communicate. Articular surface partial tears are 3× more common than bursal. Infraspinatus: 2nd most torn (rarely isolated; if isolated, think posterior instability).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/rotator-cuff-tear',
          tags: ['sports', 'shoulder', 'rotator-cuff', 'mri'],
        },
      },
      {
        id: 'msk-sports-002',
        front: {
          question: 'What are the secondary MRI findings of ACL tear?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Secondary MRI findings of ACL tear', value: [
              'Bone contusions: lateral femoral condyle + posterolateral tibial plateau (kissing contusions)',
              'PCL buckling (anterior tibial translation)',
              'Segond fracture (lateral tibial plateau avulsion)',
              'Anterior tibial translation on MRI',
            ] },
          ],
          findings: [
            'At the time of injury, the lateral femoral condyle impacts the posterolateral tibial plateau, causing the characteristic bone marrow edema pattern. Associated injuries include medial meniscal tears, MCL tears (O\'Donoghue\'s triad: ACL + MCL + medial meniscus), and posterolateral corner injuries.',
          ],
          pearl: 'ACL tear hallmark bone contusion: lateral femoral condyle + posterolateral tibial plateau. O\'Donoghue triad: ACL + MCL + medial meniscus. Segond fracture on radiograph = ACL injury until proven otherwise.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/anterior-cruciate-ligament-tear',
          tags: ['sports', 'knee', 'acl', 'mri'],
        },
      },
      {
        id: 'msk-sports-003',
        front: {
          question: 'Describe the types of meniscal tears and which is most common.',
        },
        back: {
          questionType: 'findings',
          answer: 'Oblique/horizontal tears are the most common type.',
          terms: [
            { label: 'Oblique/horizontal', clarifier: 'posterior horn medial meniscus; associated with parameniscal cysts' },
            { label: 'Vertical/longitudinal', clarifier: 'follows meniscal contour; bucket-handle = displaced variant' },
            { label: 'Radial/transverse', clarifier: 'perpendicular to meniscal arc; associated with extrusion; ghost meniscus sign' },
            { label: 'Complex', clarifier: 'combination of tear types' },
          ],
          findings: [
            'A meniscal tear is diagnosed on MRI when abnormal T2 signal extends to an articular surface. Myxoid degeneration (globular signal not reaching the surface) is NOT a tear. The bucket-handle tear is a longitudinal vertical tear with the free inner edge displaced; the double PCL sign (medial meniscus) and double delta sign (lateral meniscus) are specific findings. Radial tears are associated with meniscal extrusion and rapid OA progression.',
          ],
          pearl: 'Most common meniscal tear: oblique/horizontal cleavage of the posterior horn medial meniscus. Bucket handle = double PCL sign (medial) or double delta sign (lateral). Radial tear = ghost meniscus sign + meniscal extrusion.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/meniscal-tears',
          tags: ['sports', 'knee', 'meniscus', 'mri'],
        },
      },
      {
        id: 'msk-sports-004',
        front: {
          question: 'What are the types and MRI features of SLAP tears, and which type changes surgical management?',
        },
        back: {
          questionType: 'findings',
          answer: 'SLAP = Superior Labrum Anterior-to-Posterior tear. Type IV changes surgical management, since biceps tendon involvement adds biceps tenodesis to surgery.',
          terms: [
            { label: 'Type I', clarifier: 'fraying of superior labrum only; biceps intact' },
            { label: 'Type II (most common)', clarifier: 'labral stripping from glenoid + biceps anchor involved' },
            { label: 'Type III', clarifier: 'bucket-handle tear of superior labrum; biceps intact' },
            { label: 'Type IV', clarifier: 'bucket-handle + tear extending into biceps tendon → changes management (biceps tenodesis required)' },
          ],
          findings: [
            'SLAP tears are diagnosed when contrast or fluid extends into the superior labrum on MRI arthrography. In patients >40 years, SLAP tears are often associated with rotator cuff tears. MR arthrography in the ABER position (abduction-external rotation) is most sensitive for detection.',
          ],
          pearl: 'Type II SLAP = most common + most surgically relevant. Type IV = biceps tendon involved = adds biceps tenodesis to surgery. ABER position MR arthrography = most sensitive for SLAP. SLAP does NOT typically cause instability (unlike Bankart).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/slap-lesion',
          tags: ['sports', 'shoulder', 'labrum', 'slap'],
        },
      },
      {
        id: 'msk-sports-005',
        front: {
          question: 'What instability lesions are associated with anterior glenohumeral dislocation?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Hill-Sachs', clarifier: 'posterolateral humeral head impaction fracture' },
            { label: 'Bankart (soft tissue)', clarifier: 'anteroinferior labral detachment with periosteal stripping' },
            { label: 'Bony Bankart', clarifier: 'Bankart + anterior glenoid rim fracture' },
            { label: 'ALPSA', clarifier: 'Bankart variant with intact periosteum (labrum rolled inferomedially)' },
            { label: 'Perthes', clarifier: 'avulsion with labrum in anatomic position (hardest to detect)' },
            { label: 'HAGL', clarifier: 'humeral avulsion of IGHL (humeral side)' },
          ],
          findings: [
            'Anterior dislocation (>95% of all dislocations) causes the posterolateral humeral head to impact the anteroinferior glenoid. A bony Bankart increases risk of recurrence and often requires surgical glenoid reconstruction. HAGL is associated with subscapularis tendon tears.',
          ],
          pearl: 'Anterior dislocation injuries: Hill-Sachs (humerus) + Bankart (glenoid). HAGL = humeral side IGHL avulsion (associated with subscapularis tear). ALPSA = Bankart variant with intact periosteum; the labrum rolls medially and scars onto the glenoid neck.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/bankart-lesion',
          tags: ['sports', 'shoulder', 'instability', 'labrum'],
        },
      },
      {
        id: 'msk-sports-006',
        front: {
          question: 'What is posterior glenohumeral dislocation, and what are its classic radiographic signs?',
        },
        back: {
          questionType: 'findings',
          answer: 'Posterior dislocation accounts for 2-3% of all shoulder dislocations; caused by seizure, electrocution, or direct blow.',
          terms: [
            { label: 'Lightbulb sign', clarifier: 'fixed internal rotation gives the humeral head a round appearance' },
            { label: 'Rim sign', clarifier: 'widened gap (over 6 mm) between the humeral head and the anterior glenoid rim on the AP view' },
            { label: 'Trough sign (reverse Hill-Sachs)', clarifier: 'anteromedial humeral head impaction fracture' },
          ],
          findings: [
            'Posterior dislocation is commonly missed because the standard frontal radiograph may appear near-normal. The axillary or transscapular Y view is most definitive for confirming posterior dislocation. The reverse Bankart (posterior glenoid fracture) is the counterpart to the Bankart lesion.',
          ],
          pearl: 'Posterior dislocation = seizure or electrocution. Lightbulb sign on AP = fixed internal rotation. Rim sign = widened head-to-glenoid gap on AP. Trough sign = reverse Hill-Sachs (anteromedial humeral head impaction).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/posterior-glenohumeral-dislocation',
          tags: ['sports', 'shoulder', 'dislocation', 'posterior'],
        },
      },
      {
        id: 'msk-sports-007',
        front: {
          question: 'What is the ACJ (acromioclavicular joint) classification for injuries, and which grades require surgery?',
        },
        back: {
          questionType: 'findings',
          answer: 'Surgery is generally performed for Grades IV, V, and VI; Grade III is controversial.',
          terms: [
            { label: 'Grade I', clarifier: 'AC ligament sprain; radiograph normal' },
            { label: 'Grade II', clarifier: 'AC ligament disruption; CC ligaments intact' },
            { label: 'Grade III', clarifier: 'AC and CC ligament disruption; CC space widened 25-100%' },
            { label: 'Grades IV-VI', clarifier: 'progressive displacement (posterior/superior/inferior); usually surgical' },
          ],
          findings: [
            'AC joint injuries are most common in young athletes from lateral shoulder blows. The CC distance (normally <11-13 mm) reflects CC ligament integrity; asymmetry >50% is abnormal. Grade V is essentially a severe Grade III (>100% CC widening). Grade VI is inferior clavicular dislocation (rare).',
          ],
          pearl: 'AC joint: Normal CC distance <11-13 mm. >50% asymmetry = abnormal. Grade IV/V/VI = surgical. Grade III = controversial. Assess CC distance for CC ligament integrity and AC step-off for AC ligament.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/acromioclavicular-joint-separation',
          tags: ['sports', 'shoulder', 'ac-joint', 'classification'],
        },
      },
      {
        id: 'msk-sports-008',
        front: {
          question: 'What is femoroacetabular impingement (FAI), what are the two types, and what is the alpha angle?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Femoroacetabular impingement (FAI)', value: 'Abnormal abutment of femur and acetabulum at extremes of motion, leading to labral tears and early OA.' },
          { label: 'Cam type', value: 'Osseous convexity of the femoral head-neck junction; most common in young males; alpha angle >55° on oblique axial MRI/CT.' },
          { label: 'Pincer type', value: 'Acetabular overcoverage; middle-aged females; crossover sign on frontal radiograph.' },
          ],
          findings: [
            'The alpha angle measures the severity of the femoral head-neck asphericity. Cam impingement causes anterosuperior acetabular labral tears and chondrolabral junction injury. Pincer impingement causes posterior labral injury from contrecoup effect. Most cases are mixed type.',
          ],
          pearl: 'Alpha angle >55° = cam FAI. Crossover sign (anterior acetabular wall crosses posterior on frontal film) = pincer FAI. Cam = young male athlete. Pincer = middle-aged female. Anterosuperior labrum torn in cam FAI.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/femoroacetabular-impingement',
          tags: ['sports', 'hip', 'fai', 'labrum'],
        },
      },
      {
        id: 'msk-sports-009',
        front: {
          question: 'What is the "magic angle" artifact in tendon MRI and how is it identified?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Magic angle artifact', value: 'Artifactual increased signal in a tendon when its fibers are oriented at 55° to the main magnetic field, on short TE sequences (T1, PD).' },
          { label: 'How it is identified', value: 'The signal disappears on long TE sequences (T2), while tendon morphology remains normal throughout.' },
          ],
          findings: [
            'A normal tendon is dark (low signal) on all MRI sequences. When a curved tendon (such as the rotator cuff or Achilles at the ankle) is at 55° to the B0 field, signal increases artifactually on T1 and PD sequences; this is the magic angle effect. It is commonly seen in the peroneal tendons at the lateral ankle and in the supraspinatus, and can mimic tendinopathy.',
          ],
          pearl: 'Magic angle = increased signal in normal tendon at 55° to magnet, only on SHORT TE (T1, PD). Absent on long TE (T2). Tendon morphology must be normal. Common: peroneals at ankle, supraspinatus. Not pathologic.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/magic-angle-effect',
          tags: ['sports', 'mri', 'artifact', 'tendon'],
        },
      },
      {
        id: 'msk-sports-010',
        front: {
          question: 'What is posterior tibial tendon dysfunction, and what secondary findings are seen on MRI?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Posterior tibial tendon (PTT) dysfunction', value: 'Chronic degeneration of the posterior tibial tendon leading to acquired adult flatfoot. On MRI: tenosynovitis, tendinopathy (intrasubstance signal), or complete tear.' },
          { label: 'Secondary MRI findings', value: [
              'Spring ligament injury',
              'Pes planus',
              'Medial malleolus periosteal reaction',
            ] },
          ],
          findings: [
            'The PTT is the primary dynamic supporter of the longitudinal arch; the spring (calcaneonavicular) ligament is the primary static supporter. Most common in overweight, diabetic, or middle-aged women. The "too many toes" sign and single heel raise test are clinical correlates.',
          ],
          pearl: 'PTT tear = most common cause of acquired adult flatfoot. Spring ligament injury always accompanies significant PTT dysfunction. PTT courses posterior to medial malleolus in the tarsal tunnel.',
          radiopaediaUrl: 'https://radiopaedia.org/cases/tibialis-posterior-dysfunction',
          tags: ['sports', 'ankle', 'tendon', 'flatfoot'],
        },
      },
      {
        id: 'msk-sports-011',
        front: {
          question: 'What is the tarsal tunnel and what structures pass through it in order?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Tarsal tunnel', value: 'A fibro-osseous tunnel posterior to the medial malleolus, deep to the flexor retinaculum.' },
          { label: 'Contents (anterior to posterior)', value: 'Tom (Tibialis posterior tendon), Dick (Digitorum longus tendon), And (posterior tibial Artery + nerve), Harry (Hallucis longus tendon).' },
          ],
          findings: [
            'The tarsal tunnel is the medial ankle equivalent of the carpal tunnel. Tarsal tunnel syndrome results from compression of the posterior tibial nerve and presents with plantar burning/tingling. Causes include ganglion cysts, lipomas, or accessory muscles.',
          ],
          pearl: 'Tarsal tunnel contents (anterior to posterior): Tom, Dick, ANd Harry = Tibialis posterior, Digitorum longus, tibial Artery + Nerve, Hallucis longus.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/tarsal-tunnel',
          tags: ['sports', 'ankle', 'anatomy', 'mnemonic'],
        },
      },
      {
        id: 'msk-sports-012',
        front: {
          question: 'ACL tear, MCL tear and medial meniscus tear together. Name?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Name', value: 'O\'Donoghue unhappy triad' },
          ],
          findings: [
            'In acute ACL injury, the lateral meniscus actually tears more often than the medial.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/odonoghue-unhappy-triad-1',
        },
      },
      {
        id: 'msk-sports-013',
        front: {
          question: 'Match the knee bone-bruise pattern to the injury.',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Bruise pattern'],
          rows: [
            { label: 'Pivot shift (ACL tear)', values: ['Lateral femoral condyle + posterolateral tibial plateau'] },
            { label: 'Dashboard (PCL tear)', values: ['Anterior proximal tibia'] },
            { label: 'Hyperextension', values: ['Anterior femur + anterior tibia ("kissing")'] },
            { label: 'Clip injury (MCL tear)', values: ['Lateral femoral condyle, from the direct blow'] },
            { label: 'Lateral patellar dislocation', values: ['Medial patella + anterolateral femoral condyle'] },
          ],
          },
          findings: [
            'A bruise marks where bone struck bone, or where the blow landed, so the pattern replays the injury.',
            'The pivot shift pattern is the most common.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/bone-bruise-1',
        },
      },
      {
        id: 'msk-sports-014',
        front: {
          question: 'Shoulder dislocation with the arm stuck straight overhead. Type, and what is injured in about 60%?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Type', value: 'Inferior dislocation (luxatio erecta)' },
          { label: 'Injured', value: 'A nerve, usually the axillary' },
          ],
          findings: [
            'Forced overhead, the humeral head levers out below the glenoid.',
            'The axillary nerve runs just beneath the joint, so it gets stretched.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/inferior-shoulder-dislocation',
        },
      },
      {
        id: 'msk-sports-015',
        front: {
          question: 'Posterior shoulder instability has its own lesions. Name four.',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Reverse bony Bankart', clarifier: 'posteroinferior glenoid rim fracture' },
            { label: 'POLPSA', clarifier: 'posterior labrum stripped with the periosteum intact (reverse ALPSA)' },
            { label: 'Kim lesion', clarifier: 'flattened, partly torn posteroinferior labrum' },
            { label: 'Bennett lesion', clarifier: 'curved calcification at the posteroinferior glenoid in throwers' },
          ],
          findings: [
            'Posterior instability comes from seizures, electric shock or repeated pushing loads (linemen, bench press).',
            'The reverse Hill-Sachs (trough sign) is the humeral-side partner.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/reverse-bankart-lesion-1',
        },
      },
      {
        id: 'msk-sports-016',
        front: {
          question: 'Superficial anteroinferior labral tear with a glenoid cartilage defect, in a stable shoulder. Name?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Lesion', value: 'GLAD (glenolabral articular disruption)' },
          ],
          findings: [
            'Unlike a Bankart, the shoulder stays stable.',
            'The cartilage defect is what matters, since it can lead to early arthritis.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/glenolabral-articular-disruption-lesion',
        },
      },
      {
        id: 'msk-sports-017',
        front: {
          question: 'Three normal labral variants can mimic tears. What defines each?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Key feature'],
          rows: [
            { label: 'Sublabral recess', values: ['Smooth cleft under the superior labrum at 12 o\'clock (SLAP mimic)'] },
            { label: 'Sublabral foramen', values: ['Detached anterosuperior labrum, 1 to 3 o\'clock; never below 3 o\'clock'] },
            { label: 'Buford complex', values: ['Absent anterosuperior labrum + thick, cordlike middle GH ligament'] },
          ],
          },
          findings: [
            'All three sit between 11 and 3 o\'clock.',
            'A labral detachment below 3 o\'clock is a real tear, not a variant.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/buford-complex',
        },
      },
      {
        id: 'msk-sports-018',
        front: {
          question: 'The long head of biceps is dislocated medially out of its groove. Which tendon is torn?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Torn', value: 'Subscapularis' },
          ],
          findings: [
            'Subscapularis fibers form the roof over the groove that holds the biceps in place.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/subscapularis-tendon-tear',
        },
      },
      {
        id: 'msk-sports-019',
        front: {
          question: 'Which cuff tendon does each type of impingement damage?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Tendon damaged'],
          rows: [
            { label: 'Subacromial (most common)', values: ['Supraspinatus'] },
            { label: 'Subcoracoid', values: ['Subscapularis'] },
            { label: 'Posterosuperior (internal), in throwers', values: ['Infraspinatus'] },
          ],
          },
          findings: [
            'Sub-coracoid pinches the sub-scapularis: both "sub", both in front.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/shoulder-impingement',
        },
      },
      {
        id: 'msk-sports-020',
        front: {
          question: 'Isolated teres minor atrophy. Diagnosis, and which nerve?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Quadrilateral space syndrome' },
          { label: 'Nerve', value: 'Axillary' },
          ],
          findings: [
            'Borders: teres minor above, teres major below, humerus laterally, long head of triceps medially.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/quadrangular-space-syndrome',
        },
      },
      {
        id: 'msk-sports-021',
        front: {
          question: 'Sudden shoulder pain, then weakness. MRI shows denervation edema in muscles supplied by two different nerves, with no mass. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Parsonage-Turner syndrome (brachial neuritis)' },
          ],
          findings: [
            'Idiopathic brachial plexus inflammation. Supraspinatus and infraspinatus are often involved.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/parsonage-turner-syndrome-2',
        },
      },
      {
        id: 'msk-sports-022',
        front: {
          question: 'Lateral vs medial epicondylitis?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Lateral', 'Medial'],
          rows: [
            { label: 'Nickname', values: ['Tennis elbow', 'Golfer\'s elbow'] },
            { label: 'Tendon', values: ['Common extensor (mainly ECRB)', 'Common flexor'] },
            { label: 'How common', values: ['More common', 'Less common'] },
          ],
          },
          findings: [
            'Both are overuse tendon degeneration, not true inflammation.',
            'MRI shows a thick, T2-bright tendon; in tennis elbow, check the lateral collateral ligament underneath.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/lateral-epicondylitis',
        },
      },
      {
        id: 'msk-sports-023',
        front: {
          question: 'Young pitcher with medial elbow pain and a widened or fragmented medial epicondyle apophysis. Diagnosis, and which force?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Little Leaguer elbow' },
          { label: 'Force', value: 'Repeated valgus stress' },
          ],
          findings: [
            'Throwing pulls the inner elbow apart.',
            'In a child the growth plate is weaker than the ligament, so the apophysis gives way instead of the UCL.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/little-leaguers-elbow',
        },
      },
      {
        id: 'msk-sports-024',
        front: {
          question: 'On MR arthrography in a thrower, contrast tracks under the distal UCL along the medial coronoid, forming a T. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Partial undersurface tear of the UCL anterior bundle (T sign)' },
          ],
          findings: [
            'The anterior bundle is the key stabilizer and attaches to the sublime tubercle.',
          ],
        },
      },
      {
        id: 'msk-sports-025',
        front: {
          question: 'Panner disease vs capitellar OCD?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Panner disease', 'Capitellar OCD'],
          rows: [
            { label: 'Age', values: ['5 to 10', '12 to 16'] },
            { label: 'Extent', values: ['Whole capitellum', 'Focal, anterior capitellum'] },
            { label: 'Loose bodies', values: ['No', 'Can form'] },
          ],
          },
          findings: [
            'Panner sounds like Peter Pan, the younger one. A normal posterior capitellar "pseudodefect" can mimic both.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/panner-disease-1',
        },
      },
      {
        id: 'msk-sports-026',
        front: {
          question: 'Three types of snapping hip: what snaps in each?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['What snaps'],
          rows: [
            { label: 'External (most common)', values: ['IT band over the greater trochanter'] },
            { label: 'Internal', values: ['Iliopsoas tendon over the iliopectineal eminence (seen on dynamic US)'] },
            { label: 'Intra-articular', values: ['Labral tear or loose body'] },
          ],
          },
          findings: [
            'External snapping is felt on the side of the hip; internal snapping is felt in the groin.',
            'Dynamic ultrasound can show the tendon jump as the hip moves.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/snapping-hip-syndrome',
        },
      },
      {
        id: 'msk-sports-027',
        front: {
          question: 'Achilles tendon: why "paratendinitis" rather than tenosynovitis, and where does it usually tear?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'No tenosynovitis', value: 'It has no true sheath, only a paratenon' },
          { label: 'Usual tear site', value: 'About 2 to 6 cm above the insertion, in a poorly supplied zone' },
          ],
          pearl: 'Fluoroquinolones raise rupture risk.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/achilles-tendon-tear',
        },
      },
      {
        id: 'msk-sports-028',
        front: {
          question: '"Achilles rupture", yet the patient can still plantarflex. MRI shows fluid between soleus and medial gastrocnemius. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Plantaris rupture ("tennis leg")' },
          ],
          findings: [
            'The Achilles is intact, so plantarflexion still works.',
            'A medial gastrocnemius tear gives the same "tennis leg" picture and is actually more common.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/tennis-leg',
        },
      },
      {
        id: 'msk-sports-029',
        front: {
          question: 'Most commonly injured ankle ligament, and the usual mechanism?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Ligament', value: 'Anterior talofibular ligament (ATFL), the weakest' },
          { label: 'Mechanism', value: 'Inversion' },
          ],
          findings: [
            'With more force: ATFL, then calcaneofibular, then posterior talofibular.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/anterior-talofibular-ligament-injury',
        },
      },
      {
        id: 'msk-sports-030',
        front: {
          question: 'What plantar fascia thickness supports plantar fasciitis?',
        },
        back: {
          questionType: 'threshold',
          rule: { pre: 'Over', value: '4 mm', post: 'at the calcaneal origin' },
          pearl: 'Usually the central band. Pain is worst with the first steps in the morning.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/plantar-fasciitis',
        },
      },
      {
        id: 'msk-sports-031',
        front: {
          question: 'Morton neuroma vs intermetatarsal bursitis on MRI?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Morton neuroma', 'Intermetatarsal bursitis'],
          rows: [
            { label: 'Relation to transverse ligament', values: ['Below (plantar)', 'Above (dorsal)'] },
            { label: 'Signal', values: ['Low T1, low to intermediate T2; teardrop', 'Fluid'] },
          ],
          },
          findings: [
            'Classic site: 3rd intermetatarsal space, between the 3rd and 4th metatarsal heads.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/morton-neuroma-1',
        },
      },
      {
        id: 'msk-sports-032',
        front: {
          question: 'Prominent posterosuperior calcaneus, retrocalcaneal bursitis and a thick distal Achilles. Name?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Name', value: 'Haglund syndrome ("pump bump")' },
          ],
          findings: [
            'The bump alone is the deformity. Add bursitis and tendinopathy and it\'s the syndrome. High heels are a risk.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/haglund-syndrome',
        },
      },
      {
        id: 'msk-sports-033',
        front: {
          question: 'Ballet dancer with posterior ankle pain on pointe; edema in an accessory ossicle and fluid around a tendon. Diagnosis, and which tendon?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Os trigonum syndrome (posterior impingement)' },
          { label: 'Tendon', value: 'Flexor hallucis longus' },
          ],
          findings: [
            'Pointing the foot pinches the os trigonum between the tibia and calcaneus.',
            'The FHL tendon runs right beside it, so it gets inflamed too.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/posterior-ankle-impingement-syndrome',
        },
      },
      {
        id: 'msk-sports-034',
        front: {
          question: 'On ultrasound, a normal tendon looks dark when the beam isn\'t perpendicular. Name, and the fix?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Artifact', value: 'Anisotropy' },
          { label: 'Fix', value: 'Tilt (heel-toe) the probe until the beam is perpendicular' },
          ],
          findings: [
            'Tendon fibers reflect sound like a mirror, so they look bright only when the beam hits them at 90°.',
            'A real tear stays dark however you tilt.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/anisotropy',
        },
      },
      {
        id: 'msk-sports-035',
        front: {
          question: 'Bigliani acromion types: which one predisposes to impingement?',
        },
        back: {
          questionType: 'findings',
          answer: 'Type III (hooked):',
          terms: [
            { label: 'Type I', clarifier: 'flat' },
            { label: 'Type II', clarifier: 'curved' },
            { label: 'Type III', clarifier: 'hooked' },
          ],
          findings: [
            'The downward hook narrows the space under the acromion and pinches the supraspinatus tendon.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/bigliani-classification-of-acromial-types',
        },
      },
      {
        id: 'msk-sports-036',
        front: {
          question: 'Thick Achilles tendon (over 7 mm): partial tear vs xanthoma?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Partial tear', 'Xanthoma'],
          rows: [
            { label: 'Sides', values: ['One', 'Usually both'] },
            { label: 'Clue', values: ['Weekend athlete', 'Very high cholesterol'] },
          ],
          },
          findings: [
            'Xanthomas are cholesterol deposits (familial hypercholesterolemia), so both sides thicken with no injury.',
            'One painful, swollen side after sport is a tear.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/achilles-tendon-xanthoma',
        },
      },
      {
        id: 'msk-sports-037',
        front: {
          question: 'Peroneus brevis shaped like a C or boomerang, wrapping around the longus behind the fibula. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Longitudinal split tear of peroneus brevis' },
          ],
          findings: [
            'Occurs at the lateral malleolus. It can look like three peroneal tendons instead of two.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/peroneus-brevis-tendon-tear',
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // METABOLIC BONE DISEASE
  // ──────────────────────────────────────────────────────────
  {
    id: 'msk-metabolic',
    label: 'Metabolic Bone Disease',
    cards: [
      {
        id: 'msk-metabolic-001',
        front: {
          question: 'What are the T-score thresholds for osteopenia and osteoporosis on DEXA, and when is the Z-score used?',
        },
        back: {
          questionType: 'findings',
          answer: 'The Z-score is used instead of the T-score for pre-menopausal females and males <50 years; Z ≤ −2.0 = "below expected range for age."',
          terms: [
            { label: 'Normal', clarifier: 'T-score ≥ −1.0' },
            { label: 'Osteopenia', clarifier: 'T-score −1.0 to −2.5' },
            { label: 'Osteoporosis', clarifier: 'T-score ≤ −2.5' },
          ],
          findings: [
            'DEXA measures bone mineral density at the lumbar spine (L1-L4) and hip. The T-score compares to healthy young adults; the Z-score compares to age- and sex-matched peers. The forearm can be imaged as a third site if hip or spine is not assessable.',
          ],
          pearl: 'T-score: Osteoporosis ≤ −2.5. Osteopenia: −1.0 to −2.5. T-score used in postmenopausal women and men ≥50. Z-score for younger patients (pre-menopausal women, men <50). DEXA sites: lumbar spine + hip (+ forearm if needed).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/dual-energy-x-ray-absorptiometry',
          tags: ['metabolic', 'osteoporosis', 'dexa', 'measurement'],
        },
      },
      {
        id: 'msk-metabolic-002',
        front: {
          question: 'What is a Looser zone and in what conditions does it occur?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Looser zone', value: 'An incomplete stress fracture (pseudofracture) filled with poorly mineralized osteoid, appearing as a radiolucent cortical line perpendicular to the bone cortex.' },
          { label: 'Condition it occurs in', value: 'Osteomalacia (vitamin D deficiency). Classic locations: medial femoral neck, pubic rami, lateral border of the scapula.' },
          ],
          findings: [
            'Osteomalacia (adults) and rickets (children) are caused by impaired bone matrix mineralization, usually from vitamin D deficiency. Looser zones are highly specific for osteomalacia when bilateral and symmetric. Insufficiency fractures complicate severe osteomalacia.',
          ],
          pearl: 'Looser zone = radiolucent band perpendicular to cortex = osteomalacia (pseudofracture). Classic sites: medial femoral neck, pubic ramus, lateral scapular border. Not a feature of osteoporosis, and uncommon in renal osteodystrophy (which shows rugger jersey spine instead).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/looser-zones',
          tags: ['metabolic', 'osteomalacia', 'vitamin-d', 'fracture'],
        },
      },
      {
        id: 'msk-metabolic-003',
        front: {
          question: 'What are the radiographic hallmarks of hyperparathyroidism and where does subperiosteal resorption occur?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Radiographic hallmarks', value: [
              'Subperiosteal resorption',
              'Salt-and-pepper skull',
              'Brown tumors',
              'Diffuse osteopenia',
              'Soft-tissue calcifications',
            ] },
          { label: 'Location of subperiosteal resorption', value: 'Most specific at the radial aspect of the 2nd and 3rd middle phalanges (also acromial ends of clavicles, medial proximal tibial metaphysis).' },
          ],
          findings: [
            'Primary hyperparathyroidism (parathyroid adenoma) = hypercalcemia + hypophosphatemia + elevated PTH. Secondary = renal failure + normal/low calcium + elevated PTH. Brown tumors (osteoclast-mediated lytic lesions) are histologically identical to GCT. Chondrocalcinosis is more common in primary hyperparathyroidism.',
          ],
          pearl: 'Hyperparathyroidism hallmark: subperiosteal resorption of radial aspects of 2nd/3rd middle phalanges (most specific sign). Brown tumor = hyperparathyroidism (looks like GCT). Salt-and-pepper skull.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/hyperparathyroidism',
          tags: ['metabolic', 'hyperparathyroidism', 'resorption', 'radiograph'],
        },
      },
      {
        id: 'msk-metabolic-004',
        front: {
          question: 'What is the rugger jersey spine and in what condition is it seen?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Rugger jersey spine', value: 'Alternating horizontal bands of sclerosis at the vertebral endplates (superior and inferior), giving a striated appearance.' },
          { label: 'Condition it is seen in', value: 'Renal osteodystrophy (secondary hyperparathyroidism from renal failure).' },
          ],
          findings: [
            'Renal osteodystrophy is caused by the combined effects of osteomalacia (from abnormal vitamin D metabolism) and secondary hyperparathyroidism from chronic renal failure. Paget disease produces a "picture frame" vertebral body (entire periphery sclerotic), different from rugger jersey (only endplates). Osteopetrosis can produce a similar "sandwich" vertebra but is diffusely sclerotic throughout.',
          ],
          pearl: 'Rugger jersey = endplate sclerosis only = renal osteodystrophy. Picture frame = entire cortical periphery sclerotic = Paget disease. Sandwich/rugger in the context of diffuse sclerosis = osteopetrosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/renal-osteodystrophy',
          tags: ['metabolic', 'renal-osteodystrophy', 'spine', 'sclerosis'],
        },
      },
      {
        id: 'msk-metabolic-005',
        front: {
          question: 'What are the three sequential phases of Paget disease and what is the classic long bone sign in the lytic phase?',
        },
        back: {
          questionType: 'findings',
          answer: 'The classic long bone sign in the lytic phase is the "blade of grass" (or flame-shaped) advancing margin.',
          terms: [
            { label: 'Phase I (lytic)', clarifier: 'osteoclastic resorption; "blade of grass" or "flame-shaped" margin in long bones; osteoporosis circumscripta in skull' },
            { label: 'Phase II (mixed)', clarifier: 'lytic + sclerotic; "cotton wool skull"; "picture frame" or "ivory" vertebra in spine' },
            { label: 'Phase III (sclerotic)', clarifier: 'dense bone, coarsened trabeculae, cortical thickening; bone enlargement' },
          ],
          findings: [
            'Paget disease affects the skull, pelvis, and spine most commonly, followed by the proximal femur, tibia, and humerus. The blade of grass sign helps distinguish Paget from neoplasm (which has an ill-defined leading edge). The fully Pagetoid bone is at risk for fracture ("chalk stick" fracture), malignant degeneration (osteosarcoma), and secondary OA.',
          ],
          pearl: 'Paget phases: Lytic (blade of grass, osteoporosis circumscripta) → Mixed (cotton wool skull, picture frame vertebra) → Sclerotic (dense, enlarged bone). Feared complication: osteosarcoma (most common secondary malignancy in Paget). High output cardiac failure: from increased vascularity.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pagets-disease-of-bone',
          tags: ['metabolic', 'paget', 'bone', 'phases'],
        },
      },
      {
        id: 'msk-metabolic-006',
        front: {
          question: 'What is avascular necrosis (AVN), what are its causes, and what is the double line sign on MRI?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Avascular necrosis (AVN)', value: 'Focal ischemic necrosis of epiphyseal bone.' },
          { label: 'Causes', value: [
              'Trauma (femoral neck fractures, hip dislocation)',
              'Steroids',
              'Alcohol',
              'Sickle cell',
              'Gaucher disease',
              'Radiation',
              'Caisson disease',
            ] },
          { label: 'Double line sign on MRI', value: 'On T2 MRI, a peripheral low-signal rim with an inner high-signal band; pathognomonic for AVN.' },
          ],
          findings: [
            'The femoral head is the most common site for AVN due to its precarious blood supply (medial femoral circumflex artery via posterosuperior epiphyseal branches). Bilateral AVN suggests a systemic cause. Bone marrow edema occurs in 50% and correlates with pain.',
          ],
          pearl: 'AVN double line sign on T2 = pathognomonic. Most common site: the anterosuperior, weight-bearing femoral head. Bilateral AVN = systemic cause (steroids, sickle cell, Gaucher). Early AVN: core decompression. Late AVN (subchondral collapse): arthroplasty.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/avascular-necrosis',
          tags: ['metabolic', 'avn', 'hip', 'mri'],
        },
      },
      {
        id: 'msk-metabolic-007',
        front: {
          question: 'What are the characteristic skeletal findings of sickle cell disease?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Bone infarcts', value: 'H-shaped/Lincoln-log vertebrae (endplate AVN), diaphyseal infarcts, femoral head AVN.' },
          { label: 'Increased osteomyelitis risk', value: '~100×; Salmonella most common organism.' },
          { label: 'Marrow expansion', value: 'Hair-on-end skull, widened medullary spaces, osteopenia.' },
          ],
          findings: [
            'H-shaped vertebrae result from central endplate depression from AVN, sparing the lateral margins. A small calcified spleen (from repeated splenic infarctions, i.e. autosplenectomy) in the presence of AVN strongly suggests sickle cell disease. Dactylitis (hand-foot syndrome) occurs in young children with persistent hematopoietic marrow in the digits.',
          ],
          pearl: 'Sickle cell: H-shaped vertebrae (endplate AVN) + small calcified spleen (autosplenectomy) + osteomyelitis (Salmonella). Differentiating infarct from osteomyelitis: clinical + combined WBC/sulfur colloid scan. Dactylitis in young children.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/sickle-cell-disease-skeletal-manifestations-1',
          tags: ['metabolic', 'sickle-cell', 'hematologic', 'bone'],
        },
      },
      {
        id: 'msk-metabolic-008',
        front: {
          question: 'What is Gaucher disease, and what are the classic skeletal findings?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Gaucher disease', value: 'Autosomal recessive glucocerebrosidase deficiency causing Gaucher cell accumulation in marrow.' },
          { label: 'Classic skeletal findings', value: [
              'Erlenmeyer flask deformity (failure of metaphyseal remodeling)',
              'H-shaped vertebrae',
              'Bone infarcts',
              'AVN',
              'Splenomegaly',
            ] },
          ],
          findings: [
            'Gaucher disease is the most common lysosomal storage disease. Gaucher cells expand the marrow cavity and interfere with normal bone remodeling. H-shaped vertebrae are also seen in sickle cell; spleen size differentiates them: Gaucher = splenomegaly, sickle cell = small calcified spleen (autosplenectomy).',
          ],
          pearl: 'Gaucher = Erlenmeyer flask deformity (distal femur) + H-shaped vertebrae + AVN + splenomegaly. Sickle cell also has H-shaped vertebrae but has a SMALL calcified spleen. Spleen size differentiates the two.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/gaucher-disease',
          tags: ['metabolic', 'gaucher', 'marrow', 'storage-disease'],
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // AVN & BONE MARROW
  // ──────────────────────────────────────────────────────────
  {
    id: 'msk-avn-marrow',
    label: 'AVN & Bone Marrow',
    cards: [
      {
        id: 'msk-avn-marrow-001',
        front: {
          question: 'What are the named AVN conditions by anatomic site?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Femoral head (child)', clarifier: 'Legg-Calvé-Perthes' },
            { label: 'Navicular (foot)', clarifier: 'Köhler disease (children), Müller-Weiss disease (adults)' },
            { label: 'Lunate (wrist)', clarifier: 'Kienbock disease' },
            { label: 'Scaphoid', clarifier: 'Preiser disease (idiopathic); proximal pole AVN also follows waist fractures' },
            { label: 'Second metatarsal head', clarifier: 'Freiberg infraction' },
            { label: 'Capitellum', clarifier: 'Panner disease (children)' },
            { label: 'Vertebral body', clarifier: 'Kümmell disease (delayed collapse after a compression fracture)' },
          ],
          findings: [
            'Each named AVN condition involves epiphyseal or subarticular bone with tenuous blood supply. Kienbock disease is associated with negative ulnar variance. Freiberg infraction occurs in young women from repetitive stress (high-heel shoes). Legg-Calvé-Perthes disease affects boys 4-10 years and must be distinguished from transient synovitis (the most common cause of acute hip pain in children).',
          ],
          pearl: 'Kienbock = lunate AVN + negative ulnar variance. Freiberg = 2nd metatarsal head AVN (young women). Köhler = navicular AVN (children, self-limited). Müller-Weiss = navicular AVN (adult women, progressive). Kümmell = AVN of compression fracture (gas in vertebral body).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/avascular-necrosis',
          tags: ['avn', 'bone-marrow', 'eponymous', 'named'],
        },
      },
      {
        id: 'msk-avn-marrow-002',
        front: {
          question: 'What is Kümmell disease and how is it identified on imaging?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Kümmell disease', value: 'Osteonecrosis within a vertebral body compression fracture.' },
          { label: 'Imaging identification', value: 'CT or radiograph shows gas (vacuum phenomenon) within the fracture cleft (intravertebral vacuum sign), indicating osteonecrosis rather than healing bone.' },
          ],
          findings: [
            'Kümmell disease must be distinguished from vacuum phenomenon in a degenerative intervertebral disc, which is common and benign. The intravertebral vacuum sign predicts a higher risk of subsequent vertebral collapse and neurological compromise. Treatment may include vertebroplasty or kyphoplasty.',
          ],
          pearl: 'Gas in intervertebral DISC = vacuum phenomenon = degenerative (benign). Gas in VERTEBRAL BODY compression fracture = Kümmell disease = osteonecrosis (serious). Key distinction tested on boards.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/kummell-disease',
          tags: ['avn', 'vertebra', 'spine', 'fracture'],
        },
      },
      {
        id: 'msk-avn-marrow-003',
        front: {
          question: 'Hip marrow edema: transient osteoporosis vs AVN?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Transient osteoporosis', 'AVN'],
          rows: [
            { label: 'Radiograph', values: ['Marked osteopenia of the head', 'Patchy sclerosis, later a crescent'] },
            { label: 'MRI', values: ['Diffuse edema, no focal line', 'Serpiginous dark line (double line)'] },
            { label: 'Classic patient', values: ['Third-trimester pregnancy, or middle-aged man', 'Steroids, alcohol, sickle cell'] },
          ],
          },
          findings: [
            'The line is the key: AVN has a focal subchondral line and can collapse.',
            'Transient osteoporosis has only diffuse edema and settles on its own in months.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/transient-osteoporosis-of-the-hip-1',
        },
      },
      {
        id: 'msk-avn-marrow-004',
        front: {
          question: 'Older woman with sudden medial knee pain after standing up; a low-T1 subchondral line in the medial femoral condyle. What is "SONK" really, and what is it linked to?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Really', value: 'A subchondral insufficiency fracture, not true osteonecrosis' },
          { label: 'Linked to', value: 'Medial meniscal tears (especially root tears) and meniscal surgery' },
          ],
          findings: [
            'A root tear lets the meniscus slide out, so the condyle takes extra load and the weakened subchondral bone cracks.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/subchondral-insufficiency-fracture-of-the-knee',
        },
      },
      {
        id: 'msk-avn-marrow-005',
        front: {
          question: 'On T1, when is marrow signal abnormal?',
        },
        back: {
          questionType: 'threshold',
          rule: { pre: 'Darker than', value: 'normal disc or skeletal muscle' },
          pearl: 'Red marrow is darker than fat but should never be darker than muscle.',
        },
      },
      {
        id: 'msk-avn-marrow-006',
        front: {
          question: 'In what order does red marrow turn yellow, and how does reconversion proceed?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Conversion', value: 'Epiphyses first, then distal to proximal (hands and feet before the axial skeleton); in a long bone, diaphysis before metaphysis' },
          { label: 'Reconversion', value: 'The exact reverse, starting in the axial skeleton' },
          ],
          findings: [
            'Red marrow retreats toward the trunk with age, so the hands, feet and epiphyses turn yellow first.',
            'When demand rises (anemia, for example), it comes back in reverse.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/bone-marrow-reconversion',
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // JOINT-SPECIFIC HIGH-YIELD
  // ──────────────────────────────────────────────────────────
  {
    id: 'msk-joints',
    label: 'Joint-Specific High-Yield',
    cards: [
      {
        id: 'msk-joints-001',
        front: {
          question: 'What are the contents of the carpal tunnel and what does NOT pass through it?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Contents (10 structures)', value: '4 FDP tendons + 4 FDS tendons + FPL + median nerve.' },
          { label: 'Does NOT pass through', value: [
              'FCR (in its own tunnel)',
              'FCU',
              'Palmaris longus',
              'Ulnar nerve and artery (pass through Guyon\'s canal)',
              'FPB (intrinsic)',
            ] },
          ],
          findings: [
            'The carpal tunnel is bounded by the carpal bones dorsally and the transverse carpal ligament (flexor retinaculum) volarly. Carpal tunnel syndrome (median nerve compression) presents with thenar wasting and paresthesias in the thumb/index/middle/radial ring finger. Association with dialysis, pregnancy, DM, hypothyroidism.',
          ],
          pearl: 'Carpal tunnel: 4 FDP + 4 FDS + FPL + median nerve = 10 structures. FCR is NOT in the tunnel (in its own groove). Ulnar nerve/artery = Guyon\'s canal (pisiform + hamate). Hypothyroidism (NOT hyperthyroid) is associated with CTS.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/carpal-tunnel-syndrome',
          tags: ['anatomy', 'wrist', 'carpal-tunnel', 'nerve'],
        },
      },
      {
        id: 'msk-joints-002',
        front: {
          question: 'What is scapholunate dissociation and what is the Terry Thomas sign?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Scapholunate dissociation', value: 'Disruption of the scapholunate ligament, causing widening of the scapholunate interval >3 mm on clenched fist view. Chronic dissociation leads to SLAC wrist.' },
          { label: 'Terry Thomas sign', value: 'The widened scapholunate gap resembles the gap between British comedian Terry Thomas\'s front teeth.' },
          ],
          findings: [
            'The scapholunate ligament has three components; the dorsal band is the most important for stability. Rupture allows the scaphoid to flex (volar) and the lunate to extend (dorsal), producing DISI deformity (Dorsal Intercalated Segmental Instability).',
          ],
          pearl: 'SL gap >3 mm = scapholunate dissociation = Terry Thomas sign. DISI deformity follows (lunate tilts dorsal, SL angle >60°). SLAC wrist = chronic sequel. Dorsal SL band = most important for stability.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/scapholunate-dissociation',
          tags: ['wrist', 'ligament', 'instability', 'eponym'],
        },
      },
      {
        id: 'msk-joints-003',
        front: {
          question: 'What is a perilunate dislocation and how does it differ from a lunate dislocation?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Perilunate dislocation', 'Lunate dislocation'],
          rows: [
            { label: 'Lunate position', values: ['Stays in alignment with radius', 'Dislocates volarly'] },
            { label: 'Capitate/remaining carpals', values: ['Dislocate dorsally AROUND the lunate', 'Capitate maintains near-normal relationship with radius'] },
            { label: 'Severity', values: ['Less severe', 'More severe'] },
          ],
          },
          findings: [
            'Perilunate and lunate dislocations represent a spectrum of progressive wrist instability from high-energy hyperextension injuries. On lateral radiography, the capitate should sit in the concavity of the lunate; if not, dislocation is present. "Spilled teacup sign" = volarly tilted lunate on lateral view = lunate dislocation.',
          ],
          pearl: 'Perilunate: lunate stays put, everything else dislocates. Lunate: lunate itself dislocates volar (spilled teacup sign on lateral). 60% of perilunate dislocations are associated with scaphoid fracture.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/perilunate-dislocation',
          tags: ['wrist', 'dislocation', 'trauma', 'carpal'],
        },
      },
      {
        id: 'msk-joints-004',
        front: {
          question: 'What are the three zones of the proximal fifth metatarsal and what is the clinical significance of each?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Zone 1 (tuberosity avulsion)', clarifier: 'most proximal base; peroneus brevis + plantar aponeurosis; heals well conservatively (boot)' },
            { label: 'Zone 2 (Jones fracture)', clarifier: 'metaphyseal-diaphyseal junction; poor blood supply; risk of non-union; variable treatment (cast vs. ORIF)' },
            { label: 'Zone 3 (diaphysis)', clarifier: 'stress fracture in athletes; highest non-union risk; often requires surgical fixation' },
          ],
          findings: [
            'The proximal fifth metatarsal is an area of watershed blood supply. Zone 1 avulsions enter the cuboid-5th MT joint; a zone 2 Jones fracture enters the 4th-5th intermetatarsal joint. Zone 3 diaphyseal stress fractures in high-level athletes typically require intramedullary screw fixation to allow a return to sport.',
          ],
          pearl: 'Zone 1 (avulsion) = conservative. Zone 2 (Jones) = variable, possible surgery. Zone 3 (stress) = highest non-union risk, often surgical. Zone 1 avulsions enter the cuboid-5th MT joint; a zone 2 Jones fracture enters the 4th-5th intermetatarsal joint.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/dameron-lawrence-botte-classification-of-proximal-5th-metatarsal-fractures',
          tags: ['trauma', 'foot', '5th-metatarsal', 'zones'],
        },
      },
      {
        id: 'msk-joints-005',
        front: {
          question: 'What is the elbow fat pad sign, and what is the difference between the sail sign and a positive posterior fat pad?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Fat pad sign', value: 'Elevation of the fat pads from a joint effusion, seen on lateral elbow radiograph.' },
          { label: 'Sail sign vs. positive posterior fat pad', value: 'Posterior fat pad elevation is nearly diagnostic for occult fracture (most commonly radial head in adults). Sail sign (anterior fat pad elevation only) is less specific for fracture.' },
          ],
          findings: [
            'The elbow posterior fat pad is normally not visible on a lateral view because it sits in the olecranon fossa. An elevated posterior fat pad is highly specific for hemarthrosis from an occult fracture (caveat: false positive if the lateral radiograph is NOT at true 90° flexion: the posterior fat pad can appear falsely elevated in extension). In children, supracondylar fracture is the most common cause; in adults, radial head fracture.',
          ],
          pearl: 'Posterior fat pad elevation = nearly diagnostic for occult fracture (most commonly radial head in adults, supracondylar in children). False positive: non-90° lateral view. Always get additional radial head views if fat pad sign present without visible fracture.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/sail-sign-elbow-1',
          tags: ['trauma', 'elbow', 'radiograph', 'fat-pad'],
        },
      },
      {
        id: 'msk-joints-006',
        front: {
          question: 'What is the center-edge (CE) angle of Wiberg and what does an abnormal value indicate?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Center-edge (CE) angle of Wiberg', value: 'The angle between a vertical line through the femoral head center and a line from the femoral head center to the lateral acetabular rim. Normal: >25°.' },
          { label: 'Abnormal values', value: '<20° = acetabular dysplasia (undercoverage). >40° = overcoverage (pincer FAI).' },
          ],
          findings: [
            'The lateral CE angle quantifies the degree of femoral head coverage by the acetabulum on the AP pelvis radiograph. The measurement is performed on a properly positioned AP pelvis radiograph with the coccyx pointing toward the pubic symphysis.',
          ],
          pearl: 'Under 20° = dysplasia; 20-25° = borderline; 25-40° = normal; over 40° = overcoverage (pincer). CE angle is measured on the AP pelvis with the coccyx pointing toward the pubic symphysis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/lateral-centre-edge-angle-1',
          tags: ['hip', 'measurement', 'dysplasia', 'fai'],
        },
      },
      {
        id: 'msk-joints-007',
        front: {
          question: 'What is PVNS vs. synovial osteochondromatosis? How do you differentiate them?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['PVNS', 'Synovial osteochondromatosis'],
          rows: [
            { label: 'MRI signal', values: ['Dark on T1 AND T2, blooming on GRE (hemosiderin)', 'Low-signal on MRI when ossified'] },
            { label: 'Radiograph', values: ['No visible calcifications', 'Multiple calcified/ossified intra-articular bodies of similar size'] },
            { label: 'Effusion', values: ['Dense brown effusion', 'Not characteristic'] },
          ],
          },
          findings: [
            'Both present with knee pain and swelling. PVNS is the commonest presentation of a locally aggressive synovial tumor. Synovial osteochondromatosis is metaplastic formation of cartilaginous nodules within the synovium.',
          ],
          pearl: 'PVNS vs. osteochondromatosis: get a radiograph. Osteochondromatosis = round calcified bodies visible on film. PVNS = NO calcifications on radiograph, dark T1/T2/GRE from hemosiderin. PVNS: knee most common, brown effusion.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/synovial-chondromatosis',
          tags: ['synovium', 'knee', 'pvns', 'osteochondromatosis'],
        },
      },
      {
        id: 'msk-joints-008',
        front: {
          question: 'What is adhesive capsulitis ("frozen shoulder") and what are its MRI findings?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Adhesive capsulitis ("frozen shoulder")', value: 'Inflammatory thickening and contraction of the glenohumeral capsule causing global loss of motion.' },
          { label: 'MRI findings', value: [
              'Thickening of the inferior glenohumeral ligament (>4 mm)',
              'Effacement of fat in the rotator interval',
              'Enhancement of the capsule/rotator interval',
              'Thickening of the coracohumeral ligament',
            ] },
          ],
          findings: [
            'Adhesive capsulitis is primarily a clinical diagnosis, most commonly affecting middle-aged women. Decreased glenohumeral joint volume on arthrography (injection capacity <10 mL) is a classic finding. MRI is performed to exclude structural causes of restricted motion (e.g., full-thickness rotator cuff tear, OA).',
          ],
          pearl: 'Frozen shoulder MRI: rotator interval fat effacement + IGHL thickening >4 mm + capsular enhancement = adhesive capsulitis. Decreased glenohumeral volume on injection. Do NOT confuse with multidirectional instability (which has INCREASED volume).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/adhesive-capsulitis',
          tags: ['shoulder', 'capsulitis', 'mri', 'diagnosis'],
        },
      },
      {
        id: 'msk-joints-009',
        front: {
          question: 'What are the suprascapular and spinoglenoid notch entrapment neuropathies and what muscle groups do they affect?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Suprascapular notch compression', 'Spinoglenoid notch compression'],
          rows: [
            { label: 'Nerve level affected', values: ['Proximal to the branch point', 'Distal branch only'] },
            { label: 'Muscles affected', values: ['Supraspinatus AND infraspinatus', 'Infraspinatus ONLY'] },
          ],
          },
          findings: [
            'The suprascapular nerve arises from C5-C6 and provides motor innervation to supraspinatus (at the suprascapular notch level) and infraspinatus (continuing to the spinoglenoid notch). Common cause of either: a paralabral cyst from a labral tear.',
          ],
          pearl: 'Suprascapular notch = supraspinatus + infraspinatus atrophy. Spinoglenoid notch = infraspinatus atrophy ONLY. Cause: paralabral cyst from labral tear. Quadrilateral space syndrome: axillary nerve → teres minor (± deltoid) atrophy.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/suprascapular-nerve-entrapment',
          tags: ['shoulder', 'nerve', 'entrapment', 'atrophy'],
        },
      },
      {
        id: 'msk-joints-010',
        front: {
          question: 'What are the Outerbridge grades of cartilage injury?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Grade 0', clarifier: 'normal' },
            { label: 'Grade 1', clarifier: 'heterogeneous signal, intact surface (softening on arthroscopy)' },
            { label: 'Grade 2', clarifier: 'superficial fissure or defect <50% depth' },
            { label: 'Grade 3', clarifier: 'deep fissure or defect >50% depth' },
            { label: 'Grade 4', clarifier: 'full-thickness cartilage loss (bone exposed)' },
          ],
          findings: [
            'The Outerbridge system was originally arthroscopic but is applied to MRI. Descriptive reporting (e.g., "superficial fissuring" vs. "full-thickness loss") is preferred over assigning a numerical grade. Delamination refers to horizontal splitting at the cartilage-bone interface and is a form of unstable cartilage injury.',
          ],
          pearl: 'Outerbridge: 1=signal only, 2=<50% depth, 3=>50% depth, 4=full-thickness. Grade 4 = subchondral bone exposed. Describe location, size, depth, and any delamination. Full-thickness = surgical consideration.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/modified-outerbridge-grading-of-chondromalacia',
          tags: ['knee', 'cartilage', 'classification', 'mri'],
        },
      },
      {
        id: 'msk-joints-011',
        front: {
          question: 'What is DIFFUSE IDIOPATHIC SKELETAL HYPEROSTOSIS (DISH) and how is it distinguished from ankylosing spondylitis?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['DISH', 'Ankylosing spondylitis'],
          rows: [
            { label: 'Osteophyte/ossification type', values: ['Flowing anterior osteophytes spanning ≥4 vertebral levels', 'Delicate syndesmophytes arising from vertebral margins'] },
            { label: 'Disc spaces', values: ['Preserved', 'Involved'] },
            { label: 'Sacroiliac joints', values: ['Normal', 'Sacroiliitis present'] },
            { label: 'Demographics', values: ['Elderly, usually asymptomatic', 'Younger patients, HLA-B27 positive'] },
          ],
          },
          findings: [
            'DISH is caused by ossification of the anterior longitudinal ligament and other entheses. The osteophytes in DISH are "flowing" and "drooping": they arise from the middle of the vertebral body and cascade down, unlike AS syndesmophytes which are thin and marginal. DISH is associated with metabolic syndrome and diabetes. OPLL (ossification of the posterior longitudinal ligament) is associated with DISH and can cause spinal stenosis.',
          ],
          pearl: 'DISH: ≥4 levels flowing anterior ossification + NORMAL discs + NORMAL SI joints. AS: marginal syndesmophytes + sacroiliitis + disc involvement. DISH is in elderly, metabolic syndrome. AS in young males, HLA-B27.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/diffuse-idiopathic-skeletal-hyperostosis',
          tags: ['spine', 'arthritis', 'dish', 'ankylosing-spondylitis'],
        },
      },
      {
        id: 'msk-joints-012',
        front: {
          question: 'What is the Pellegrini-Stieda lesion and what does it indicate?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Pellegrini-Stieda lesion', value: 'Post-traumatic calcification/ossification medial to the medial femoral condyle, representing chronic MCL avulsion injury or remote trauma to the MCL origin.' },
          ],
          findings: [
            'This finding is an incidental radiographic finding in patients with remote medial knee injuries, appearing as a curvilinear or irregular calcification along the superior medial femoral condyle. It does not require treatment unless causing symptoms.',
          ],
          pearl: 'Pellegrini-Stieda = calcification medial to medial femoral condyle = remote MCL injury. Usually incidental. If symptomatic, assess MCL with MRI. Not to be confused with osteophyte or enchondroma.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pellegrini-stieda-lesion',
          tags: ['knee', 'mcl', 'calcification', 'eponym'],
        },
      },
      {
        id: 'msk-joints-013',
        front: {
          question: 'What is the Goutallier classification of rotator cuff muscle fatty infiltration?',
        },
        back: {
          questionType: 'findings',
          answer: 'Grade ≥3 is associated with poor surgical repair outcomes.',
          terms: [
            { label: 'Grade 0', clarifier: 'no fat' },
            { label: 'Grade 1', clarifier: 'few fatty streaks' },
            { label: 'Grade 2', clarifier: 'more muscle than fat' },
            { label: 'Grade 3', clarifier: 'equal muscle and fat' },
            { label: 'Grade 4', clarifier: 'more fat than muscle' },
          ],
          findings: [
            'Fatty infiltration of the rotator cuff muscles occurs rapidly after a rotator cuff tear (within 4 weeks) and is generally irreversible. Grades 0-2 generally have good outcomes after repair. Grades 3-4 are considered advanced degeneration and may not benefit from repair (may require reverse total shoulder arthroplasty).',
          ],
          pearl: 'Goutallier grade ≥3 = more fat than or equal to muscle = poor repair prognosis. Assess on sagittal MRI. Fatty infiltration begins within 4 weeks of tear and is IRREVERSIBLE.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/goutallier-classification-of-rotator-cuff-muscle-fatty-degeneration',
          tags: ['shoulder', 'rotator-cuff', 'classification', 'mri'],
        },
      },
      {
        id: 'msk-joints-014',
        front: {
          question: 'What is an os acromiale, and why does it matter?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Os acromiale', value: 'A persistent unfused accessory ossification center of the acromion, seen in up to 15% of patients. Best evaluated on axial MRI images.' },
          { label: 'Clinical significance', value: 'May cause subacromial impingement from instability of the mobile os fragment. Marrow edema within the os indicates it may be symptomatic. Treatment: resection or fusion.' },
          ],
          findings: [
            'The acromion normally ossifies from multiple centers that fuse by age 25. Failure of fusion creates a mobile os acromiale that can depress with deltoid contraction, narrowing the subacromial space and causing impingement on the supraspinatus. It is easily overlooked on coronal MRI; axial images are essential for identification.',
          ],
          pearl: 'Os acromiale: seen in ~15% of patients; best on AXIAL MRI. Mobile fragment can impinge supraspinatus. Marrow edema within os = symptomatic. Do NOT mistake for AC joint or acromial fracture.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/os-acromiale',
          tags: ['shoulder', 'acromion', 'impingement', 'variant'],
        },
      },
      {
        id: 'msk-joints-015',
        front: {
          question: 'What is the Cobb angle and how is it measured?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Cobb angle', value: 'Measurement of spinal curvature (scoliosis) on frontal radiograph.' },
          { label: 'How it is measured', value: 'Between lines parallel to the end plates of the most tilted superior and inferior vertebrae of a scoliotic curve. Normal: <10°. Mild scoliosis: 10-25°. Moderate: 25-50°. Severe: >50° (surgical threshold).' },
          ],
          findings: [
            'The Cobb angle is the standard measurement for scoliosis severity and progression. Standing posteroanterior radiographs are obtained to minimize radiation to breast tissue. The angle is measured between the most tilted end vertebrae of the curve, not the apical vertebra.',
          ],
          pearl: 'Cobb angle: measured between end-plate lines of most tilted superior and inferior vertebrae. >10° = scoliosis. Surgical threshold ~40-50° in growing patient. PA projection (not AP) used to minimize breast dose.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/cobb-angle',
          tags: ['spine', 'scoliosis', 'measurement', 'cobb'],
        },
      },
      {
        id: 'msk-joints-016',
        front: {
          question: 'De Quervain tenosynovitis vs intersection syndrome?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['De Quervain', 'Intersection syndrome'],
          rows: [
            { label: 'Site', values: ['1st extensor compartment at the radial styloid', 'More proximal, where the 1st compartment crosses the 2nd'] },
            { label: 'Tendons', values: ['APL + EPB', 'APL/EPB over ECRL/ECRB'] },
            { label: 'Classic patient', values: ['New mother lifting a baby', 'Rower'] },
          ],
          },
          findings: [
            'Intersection syndrome is friction where the 1st compartment tendons cross over the 2nd, a few centimeters above the wrist.',
            'De Quervain is right at the radial styloid.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/de-quervain-tenosynovitis',
        },
      },
      {
        id: 'msk-joints-017',
        front: {
          question: 'DISI vs VISI?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['DISI', 'VISI'],
          rows: [
            { label: 'Lunate tilts', values: ['Dorsal', 'Volar'] },
            { label: 'Scapholunate angle', values: ['Over 60°', 'Under 30°'] },
            { label: 'Ligament torn', values: ['Scapholunate', 'Lunotriquetral'] },
          ],
          },
          findings: [
            'Normal scapholunate angle is 30 to 60°. VISI makes a narrow "V".',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/volar-intercalated-segment-instability',
        },
      },
      {
        id: 'msk-joints-018',
        front: {
          question: 'In SLAC or SNAC wrist, which joint degenerates first, and which is spared?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'First', value: 'Radioscaphoid' },
          { label: 'Spared', value: 'Radiolunate' },
          ],
          findings: [
            'Later the capitate drops between the scaphoid and lunate. SLAC follows a scapholunate tear (or CPPD). SNAC follows scaphoid nonunion.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/scapholunate-advanced-collapse',
        },
      },
      {
        id: 'msk-joints-019',
        front: {
          question: 'Perilunate injuries: lesser arc vs greater arc?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Lesser arc', 'Greater arc'],
          rows: [
            { label: 'Injury', values: ['Ligaments only', 'Fractures through the bones around the lunate'] },
            { label: 'Example', values: ['Pure perilunate dislocation', 'Trans-scaphoid perilunate dislocation'] },
          ],
          },
          findings: [
            'The greater arc runs through the bones around the lunate (scaphoid, capitate, hamate, triquetrum); the lesser arc only through the ligaments.',
            'Trans-scaphoid is the most common pattern.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/perilunate-dislocation',
        },
      },
      {
        id: 'msk-joints-020',
        front: {
          question: 'What do positive and negative ulnar variance predispose to?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Positive (long ulna)', 'Negative (short ulna)'],
          rows: [
            { label: 'Linked to', values: ['Ulnar impaction: lunate cysts, TFCC tear', 'Kienböck disease (lunate AVN)'] },
          ],
          },
          findings: [
            'A long ulna jams into the lunate and TFCC.',
            'A short ulna leaves the radius to carry more load through the lunate, which is thought to raise AVN risk.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/ulnar-variance',
        },
      },
      {
        id: 'msk-joints-021',
        front: {
          question: 'On an AP pelvis, which line follows the anterior column, and which the posterior?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Anterior column', value: 'Iliopectineal line' },
          { label: 'Posterior column', value: 'Ilioischial line' },
          ],
          findings: [
            'Iliopectineal heads forward to the pubis (front column); ilioischial runs down to the ischium (back column).',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/iliopectineal-line',
        },
      },
      {
        id: 'msk-joints-022',
        front: {
          question: 'Name the main radiographic complications of hip arthroplasty.',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Aseptic loosening', clarifier: 'lucency over 2 mm, or growing; most common reason for revision' },
            { label: 'Particle disease', clarifier: 'osteolysis from polyethylene wear debris' },
            { label: 'Stress shielding', clarifier: 'proximal femoral bone loss around a stiff stem' },
            { label: 'Heterotopic ossification' },
          ],
          findings: [
            'Compare with old films: a lucency that is growing matters more than one that is merely present.',
            'Particle disease makes bubbly lytic areas that can look like a tumor.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/total-hip-arthroplasty',
        },
      },
      {
        id: 'msk-joints-023',
        front: {
          question: 'Meniscofemoral ligaments: where does each run relative to the PCL?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Humphry', 'Wrisberg'],
          rows: [
            { label: 'Position', values: ['In front of the PCL', 'Behind the PCL'] },
          ],
          },
          findings: [
            'Alphabetical: H comes before W, front before back. Both can mimic a tear of the lateral meniscus posterior horn.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/meniscofemoral-ligament',
        },
      },
      {
        id: 'msk-joints-024',
        front: {
          question: 'On sagittal MRI, how many bow-tie slices suggest a discoid meniscus?',
        },
        back: {
          questionType: 'threshold',
          rule: { value: '3 or more', post: 'contiguous bow-tie slices (normal is 2)' },
          pearl: 'Almost always lateral, and prone to tearing.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/discoid-meniscus',
        },
      },
      {
        id: 'msk-joints-025',
        front: {
          question: 'After ACL reconstruction, the knee won\'t fully extend, and a low-signal nodule sits in front of the graft. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Cyclops lesion (focal arthrofibrosis)' },
          ],
          findings: [
            'A ball of scar in front of the graft blocks the knee from fully straightening.',
            'It looks like an eye at arthroscopy, hence the name.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/cyclops-lesion-knee',
        },
      },
      {
        id: 'msk-joints-026',
        front: {
          question: 'Thick ACL with striated "celery stalk" signal, intact fibers and no bone bruises. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Mucoid degeneration of the ACL' },
          ],
          findings: [
            'It mimics a partial tear and often comes with ACL ganglion cysts.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/anterior-cruciate-ligament-mucoid-degeneration',
        },
      },
      {
        id: 'msk-joints-027',
        front: {
          question: 'Patella alta vs baja?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Patella alta', 'Patella baja'],
          rows: [
            { label: 'Tendon torn', values: ['Patellar tendon', 'Quadriceps tendon'] },
            { label: 'Insall-Salvati ratio', values: ['Over 1.2', 'Under 0.8'] },
          ],
          },
          findings: [
            'The intact tendon pulls the patella its way. Patellar tendon tears are linked to SLE, and bilateral ruptures suggest chronic steroids.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/patella-alta',
        },
      },
      {
        id: 'msk-joints-028',
        front: {
          question: 'A popliteal "cyst" that does NOT sit between the medial gastrocnemius and semimembranosus. Concern, and next step?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Concern', value: 'Synovial sarcoma' },
          { label: 'Next step', value: 'MRI with contrast' },
          ],
          findings: [
            'A real Baker cyst always comes from the joint between the medial gastrocnemius and semimembranosus.',
            'A "cyst" anywhere else isn\'t one, and synovial sarcoma can look cystic.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/synovial-sarcoma',
        },
      },
      {
        id: 'msk-joints-029',
        front: {
          question: 'Knee osteochondritis dissecans: classic location, and the MRI sign of an unstable fragment?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Location', value: 'Lateral side of the medial femoral condyle' },
          { label: 'Unstable', value: 'Fluid-bright T2 line (or cysts) undercutting the fragment' },
          ],
          findings: [
            'Fluid under the fragment means it is separating and may come loose.',
            'Unstable lesions usually need surgery.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/osteochondritis-dissecans',
        },
      },
      {
        id: 'msk-joints-030',
        front: {
          question: 'Most common location of a hip labral tear, and the nearby finding that hints at one?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Location', value: 'Anterosuperior' },
          { label: 'Hint', value: 'Paralabral cyst' },
          ],
          findings: [
            'The anterosuperior labrum takes the most load and is the part hit in FAI.',
            'A paralabral cyst forms when joint fluid leaks out through a tear, like a meniscal cyst.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/acetabular-labral-tear-1',
        },
      },
      {
        id: 'msk-joints-031',
        front: {
          question: 'Frond-like fatty growth of the synovium in the suprapatellar bursa of an older adult. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Lipoma arborescens' },
          ],
          findings: [
            'Follows fat on every sequence. Often comes with OA or RA.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/lipoma-arborescens-1',
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // CONGENITAL & DEVELOPMENTAL
  // ──────────────────────────────────────────────────────────
  {
    id: 'msk-developmental',
    label: 'Congenital & Developmental MSK',
    cards: [
      {
        id: 'msk-developmental-001',
        front: {
          question: 'What is tarsal coalition, which two types are most common, and what are their classic radiographic signs?',
        },
        back: {
          questionType: 'findings',
          answer: 'Tarsal coalition is abnormal bony, fibrous, or cartilaginous fusion between two tarsal bones that restricts subtalar motion.',
          terms: [
            { label: 'Talocalcaneal coalition', clarifier: 'middle subtalar facet; C sign + talar beak sign on lateral radiograph' },
            { label: 'Calcaneonavicular coalition', clarifier: 'anteater sign on lateral radiograph (elongated anterior calcaneal process)' },
          ],
          findings: [
            'Tarsal coalitions arise from failure of normal segmentation of the tarsal bones during development, producing a rigid flatfoot. Fibrous and cartilaginous coalitions are not visible on radiographs and require CT or MRI; osseous coalitions are visible directly. The C sign reflects the fused medial talus and sustentaculum tali forming a continuous C-shaped contour. CT is the gold standard for characterization.',
          ],
          pearl: 'Coalitions classically present in adolescence as hindfoot pain when the coalition begins to ossify (peroneal spasm flat foot).',
          radiopaediaUrl: 'https://radiopaedia.org/articles/tarsal-coalition',
          tags: ['developmental', 'foot', 'coalition', 'pediatric'],
        },
      },
      {
        id: 'msk-developmental-002',
        front: {
          question: 'What is juvenile idiopathic arthritis (JIA) and what are its characteristic radiographic features in the knee and elbow?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Juvenile idiopathic arthritis (JIA)', value: 'Chronic inflammatory arthropathy in children under 16 years; hyperemia causes growth disturbance.' },
          { label: 'Knee findings', value: 'Widened intercondylar notch, metaphyseal flaring, and uniform joint space narrowing.' },
          { label: 'Elbow findings', value: 'Enlarged radial head and widened trochlear notch.' },
          ],
          findings: [
            'The imaging hallmark of JIA is epiphyseal overgrowth and premature physeal fusion from chronic hyperemia in a skeletally immature patient; these findings can mimic hemophilia. The hand may show brachydactyly from premature growth plate fusion. JIA also shows ankylosis of the wrist and cervical spine facets more often than adult RA; cervical ankylosis in a child should also raise Klippel-Feil syndrome, a fusion from failure of segmentation rather than inflammation.',
          ],
          pearl: 'The JIA knee finding of a widened intercondylar notch also occurs in hemophilia; JIA has a higher propensity for carpal and cervical ankylosis than adult RA.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/juvenile-idiopathic-arthritis',
          tags: ['developmental', 'arthritis', 'jia', 'pediatric'],
        },
      },
      {
        id: 'msk-developmental-003',
        front: {
          question: 'What is Langerhans cell histiocytosis (LCH/eosinophilic granuloma) and what are its skeletal manifestations?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Langerhans cell histiocytosis (LCH)', value: 'Abnormal histiocyte proliferation occurring in children aged 5–10 years.' },
          { label: 'Skull', value: 'Lytic lesion with a beveled edge (outer table destroyed more than inner table).' },
          { label: 'Mandible/maxilla', value: '"Floating tooth" sign from resorption of alveolar bone.' },
          { label: 'Spine', value: 'Vertebra plana (complete vertebral body collapse).' },
          { label: 'Long bones', value: 'Aggressive-appearing lytic lesion with lamellated periostitis.' },
          ],
          findings: [
            'LCH in bone (eosinophilic granuloma) is the most common and least aggressive form. The beveled edge of skull lesions reflects differing rates of destruction between the inner and outer tables. Vertebra plana in a child is highly characteristic of LCH and should be the first diagnosis considered. The long bone appearance can mimic Ewing sarcoma and osteomyelitis; all three belong in the differential of an aggressive lytic diaphyseal lesion in a child.',
          ],
          pearl: 'Vertebra plana in a CHILD points to LCH, not multiple myeloma, which is an adult diagnosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/langerhans-cell-histiocytosis',
          tags: ['developmental', 'pediatric', 'lch', 'bone'],
        },
      },
      {
        id: 'msk-developmental-004',
        front: {
          question: 'What is Legg-Calvé-Perthes (LCP) disease and how does it differ from toxic synovitis on imaging?',
        },
        back: {
          questionType: 'compare',
          parts: [
          { label: 'Legg-Calvé-Perthes (LCP) disease', value: 'Idiopathic avascular necrosis of the femoral head in children aged 4–10 years (boys > girls, 4:1).' },
          ],
          comparisonTable: {
          columns: ['Legg-Calvé-Perthes disease', 'Transient (toxic) synovitis'],
          rows: [
            { label: 'Radiograph', values: ['Subchondral fracture, fragmentation, flattening, and eventual sclerosis of the femoral head', 'Normal; joint effusion only'] },
            { label: 'Key differentiator', values: ['Bony changes present', 'No bony changes (effusion only)'] },
          ],
          },
          findings: [
            'LCP is thought to result from repeated episodes of interrupted blood supply to the femoral head; prognosis depends on age of onset (younger is better) and extent of head involvement. The crescent sign (a subchondral fracture line) is an early radiographic finding, and MRI is most sensitive for early detection. Toxic synovitis is the most common cause of hip pain in children, is self-limiting, and resolves spontaneously, whereas LCP requires activity modification and sometimes bracing or surgery.',
          ],
          pearl: 'Septic arthritis also causes an effusion but with fever and elevated WBC, requiring emergent hip aspiration, unlike toxic synovitis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/legg-calve-perthes-disease',
          tags: ['developmental', 'hip', 'pediatric', 'avn'],
        },
      },
      {
        id: 'msk-developmental-005',
        front: {
          question: 'What is pseudohypoparathyroidism and what is the classic radiographic finding?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Pseudohypoparathyroidism (PHP)', value: 'A defect in the PTH receptor causing end-organ resistance; clinical phenotype includes short stature, round facies, obesity, and brachydactyly.' },
          { label: 'Classic radiographic finding', value: 'Short 4th (or 5th) metacarpal.' },
          ],
          findings: [
            'PHP patients have elevated PTH, since secretion is normal but the receptor doesn\'t respond, with low calcium. Pseudo-pseudohypoparathyroidism (PPHP) shares the same phenotype but has normal PTH and calcium; both are tested radiographically by the short 4th metacarpal. The differential for a short 4th metacarpal also includes Turner syndrome.',
          ],
          pearl: 'A positive "knuckle, knuckle, dimple, knuckle" sign reflects the short 4th metacarpal.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/pseudohypoparathyroidism',
          tags: ['developmental', 'metabolic', 'endocrine', 'hand'],
        },
      },
      {
        id: 'msk-developmental-006',
        front: {
          question: 'Name the osteochondrosis at each site.',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Name'],
          rows: [
            { label: 'Tibial tubercle', values: ['Osgood-Schlatter'] },
            { label: 'Inferior pole of the patella', values: ['Sinding-Larsen-Johansson'] },
            { label: 'Calcaneal apophysis', values: ['Sever (often a normal variant)'] },
            { label: 'Thoracic vertebral endplates', values: ['Scheuermann (3 wedged levels, kyphosis over 40°)'] },
          ],
          },
          findings: [
            'Most are traction injuries where a tendon pulls on a growth center in an active child.',
            'A dense, fragmented calcaneal apophysis is often normal, so call Sever disease only with heel pain.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/osteochondrosis',
        },
      },
      {
        id: 'msk-developmental-007',
        front: {
          question: 'Match each sclerosing bone dysplasia to its look.',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Look'],
          rows: [
            { label: 'Osteopoikilosis', values: ['Many small bone islands clustered around joints'] },
            { label: 'Osteopathia striata', values: ['Vertical stripes in the metaphyses'] },
            { label: 'Melorheostosis', values: ['Flowing "dripping candle wax" along one side of a bone'] },
            { label: 'Osteopetrosis', values: ['Diffusely dense bone, bone-in-bone, sandwich vertebrae'] },
          ],
          },
          findings: [
            'Osteopoikilosis vs blastic mets: the islands cluster around joints, while mets are scattered at random.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/sclerosing-bone-dysplasia-overview',
        },
      },
      {
        id: 'msk-developmental-008',
        front: {
          question: 'Toddler with unilateral anterolateral tibial bowing and a fibular pseudarthrosis. Diagnosis?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Neurofibromatosis type 1' },
          ],
          findings: [
            'Posteromedial bowing, by contrast, is usually benign and corrects with growth.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/neurofibromatosis-type-1',
        },
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // SYSTEMIC DISEASE MANIFESTATIONS
  // ──────────────────────────────────────────────────────────
  {
    id: 'msk-systemic',
    label: 'MSK Manifestations of Systemic Disease',
    cards: [
      {
        id: 'msk-systemic-001',
        front: {
          question: 'What are the MSK manifestations of hemochromatosis in the hand?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Hemochromatosis arthropathy', value: 'OA-like changes at the 2nd and 3rd MCP joints with hook-like osteophytes from the radial aspect of the metacarpal heads, plus chondrocalcinosis (CPPD crystal deposition).' },
          { label: 'Extent', value: 'May extend to involve all MCPs, unlike CPPD alone, which typically involves only the 2nd/3rd MCPs.' },
          ],
          findings: [
            'Hemochromatosis (autosomal recessive iron overload) deposits iron and CPPD crystals in joints. The classic clinical pentad is bronze skin, diabetes, cirrhosis, CHF, and arthropathy. Isolated 2nd/3rd MCP involvement can be indistinguishable from CPPD alone; involvement of all MCPs, especially the 4th/5th, is more suggestive of hemochromatosis.',
          ],
          pearl: 'Clinical clue: bronze skin plus diabetes plus cirrhosis. A CPPD-pattern arthropathy involving all MCPs should raise hemochromatosis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/haemochromatosis-arthropathy',
          tags: ['systemic', 'hemochromatosis', 'hand', 'arthropathy'],
        },
      },
      {
        id: 'msk-systemic-002',
        front: {
          question: 'What MSK findings are associated with acromegaly?',
        },
        back: {
          questionType: 'findings',
          terms: [
            { label: 'Widened joint spaces', clarifier: 'cartilage hypertrophy; unique among arthropathies for being wider than normal in early disease' },
            { label: 'Spade-like distal phalangeal tufts', clarifier: 'overgrowth of the tuft' },
            { label: 'Beak-like metacarpal head osteophytes' },
            { label: 'Increased heel pad thickness', clarifier: '>21 mm in females, >23 mm in males' },
            { label: 'Secondary OA', clarifier: 'in later disease, as the hypertrophied cartilage degenerates' },
          ],
          findings: [
            'Acromegaly (excess GH after physeal closure) causes cartilage hypertrophy, which initially widens joint spaces, the opposite of most other arthropathies; eventually the cartilage degenerates and secondary OA supervenes with joint space narrowing. The heel pad is the simplest indirect measurement of excess GH. Skull findings include enlarged frontal sinuses, jaw prognathism, and cranial vault thickening.',
          ],
          pearl: 'Acromegaly is the only arthropathy with initially widened joint spaces.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/acromegaly',
          tags: ['systemic', 'acromegaly', 'endocrine', 'arthropathy'],
        },
      },
      {
        id: 'msk-systemic-003',
        front: {
          question: 'What is ochronosis (alkaptonuria) and what is its pathognomonic spinal finding?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Ochronosis (alkaptonuria)', value: 'A defect in homogentisic acid oxidase causing homogentisic acid accumulation (autosomal recessive).' },
          { label: 'Pathognomonic spinal finding', value: 'Intervertebral disc calcification at every spinal level, with disc space narrowing.' },
          ],
          findings: [
            'Homogentisic acid polymerizes in connective tissues including discs, joints, and tendons; the urine classically turns black when exposed to air. Disc calcification affecting the entire spine distinguishes ochronosis from CPPD, which can also calcify discs but not uniformly at every level. OA-like changes in large joints can also occur.',
          ],
          pearl: 'Urine that turns black on exposure to air is the classic diagnostic clue for alkaptonuria.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/ochronosis',
          tags: ['systemic', 'ochronosis', 'spine', 'metabolic'],
        },
      },
      {
        id: 'msk-systemic-004',
        front: {
          question: 'What are the radiographic features of hemophilic arthropathy and how does it resemble JIA?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Hemophilic arthropathy', value: [
              'Widened intercondylar notch and patellar squaring at the knee',
              'Enlarged radial head and widened trochlear notch at the elbow',
              'Increased soft-tissue density around joints from hemosiderin in the synovium',
              'Secondary OA from recurrent hemarthrosis',
            ] },
          { label: 'Resemblance to JIA', value: 'Both show a widened intercondylar notch and enlarged radial head, caused by articular hyperemia.' },
          ],
          findings: [
            'Hemophilic arthropathy results from recurrent hemarthrosis; iron deposition in the synovium causes increased soft-tissue density on radiography, and epiphyseal hyperemia causes overgrowth similar to JIA. Pseudotumor of hemophilia (intraosseous or subperiosteal bleeding) can produce well-circumscribed sclerotic lesions that may mimic neoplasm. MRI is ideal for assessing the joint and showing hemosiderin, which is dark on T2 and blooms on GRE.',
          ],
          pearl: 'The clinical history of a bleeding disorder plus dense soft tissues from hemosiderin differentiate hemophilia from JIA.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/haemophilic-arthropathy',
          tags: ['systemic', 'hemophilia', 'arthropathy', 'hematologic'],
        },
      },
      {
        id: 'msk-systemic-005',
        front: {
          question: 'What is the "rugger jersey spine" and how does it differ from the "picture frame" vertebra of Paget disease?',
        },
        back: {
          questionType: 'compare',
          comparisonTable: {
          columns: ['Rugger jersey spine', 'Picture frame vertebra (Paget)'],
          rows: [
            { label: 'Sclerosis pattern', values: ['Superior and inferior endplates only, with a relatively lucent central body', 'Entire peripheral cortex of the vertebral body'] },
            { label: 'Underlying condition', values: ['Renal osteodystrophy', 'Paget disease'] },
          ],
          },
          findings: [
            'Renal osteodystrophy causes paradoxical endplate sclerosis from secondary hyperparathyroidism overlying central lucency from osteomalacia, producing the rugby-jersey stripes. Paget disease causes cortical thickening of the entire vertebral body periphery, all four margins, producing a box or picture frame appearance.',
          ],
          pearl: 'A diffusely sclerotic (ivory) vertebra can reflect Paget disease, lymphoma, or blastic metastasis.',
          radiopaediaUrl: 'https://radiopaedia.org/articles/rugger-jersey-spine',
          tags: ['systemic', 'spine', 'renal-osteodystrophy', 'paget'],
        },
      },
      {
        id: 'msk-systemic-006',
        front: {
          question: 'Hair-on-end skull, expanded marrow and paraspinal soft-tissue masses. Diagnosis, and what are the masses?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Thalassemia' },
          { label: 'Masses', value: 'Extramedullary hematopoiesis' },
          ],
          findings: [
            'Severe anemia makes the marrow expand and make blood outside the bones, forming the paraspinal masses.',
            'Expanded marrow can also fill in the maxillary sinuses.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/thalassaemia-1',
        },
      },
      {
        id: 'msk-systemic-007',
        front: {
          question: 'Poorly controlled diabetic with a painful, swollen thigh. MRI shows muscle edema with nonenhancing areas. Diagnosis, and should you biopsy?',
        },
        back: {
          questionType: 'define',
          parts: [
          { label: 'Diagnosis', value: 'Diabetic myonecrosis (muscle infarction)' },
          { label: 'Biopsy', value: 'No; it slows recovery and has a high complication rate' },
          ],
          findings: [
            'Small-vessel disease starves the muscle, usually in the thigh.',
            'It mimics infection or tumor on MRI, but the history is the clue and it heals with rest.',
          ],
          radiopaediaUrl: 'https://radiopaedia.org/articles/diabetic-myonecrosis',
        },
      },
    ],
  },
]