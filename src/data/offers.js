// Starting set of offers (ads) shown on the website. The team edits, pauses
// and schedules them from the dashboard (/admin, Offers tab). Until the CMS
// is connected those edits are kept in the browser, so this file is what
// every visitor sees by default.
//
// Draft wording: confirm every offer, price and date with Carenest first.

export const OFFER_THEMES = ['violet', 'blue', 'green', 'sand']

export const defaultOffers = [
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
    ends: '2027-01-31',
    active: true,
    inBar: true,
  },
  {
    id: 'recovery-bundle',
    title: 'Recovery bundle after surgery',
    text: 'Nursing, physiotherapy and a doctor review combined into one 2 or 4 week plan, at a bundled rate.',
    highlight: '15%',
    highlightNote: 'off the bundle',
    service: 'Post-hospital care',
    image: 'discharge-wheelchair',
    theme: 'blue',
    starts: '2026-12-01',
    ends: '2027-02-28',
    active: true,
    inBar: false,
  },
  {
    id: 'long-term-saving',
    title: 'Elder care for three months or more',
    text: 'A lower monthly rate when you book shift or live-in elder care for three months or longer.',
    highlight: '3+ months',
    highlightNote: 'lower monthly rate',
    service: 'Elder care',
    image: 'elder-man',
    theme: 'sand',
    starts: '2026-12-01',
    ends: '2027-03-31',
    active: true,
    inBar: false,
  },
  {
    id: 'newborn-nights',
    title: 'Night support for new mothers',
    text: 'A trained newborn care nurse overnight, so the family can rest in the first weeks home.',
    highlight: '7 nights',
    highlightNote: 'starter package',
    service: 'Mother and newborn care',
    image: 'mother-newborn',
    theme: 'green',
    starts: '2026-12-01',
    ends: '2027-01-31',
    active: true,
    inBar: false,
  },
]
