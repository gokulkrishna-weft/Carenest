import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Check, ChevronRight, ClipboardCheck, PhoneCall, ReceiptText } from 'lucide-react'
import { site, waLink } from '../data/site'
import { getService, services } from '../data/services'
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
        title="Home healthcare services in Dubai"
        description="Home nursing, elder care, doctor home visits, physiotherapy, post-hospital care, palliative care, lab tests and newborn care from Carenest in Dubai."
      />
      <ServiceCatalogue />
      <PackageAd />
    </>
  )
}

const NEXT = [
  { title: 'A coordinator calls you', text: `Usually ${site.callbackPromise}, to understand what is needed.` },
  { title: 'Free nurse assessment', text: 'At home, before any care starts.' },
  { title: 'A written quote', text: 'You decide before anything is booked.' },
]

export function ServiceDetail() {
  const { slug } = useParams()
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
  const ask = `Hello Carenest, I would like to ask about ${service.name.toLowerCase()}.`

  return (
    <>
      <Seo title={`${service.name} in Dubai`} description={`${service.short} ${service.lead}`} />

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
            <p className="rq-lead">{service.lead}</p>
            <ul className="rq-facts" aria-label="Before care starts">
              <li>
                <BadgeCheck size={18} aria-hidden="true" />
                DHA-licensed clinicians
              </li>
              <li>
                <ClipboardCheck size={18} aria-hidden="true" />
                Free nurse assessment first
              </li>
              <li>
                <ReceiptText size={18} aria-hidden="true" />
                Written quote before care starts
              </li>
            </ul>
          </header>

          <div className="rq-form" id="enquire">
            <EnquiryForm
              defaultService={service.name}
              heading={`Request ${service.name.toLowerCase()}`}
              options={service.options}
              schedule
              offer={offer}
            />
          </div>

          <aside className="rq-side" aria-label={`About ${service.name.toLowerCase()}`}>
            <div className="rq-side-block">
              <h2>What happens next</h2>
              <ol className="rq-next">
                {NEXT.map((n, i) => (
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
              <h2>Included in {service.name.toLowerCase()}</h2>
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

      <section className="section rq-info-section">
        <div className="wrap rq-info">
          <div className="rq-about" data-reveal="left">
            <h2>About {service.name.toLowerCase()}</h2>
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
            <h2>Families often add</h2>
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
