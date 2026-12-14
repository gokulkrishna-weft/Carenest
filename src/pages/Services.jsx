import { Link, Navigate, useParams } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarCheck,
  CalendarDays,
  Check,
  ChevronRight,
  ClipboardCheck,
  Clock,
  House,
  Moon,
  Phone,
  PhoneCall,
  ReceiptText,
  Sun,
  UserRound,
} from 'lucide-react'
import { photo, site, waLink } from '../data/site'
import { categories, getService, services } from '../data/services'
import Icon, { WhatsAppIcon } from '../components/Icon'
import { Faq, Seo } from '../components/Shared'
import useReveal from '../lib/useReveal'
import EnquiryForm from '../components/EnquiryForm'

/* Every service is a full-photo tile, two to a row. */
function Tile({ slug }) {
  const s = getService(slug)
  return (
    <li className="bento-tile is-photo">
      <img className="bento-bg" src={photo(s.photo, 1100, 760)} alt="" loading="lazy" />
      <div className="bento-copy">
        <span className="bento-icon">
          <Icon name={s.icon} size={22} />
        </span>
        <h2>
          <Link to={`/services/${s.slug}`}>{s.name}</Link>
        </h2>
        <p>{s.lead}</p>
        <ul className="bento-chips">
          {s.options.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </div>
      <span className="bento-go" aria-hidden="true">
        <ArrowUpRight size={20} />
      </span>
    </li>
  )
}

/* A sample week: how several services fit into one plan */
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const WEEK = [
  { name: 'Nurse visit', time: '8:00', tone: 'violet', days: [0, 1, 2, 3, 4, 5, 6] },
  { name: 'Physiotherapy', time: '16:00', tone: 'blue', days: [0, 2, 4] },
  { name: 'Lab tests', time: '7:30', tone: 'sky', days: [0] },
  { name: 'Doctor review', time: '11:00', tone: 'green', days: [4] },
]

function OnePlan() {
  return (
    <section className="section wk-section">
      <div className="wrap wk">
        <div className="wk-copy">
          <h2>Need more than one service? We make it one plan.</h2>
          <p className="lede">
            After a hospital stay a family might need a nurse every morning, physiotherapy three times a week and
            a doctor on Friday. You should not have to juggle three providers to arrange that.
          </p>
          <ul className="wk-points">
            <li>
              <CalendarDays size={22} aria-hidden="true" />
              <div>
                <b>One schedule</b>
                <span>Every visit planned around your family’s week</span>
              </div>
            </li>
            <li>
              <ReceiptText size={22} aria-hidden="true" />
              <div>
                <b>One invoice</b>
                <span>Costs agreed in writing before care starts</span>
              </div>
            </li>
            <li>
              <UserRound size={22} aria-hidden="true" />
              <div>
                <b>One coordinator</b>
                <span>The person you call about anything, any day</span>
              </div>
            </li>
          </ul>
        </div>

        <figure className="wk-card">
          <figcaption className="wk-head">
            <div>
              <b>Example week after a hip operation</b>
              <span>Four services, one plan</span>
            </div>
            <span className="wk-pill">Care plan</span>
          </figcaption>
          <table className="wk-grid">
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Service</span>
                </th>
                {DAYS.map((d) => (
                  <th key={d} scope="col">
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {WEEK.map((row) => (
                <tr key={row.name} className={`is-${row.tone}`}>
                  <th scope="row">{row.name}</th>
                  {DAYS.map((d, i) => (
                    <td key={d}>
                      {row.days.includes(i) ? (
                        <span className="wk-slot">
                          <span className="wk-time">{row.time}</span>
                          <span className="sr-only">visit</span>
                        </span>
                      ) : null}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="wk-foot">
            <WhatsAppIcon size={18} />
            A short update on WhatsApp after every visit
          </p>
        </figure>
      </div>
    </section>
  )
}

/* Closing: a person to talk to, not another banner */
function TalkToUs() {
  return (
    <section className="section talk-section">
      <div className="wrap">
        <div className="talk">
          <div className="talk-photo">
            <img
              src={photo('photo-1559839734-2b71ea197ec2', 640, 760)}
              alt="A Carenest nurse coordinator smiling"
              loading="lazy"
            />
          </div>
          <div className="talk-body">
            <h2>Not sure which service fits?</h2>
            <p className="lede">
              Describe the situation in a sentence or two. A nurse coordinator will call, ask a few questions and
              suggest the right mix of care. There is no obligation.
            </p>
            <ul className="talk-ways">
              <li>
                <a className="talk-way is-wa" href={waLink()} target="_blank" rel="noreferrer">
                  <span className="talk-ico">
                    <WhatsAppIcon size={22} />
                  </span>
                  <span>
                    <b>Message us on WhatsApp</b>
                    <small>Answers at any hour</small>
                  </span>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a className="talk-way" href={site.phoneHref}>
                  <span className="talk-ico">
                    <Phone size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <b>Call {site.phone}</b>
                    <small>{site.hours}</small>
                  </span>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link className="talk-way" to="/contact">
                  <span className="talk-ico">
                    <PhoneCall size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <b>Request a callback</b>
                    <small>Usually {site.callbackPromise}</small>
                  </span>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Services() {
  return (
    <>
      <Seo
        title="Home healthcare services in Dubai"
        description="Home nursing, elder care, doctor home visits, physiotherapy, post-hospital care, palliative care, lab tests and newborn care from Carenest in Dubai."
      />

      <section className="section bento-section">
        <div className="wrap">
          <header className="sv-top">
            <div>
              <nav className="crumbs" aria-label="Breadcrumb">
                <Link to="/">Home</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <span aria-current="page">Services</span>
              </nav>
              <h1>Our services</h1>
              <p className="muted">
                Eight kinds of care at home, one team in {site.city}. Choose a service to see what it includes.
              </p>
            </div>
            <ul className="sv-top-facts">
              <li>
                <BadgeCheck size={18} aria-hidden="true" />
                Licensed clinicians
              </li>
              <li>
                <ClipboardCheck size={18} aria-hidden="true" />
                Free home assessment
              </li>
              <li>
                <Clock size={18} aria-hidden="true" />
                On call 24 hours
              </li>
            </ul>
          </header>
          <ul className="bento">
            <Tile slug="home-nursing" />
            <Tile slug="elder-care" />
            <Tile slug="doctor-home-visits" />
            <Tile slug="lab-tests-at-home" />
            <Tile slug="post-hospital-care" />
            <Tile slug="physiotherapy-at-home" />
            <Tile slug="palliative-care" />
            <Tile slug="mother-and-newborn-care" />
          </ul>
        </div>
      </section>

      <OnePlan />
      <TalkToUs />
    </>
  )
}

/* How a booking option reads at a glance */
function optionIcon(o) {
  const t = o.toLowerCase()
  if (t.includes('live-in') || t.includes('24')) return House
  if (t.includes('night')) return Moon
  if (t.includes('day')) return Sun
  if (t.includes('shift') || t.includes('hour')) return Clock
  return CalendarCheck
}

const START = [
  { title: 'Send a request', text: 'The form, a call or WhatsApp. It takes about two minutes.' },
  { title: 'A coordinator calls you', text: 'Usually within 30 minutes, to understand what is needed.' },
  { title: 'Free nurse assessment', text: 'At home, before any care starts. You get a written quote.' },
]

export function ServiceDetail() {
  useReveal()
  const { slug } = useParams()
  const service = getService(slug)
  if (!service) return <Navigate to="/services" replace />
  const category = categories.find((c) => c.slug === service.category)
  const idx = services.findIndex((s) => s.slug === slug)
  const others = [1, 2, 3].map((n) => services[(idx + n) % services.length])
  const ask = `Hello Carenest, I would like to ask about ${service.name.toLowerCase()}.`

  return (
    <>
      <Seo title={`${service.name} in Dubai`} description={`${service.short} ${service.lead}`} />

      {/* The tile from the services page, grown into the page */}
      <section className="sd-top">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/services">Services</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{service.name}</span>
          </nav>

          <div className="sd-hero">
            <img className="sd-hero-bg" src={photo(service.photo, 1800, 1000)} alt={service.alt} />
            <div className="sd-hero-copy">
              <div className="sd-hero-tags">
                <span className="sd-hero-icon">
                  <Icon name={service.icon} size={24} />
                </span>
                {category && <span className="sd-tag">{category.label}</span>}
              </div>
              <h1>{service.name}</h1>
              <p>{service.lead}</p>
              <div className="sd-hero-actions">
                <a className="btn btn-light" href="#enquire">
                  Request {service.name.toLowerCase()}
                </a>
                <a className="btn btn-wa" href={waLink(ask)} target="_blank" rel="noreferrer">
                  <WhatsAppIcon size={20} />
                  Ask on WhatsApp
                </a>
              </div>
            </div>
            <ul className="sd-hero-facts" aria-label="Before care starts">
              <li>
                <BadgeCheck size={20} aria-hidden="true" />
                DHA-licensed clinicians
              </li>
              <li>
                <ClipboardCheck size={20} aria-hidden="true" />
                Free nurse assessment first
              </li>
              <li>
                <ReceiptText size={20} aria-hidden="true" />
                Written quote before care starts
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sd-body-section">
        <div className="wrap sd-body">
          <div className="sd-main">
            <p className="sd-summary" data-reveal>
              {service.summary}
            </p>

            <div className="sd-block" data-reveal>
              <h2>What is included</h2>
              <ul className="sd-includes">
                {service.includes.map((item) => (
                  <li key={item}>
                    <span className="sd-tick">
                      <Check size={16} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="sd-block" data-reveal>
              <h2>Who it helps</h2>
              <ul className="sd-who">
                {service.whoFor.map((w) => (
                  <li key={w}>
                    <UserRound size={22} aria-hidden="true" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sd-block" data-reveal>
              <h2>Ways to book</h2>
              <ul className="sd-options">
                {service.options.map((o) => {
                  const OptionIcon = optionIcon(o)
                  return (
                    <li key={o}>
                      <OptionIcon size={24} aria-hidden="true" />
                      <b>{o}</b>
                    </li>
                  )
                })}
              </ul>
              <p className="sd-price">
                The cost depends on the hours and the skill level needed. A nurse assesses at home for free, then
                you get a written quote. <Link to="/care-plans">Compare care plans</Link>
              </p>
            </div>

            <div className="sd-block" data-reveal>
              <h2>How it starts</h2>
              <ol className="sd-start">
                {START.map((step, i) => (
                  <li key={step.title}>
                    <span className="sd-num">{i + 1}</span>
                    <b>{step.title}</b>
                    <span>{step.text}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="sd-block" data-reveal>
              <h2>Common questions</h2>
              <Faq items={service.faqs} />
            </div>
          </div>

          <aside className="sd-side" id="enquire">
            <div className="sd-form">
              <EnquiryForm compact defaultService={service.name} heading={`Request ${service.name.toLowerCase()}`} />
            </div>
            <a className="sd-call" href={site.phoneHref}>
              <span className="sd-call-icon">
                <PhoneCall size={20} aria-hidden="true" />
              </span>
              <span>
                Prefer to talk?
                <b>{site.phone}</b>
              </span>
            </a>
          </aside>
        </div>
      </section>

      <section className="section sd-more-section">
        <div className="wrap">
          <div className="sd-more-head">
            <h2>Families often add</h2>
            <Link className="sd-all" to="/services">
              All services
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <ul className="bento sd-more">
            {others.map((s) => (
              <Tile key={s.slug} slug={s.slug} />
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
