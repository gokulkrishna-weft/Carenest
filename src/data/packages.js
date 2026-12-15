import { plans } from './content'

/* Care packages. To add one, add an entry to PACKAGES below: it gets its
   own page at /packages/<slug>, a card on /packages, a place in the
   "Change package" menu and, if `featured`, a card on the home page.

   Each package needs:
     slug       the web address, lower case with dashes ("knee-recovery")
     name       "Knee recovery care"
     category   one of CATEGORIES, used to group and filter packages
     tone       the card colour: 'light', 'blue', 'violet' or 'dark'
     featured   true to show it on the home page (four are shown there)
     fit        one line on who it is for
     summary    one sentence on what it is
     hours      how long the care runs ("1 to 2 hours a visit")
     price      { from: 149, per: 'per visit' }, in UAE dirhams
     includes   what is included, a short list
     options    the ways it can be booked, offered as tiles in the booking form
     service    the service it books, as named in data/services.js ('' if none)
     photo      a photo from public/photos, without .jpg ("doctor-visit")
     photoAt    which part of the photo to keep in view ("70% center"), optional
     whoFor     who the package suits, a short list

   Visit, shift and live-in care take their wording from `plans` (the Care
   plans page), so the two pages never disagree. */

export const CATEGORIES = ['Visits', 'After hospital', 'Ongoing care']

const plan = (slug) => {
  const p = plans.find((x) => x.slug === slug)
  return p ? { name: p.name, fit: p.fit, summary: p.summary, includes: p.includes } : {}
}

/* PRICES ARE PLACEHOLDERS, set from typical Dubai market rates, not
   Carenest's own price list. Replace them before the site goes live. */
const PACKAGES = [
  {
    slug: 'visit',
    ...plan('visit'),
    category: 'Visits',
    tone: 'light',
    featured: true,
    hours: '1 to 2 hours a visit',
    price: { from: 149, per: 'per visit' },
    options: ['Nursing visit', 'Doctor visit', 'Physiotherapy session', 'Lab sample collection'],
    service: '',
    photo: 'doctor-visit',
    photoAt: '68% center',
    whoFor: [
      'A single task such as an injection, a dressing or a blood test',
      'A regular check of vitals or medicines',
      'A doctor consultation without a trip to the clinic',
    ],
  },
  {
    slug: 'recovery',
    name: 'Recovery care',
    fit: 'For the weeks after a hospital stay',
    summary: 'Nursing, physiotherapy and a doctor review combined into one plan after surgery.',
    includes: ['Nursing visits', 'Physiotherapy sessions', 'A doctor review', 'One coordinator for the whole plan'],
    category: 'After hospital',
    tone: 'blue',
    featured: true,
    hours: '2 or 4 week plan',
    price: { from: 3500, per: 'per 2 weeks' },
    options: ['2-week plan', '4-week plan'],
    service: 'Post-hospital care',
    photo: 'physio-knee',
    photoAt: '55% center',
    whoFor: [
      'Coming home after surgery or a hospital stay',
      'Rebuilding strength and movement with physiotherapy',
      'Families who want one plan instead of booking each visit',
    ],
  },
  {
    slug: 'shift',
    ...plan('shift'),
    category: 'Ongoing care',
    tone: 'violet',
    featured: true,
    hours: '8 or 12 hours a day',
    price: { from: 450, per: 'per shift' },
    options: ['8-hour day shift', '12-hour day shift', '12-hour night shift'],
    service: '',
    photo: 'elder-man',
    photoAt: 'center 30%',
    whoFor: [
      'A parent who needs help through the day or the night',
      'Families who work and want someone at home with their relative',
      'Care that needs to happen at set times, such as medicines and meals',
    ],
  },
  {
    slug: 'live-in',
    ...plan('live-in'),
    category: 'Ongoing care',
    tone: 'dark',
    featured: true,
    hours: '24 hours a day',
    price: { from: 8000, per: 'per month' },
    options: ['Live-in caregiver', 'Live-in nurse'],
    service: '',
    photo: 'daughter-mother',
    photoAt: 'center 40%',
    whoFor: [
      'Someone who should not be left alone at any time',
      'Night-time needs as well as daytime care',
      'Families who want the same people in the home every day',
    ],
  },
]

const TONES = ['light', 'blue', 'violet', 'dark']

export const packages = PACKAGES.filter((p) => p.name && p.price).map((p, i) => ({
  ...p,
  tone: TONES.includes(p.tone) ? p.tone : TONES[i % TONES.length],
  includes: p.includes ?? [],
  options: p.options ?? [],
  service: p.service ?? '',
  photo: p.photo || 'nurse-hands',
  photoAt: p.photoAt || 'center',
  whoFor: p.whoFor ?? [],
}))

// Four for the home page: the featured ones first
export const featuredPackages = [
  ...packages.filter((p) => p.featured),
  ...packages.filter((p) => !p.featured),
].slice(0, 4)

// Each category that has packages, in the order of CATEGORIES
export const packagesByCategory = [
  ...CATEGORIES,
  ...new Set(packages.map((p) => p.category).filter((c) => c && !CATEGORIES.includes(c))),
]
  .map((name) => ({ name, items: packages.filter((p) => p.category === name) }))
  .filter((c) => c.items.length)

export const getPackage = (slug) => packages.find((p) => p.slug === slug)

// Other packages to suggest: the same category first
export const relatedPackages = (pack, count = 3) =>
  [
    ...packages.filter((p) => p.slug !== pack.slug && p.category === pack.category),
    ...packages.filter((p) => p.slug !== pack.slug && p.category !== pack.category),
  ].slice(0, count)

export const formatPrice = (price) => `AED ${price.from.toLocaleString('en-US')}`
