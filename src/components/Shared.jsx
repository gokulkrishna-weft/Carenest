import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ChevronRight, Phone, Plus } from 'lucide-react'
import { site, waLink } from '../data/site'
import { WhatsAppIcon } from './Icon'

// React 19 hoists <title> and <meta> into the document head.
export function Seo({ title, description }) {
  return (
    <>
      <title>{`${title} | Carenest Home Healthcare`}</title>
      {description && <meta name="description" content={description} />}
    </>
  )
}

export function PageHero({ crumbs = [], title, lede, children }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <ChevronRight size={14} aria-hidden="true" />
              {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
        {children}
      </div>
    </section>
  )
}

export function CheckList({ items }) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item}>
          <Check size={22} strokeWidth={2.25} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function Faq({ items }) {
  const [open, setOpen] = useState(0)
  const id = useId()
  return (
    <div className="faq">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q} className={`faq-item${isOpen ? ' is-open' : ''}`}>
            <h3 style={{ font: 'inherit' }}>
              <button
                className="faq-q"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                {item.q}
                <span className="faq-icon">
                  <Plus size={18} aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div className="faq-a" id={`${id}-${i}`} role="region" aria-hidden={!isOpen}>
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// The two-tone arc from the logo's hands, used as a quiet brand motif.
export function NestArc({ className, violet = '#6534c2', blue = '#2863d8', width = 12 }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <path d="M8 100a92 92 0 0 0 88 91.9" stroke={violet} strokeWidth={width} strokeLinecap="round" />
      <path d="M192 100a92 92 0 0 1-88 91.9" stroke={blue} strokeWidth={width} strokeLinecap="round" />
    </svg>
  )
}

export function CtaBand({
  title = 'Tell us what your family needs',
  body = `Send a short enquiry and a care coordinator will call you back, usually ${site.callbackPromise}. You get a reference number on WhatsApp straight away.`,
}) {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="cta-band">
          <NestArc className="cta-band-arc" violet="#7a4fd6" blue="#3f7bf0" width={10} />
          <div className="cta-band-copy">
            <h2>{title}</h2>
            <p>{body}</p>
          </div>
          <div className="btn-row">
            <Link className="btn btn-light" to="/contact">
              Request a callback
            </Link>
            <a className="btn btn-wa" href={waLink()} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={20} />
              Chat on WhatsApp
            </a>
            <a className="btn btn-outline-light" href={site.phoneHref}>
              <Phone size={18} aria-hidden="true" />
              {site.phone}
            </a>
          </div>
          <p className="cta-band-meta">{site.hours}. The first nurse assessment is free.</p>
        </div>
      </div>
    </section>
  )
}
