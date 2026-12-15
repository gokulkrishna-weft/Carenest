// Draft copy for design. Testimonials and commitments below are
// placeholders and must be replaced with real, approved content.

export const steps = [
  {
    title: 'Tell us what you need',
    body: 'Send the enquiry form, message us on WhatsApp or call. You get a reference number straight away.',
    time: 'Takes 2 minutes',
  },
  {
    title: 'A coordinator calls you',
    body: 'A care coordinator listens, answers your questions and books a nurse assessment at home.',
    time: 'Usually within 30 minutes',
  },
  {
    title: 'A nurse writes the care plan',
    body: 'A senior nurse visits, assesses needs and the home, and writes a plan with clear costs.',
    time: 'Often the same day',
  },
  {
    title: 'Care begins, and we stay close',
    body: 'Your matched nurse or caregiver starts. A supervisor reviews the plan and you get regular updates.',
    time: 'Reviews every week',
  },
]

export const commitments = [
  {
    icon: 'BadgeCheck',
    title: 'Verified, registered staff',
    body: 'Qualifications, DHA licence, identity and references are checked before anyone enters your home.',
  },
  {
    icon: 'ClipboardList',
    title: 'A plan written by a nurse',
    body: 'Care follows a written plan made after a home assessment, and reviewed as needs change.',
  },
  {
    icon: 'UserRound',
    title: 'One coordinator who knows you',
    body: 'A single named person handles your questions, schedule changes and updates.',
  },
  {
    icon: 'ReceiptText',
    title: 'Costs agreed before care starts',
    body: 'You see the full cost in writing first. No charges are added without asking you.',
  },
]

export const testimonials = [
  {
    quote:
      'After my father’s hip surgery we were anxious about bringing him home. The nurse was there before we arrived, and the physiotherapist had him walking with a frame in ten days.',
    name: 'Family of a post-surgery patient',
    place: 'Dubai Marina',
    service: 'Post-hospital care',
  },
  {
    quote:
      'My husband and I both work long hours, and my mother stays with us. I get a message after every shift. For the first time in two years I am not worrying through the workday.',
    name: 'Daughter of an elder care client',
    place: 'Mirdif',
    service: 'Elder care',
  },
  {
    quote:
      'They were honest about what they could and could not do, and the cost never changed from what was written down. That is why we stayed.',
    name: 'Family of a home nursing patient',
    place: 'Al Barsha',
    service: 'Home nursing',
  },
]

export const faqs = [
  {
    q: 'How quickly can care start?',
    a: 'For most services, care can start within 24 hours of the nurse assessment. Urgent post-discharge cases are often set up the same day.',
  },
  {
    q: 'Which areas do you cover?',
    a: 'We cover communities across Dubai, including Dubai Marina, Jumeirah, Downtown Dubai, Business Bay, Al Barsha, Jumeirah Village Circle, Arabian Ranches, Mirdif, Deira and Bur Dubai. If you are just outside these, ask us and we will check.',
  },
  {
    q: 'How are your nurses and caregivers checked?',
    a: 'We verify qualifications and DHA licensing, confirm identity and address, take references from previous employers and assess skills in person before the first placement.',
  },
  {
    q: 'What does it cost?',
    a: 'Cost depends on the service, the hours and the skill level needed. After the home assessment you receive a written quote, and nothing begins until you agree to it.',
  },
  {
    q: 'What if our caregiver is unwell or on leave?',
    a: 'Your coordinator arranges a trained replacement who has been briefed on the care plan, and tells you in advance.',
  },
  {
    q: 'Do you handle medical emergencies?',
    a: 'No. We are not an emergency service. In an emergency, call an ambulance or go to the nearest hospital. Our staff are trained to recognise warning signs and help you act quickly.',
  },
]

export const plans = [
  {
    slug: 'visit',
    name: 'Visit care',
    fit: 'For a specific task or a regular check',
    hours: '1 to 2 hours per visit',
    summary: 'A nurse, doctor, physiotherapist or lab technician comes for a scheduled visit.',
    includes: [
      'Injections, dressings and vitals checks',
      'Doctor consultations',
      'Physiotherapy sessions',
      'Lab sample collection',
    ],
  },
  {
    slug: 'shift',
    name: 'Shift care',
    fit: 'For daily help, by day or by night',
    hours: '8 or 12 hours a day',
    summary: 'A nurse or trained caregiver is with your family member for a full shift each day.',
    includes: [
      'Personal care and mobility help',
      'Medicines and vitals on schedule',
      'Meals and feeding support',
      'A shift summary sent on WhatsApp',
      'Weekly supervisor review',
    ],
    featured: true,
  },
  {
    slug: 'live-in',
    name: 'Live-in care',
    fit: 'For continuous support at home',
    hours: '24 hours a day',
    summary: 'A caregiver or nurse stays at home, with a backup assigned so cover never lapses.',
    includes: [
      'Everything in shift care',
      'Night-time monitoring',
      'Primary and backup caregiver',
      'Fortnightly doctor review on request',
      'Priority line to your coordinator',
    ],
  },
]

export const offers = [
  {
    title: 'First nurse assessment at no charge',
    body: 'A senior nurse visits, assesses needs and writes the care plan before you commit to anything.',
  },
  {
    title: 'Recovery bundle after surgery',
    body: 'Nursing, physiotherapy and a doctor review combined in a 2 or 4 week plan at a bundled rate.',
  },
  {
    title: 'Long-term care saving',
    body: 'A lower monthly rate when you book shift or live-in care for three months or more.',
  },
]

export const posts = [
  {
    slug: 'bringing-a-parent-home-after-surgery',
    title: 'Bringing a parent home after surgery: a first-week checklist',
    excerpt:
      'What to prepare before discharge day, the questions to ask the ward nurse and the warning signs to watch for in the first seven days.',
    category: 'Recovery',
    minutes: 6,
    date: '2026-11-18',
    photo: 'home-discharge',
    photoAt: '45% 40%',
    body: [
      { h: 'Before discharge day' },
      {
        p: 'Ask the ward for the discharge summary a day early if you can. It lists the medicines, wound care instructions and follow-up dates, and it lets whoever is caring at home prepare properly.',
      },
      {
        ul: [
          'Clear a path from the bed to the bathroom and remove loose rugs',
          'Arrange a firm chair with arms, and a bed at a height that is easy to get out of',
          'Buy a week of medicines and dressing supplies in advance',
          'Ask which symptoms mean you should call the hospital',
        ],
      },
      { h: 'The first three days' },
      {
        p: 'Tiredness and a poor appetite are common. Keep to the medicine schedule, encourage fluids and short walks if the surgeon has allowed them, and check the wound dressing once a day without disturbing it.',
      },
      { h: 'When to call the doctor' },
      {
        p: 'Call the treating team for a fever above 38°C, increasing pain, redness or discharge from the wound, calf pain or swelling, or new confusion. For chest pain or breathlessness, go to an emergency department.',
      },
    ],
  },
  {
    slug: 'home-nurse-or-caregiver',
    title: 'Home nurse or caregiver: which does your family need?',
    excerpt:
      'The two roles are often confused. Here is what each one does, what each costs relative to the other and how to decide.',
    category: 'Choosing care',
    minutes: 4,
    date: '2026-11-04',
    photo: 'home-elder',
    photoAt: '50% 32%',
    body: [
      { h: 'What a nurse does' },
      {
        p: 'A registered nurse carries out clinical tasks: injections, IV fluids, wound care, catheter and tube care, and monitoring someone who is medically unstable.',
      },
      { h: 'What a caregiver does' },
      {
        p: 'A trained caregiver helps with daily living, such as bathing, dressing, meals, walking and company. They remind about medicines but do not perform clinical procedures.',
      },
      { h: 'How to decide' },
      {
        p: 'If the need is mainly medical, start with a nurse. If it is mainly daily support, a caregiver supervised by a visiting nurse is usually the right fit and costs less. Many families use both for a short period after a hospital stay.',
      },
    ],
  },
  {
    slug: 'preventing-falls-at-home',
    title: 'Seven changes that prevent falls at home',
    excerpt:
      'Most falls among older adults happen in the bedroom and bathroom. These small changes make the biggest difference.',
    category: 'Elder care',
    minutes: 5,
    date: '2026-10-21',
    photo: 'home-physio',
    photoAt: '50% 38%',
    body: [
      { h: 'Start with the bathroom' },
      {
        ul: [
          'Fit grab bars beside the toilet and in the shower',
          'Use a non-slip mat and keep the floor dry',
          'Add a shower chair if standing is tiring',
        ],
      },
      { h: 'Then the bedroom and hallways' },
      {
        ul: [
          'Keep a night light on the route to the bathroom',
          'Remove loose rugs and trailing cables',
          'Choose footwear with a closed heel and a firm sole',
          'Review medicines with a doctor, since some cause dizziness',
        ],
      },
      {
        p: 'A physiotherapist can also teach balance and strength exercises that lower the risk of falling.',
      },
    ],
  },
  {
    slug: 'arranging-care-while-you-work',
    title: 'Arranging care for a parent when you work full time',
    excerpt:
      'A practical set-up for busy families: what to keep on record, who to call first and how to stay informed during the workday.',
    category: 'For working families',
    minutes: 5,
    date: '2026-10-07',
    photo: 'daughter-mother',
    photoAt: '50% 30%',
    body: [
      { h: 'Keep one shared record' },
      {
        p: 'Hold a single document with diagnoses, medicines, doctors’ numbers, insurance details and recent reports. Share it with your care provider and keep a copy on your phone.',
      },
      { h: 'Agree how updates will reach you' },
      {
        p: 'Decide what you want to hear about daily and what can wait for a weekly summary. A short message after each shift and a weekly call with the coordinator works well for most families.',
      },
    ],
  },
]

export const getPost = (slug) => posts.find((p) => p.slug === slug)
