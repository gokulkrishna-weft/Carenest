import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { featuredPackages, formatPrice } from '../data/packages'
import '../styles/package-ad.css'

const EVERY = 3500 // ms each package stays on show

/* A small advertisement for the care packages. It sits in the page (never over
   it) and springs into place when it scrolls into view. A fanned stack of
   package photos shuffles in step with the name and price beside it; it moves
   on by itself, pauses while pointed at or focused, and has a next button. */
export default function PackageAd() {
  const list = featuredPackages
  const count = list.length
  const [now, setNow] = useState(0)
  const [shown, setShown] = useState(false)
  const [held, setHeld] = useState(false)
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
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Move on by itself, unless held or the reader prefers less motion
  useEffect(() => {
    if (!shown || held || count < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setNow((n) => (n + 1) % count), EVERY)
    return () => clearTimeout(t)
  }, [shown, held, now, count])

  if (!count) return null
  const pack = list[now]
  // Where each photo sits in the stack: 0 in front, 1 and 2 fanned behind
  const place = (i) => (i - now + count) % count

  return (
    <section className="pk-pop" aria-label="Care packages">
      <div className="wrap">
        <div
          ref={box}
          className={shown ? 'pk-pop-box is-in' : 'pk-pop-box'}
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          <div className="pk-pop-stack" aria-hidden="true">
            {list.map((p, i) => (
              <img
                key={p.slug}
                src={`/photos/${p.photo}.jpg`}
                alt=""
                loading="lazy"
                data-place={Math.min(place(i), 3)}
                style={{ objectPosition: p.photoAt }}
              />
            ))}
          </div>

          <div className="pk-pop-text" aria-live={held ? 'polite' : 'off'}>
            <span className="pk-pop-count">
              Care packages, {now + 1} of {count}
            </span>
            <span className="pk-pop-roll" key={pack.slug}>
              <b>{pack.name}</b>
              {pack.fit && <span className="pk-pop-fit">{pack.fit}</span>}
              <span className="pk-pop-price">
                From {formatPrice(pack.price)} {pack.price.per}
              </span>
            </span>
          </div>

          <div className="pk-pop-actions">
            <Link className="pk-pop-view" to={`/packages/${pack.slug}`}>
              View<span className="sr-only"> {pack.name}</span>
            </Link>
            {count > 1 && (
              <button
                type="button"
                className="pk-pop-next"
                onClick={() => setNow((n) => (n + 1) % count)}
                aria-label="Next package"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
