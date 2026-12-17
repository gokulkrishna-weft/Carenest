import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Check, ChevronRight, ClipboardCheck, PhoneCall, ReceiptText } from 'lucide-react'
import { site, waLink } from '../data/site'
import { getService, inSentence, movedServices, services } from '../data/services'
import { WhatsAppIcon } from '../components/Icon'
import { Faq, Seo } from '../components/Shared'
import useReveal from '../lib/useReveal'
import { useLiveOffers } from '../lib/offers'
import EnquiryForm from '../components/EnquiryForm'
import ServiceCatalogue, { ServiceCard } from '../components/ServiceCatalogue'
import PackageAd from '../components/PackageAd'
import '../styles/service-page.css'

export function Services() {
  useReveal()
  return (
    <>
      <Seo
        title="Home healthcare services in the UAE"
        description="Home blood sample collection, IV infusions, home nursing, elderly care, wound care, post-operative care, doctor home visits, chronic disease management and medication administration, all over the UAE."
      />
      <ServiceCatalogue />
      <PackageAd />
    </>
  )
}

// What happens after the form is sent. A single appointment (a blood test, an
// infusion, a doctor visit) is booked straight away; ongoing care starts with
// a free nurse assessment.
const NEXT = {
  plan: [
    { title: 'A coordinator calls you', text: `Usually ${site.callbackPromise}, to understand what is needed.` },
    { title: 'Free nurse assessment', text: 'At home, before any care starts.' },
    { title: 'A written quote', text: 'You decide before anything is booked.' },
  ],
  visit: [
    { title: 'A coordinator calls you', text: `Usually ${site.callbackPromise}, to confirm what is needed.` },
    { title: 'A time that suits you', text: 'Your appointment is confirmed on WhatsApp.' },
    { title: 'We come to you', text: 'A licensed professional arrives at your home.' },
  ],
}

const FACT_ICONS = [BadgeCheck, ClipboardCheck, ReceiptText]

export function ServiceDetail() {
  const { slug } = useParams()
  if (movedServices[slug]) return <Navigate to={`/services/${movedServices[slug]}`} replace />
  const service = getService(slug)
  if (!service) return <Navigate to="/services" replace />
  // A fresh page, and a fresh form, for each service
  return <ServicePage key={service.slug} service={service} />
}

/* A service page leads with the request form; the rest of the page supports it. */
function ServicePage({ service }) {
  useReveal()
  const offer = useLiveOffers().find((o) => o.service === service.name) ?? null
  const idx = services.findIndex((s) => s.slug === service.slug)
  const others = [1, 2, 3].map((n) => services[(idx + n) % services.length])
  const name = inSentence(service.name)
  const ask = `Hello Carenest, I would like to ask about ${name}.`

  return (
    <>
      <Seo title={`${service.name} at home in the UAE`} description={`${service.short} ${service.lead}`} />

      <section className="rq">
        <div className="wrap rq-grid">
          <header className="rq-head">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link to="/services">Services</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">{service.name}</span>
            </nav>
            <h1>{service.name}</h1>
            <p className="rq-lead">{service.short}</p>
            <ul className="rq-facts" aria-label="Good to know">
              {service.facts.map((f, i) => {
                const FactIcon = FACT_ICONS[i % FACT_ICONS.length]
                return (
                  <li key={f}>
                    <FactIcon size={18} aria-hidden="true" />
                    {f}
                  </li>
                )
              })}
            </ul>
          </header>

          <div className="rq-form" id="enquire">
            <EnquiryForm
              defaultService={service.name}
              heading={`Request ${name}`}
              options={service.options}
              schedule
              offer={offer}
            />
          </div>

          <aside className="rq-side" aria-label={`About ${name}`}>
            <div className="rq-side-block">
              <h2>What happens next</h2>
              <ol className="rq-next">
                {(NEXT[service.booking] ?? NEXT.plan).map((n, i) => (
                  <li key={n.title}>
                    <span aria-hidden="true">{i + 1}</span>
                    <div>
                      <b>{n.title}</b>
                      {n.text}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rq-side-block">
              <h2>Included in {name}</h2>
              <ul className="rq-incl">
                {service.includes.map((item) => (
                  <li key={item}>
                    <Check size={17} strokeWidth={2.5} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rq-side-block rq-talk">
              <h2>Prefer to talk?</h2>
              <a className="rq-phone" href={site.phoneHref}>
                <PhoneCall size={22} aria-hidden="true" />
                {site.phone}
              </a>
              <a className="rq-wa" href={waLink(ask)} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={18} />
                Message us on WhatsApp
              </a>
              <p>{site.hours}.</p>
            </div>
          </aside>
        </div>
      </section>

      {/* How the service works at home, step by step */}
      <section className="rq-how" aria-labelledby="rq-how-title">
        <div className="wrap">
          <h2 id="rq-how-title" data-reveal>
            How it works, step by step
          </h2>
          <ol className="rq-how-steps" data-reveal-stagger>
            {service.steps.map((st, i) => (
              <li key={st.title}>
                <span className="rq-how-n" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section rq-info-section">
        <div className="wrap rq-info">
          <div className="rq-about" data-reveal="left">
            <h2>About {name}</h2>
            <p>{service.summary}</p>
            <h3>Who it helps</h3>
            <ul className="rq-who">
              {service.whoFor.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
          <div className="rq-faq" data-reveal="right">
            <h2>Common questions</h2>
            <Faq items={service.faqs} />
          </div>
        </div>
      </section>

      <section className="rq-more">
        <div className="wrap">
          <div className="rq-more-head">
            <h2>Other services</h2>
            <Link className="rq-all" to="/services">
              All services
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="sv-grid rq-more-grid">
            {others.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
