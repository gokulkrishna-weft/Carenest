import { Link } from 'react-router-dom'
import { ArrowUpRight, ChevronRight } from 'lucide-react'
import { photo, site } from '../data/site'
import { services } from '../data/services'
import '../styles/services.css'

/* The services page: a short heading, then every service as one even grid
   of identical cards. Photograph, name, one line, one link. */

/* For each service: a one-line description condensed from its own summary,
   and where the subject sits in the photograph so the square crop keeps them. */
const CARD = {
  'home-nursing': {
    line: 'Injections, wound care, IV therapy and daily clinical care.',
    focus: '50% 20%',
  },
  'elder-care': {
    line: 'Help with bathing, meals, mobility and company.',
    focus: '50% 34%',
  },
  'doctor-home-visits': {
    line: 'Consultations, reviews and prescriptions at your door.',
    focus: '46% 50%',
  },
  'physiotherapy-at-home': {
    line: 'For stroke, joint replacement, pain and mobility.',
    focus: '70% 50%',
  },
  'post-hospital-care': {
    line: 'Nursing, physiotherapy and doctor reviews after discharge.',
    focus: '26% 50%',
  },
  'palliative-care': {
    line: 'Comfort-focused nursing and support in serious illness.',
    focus: '50% 18%',
  },
  'lab-tests-at-home': {
    line: 'Samples collected at home, reports sent to your phone.',
    focus: '52% 50%',
  },
  'mother-and-newborn-care': {
    line: 'Postnatal care for the first weeks with your baby.',
    focus: '50% 46%',
  },
}

/* One service as a card: photograph, name, one line, one link. Also used for
   "Families often add" at the foot of each service page. */
export function ServiceCard({ service: s, eager = false }) {
  const card = CARD[s.slug] ?? {}
  return (
    <article className="sv-card" data-reveal>
      <div className="sv-photo">
        <img
          src={photo(s.photo, 900, 900)}
          alt={s.alt}
          loading={eager ? 'eager' : 'lazy'}
          style={card.focus ? { objectPosition: card.focus } : undefined}
        />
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

const COUNT = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve']

export default function ServiceCatalogue() {
  const count = COUNT[services.length] ?? services.length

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
            <p>
              {count} kinds of care at home, from one team in {site.city}.
            </p>
          </div>
        </header>

        <div className="sv-grid">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} eager={i < 3} />
          ))}
        </div>
      </div>
    </section>
  )
}
