// Service content is draft copy for design. Confirm clinical scope,
// staffing claims and FAQs with Carenest before launch.
export const services = [
  {
    slug: 'home-nursing',
    category: 'medical',
    name: 'Home nursing',
    icon: 'Syringe',
    photo: 'photo-1576765608535-5f04d1e3f289',
    alt: 'A nurse giving an injection to an older woman at home',
    short: 'Registered nurses for injections, wound care, IV therapy and daily clinical care.',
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
    category: 'long-term',
    name: 'Elder care',
    icon: 'HeartHandshake',
    photo: 'photo-1454418747937-bd95bb945625',
    alt: 'An older man sitting outdoors reading by the water',
    short: 'Trained caregivers who help with bathing, meals, mobility and company.',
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
    slug: 'doctor-home-visits',
    category: 'medical',
    name: 'Doctor home visits',
    icon: 'Stethoscope',
    photo: 'photo-1581056771107-24ca5f033842',
    alt: 'A doctor talking with a patient at her bedside',
    short: 'A general physician at your door for consultations, reviews and prescriptions.',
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
    slug: 'physiotherapy-at-home',
    category: 'recovery',
    name: 'Physiotherapy at home',
    icon: 'Activity',
    photo: 'photo-1597764690523-15bea4c581c9',
    alt: 'A therapist fitting a support splint on a patient’s wrist',
    short: 'Qualified physiotherapists for stroke, joint replacement, pain and mobility.',
    lead: 'Rehabilitation that happens where you actually live and move.',
    summary:
      'A physiotherapist assesses you at home, sets goals with you and your doctor, and works through a programme session by session. Progress is measured and shared so you can see what is changing.',
    includes: [
      'Assessment and a personal exercise programme',
      'Stroke and neurological rehabilitation',
      'Recovery after knee, hip or spine surgery',
      'Back, neck and joint pain management',
      'Balance and fall-prevention training',
    ],
    whoFor: [
      'People recovering from a stroke or surgery',
      'Seniors losing strength or balance',
      'Anyone with long-standing pain',
    ],
    options: ['Single session', '10-session programme', 'Monthly programme'],
    faqs: [
      {
        q: 'Do I need equipment at home?',
        a: 'No. The physiotherapist brings what is needed for your sessions and shows you how to practise safely with things you already have.',
      },
    ],
  },
  {
    slug: 'post-hospital-care',
    category: 'recovery',
    name: 'Post-hospital care',
    icon: 'BedDouble',
    photo: 'photo-1631217868264-e5b90bb7e133',
    alt: 'A doctor smiling while reviewing notes with a patient',
    short: 'Nursing, physiotherapy and doctor reviews combined for the weeks after discharge.',
    lead: 'The first weeks home matter most. We make them steady.',
    summary:
      'We read the discharge summary, speak with your treating doctor when needed and set up one plan covering nursing, medicines, physiotherapy and follow-up visits, so nothing is missed after you leave hospital.',
    includes: [
      'Discharge-day handover and home set-up',
      'Nursing care, dressings and medicines',
      'Physiotherapy as advised by your surgeon',
      'Doctor reviews and warning-sign checks',
      'Equipment arranged, such as a hospital bed or oxygen',
    ],
    whoFor: [
      'After surgery, including cardiac and orthopaedic',
      'After a stroke or a long ICU stay',
      'Families who want trained help in the first weeks',
    ],
    options: ['2-week recovery plan', '4-week recovery plan', 'Custom plan'],
    faqs: [
      {
        q: 'Can you start on the day of discharge?',
        a: 'Yes. Tell us the planned discharge date and we will have the nurse and any equipment ready at home before you arrive.',
      },
    ],
  },
  {
    slug: 'palliative-care',
    category: 'long-term',
    name: 'Palliative care',
    icon: 'HandHeart',
    photo: 'photo-1584515933487-779824d29309',
    alt: 'Two people holding hands gently',
    short: 'Comfort-focused nursing and support for serious illness, for patient and family.',
    lead: 'Comfort, dignity and calm, at home with the people who matter.',
    summary:
      'Our palliative team focuses on relieving pain and other symptoms and on supporting the whole family. Care is led by a doctor and nurse trained in palliative medicine and shaped around what the patient wants.',
    includes: [
      'Pain and symptom management',
      'Skilled nursing and personal care',
      'Guidance and emotional support for the family',
      'Coordination with your oncologist or physician',
    ],
    whoFor: [
      'People living with advanced cancer',
      'Advanced heart, lung, kidney or neurological illness',
      'Families who want care to continue at home',
    ],
    options: ['Regular visits', 'Day or night nursing', '24-hour care'],
    faqs: [
      {
        q: 'Does choosing palliative care mean stopping treatment?',
        a: 'No. Palliative care can run alongside treatment. Its purpose is comfort and quality of life at any stage of a serious illness.',
      },
    ],
  },
  {
    slug: 'lab-tests-at-home',
    category: 'medical',
    name: 'Lab tests at home',
    icon: 'TestTubeDiagonal',
    photo: 'photo-1581594693702-fbdc51b2763b',
    alt: 'Blood sample tubes in a laboratory rack',
    short: 'Blood and urine samples collected at home, with reports sent to your phone.',
    lead: 'A trained phlebotomist comes to you. Reports arrive on WhatsApp.',
    summary:
      'Book a slot, and a trained technician collects samples at home using sealed, single-use kits. Samples are processed by an accredited partner laboratory and reports are sent to you digitally.',
    includes: [
      'Home sample collection from early morning',
      'Routine panels and doctor-prescribed tests',
      'Reports on WhatsApp and email',
      'Doctor review of results on request',
    ],
    whoFor: [
      'Seniors and people with limited mobility',
      'Regular monitoring for diabetes, thyroid or kidney conditions',
      'Fasting tests without the early clinic trip',
    ],
    options: ['Single test', 'Health check package', 'Monthly monitoring'],
    faqs: [
      {
        q: 'When will I get the report?',
        a: 'Most routine reports are ready the same day. Your coordinator tells you the expected time when you book.',
      },
    ],
  },
  {
    slug: 'mother-and-newborn-care',
    category: 'family',
    name: 'Mother and newborn care',
    icon: 'Baby',
    photo: 'photo-1555252333-9f8e92e65df9',
    alt: 'A newborn baby’s feet wrapped in a soft white blanket',
    short: 'Postnatal nurses and caregivers for the first weeks with your baby.',
    lead: 'Rest and recover while an experienced hand helps with your baby.',
    summary:
      'A postnatal nurse or trained caregiver supports the mother’s recovery and the baby’s daily care, including feeding support, bathing, sleep routines and watching for anything that needs a doctor.',
    includes: [
      'Newborn bathing, massage and cord care',
      'Breastfeeding support and feeding routines',
      'Care after caesarean or normal delivery',
      'Night care so parents can sleep',
    ],
    whoFor: [
      'First-time parents',
      'Mothers recovering from a caesarean',
      'Families without relatives nearby to help',
    ],
    options: ['Day care', 'Night care', '24-hour live-in'],
    faqs: [
      {
        q: 'How early should we book?',
        a: 'A month before the due date is ideal, so we can match a caregiver and hold the dates for you.',
      },
    ],
  },
]

export const getService = (slug) => services.find((s) => s.slug === slug)


export const categories = [
  { slug: 'all', label: 'All services' },
  { slug: 'medical', label: 'Medical care' },
  { slug: 'recovery', label: 'Recovery and rehab' },
  { slug: 'long-term', label: 'Long-term and comfort care' },
  { slug: 'family', label: 'Mother and baby' },
]
