import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { daysLeft, fmtDay } from '../lib/offers'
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
          </div>
        </>
      )}
    </div>
  )
}
