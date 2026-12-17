import { site } from './site'

/* Carenest's services, in the client's own order (01 to 09).

   `short` is the client's own description of each service, word for word.
   Everything else (lead, summary, includes, steps, FAQs) is draft copy built
   around it: confirm clinical scope, staffing claims and FAQs with Carenest
   before launch.

   Each service has:
     slug        the web address: /services/<slug>
     category    one of `categories` below, for the filter on /services
     name, icon  icon is a name from components/Icon.jsx
     photo, alt  a photo from public/photos, without .jpg
     short       one or two sentences, the client's wording
     highlights  four short points, shown where the service is featured
     lead, summary, includes, whoFor   the service page
     booking     'visit' for a single appointment (blood test, IV, doctor),
                 'plan' when care starts with a free nurse assessment
     facts       three short reassurances under the service page title
     steps       how the service works at home, in order
     options     the ways it can be booked, offered as "Type of care"
     faqs        common questions */

// Care that starts with an assessment and a written plan
const planSteps = (begins) => [
  {
    title: 'Tell us what is needed',
    text: `Call, send a WhatsApp message or fill in the form. A coordinator calls you back, usually ${site.callbackPromise}.`,
  },
  {
    title: 'A free nurse assessment',
    text: 'A nurse visits your home to understand the needs, the home and any instructions from your doctor.',
  },
  {
    title: 'A written care plan',
    text: 'You receive the care plan and the cost in writing. Nothing starts until you agree.',
  },
  { title: 'Care begins at home', text: begins },
]

const PLAN_FACTS = ['DHA-licensed clinicians', 'Free nurse assessment first', 'Written quote before care starts']

export const services = [
  {
    slug: 'blood-sample-collection',
    category: 'tests',
    name: 'Home blood sample collection',
    icon: 'TestTubeDiagonal',
    photo: 'lab-tubes',
    alt: 'Labelled blood sample tubes in a rack, ready for the laboratory',
    short:
      'Professional blood sample collection at the comfort of your home, ensuring proper sample handling, patient convenience and coordination with diagnostic laboratories.',
    highlights: [
      'Appointments at a time that suits you',
      'Collected by a trained professional',
      'Samples handled and transported correctly',
      'We coordinate with the laboratory',
    ],
    lead: 'Your blood sample collected at home, at a time that suits you.',
    summary:
      'Book a convenient appointment and a trained healthcare professional comes to your home to collect the sample. Samples are labelled, stored and transported correctly, and we coordinate with the diagnostic laboratory so your results reach you, and your doctor if you wish.',
    includes: [
      'Appointments at a time that suits you, including early mornings for fasting tests',
      'Collection by a trained healthcare professional',
      'Sterile, single-use collection equipment',
      'Correct labelling, storage and transport of every sample',
      'Coordination with the diagnostic laboratory',
      'Results shared with you, and with your doctor if you wish',
    ],
    whoFor: [
      'Anyone who would rather not travel to a clinic or wait in line',
      'Older people and those with limited mobility',
      'Regular monitoring of long-term conditions',
      'Tests requested by your doctor',
    ],
    booking: 'visit',
    facts: ['DHA-licensed professionals', 'Sterile, single-use equipment', 'Laboratory coordination included'],
    steps: [
      {
        title: 'Book an appointment',
        text: 'Choose a time and send us your doctor’s request if you have one. We tell you if the test needs fasting.',
      },
      {
        title: 'We confirm the visit',
        text: 'You receive the time and the name of the professional coming to you on WhatsApp.',
      },
      {
        title: 'Collected at home',
        text: 'The sample is taken with sterile, single-use equipment, then labelled and stored correctly.',
      },
      {
        title: 'To the laboratory',
        text: 'We deliver the sample to the diagnostic laboratory and share your results when they are ready.',
      },
    ],
    options: ['Single test', 'Tests requested by my doctor', 'Regular monitoring'],
    faqs: [
      {
        q: 'Do I need to fast before the test?',
        a: 'Some tests, such as a lipid profile or a fasting blood sugar, need fasting. We tell you when you book and arrange an early appointment.',
      },
      {
        q: 'Do I need a request from my doctor?',
        a: 'If your doctor has asked for tests, send us the request when you book so the right samples are collected.',
      },
      {
        q: 'When will I get my results?',
        a: 'It depends on the test. Your coordinator tells you the expected time when you book, and we share the results as soon as the laboratory releases them.',
      },
    ],
  },
  {
    slug: 'iv-infusion',
    category: 'tests',
    name: 'IV infusion services',
    icon: 'Droplet',
    photo: 'nurse-iv',
    alt: 'A nurse in a hijab and face mask checking an IV infusion bag',
    short:
      'Professionally administered intravenous infusion services at home, following appropriate medical prescriptions, clinical assessments and safety protocols.',
    highlights: [
      'Given only on a medical prescription',
      'Qualified nursing professionals',
      'You are monitored throughout',
      'Treatment in your own home',
    ],
    lead: 'Prescribed IV treatment, given by a qualified nurse in your own home.',
    summary:
      'When your doctor prescribes intravenous treatment, a qualified nurse can give it at home instead of at a clinic. Every infusion follows the medical prescription, begins with a clinical assessment and follows safety protocols, and the nurse stays to monitor you throughout.',
    includes: [
      'Infusions given only on a valid medical prescription',
      'A clinical assessment before every infusion',
      'Qualified nurses experienced in IV therapy',
      'Monitoring of vital signs throughout the treatment',
      'Sterile, single-use equipment',
      'Notes shared with you and your doctor',
    ],
    whoFor: [
      'Patients prescribed IV fluids or medicines',
      'Continuing a hospital treatment course at home',
      'People who find travelling for treatment difficult',
    ],
    booking: 'visit',
    facts: ['DHA-licensed nurses', 'Only with a medical prescription', 'Monitored throughout'],
    steps: [
      {
        title: 'Share the prescription',
        text: 'Send us your doctor’s prescription. Our clinical team reviews it before the visit is booked.',
      },
      {
        title: 'An assessment first',
        text: 'The nurse checks your health and vital signs before the infusion begins.',
      },
      {
        title: 'Treatment at home',
        text: 'The infusion is given exactly as prescribed, following clinical safety protocols.',
      },
      {
        title: 'Monitored to the end',
        text: 'The nurse stays throughout, watches for any reaction and records everything for your doctor.',
      },
    ],
    options: ['Single infusion', 'Course of treatment', 'Ongoing treatment'],
    faqs: [
      {
        q: 'Do I need a prescription?',
        a: 'Yes. We give IV infusions only when a doctor has prescribed them, and only after a clinical assessment.',
      },
      {
        q: 'How long does an infusion take?',
        a: 'It depends on what has been prescribed. The nurse stays for the whole infusion and until it is safe to leave.',
      },
      {
        q: 'Is it safe to have an infusion at home?',
        a: 'The nurse follows clinical safety protocols, checks you before starting and monitors your vital signs throughout. If anything suggests hospital care is needed, they tell you straight away.',
      },
    ],
  },
  {
    slug: 'home-nursing',
    category: 'nursing',
    name: 'Home nursing care',
    icon: 'Syringe',
    photo: 'nurse-portrait',
    alt: 'A smiling nurse in a hijab with a stethoscope around her neck',
    short:
      'Personalised nursing services for patients requiring short-term, long-term, post-hospitalisation or specialised nursing support.',
    highlights: [
      'Short-term or long-term care',
      'After a hospital stay',
      'Specialised nursing support',
      'A plan written for each patient',
    ],
    lead: 'A registered nurse at your bedside, for an hour or around the clock.',
    summary:
      'Our nurses handle the clinical tasks that usually mean a hospital trip: injections, dressings, catheter and tube care, IV fluids and close monitoring. Every visit is recorded and shared with your family and your doctor.',
    includes: [
      'Injections, IV fluids and infusions',
      'Wound dressing and bedsore care',
      'Catheter, tracheostomy and feeding tube care',
      'Vitals monitoring and medication management',
      'Daily notes shared with family and doctor',
    ],
    whoFor: [
      'Someone recently discharged who still needs clinical care',
      'A bedridden family member',
      'Anyone needing regular injections or dressings',
    ],
    booking: 'plan',
    facts: PLAN_FACTS,
    steps: planSteps('Your nurse begins, and you get an update after every visit.'),
    options: ['Single visit', '12-hour shift', '24-hour live-in'],
    faqs: [
      {
        q: 'Are your nurses registered?',
        a: 'Yes. Every nurse we place holds a nursing qualification and a valid DHA (Dubai Health Authority) licence, and we verify identity and references before their first visit.',
      },
      {
        q: 'Can the same nurse come every day?',
        a: 'We assign one primary nurse and one backup, so your family sees familiar faces. If a change is needed, your coordinator tells you beforehand.',
      },
    ],
  },
  {
    slug: 'elder-care',
    category: 'ongoing',
    name: 'Elderly care',
    icon: 'HeartHandshake',
    photo: 'elder-care',
    alt: 'A Carenest nurse in a purple uniform and hijab checking an older woman’s blood pressure at home',
    short:
      'Compassionate healthcare assistance and personalised support to promote comfort, dignity and wellbeing among elderly individuals.',
    highlights: [
      'Help with daily routines',
      'Health checks and medicine reminders',
      'Comfort, dignity and company',
      'By day, by night or live-in',
    ],
    lead: 'Daily help that lets your parents stay in their own home, safely.',
    summary:
      'A trained caregiver supports the everyday things that get harder with age, from bathing and dressing to meals, walks and remembering medicines. A supervising nurse reviews the care plan regularly.',
    includes: [
      'Bathing, grooming and dressing',
      'Meals, feeding support and hydration',
      'Mobility help and fall prevention',
      'Medicine reminders',
      'Companionship and light exercise',
    ],
    whoFor: [
      'Parents living alone or with a working family',
      'Seniors with dementia or Parkinson’s',
      'Working families who need dependable help during the day',
    ],
    booking: 'plan',
    facts: PLAN_FACTS,
    steps: planSteps('Your caregiver begins, and you get an update after every shift.'),
    options: ['Day shift', 'Night shift', '24-hour live-in'],
    faqs: [
      {
        q: 'We both work long hours. How will we know how my parent is during the day?',
        a: 'Your care coordinator sends updates on WhatsApp after each shift, and you can call or message them at any time.',
      },
      {
        q: 'What if we are not comfortable with the caregiver?',
        a: 'Tell your coordinator and we will arrange a replacement. There is no charge for changing caregivers.',
      },
    ],
  },
  {
    slug: 'wound-care',
    category: 'nursing',
    name: 'Wound care and dressing',
    icon: 'Bandage',
    photo: 'nurse-hands',
    alt: 'A nurse’s hand resting on a patient’s hand on a blue blanket',
    short:
      'Professional wound assessment, dressing changes and ongoing wound care management according to clinical requirements.',
    highlights: ['Wound assessment', 'Dressing changes at home', 'Ongoing wound management', 'Healing recorded'],
    lead: 'Wounds assessed and dressed at home, and looked after until they heal.',
    summary:
      'A nurse assesses the wound, cleans and dresses it, and plans how often it needs care, following your doctor’s instructions. Each visit is recorded, so healing can be followed and your doctor kept informed.',
    includes: [
      'Wound assessment by a nurse',
      'Cleaning and dressing changes',
      'Care of surgical wounds, bedsores and ulcers',
      'Ongoing wound care management',
      'Notes on healing shared with your doctor',
    ],
    whoFor: [
      'Wounds after surgery',
      'Bedsores and pressure ulcers',
      'Diabetes-related wounds',
      'Anyone who finds it hard to travel for dressings',
    ],
    booking: 'plan',
    facts: ['DHA-licensed nurses', 'Sterile dressing materials', 'Healing recorded at every visit'],
    steps: [
      {
        title: 'Tell us about the wound',
        text: 'Share your doctor’s instructions or discharge notes when you book.',
      },
      {
        title: 'Assessed at home',
        text: 'A nurse assesses the wound and agrees with you how often it needs care.',
      },
      {
        title: 'Dressed and cared for',
        text: 'Dressings are changed using sterile materials, according to clinical requirements.',
      },
      {
        title: 'Healing followed',
        text: 'Each visit is recorded, and any concern is reported to you and your doctor.',
      },
    ],
    options: ['Single dressing', 'Regular dressing visits', 'Wound care plan'],
    faqs: [
      {
        q: 'How often does a dressing need changing?',
        a: 'It depends on the wound and your doctor’s instructions. The nurse agrees a schedule with you after the assessment.',
      },
    ],
  },
  {
    slug: 'post-operative-care',
    category: 'nursing',
    name: 'Post-operative care',
    icon: 'BedDouble',
    photo: 'home-discharge',
    alt: 'A nurse in a hijab wheeling an older man in a wheelchair',
    short:
      'Dedicated nursing support to assist patients during recovery following surgical procedures and hospital discharge.',
    highlights: [
      'Ready when you come home',
      'Wound care and medicines',
      'Doctor reviews',
      'One plan for the whole recovery',
    ],
    lead: 'The first weeks after surgery matter most. We help make them steady.',
    summary:
      'We read the discharge summary, speak with your treating doctor when needed and set up one plan covering nursing, wound care, medicines and follow-up visits, so nothing is missed after you leave hospital.',
    includes: [
      'Discharge-day handover and home set-up',
      'Nursing care, wound care and dressings',
      'Medicines given on schedule',
      'Doctor reviews and checks for warning signs',
      'Equipment arranged, such as a hospital bed',
    ],
    whoFor: [
      'After surgery, including cardiac and orthopaedic',
      'After a hospital discharge',
      'Families who want trained help in the first weeks',
    ],
    booking: 'plan',
    facts: PLAN_FACTS,
    steps: planSteps('Your nurse is ready at home, and you get an update after every visit.'),
    options: ['2-week recovery plan', '4-week recovery plan', 'Custom plan'],
    faqs: [
      {
        q: 'Can you start on the day of discharge?',
        a: 'Yes. Tell us the planned discharge date and we will have the nurse and any equipment ready at home before you arrive.',
      },
    ],
  },
  {
    slug: 'doctor-home-visits',
    category: 'ongoing',
    name: 'Doctor home visits',
    icon: 'Stethoscope',
    photo: 'doctor-visit',
    alt: 'A doctor listening to a patient’s chest with a stethoscope',
    short: 'Convenient medical consultations and assessments at home through qualified medical professionals.',
    highlights: [
      'Consultations at home',
      'Qualified medical professionals',
      'Prescriptions and treatment plans',
      'Referrals when needed',
    ],
    lead: 'See a doctor without the travel, the queue or the waiting room.',
    summary:
      'Our visiting physicians examine, diagnose and prescribe at home. They are a good fit for fevers and infections, routine reviews of long-term conditions, and anyone for whom travelling to a clinic is difficult.',
    includes: [
      'Full consultation and examination at home',
      'Prescriptions and a written treatment plan',
      'Review of existing reports and medicines',
      'Referral to a specialist or hospital when needed',
    ],
    whoFor: [
      'Seniors and bedridden patients',
      'Follow-up after a hospital stay',
      'Fever, infections and other non-emergency illness',
    ],
    booking: 'visit',
    facts: ['DHA-licensed doctors', 'Same-day visits when possible', 'Not for emergencies'],
    steps: [
      {
        title: 'Book a visit',
        text: 'Tell us who needs to be seen and why. A coordinator confirms a time with you.',
      },
      {
        title: 'The doctor comes to you',
        text: 'A qualified doctor arrives at your home at the agreed time.',
      },
      {
        title: 'Consultation at home',
        text: 'The doctor examines, reviews your reports and medicines, and explains what they find.',
      },
      {
        title: 'A clear plan',
        text: 'You receive any prescription, a written treatment plan and referrals if they are needed.',
      },
    ],
    options: ['Same-day visit', 'Scheduled visit', 'Monthly review'],
    faqs: [
      {
        q: 'Is this for emergencies?',
        a: 'No. For chest pain, breathing difficulty, stroke symptoms or serious injury, call an ambulance or go to the nearest emergency department.',
      },
      {
        q: 'How soon can a doctor come?',
        a: 'Visits are usually arranged the same day when requested before noon. Your coordinator confirms the time slot on WhatsApp.',
      },
    ],
  },
  {
    slug: 'chronic-disease-management',
    category: 'ongoing',
    name: 'Chronic disease management',
    icon: 'HeartPulse',
    photo: 'chronic-care',
    alt: 'A Carenest nurse in a purple uniform and hijab checking an older woman’s knee in her living room',
    short:
      'Continuous patient monitoring and coordinated healthcare support for individuals living with chronic medical conditions.',
    highlights: [
      'Regular monitoring at home',
      'Medicines kept on track',
      'Coordinated with your doctor',
      'Changes noticed early',
    ],
    lead: 'Steady, coordinated care at home for long-term conditions.',
    summary:
      'For people living with conditions such as diabetes, high blood pressure, or heart and lung disease, our nurses and doctors check health regularly, keep medicines on track and coordinate with your treating doctor, so changes are noticed early.',
    includes: [
      'Regular checks of vital signs, blood sugar and other readings',
      'Medicine reviews and reminders',
      'Home blood tests when your doctor needs them',
      'Doctor reviews at home',
      'Readings and notes shared with your family and doctor',
    ],
    whoFor: [
      'Diabetes, high blood pressure, or heart and lung conditions',
      'Several medicines to manage',
      'Older people who find clinic visits difficult',
    ],
    booking: 'plan',
    facts: PLAN_FACTS,
    steps: planSteps('Regular visits begin, and readings are shared with you and your doctor.'),
    options: ['Weekly monitoring', 'Monthly review', 'Custom plan'],
    faqs: [
      {
        q: 'Do you replace my own doctor?',
        a: 'No. We work alongside your treating doctor, follow their plan and keep them informed.',
      },
    ],
  },
  {
    slug: 'medication-administration',
    category: 'tests',
    name: 'Medication administration',
    icon: 'Pill',
    photo: 'medication',
    alt: 'A clinician in a white coat and purple scrubs holding out capsules in her open hand',
    short:
      'Professional medication administration in accordance with medical prescriptions and approved clinical guidelines.',
    highlights: [
      'Given exactly as prescribed',
      'Injections given by a nurse',
      'Every dose recorded',
      'Concerns reported to your doctor',
    ],
    lead: 'Medicines given correctly and on time, by a qualified nurse.',
    summary:
      'A nurse gives prescribed medicines, including injections, in accordance with the prescription and approved clinical guidelines. Each dose is recorded, and any concern is reported to you and your doctor.',
    includes: [
      'Medicines given as prescribed',
      'Injections given by a nurse',
      'Medicines checked against the prescription',
      'A record of every dose',
      'Concerns reported to your doctor',
    ],
    whoFor: [
      'Prescribed injections at home',
      'Complex medicine schedules',
      'Patients who need help taking medicines safely',
    ],
    booking: 'visit',
    facts: ['DHA-licensed nurses', 'Only with a medical prescription', 'Every dose recorded'],
    steps: [
      {
        title: 'Share the prescription',
        text: 'Send us the prescription and tell us when the medicines are due.',
      },
      {
        title: 'Visits arranged',
        text: 'A coordinator sets the visit times around the medicine schedule.',
      },
      {
        title: 'Given as prescribed',
        text: 'The nurse checks each medicine against the prescription before giving it.',
      },
      {
        title: 'Recorded and reported',
        text: 'Every dose is recorded, and any concern is reported to you and your doctor.',
      },
    ],
    options: ['Single visit', 'Daily visits', 'Ongoing schedule'],
    faqs: [
      {
        q: 'Can you give medicines that have not been prescribed?',
        a: 'No. We give only prescribed medicines, in accordance with the prescription and approved clinical guidelines.',
      },
    ],
  },
]

export const getService = (slug) => services.find((s) => s.slug === slug)

// A service name in the middle of a sentence: "Home nursing care" becomes
// "home nursing care", while "IV infusion services" keeps its capitals.
export const inSentence = (name = '') => (/^[A-Z]{2}/.test(name) ? name : name.charAt(0).toLowerCase() + name.slice(1))

// Old addresses of services that were renamed, so saved links still work
export const movedServices = {
  'lab-tests-at-home': 'blood-sample-collection',
  'post-hospital-care': 'post-operative-care',
}

export const categories = [
  { slug: 'all', label: 'All services' },
  { slug: 'tests', label: 'Tests and treatment' },
  { slug: 'nursing', label: 'Nursing care' },
  { slug: 'ongoing', label: 'Doctors and ongoing care' },
]
