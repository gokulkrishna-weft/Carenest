import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, ChevronRight } from 'lucide-react'
import { photo, site } from '../data/site'
import { categories, services } from '../data/services'
import Icon from './Icon'
import '../styles/services.css'

/* The services page: a short heading, a filter, then every service as one even
   grid of cards. */

/* For each service: a one-line description condensed from its own summary,
   and where the subject sits in the photograph so the square crop keeps them. */
const CARD = {
  'blood-sample-collection': {
    line: 'Samples collected at home and taken to the laboratory.',
    focus: '50% 40%',
  },
  'iv-infusion': {
    line: 'Prescribed IV treatment, given and monitored by a nurse.',
    focus: '55% 62%',
  },
  'home-nursing': {
    line: 'Short-term, long-term and specialised nursing at home.',
    focus: '50% 20%',
  },
  'elder-care': {
    line: 'Comfort, dignity and daily support for older people.',
    focus: '50% 34%',
  },
  'wound-care': {
    line: 'Wound assessment, dressing changes and ongoing care.',
    focus: '45% 55%',
  },
  'post-operative-care': {
    line: 'Nursing support while you recover from surgery.',
    focus: '26% 50%',
  },
  'doctor-home-visits': {
    line: 'Consultations and assessments by a doctor at home.',
    focus: '46% 50%',
  },
  'chronic-disease-management': {
    line: 'Regular monitoring and support for long-term conditions.',
    focus: '50% 18%',
  },
  'medication-administration': {
    line: 'Medicines given as prescribed, by a qualified nurse.',
    focus: '50% 25%',
  },
}

/* One service as a card: photograph, icon, name, one line, one link. Pointing at
   it shows what is included, over the photograph. Also used for "Families often
   add" at the foot of each service page. */
export function ServiceCard({ service: s, eager = false, reveal = true }) {
  const card = CARD[s.slug] ?? {}
  return (
    <article className="sv-card" data-flip={s.slug} data-reveal={reveal ? '' : undefined}>
      <div className="sv-photo">
        <img
          src={photo(s.photo, 900, 900)}
          alt={s.alt}
          loading={eager ? 'eager' : 'lazy'}
          style={card.focus ? { objectPosition: card.focus } : undefined}
        />
        {/* A preview only: the full list is on the service page */}
        <ul className="sv-peek" aria-hidden="true">
          {s.includes.slice(0, 3).map((item) => (
            <li key={item}>
              <Check size={16} strokeWidth={2.5} />
              {item}
            </li>
          ))}
        </ul>
        <span className="sv-icon">
          <Icon name={s.icon} size={26} />
        </span>
      </div>
      <div className="sv-body">
        <h2>
          <Link to={`/services/${s.slug}`}>{s.name}</Link>
        </h2>
        <p>{card.line ?? s.short}</p>
        <span className="sv-cta" aria-hidden="true">
          Explore service
          <span className="sv-arrow">
            <ArrowUpRight size={18} />
          </span>
        </span>
      </div>
    </article>
  )
}

const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)'

/* When the filter changes, cards that stay glide to their new place and cards
   that join fade in. `remember` records positions just before the change. */
function useGlide(key) {
  const grid = useRef(null)
  const before = useRef(null)

  const remember = () => {
    before.current = new Map(Array.from(grid.current.children, (el) => [el.dataset.flip, el.getBoundingClientRect()]))
  }

  useLayoutEffect(() => {
    const old = before.current
    before.current = null
    if (!old || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    Array.from(grid.current.children).forEach((el) => {
      const was = old.get(el.dataset.flip)
      const now = el.getBoundingClientRect()
      if (was) {
        const x = was.left - now.left
        const y = was.top - now.top
        if (x || y) el.animate([{ translate: `${x}px ${y}px` }, { translate: '0 0' }], { duration: 520, easing: EASE })
      } else {
        el.animate(
          [
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1 },
          ],
          { duration: 420, easing: EASE },
        )
      }
    })
  }, [key])

  return [grid, remember]
}

export default function ServiceCatalogue() {
  const [kind, setKind] = useState('all')
  const [touched, setTouched] = useState(false)
  const [grid, remember] = useGlide(kind)
  const shown = kind === 'all' ? services : services.filter((s) => s.category === kind)

  const choose = (slug, button) => {
    // On a phone the row scrolls: bring the chosen one fully into view
    button.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
    if (slug === kind) return
    remember()
    setTouched(true)
    setKind(slug)
  }

  return (
    <section className="sv">
      <div className="wrap">
        <header className="sv-intro">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">Services</span>
          </nav>
          <div className="sv-intro-row">
            <h1>Our services</h1>
            <p>Blood tests, IV infusions, nursing and doctor visits at home, all over {site.region}.</p>
          </div>
        </header>

        <div className="sv-filter" role="group" aria-label="Show services by type">
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              aria-pressed={kind === c.slug}
              onClick={(e) => choose(c.slug, e.currentTarget)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className={kind === 'all' ? 'sv-grid' : 'sv-grid is-filtered'} ref={grid}>
          {shown.map((s, i) => (
            <ServiceCard key={s.slug} service={s} eager={i < 3} reveal={!touched} />
          ))}
        </div>
      </div>
    </section>
  )
}
