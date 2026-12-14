// Placeholder business details. Replace with Carenest's confirmed
// phone number, WhatsApp number, email, address and service areas.
export const site = {
  name: 'Carenest',
  descriptor: 'Home Healthcare',
  phone: '+971 50 000 0000',
  phoneHref: 'tel:+971500000000',
  whatsapp: '971500000000',
  email: 'care@carenest.example',
  city: 'Dubai',
  address: 'Carenest Home Healthcare, Dubai, United Arab Emirates',
  hours: 'Care team on call 24 hours, every day',
  officeHours: 'Office open 8 am to 8 pm, Saturday to Thursday',
  callbackPromise: 'within 30 minutes',
  areas: [
    'Dubai Marina',
    'Jumeirah',
    'Downtown Dubai',
    'Business Bay',
    'Al Barsha',
    'Jumeirah Village Circle',
    'Arabian Ranches',
    'Mirdif',
    'Deira',
    'Bur Dubai',
  ],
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
