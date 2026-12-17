// Starting set of offers (ads) shown on the website. The team edits, pauses
// and schedules them from the dashboard (/admin, Offers tab). Until the CMS
// is connected those edits are kept in the browser, so this file is what
// every visitor sees by default.
//
// Draft wording: confirm every offer, price and date with Carenest first.

export const OFFER_THEMES = ['violet', 'blue', 'green', 'sand']

export const defaultOffers = [
  {
    // Carenest's own offer
    id: 'lipid-for-family',
    title: 'A free lipid profile for someone you love',
    text: 'Book a care package for yourself, and a loved one gets a free lipid profile, collected at home.',
    highlight: 'Free',
    highlightNote: 'lipid profile for family',
    service: '',
    image: 'lab-tubes',
    theme: 'blue',
    starts: '2026-12-01',
    ends: '',
    active: true,
    inBar: true,
  },
  {
    id: 'free-assessment',
    title: 'Your first nurse visit is free',
    text: 'A senior nurse visits, assesses what is needed and writes the care plan before you commit to anything.',
    highlight: 'Free',
    highlightNote: 'assessment visit',
    service: '',
    image: 'nurse-hijab',
    theme: 'violet',
    starts: '2026-12-01',
    ends: '',
    active: true,
    inBar: false,
  },
]
