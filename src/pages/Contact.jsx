import { Link, useSearchParams } from 'react-router-dom'
import { ChevronRight, ClipboardCheck, Clock, Mail, MapPin, PhoneCall } from 'lucide-react'
import { site, waLink } from '../data/site'
import { getService } from '../data/services'
import { getOffers, isLive } from '../lib/offers'
import { WhatsAppIcon } from '../components/Icon'
import { Seo } from '../components/Shared'
import EnquiryForm from '../components/EnquiryForm'
import useReveal from '../lib/useReveal'
// Same layout as a service page: the form on the left, a short open column beside it
import '../styles/service-page.css'

const NEXT = [
  { title: 'A reference number, straight away', body: 'Sent to your WhatsApp the moment you press send.' },
  { title: 'A call from a care coordinator', body: `Usually ${site.callbackPromise}. They listen first.` },
  { title: 'A free nurse visit at home', body: 'With a written plan and the cost, before you decide.' },
]

export default function Contact() {
  useReveal()
  const [params] = useSearchParams()
  const preset = getService(params.get('service') ?? '')
  const offerId = params.get('offer')
  const offer = offerId ? getOffers().find((o) => o.id === offerId && isLive(o)) || null : null

  return (
    <>
      <Seo
        title="Contact Carenest"
        description="Request a callback from Carenest Home Healthcare anywhere in the UAE, chat with us on WhatsApp or call. A care coordinator usually responds within 30 minutes."
      />

      <section className="rq">
        <div className="wrap rq-grid">
          <header className="rq-head">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">Contact</span>
            </nav>
            <h1>Contact us</h1>
            <p className="rq-lead">
              Tell us what you need and a care coordinator calls you back, usually {site.callbackPromise}.
            </p>
            <ul className="rq-facts">
              <li>
                <span className="rq-dot" aria-hidden="true" />
                Care team on call now
              </li>
              <li>
                <PhoneCall size={18} aria-hidden="true" />
                Callback {site.callbackPromise}
              </li>
              <li>
                <ClipboardCheck size={18} aria-hidden="true" />
                Free nurse assessment first
              </li>
            </ul>
          </header>

          <div className="rq-form" id="enquire">
            <EnquiryForm
              key={`${preset?.slug ?? 'any'}-${offer?.id ?? ''}`}
              defaultService={preset?.name ?? offer?.service ?? ''}
              offer={offer}
              heading={preset ? `Book ${preset.name.toLowerCase()}` : 'Request a callback'}
              schedule
            />
          </div>

          <aside className="rq-side" aria-label="Other ways to reach us">
            <div className="rq-side-block">
              <h2>What happens after you send</h2>
              <ol className="rq-next">
                {NEXT.map((n, i) => (
                  <li key={n.title}>
                    <span aria-hidden="true">{i + 1}</span>
                    <div>
                      <b>{n.title}</b>
                      {n.body}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rq-side-block rq-talk">
              <h2>Prefer to talk?</h2>
              <a className="rq-phone" href={site.phoneHref}>
                <PhoneCall size={22} aria-hidden="true" />
                {site.phone}
              </a>
              <a className="rq-wa" href={waLink()} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={18} />
                Chat on WhatsApp
              </a>
              <a className="rq-mail" href={`mailto:${site.email}`}>
                <Mail size={18} aria-hidden="true" />
                {site.email}
              </a>
              <p>{site.hours}. Emails are answered within one working day.</p>
            </div>

            <div className="rq-side-block">
              <h2>Our office</h2>
              <ul className="rq-office">
                <li>
                  <MapPin size={18} aria-hidden="true" />
                  {site.address}
                </li>
                <li>
                  <Clock size={18} aria-hidden="true" />
                  {site.officeHours}
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="ct-where-section">
        <div className="wrap ct-where">
          <div className="ct-where-copy" data-reveal="left">
            <h2>We come to you, all over {site.region}</h2>
          </div>
          <ul className="ct-areas" data-reveal-stagger>
            {site.areas.map((a) => (
              <li key={a}>
                <MapPin size={16} aria-hidden="true" />
                {a}
              </li>
            ))}
            <li className="is-ask">Somewhere else? Ask us</li>
          </ul>
        </div>
      </section>
    </>
  )
}
