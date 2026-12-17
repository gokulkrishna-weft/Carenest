// Business details. The address, the service area (all of the UAE) and the
// DHA licence are Carenest's own. The phone, WhatsApp and email are still
// placeholders: replace them with Carenest's confirmed contacts.
export const site = {
  name: 'Carenest',
  descriptor: 'Home Healthcare',
  phone: '+971 50 000 0000',
  phoneHref: 'tel:+971500000000',
  whatsapp: '971500000000',
  email: 'care@carenest.example',
  // Where the office is (used by the home page banner)
  city: 'Dubai',
  // Where care is given
  region: 'the UAE',
  address: 'Unit 204, Almurr Saeed Ali Bin Helweh Alktebi Building, Hor Al Anz, Dubai, United Arab Emirates',
  // The DHA facility licence number. Leave empty until Carenest confirms it;
  // the licence section shows it as soon as it is filled in.
  dhaLicence: '',
  hours: 'Care team on call 24 hours, every day',
  officeHours: 'Office open 8 am to 8 pm, Saturday to Thursday',
  callbackPromise: 'within 30 minutes',
  // Care is given in every emirate
  areas: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Umm Al Quwain', 'Ras Al Khaimah', 'Fujairah'],
}

export const waLink = (text = 'Hello Carenest, I would like to ask about care at home.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

// Photos live in public/photos (free-licence images from Pexels, chosen to
// show families and clinicians from the region). The size arguments are kept
// so callers can say what they need once an image service is added.
// eslint-disable-next-line no-unused-vars
export const photo = (name, w, h) => `/photos/${name}.jpg`

export const nav = [
  { to: '/services', label: 'Services' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/care-plans', label: 'Care plans' },
  { to: '/about', label: 'About' },
  { to: '/resources', label: 'Resources' },
]
