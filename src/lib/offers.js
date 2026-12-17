// Offers (ads) the team can run on the website.
// Front-end stand-in: edits made in the dashboard are saved in localStorage
// and announced to open pages. Swap load/save for CMS calls later.
import { useEffect, useState } from 'react'
import { defaultOffers } from '../data/offers'

// v2: the offer list was replaced after the client's feedback (December 2026)
const KEY = 'carenest.offers.v2'
const EVENT = 'carenest:offers'

export function getOffers() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    /* fall back to the defaults */
  }
  return defaultOffers
}

export function saveOffers(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(EVENT))
  return list
}

export function resetOffers() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(EVENT))
  return defaultOffers
}

const day = (d) => (d ? new Date(`${d}T00:00:00`) : null)

/** live | scheduled | ended | paused */
export function offerState(o, now = new Date()) {
  if (!o.active) return 'paused'
  const s = day(o.starts)
  const e = day(o.ends)
  if (s && now < s) return 'scheduled'
  if (e && now >= new Date(e.getTime() + 24 * 3600 * 1000)) return 'ended'
  return 'live'
}

export const isLive = (o) => offerState(o) === 'live'

/** Days left until an offer ends, counting today. */
export function daysLeft(o, now = new Date()) {
  const e = day(o.ends)
  if (!e) return null
  return Math.max(0, Math.ceil((e.getTime() + 24 * 3600 * 1000 - now.getTime()) / (24 * 3600 * 1000)))
}

export const fmtDay = (d) =>
  d ? new Date(`${d}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }) : ''

/** Live offers, kept in step with changes made in the dashboard (also from another tab). */
export function useLiveOffers() {
  const [list, setList] = useState(() => getOffers().filter(isLive))
  useEffect(() => {
    const sync = () => setList(getOffers().filter(isLive))
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])
  return list
}
