import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ChevronRight } from 'lucide-react'
import { featuredPackages } from '../data/packages'
import '../styles/package-ad.css'

const EVERY = 4500 // ms each package stays on show

/* An advertisement for the care packages, in the same family as the offer
   banners: a coloured strip with the price as the hook, the package beside it,
   a fanned stack of package photos, one button, and a next arrow. It sits in
   the page (never over it), springs in when scrolled to, moves on by itself
   and pauses while pointed at or focused. */
export default function PackageAd() {
  const list = featuredPackages
  const count = list.length
  const [now, setNow] = useState(0)
  const [shown, setShown] = useState(false)
  const [held, setHeld] = useState(false)
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const box = useRef(null)

  // Spring into place the first time it is properly in view
  useEffect(() => {
    const el = box.current
    if (!el || !('IntersectionObserver' in window)) return setShown(true)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Move on by itself, unless held or the reader prefers less motion
  useEffect(() => {
    if (!shown || held || still || count < 2) return
    const t = setTimeout(() => setNow((n) => (n + 1) % count), EVERY)
    return () => clearTimeout(t)
  }, [shown, held, still, now, count])

  if (!count) return null
  const pack = list[now]
  // Where each photo sits in the stack: 0 in front, 1 and 2 fanned behind
  const place = (i) => Math.min((i - now + count) % count, 3)
  const timing = shown && !still && count > 1

  return (
    <section className="pk-pop" aria-label="Care packages">
      <div className="wrap">
        <div
          ref={box}
          className={`pk-pop-box tone-${pack.tone}${shown ? ' is-in' : ''}${held ? ' is-held' : ''}`}
          style={{ '--pk-every': `${EVERY}ms` }}
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          {/* Every package is laid out in the same spot, so the strip is always
              as tall as the tallest one and never jumps as they change */}
          <div className="pk-pop-slides" aria-live={held ? 'polite' : 'off'}>
            {list.map((p, i) => (
              <div key={p.slug} className={i === now ? 'pk-pop-slide is-on' : 'pk-pop-slide'} aria-hidden={i !== now}>
                <p className="pk-pop-figure">
                  <small>From AED</small>
                  <b>{p.price.from.toLocaleString('en-US')}</b>
                  <span>{p.price.per}</span>
                </p>
                <div className="pk-pop-copy">
                  <h2>{p.name}</h2>
                  <p>{p.summary}</p>
                  {p.includes.length > 0 && (
                    <ul>
                      {p.includes.slice(0, 2).map((x) => (
                        <li key={x}>
                          <Check size={15} strokeWidth={2.75} aria-hidden="true" />
                          {x}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="pk-pop-stack" aria-hidden="true">
            {list.map((p, i) => (
              <img
                key={p.slug}
                src={`/photos/${p.photo}.jpg`}
                alt=""
                loading="lazy"
                data-place={place(i)}
                style={{ objectPosition: p.photoAt }}
              />
            ))}
          </div>

          <div className="pk-pop-act">
            <Link className="pk-pop-view" to={`/packages/${pack.slug}`}>
              View package<span className="sr-only">: {pack.name}</span>
            </Link>
            {count > 1 && (
              <div className="pk-pop-dots">
                {list.map((p, i) => (
                  <button
                    key={p.slug}
                    type="button"
                    className={i === now ? 'is-on' : undefined}
                    onClick={() => setNow(i)}
                    aria-label={`Show ${p.name}`}
                    aria-current={i === now ? 'true' : undefined}
                  >
                    {i === now && timing && <span className="pk-pop-timer" key={now} />}
                  </button>
                ))}
              </div>
            )}
            {count > 1 && (
              <button
                type="button"
                className="pk-pop-next"
                onClick={() => setNow((n) => (n + 1) % count)}
                aria-label="Next package"
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
