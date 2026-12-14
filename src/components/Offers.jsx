import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { daysLeft, fmtDay, useLiveOffers } from '../lib/offers'
import { useEnquiry } from '../lib/enquiry'

const left = (o) => {
  const d = daysLeft(o)
  if (d == null) return ''
  if (d <= 1) return 'Last day'
  if (d <= 14) return `${d} days left`
  return `Until ${fmtDay(o.ends)}`
}

const isLong = (o) => (o.highlight || '').length > 5

/* The white strip at the foot of the home hero, used as the ad spot. It shows
   one offer at a time: arrows go back and forward, and it moves on by itself
   every few seconds unless the visitor is hovering, using it, or has asked
   for reduced motion. */
export function HeroOffer({ offers }) {
  const { open } = useEnquiry()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [firstDone, setFirstDone] = useState(false)
  const count = offers.length
  const index = count ? i % count : 0
  const offer = offers[index]

  useEffect(() => {
    if (count < 2 || paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // The first offer also waits out the opening animation of the page.
    const wait = firstDone ? 6500 : 9500
    const t = setTimeout(() => {
      setFirstDone(true)
      setI((n) => (n + 1) % count)
    }, wait)
    return () => clearTimeout(t)
  }, [index, count, paused, firstDone])

  if (!offer) return null
  const go = (d) => {
    setFirstDone(true)
    setI((n) => (n + d + count) % count)
  }

  return (
    <div
      className={`need need-offer is-${offer.theme || 'violet'}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Current offers"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="need-slide" key={offer.id} aria-live={paused ? 'polite' : 'off'}>
        <p className={`need-figure${isLong(offer) ? ' is-long' : ''}`}>
          <b>{offer.highlight || 'Offer'}</b>
          {offer.highlightNote && <span>{offer.highlightNote}</span>}
        </p>
        <div className="need-offer-copy">
          <h2>{offer.title}</h2>
          <p>{offer.text}</p>
          <p className="need-offer-meta">
            {offer.service && <span>{offer.service}</span>}
            {offer.ends && <span>{left(offer)}</span>}
          </p>
        </div>
        <div className="need-offer-act">
          <button className="need-cta" type="button" onClick={() => open({ offer })}>
            Ask about this offer
          </button>
        </div>
      </div>
      {count > 1 && (
        <>
          <button type="button" className="need-arrow is-prev" onClick={() => go(-1)} aria-label="Previous offer">
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button type="button" className="need-arrow is-next" onClick={() => go(1)} aria-label="Next offer">
            <ChevronRight size={22} aria-hidden="true" />
          </button>
          {/* the dots share a line with the link, under the button, so they add no height */}
          <div className="need-foot">
            <div className="need-dots">
              {offers.map((o, n) => (
                <button
                  key={o.id}
                  type="button"
                  className={n === index ? 'is-on' : ''}
                  aria-label={`Offer ${n + 1} of ${count}: ${o.title}`}
                  aria-current={n === index ? 'true' : undefined}
                  onClick={() => {
                    setFirstDone(true)
                    setI(n)
                  }}
                >
                  {n === index && (
                    <i
                      className={`need-timer${paused ? ' is-paused' : ''}${firstDone ? '' : ' is-first'}`}
                      key={`t${index}`}
                    />
                  )}
                </button>
              ))}
            </div>
            <a className="need-all" href="#offers">
              See all {count} offers
            </a>
          </div>
        </>
      )}
    </div>
  )
}

/* Home page offers. One offer leads, set large as type: the one marked for the
   top bar, or the first. The others follow as a plain list beside it.
   No photos, no slider, nothing that moves on its own. */
/* "7 nights" reads as a giant 7 with the word set small beside it;
   "Free" and "15%" stay whole */
const splitFigure = (h = '') => {
  const m = h.match(/^([\d+%.,]+)\s+(.+)$/)
  return m ? { num: m[1], unit: m[2] } : { num: h, unit: '' }
}

/* The hero's ring, drawn again as the mark on every offer poster */
function OfferRing() {
  return (
    <svg className="of-ring" viewBox="0 0 100 100" aria-hidden="true">
      <circle className="of-ring-thin" cx="50" cy="50" r="47" />
      <path className="of-ring-main" d="M 9.5 63 A 42 42 0 0 0 90.5 63" />
    </svg>
  )
}

/* Home: every running offer as a compact card in one row that scrolls
   sideways, so the section stays the same height however many offers the
   team adds. Arrows show only when there is more to see. */
export function OfferShowcase() {
  const offers = useLiveOffers()
  const { open } = useEnquiry()
  const railRef = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: true })

  useEffect(() => {
    const el = railRef.current
    if (!el) return undefined
    // "end" means the last card is fully in view, so the empty margin after
    // it never counts as more to see
    const check = () => {
      const last = el.lastElementChild
      const end = !last || last.getBoundingClientRect().right <= el.getBoundingClientRect().right + 2
      setEdge({ start: el.scrollLeft <= 4, end })
    }
    check()
    el.addEventListener('scroll', check, { passive: true })
    const ro = new ResizeObserver(check)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', check)
      ro.disconnect()
    }
  }, [offers.length])

  if (!offers.length) return null
  const lead = offers.find((o) => o.inBar) || offers[0]
  const row = [lead, ...offers.filter((o) => o !== lead)]

  const move = (dir) => {
    const el = railRef.current
    const card = el?.querySelector('li')
    if (!el || !card) return
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0')
    const by = Math.max(step, Math.floor(el.clientWidth / step - 0.5) * step)
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * by, behavior: still ? 'auto' : 'smooth' })
  }
  const scrolls = !(edge.start && edge.end)

  return (
    <section className="of-section" id="offers" aria-labelledby="of-title">
      <div className="wrap of-head" data-reveal>
        <div className="of-head-copy">
          <h2 id="of-title">Help with the cost of care</h2>
          <p>
            Care is often needed for weeks, not days. These are the ways we are keeping it affordable right now. Each
            one is confirmed on your call, after the free nurse visit.
          </p>
        </div>
        {scrolls && (
          <div className="of-nav">
            <button type="button" aria-label="Previous offers" disabled={edge.start} onClick={() => move(-1)}>
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" aria-label="More offers" disabled={edge.end} onClick={() => move(1)}>
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      <ul className="of-rail" ref={railRef} data-reveal-stagger aria-label={`${row.length} offers`}>
        {row.map((o) => {
          const { num, unit } = splitFigure(o.highlight || 'Offer')
          return (
            <li key={o.id} className={`of-card is-${o.theme || 'violet'}`}>
              <OfferRing />
              {o.ends && <p className="of-left">{left(o)}</p>}
              <p className="of-big">
                <b>
                  {num}
                  {unit && <em> {unit}</em>}
                </b>
                {o.highlightNote && <span>{o.highlightNote}</span>}
              </p>
              <div className="of-card-copy">
                {o.service && <p className="of-service">{o.service}</p>}
                <h3>{o.title}</h3>
                {o.text && <p className="of-text">{o.text}</p>}
              </div>
              <button className="of-cta" type="button" onClick={() => open({ offer: o })}>
                Ask about this offer
                <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </li>
          )
        })}
      </ul>
      <p className="wrap of-note">
        Prices and terms are given to you in writing before any care starts.{' '}
        <Link to="/care-plans">See care plans and prices</Link>
      </p>
    </section>
  )
}
