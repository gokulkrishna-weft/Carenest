import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight, BadgeCheck, Check, ChevronRight, ClipboardCheck, ReceiptText } from 'lucide-react'
import { photo, site, waLink } from '../data/site'
import { categories, getService, inSentence, movedServices, services } from '../data/services'
import { Faq, Seo } from '../components/Shared'
import useReveal from '../lib/useReveal'
import { useLiveOffers } from '../lib/offers'
import PackageBooking from '../components/PackageBooking'
import ServiceCatalogue, { ServiceCard } from '../components/ServiceCatalogue'
import PackageAd from '../components/PackageAd'
import '../styles/service-page.css'
import '../styles/package-page.css'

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

// The three reassurances under each service's name
const FACT_ICONS = [BadgeCheck, ClipboardCheck, ReceiptText]

// Where each photo is cropped in the tall left-hand panel
const PHOTO_AT = {
  'lab-tubes': '50% 50%',
  'nurse-iv': '50% 30%',
  medication: '52% 45%',
}

export function ServiceDetail() {
  const { slug } = useParams()
  if (movedServices[slug]) return <Navigate to={`/services/${movedServices[slug]}`} replace />
  const service = getService(slug)
  if (!service) return <Navigate to="/services" replace />
  // A fresh page, and a fresh form, for each service
  return <ServicePage key={service.slug} service={service} />
}

/* One service (/services/:slug). Every service uses this one template, filled
   from data/services.js, laid out like a care package page: the service photo
   with its name, the client's description and three reassurances on the left
   (it stays put while you scroll), the booking form on the right. What is
   included, how it works, who it helps, questions and other services follow. */
function ServicePage({ service }) {
  useReveal()
  const offer = useLiveOffers().find((o) => o.service === service.name) ?? null
  const idx = services.findIndex((s) => s.slug === service.slug)
  const others = [1, 2, 3].map((n) => services[(idx + n) % services.length])
  const name = inSentence(service.name)
  const category = categories.find((c) => c.slug === service.category)?.label

  return (
    <>
      <Seo title={`${service.name} at home in the UAE`} description={`${service.short} ${service.lead}`} />

      <section className={`px sx tone-${service.category === 'tests' ? 'blue' : 'violet'}`} aria-labelledby="sx-title">
        <div className="px-media">
          <img
            src={photo(service.photo)}
            alt=""
            style={{ objectPosition: PHOTO_AT[service.photo] }}
            fetchPriority="high"
          />
          <div className="px-media-in">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link to="/services">Services</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">{service.name}</span>
            </nav>

            <div className="px-info">
              {category && <p className="px-fit">{category} at home</p>}
              <h1 id="sx-title">{service.name}</h1>
              <p className="px-summary sx-summary">{service.short}</p>
              <ul className="sx-facts" aria-label="Good to know">
                {service.facts.map((f, i) => {
                  const FactIcon = FACT_ICONS[i % FACT_ICONS.length]
                  return (
                    <li key={f}>
                      <FactIcon size={16} aria-hidden="true" />
                      {f}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="px-form" id="enquire">
          <PackageBooking service={service} offer={offer} />
        </div>
      </section>

      <section className="section px-more sx-more">
        <div className="wrap px-more-grid">
          <div className="sx-col">
            <div className="sx-incl" data-reveal>
              <h2>What is included</h2>
              <ul>
                {service.includes.map((item) => (
                  <li key={item}>
                    <Check size={17} strokeWidth={3} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="px-who sx-about" data-reveal>
              <h2>About {name}</h2>
              <p>{service.summary}</p>
              <h3>Who it helps</h3>
              <ul>
                {service.whoFor.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="px-how" data-reveal>
            <h2>How it works, step by step</h2>
            <ol>
              {service.steps.map((st, i) => (
                <li key={st.title}>
                  <span aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{st.title}</h3>
                    <p>{st.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section sx-faq" aria-labelledby="sx-faq-title">
        <div className="wrap sx-faq-grid">
          <div className="sx-faq-head" data-reveal>
            <h2 id="sx-faq-title">Common questions</h2>
            <p>
              Something else on your mind? Call <a href={site.phoneHref}>{site.phone}</a> or{' '}
              <a href={waLink(`Hello Carenest, I have a question about ${name}.`)} target="_blank" rel="noreferrer">
                send us a WhatsApp message
              </a>
              .
            </p>
          </div>
          <div data-reveal>
            <Faq items={service.faqs} />
          </div>
        </div>
      </section>

      <section className="px-others" aria-labelledby="sx-others-title">
        <div className="wrap">
          <div className="px-others-head">
            <h2 id="sx-others-title">Other services</h2>
            <Link className="px-all" to="/services">
              See all {services.length} services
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
