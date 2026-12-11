import { Link, Navigate, useParams } from 'react-router-dom'
import {
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Phone,
  PhoneCall,
  ReceiptText,
  UserRound,
} from 'lucide-react'
import { photo, site, waLink } from '../data/site'
import { getService, services } from '../data/services'
import Icon, { WhatsAppIcon } from '../components/Icon'
import { CheckList, Faq, PageHero, Seo } from '../components/Shared'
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

export function ServiceDetail() {
  const { slug } = useParams()
  const service = getService(slug)
  if (!service) return <Navigate to="/services" replace />
  const others = services.filter((s) => s.slug !== slug).slice(0, 3)

  return (
    <>
      <Seo title={`${service.name} in Dubai`} description={`${service.short} ${service.lead}`} />
      <PageHero
        crumbs={[{ label: 'Services', to: '/services' }, { label: service.name }]}
        title={`${service.name} in ${site.city}`}
        lede={service.lead}
      >
        <div className="btn-row" style={{ marginTop: '0.5rem' }}>
          <a className="btn btn-primary" href="#enquire">
            Request {service.name.toLowerCase()}
          </a>
          <a
            className="btn btn-wa"
            href={waLink(`Hello Carenest, I would like to ask about ${service.name.toLowerCase()}.`)}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon size={20} />
            Ask on WhatsApp
          </a>
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap detail">
          <article className="detail-main">
            <div className="detail-photo">
              <img src={photo(service.photo, 1200, 720)} alt={service.alt} />
            </div>
            <p className="lede" style={{ maxWidth: 'none' }}>
              {service.summary}
            </p>

            <div className="detail-cols">
              <div>
                <h2>What is included</h2>
                <CheckList items={service.includes} />
              </div>
              <div>
                <h2>Who it helps</h2>
                <CheckList items={service.whoFor} />
              </div>
            </div>

            <div className="detail-options">
              <h2>Ways to book</h2>
              <ul>
                {service.options.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
              <p className="muted small">
                Cost depends on hours and the skill level needed. You get a written quote after a free nurse
                assessment. <Link className="text-link" to="/care-plans">Compare care plans</Link>
              </p>
            </div>

            <div>
              <h2 style={{ marginBottom: '1.5rem' }}>Common questions</h2>
              <Faq items={service.faqs} />
            </div>
          </article>

          <aside className="detail-side" id="enquire">
            <EnquiryForm compact defaultService={service.name} heading={`Request ${service.name.toLowerCase()}`} />
            <a className="detail-call" href={site.phoneHref}>
              <Phone size={20} aria-hidden="true" />
              <span>
                Prefer to talk? <b>{site.phone}</b>
              </span>
            </a>
          </aside>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <div className="section-head">
            <h2>Often combined with</h2>
          </div>
          <ul className="svc-list svc-list-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`}>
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
        </div>
      </section>
    </>
  )
}
