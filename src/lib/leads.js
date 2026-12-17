// Front-end stand-in for the lead list described in the proposal.
// Enquiries are kept in localStorage so the form, confirmation and admin
// dashboard work end to end. Swap these functions for API calls later.

// carenest.leads.v4: sample enquiries use the client's service names (December 2026)
const KEY = 'carenest.leads.v4'

export const STATUSES = ['New', 'In progress', 'Resolved']

const seed = () => {
  const ago = (h) => new Date(Date.now() - h * 3600 * 1000).toISOString()
  return [
    {
      ref: 'CN-1211-4821',
      name: 'Priya Nair',
      phone: '+971 50 123 4567',
      service: 'Elderly care',
      area: 'Mirdif',
      source: 'WhatsApp',
      status: 'New',
      createdAt: ago(0.4),
      address: 'Villa 14, Street 23, Mirdif',
      lat: 25.2203,
      lng: 55.4206,
      note: 'For her mother, 78. Wants a day caregiver.',
    },
    {
      ref: 'CN-1211-4790',
      name: 'Omar Haddad',
      phone: '+971 55 234 5678',
      service: 'Post-operative care',
      area: 'Dubai Marina',
      source: 'Website',
      status: 'New',
      createdAt: ago(2),
      address: 'Marina Gate 2, Dubai Marina',
      lat: 25.087,
      lng: 55.1477,
      note: 'Father discharged Friday after knee replacement.',
    },
    {
      ref: 'CN-1210-4712',
      name: 'Fatima Al Hashimi',
      phone: '+971 52 345 6789',
      service: 'Home nursing care',
      area: 'Al Barsha',
      source: 'Website',
      status: 'In progress',
      createdAt: ago(20),
      note: 'Daily dressing, twice a day.',
    },
    {
      ref: 'CN-1210-4688',
      name: 'Khalid Al Mansoori',
      phone: '+971 56 456 7890',
      service: 'IV infusion services',
      area: 'Al Majaz, Sharjah',
      source: 'WhatsApp',
      status: 'In progress',
      createdAt: ago(27),
      address: 'Saheel 2, Arabian Ranches',
      lat: 25.0566,
      lng: 55.2672,
      note: 'Stroke rehab, assessment booked.',
    },
    {
      ref: 'CN-1209-4633',
      name: 'Ayesha Khan',
      phone: '+971 50 567 8901',
      service: 'Home blood sample collection',
      area: 'Khalifa City, Abu Dhabi',
      source: 'WhatsApp',
      status: 'Resolved',
      createdAt: ago(50),
      note: 'Fasting sugar and lipid profile.',
    },
    {
      ref: 'CN-1209-4601',
      name: 'Joseph Mathew',
      phone: '+971 54 678 9012',
      service: 'Doctor home visits',
      area: 'Jumeirah',
      source: 'Website',
      status: 'Resolved',
      createdAt: ago(58),
      note: 'Fever review for elderly mother.',
    },
    {
      ref: 'CN-1208-4577',
      name: 'Layla Saeed',
      phone: '+971 58 789 0123',
      service: 'Wound care and dressing',
      area: 'Downtown Dubai',
      source: 'Website',
      status: 'Resolved',
      createdAt: ago(80),
      note: 'Due in January. Night care.',
    },
  ]
}

export function getLeads() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    /* fall through to seed */
  }
  const initial = seed()
  saveLeads(initial)
  return initial
}

function saveLeads(leads) {
  try {
    localStorage.setItem(KEY, JSON.stringify(leads))
  } catch {
    /* storage unavailable: keep working in memory */
  }
}

export function makeRef(date = new Date()) {
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const dd = String(date.getDate()).padStart(2, '0')
  const n = String(Math.floor(1000 + Math.random() * 9000))
  return `CN-${mm}${dd}-${n}`
}

export function addLead(data) {
  const lead = {
    ref: makeRef(),
    status: 'New',
    source: 'Website',
    createdAt: new Date().toISOString(),
    ...data,
  }
  saveLeads([lead, ...getLeads()])
  return lead
}

export function updateLead(ref, patch) {
  const leads = getLeads().map((l) => (l.ref === ref ? { ...l, ...patch } : l))
  saveLeads(leads)
  return leads
}

export function resetLeads() {
  const initial = seed()
  saveLeads(initial)
  return initial
}

export function toCsv(leads) {
  const cols = [
    'ref',
    'createdAt',
    'name',
    'phone',
    'service',
    'area',
    'address',
    'lat',
    'lng',
    'source',
    'status',
    'note',
  ]
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
  return [cols.join(','), ...leads.map((l) => cols.map((c) => esc(l[c])).join(','))].join('\n')
}

// UAE mobile numbers: 05X XXX XXXX, also accepted as +971 5X / 00971 5X.
export function normalisePhone(input) {
  const digits = String(input)
    .replace(/\D/g, '')
    .replace(/^(00971|971|0)(?=5\d{8}$)/, '')
  if (!/^5[024568]\d{7}$/.test(digits)) return null
  return `+971 ${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5)}`
}
