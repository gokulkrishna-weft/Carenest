import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BadgeCheck, ChevronRight, ClipboardCheck, Clock, Phone, Quote } from 'lucide-react'
import { photo, site, waLink } from '../data/site'
import { services } from '../data/services'
import { commitments, faqs, plans, steps, testimonials } from '../data/content'
import Icon, { WhatsAppIcon } from '../components/Icon'
import { CtaBand, Faq } from '../components/Shared'
import useReveal from '../lib/useReveal'

const HEADLINE = 'Skilled healthcare that comes home to your family.'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-stage">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="hero-live hero-rise" style={{ '--d': '0.05s' }}>
              <span className="hero-dot" aria-hidden="true" />
              Care team on call now in {site.city}
            </p>
            {/* Each word rises from behind a mask; the label keeps the heading readable as one sentence */}
            <h1 aria-label={HEADLINE}>
              {HEADLINE.split(' ').map((word, i) => (
                <span key={i} aria-hidden="true">
                  <span className="hero-word">
                    <span style={{ '--i': i }}>{word}</span>
                  </span>{' '}
                </span>
              ))}
            </h1>
            <p className="hero-lede hero-rise" style={{ '--d': '0.8s' }}>
              Registered nurses, visiting doctors, physiotherapists and trained caregivers, at your door. Tell us
              what you need and a care coordinator calls you back, usually {site.callbackPromise}.
            </p>
            <div className="btn-row hero-rise" style={{ '--d': '0.95s' }}>
              <Link className="btn btn-light" to="/contact">
                Request a callback
              </Link>
              <a className="btn btn-wa" href={waLink()} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={20} />
                Chat on WhatsApp
              </a>
            </div>
            <a className="hero-call hero-rise" style={{ '--d': '1.05s' }} href={site.phoneHref}>
              <Phone size={18} aria-hidden="true" />
              <span>
                Or call <b>{site.phone}</b>
              </span>
            </a>
            <ul className="hero-assure hero-rise" style={{ '--d': '1.2s' }}>
              <li>
                <BadgeCheck size={22} aria-hidden="true" />
                Registered, verified nurses
              </li>
              <li>
                <ClipboardCheck size={22} aria-hidden="true" />
                Free home assessment
              </li>
              <li>
                <Clock size={22} aria-hidden="true" />
                Open 24 hours, every day
              </li>
            </ul>
          </div>

          <div className="hero-visual">
            {/* The Carenest mark, rebuilt around a photograph: roof above, hands beneath */}
            <svg
              className="hero-house"
              viewBox="0 0 560 670"
              role="img"
              aria-label="A Carenest nurse caring for an older woman at home"
            >
              <defs>
                <clipPath id="hero-photo-clip">
                  <circle cx="280" cy="404" r="200" />
                </clipPath>
              </defs>
              <path
                className="hero-plate"
                d="M62 404V272Q62 257 78 245.5L266 110.1Q280 100 294 110.1L482 245.5Q498 257 498 272V404A218 218 0 0 1 62 404Z"
              />
              <g className="hero-house-photo">
                <circle cx="280" cy="404" r="200" fill="#3f1a85" />
                <image
                  href={photo('photo-1576765608535-5f04d1e3f289', 900, 900)}
                  x="80"
                  y="204"
                  width="400"
                  height="400"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#hero-photo-clip)"
                />
                <circle cx="280" cy="404" r="200" fill="none" stroke="#fff" strokeWidth="5" />
              </g>
              <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path className="hero-draw hero-roof" pathLength="1" d="M10 238.4L280 44L550 238.4" stroke="#fff" strokeWidth="18" />
                <path className="hero-draw hero-roof" pathLength="1" d="M412 139V84H448V165" stroke="#fff" strokeWidth="18" />
                <path className="hero-draw hero-hand" pathLength="1" d="M30 404A250 250 0 0 0 266 653.6" stroke="#9b7bf0" strokeWidth="16" />
                <path className="hero-draw hero-hand" pathLength="1" d="M530 404A250 250 0 0 1 294 653.6" stroke="#4d8bff" strokeWidth="16" />
              </g>
            </svg>

            <div className="hero-toast" role="img" aria-label="Example of the WhatsApp confirmation you receive, with a reference number">
              <span className="hero-toast-icon">
                <WhatsAppIcon size={22} />
              </span>
              <div>
                <p className="hero-toast-top">
                  <b>Carenest</b>
                  <span>now</span>
                </p>
                <p>
                  Enquiry received. Reference <b>CN-1211-4821</b>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="need">
          <h2 className="need-title">What do you need help with?</h2>
          <ul className="need-list">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`}>
                  <Icon name={s.icon} size={20} />
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function ServiceIndex() {
  const [active, setActive] = useState(0)
  const current = services[active]
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head section-head-split" data-reveal-stagger>
          <h2>Hospital-standard care, in the comfort of home</h2>
          <p className="muted">
            Eight services, one team. Use one on its own or let us combine them into a single plan with one
            coordinator.
          </p>
        </div>
        <div className="svc-index">
          <ul className="svc-list" data-reveal-stagger="left">
            {services.map((s, i) => (
              <li key={s.slug}>
                <Link
                  to={`/services/${s.slug}`}
                  className={i === active ? 'is-active' : ''}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <span className="svc-icon">
                    <Icon name={s.icon} size={22} />
                  </span>
                  <span className="svc-text">
                    <span className="svc-name">{s.name}</span>
                    <span className="svc-short">{s.short}</span>
                  </span>
                  <ChevronRight className="svc-chev" size={20} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="svc-preview" aria-hidden="true" data-reveal="right">
            <div className="cradle svc-preview-photo">
              {services.map((s, i) => (
                <img
                  key={s.slug}
                  src={photo(s.photo, 800, 1000)}
                  alt=""
                  loading="lazy"
                  className={i === active ? 'is-active' : ''}
                />
              ))}
            </div>
            <p className="svc-preview-lead">{current.lead}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Steps() {
  return (
    <section className="section section-tint">
      <div className="wrap">
        <div className="section-head section-head-split" data-reveal-stagger>
          <h2>From your first message to care at home</h2>
          <p className="muted">
            Most families have a nurse or caregiver in place within a day of contacting us. Here is what happens,
            in order.
          </p>
        </div>
        <ol className="steps" data-reveal-stagger>
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="steps-num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p className="muted">{s.body}</p>
              <span className="chip chip-blue">{s.time}</span>
            </li>
          ))}
        </ol>
        <p style={{ marginTop: '2.5rem' }} data-reveal>
          <Link className="text-link" to="/how-it-works">
            See the full care journey
          </Link>
        </p>
      </div>
    </section>
  )
}

function Trust() {
  return (
    <section className="section">
      <div className="wrap trust">
        <div className="trust-photo" data-reveal="left">
          <div className="cradle">
            <img
              src={photo('photo-1584515933487-779824d29309', 800, 960)}
              alt="A caregiver holding the hand of the person they care for"
              loading="lazy"
            />
          </div>
        </div>
        <div className="trust-copy">
          <h2 data-reveal>You are letting someone into your home. We take that seriously.</h2>
          <ul className="commit" data-reveal-stagger>
            {commitments.map((c) => (
              <li key={c.title}>
                <span className="commit-icon">
                  <Icon name={c.icon} size={24} />
                </span>
                <div>
                  <h3>{c.title}</h3>
                  <p className="muted">{c.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link className="text-link" to="/about" data-reveal>
            More about how we work
          </Link>
        </div>
      </div>
    </section>
  )
}

function Voices() {
  const [i, setI] = useState(0)
  const t = testimonials[i]
  return (
    <section className="section section-deep voices">
      <div className="wrap voices-grid">
        <div data-reveal="left">
          <Quote className="voices-mark" size={44} aria-hidden="true" />
          <h2 className="sr-only">What families say</h2>
          <figure key={i} className="voices-quote">
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              <b>{t.name}</b>
              <span>
                {t.service}, {t.place}
              </span>
            </figcaption>
          </figure>
        </div>
        <div className="voices-pick" data-reveal-stagger="right" role="tablist" aria-label="Choose a family story">
          {testimonials.map((item, n) => (
            <button
              key={item.name}
              role="tab"
              aria-selected={n === i}
              className={n === i ? 'is-active' : ''}
              onClick={() => setI(n)}
            >
              <b>{item.service}</b>
              <span>{item.place}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function PlansTeaser() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head section-head-split" data-reveal-stagger>
          <h2>Care by the visit, by the shift or around the clock</h2>
          <p className="muted">
            Every plan starts with a free nurse assessment and a written quote. You can change or stop a plan with
            a day’s notice.
          </p>
        </div>
        <div className="plan-row" data-reveal-stagger="zoom">
          {plans.map((p) => (
            <Link key={p.slug} to="/care-plans" className={`plan-mini${p.featured ? ' is-featured' : ''}`}>
              <span className="plan-hours">{p.hours}</span>
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <span className="plan-mini-link">
                What is included <ChevronRight size={18} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  useReveal()
  return (
    <>
      <title>Carenest Home Healthcare | Nursing, doctors and elder care at home in Dubai</title>
      <Hero />
      <ServiceIndex />
      <Steps />
      <Trust />
      <Voices />
      <PlansTeaser />
      <section className="section section-tint">
        <div className="wrap faq-split">
          <div className="section-head" style={{ marginBottom: 0 }} data-reveal-stagger>
            <h2>Questions families ask us first</h2>
            <p className="muted">
              Something else on your mind? Message us on WhatsApp and a person will answer.
            </p>
            <div>
              <a className="btn btn-wa" href={waLink()} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={20} />
                Ask on WhatsApp
              </a>
            </div>
          </div>
          <div data-reveal="right">
            <Faq items={faqs} />
          </div>
        </div>
      </section>
      <div style={{ height: 'var(--section)' }} />
      <div data-reveal="zoom">
        <CtaBand />
      </div>
    </>
  )
}
