import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, ChevronRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { site, waLink } from '../data/site'
import { getService } from '../data/services'
import { WhatsAppIcon } from '../components/Icon'
import { Seo } from '../components/Shared'
import EnquiryForm from '../components/EnquiryForm'
import useReveal from '../lib/useReveal'

const NEXT = [
  { title: 'A reference number, straight away', body: 'Sent to your WhatsApp the moment you press send.' },
  { title: 'A call from a care coordinator', body: `Usually ${site.callbackPromise}. They listen first.` },
  { title: 'A free nurse visit at home', body: 'With a written plan and the cost, before you decide.' },
]

export default function Contact() {
  useReveal()
  const [params] = useSearchParams()
  const preset = getService(params.get('service') ?? '')

  return (
    <>
      <Seo
        title="Contact Carenest"
        description="Request a callback from Carenest Home Healthcare in Dubai, chat with us on WhatsApp or call. A care coordinator usually responds within 30 minutes."
      />

      <section className="ct">
        <div className="wrap ct-grid">
          <div className="ct-left">
            <div className="ct-intro">
              <nav className="crumbs" aria-label="Breadcrumb">
                <Link to="/">Home</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <span aria-current="page">Contact</span>
              </nav>
              <p className="ct-live" data-reveal>
                <span className="ct-live-dot" aria-hidden="true" />
                Care team on call now
              </p>
              <h1>Tell us what you need. We will call you back.</h1>
              <p className="lede" data-reveal>
                Fill in the short form, or reach us directly. Either way a person answers, usually{' '}
                {site.callbackPromise}.
              </p>
            </div>

            <div className="ct-side">
              <ul className="ct-ways" data-reveal-stagger="left">
                <li>
                  <a className="ct-way is-wa" href={waLink()} target="_blank" rel="noreferrer">
                    <span className="ct-way-ico">
                      <WhatsAppIcon size={24} />
                    </span>
                    <span>
                      <b>Chat on WhatsApp</b>
                      <small>Answers in seconds, at any hour</small>
                    </span>
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a className="ct-way" href={site.phoneHref}>
                    <span className="ct-way-ico">
                      <Phone size={22} aria-hidden="true" />
                    </span>
                    <span>
                      <b>{site.phone}</b>
                      <small>{site.hours}</small>
                    </span>
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a className="ct-way" href={`mailto:${site.email}`}>
                    <span className="ct-way-ico">
                      <Mail size={22} aria-hidden="true" />
                    </span>
                    <span>
                      <b>{site.email}</b>
                      <small>We reply within one working day</small>
                    </span>
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </a>
                </li>
              </ul>

              <div className="ct-next" data-reveal>
                <h2>What happens after you send</h2>
                <ol data-reveal-stagger>
                  {NEXT.map((n) => (
                    <li key={n.title}>
                      <b>{n.title}</b>
                      <span>{n.body}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <div className="ct-form" id="enquire">
            <EnquiryForm
              key={preset?.slug ?? 'any'}
              defaultService={preset?.name ?? ''}
              heading={preset ? `Book ${preset.name.toLowerCase()}` : 'Request a callback'}
            />
          </div>
        </div>
      </section>

      <section className="ct-where-section">
        <div className="wrap ct-where">
          <div className="ct-where-copy" data-reveal="left">
            <h2>We come to you, across {site.city}</h2>
            <ul className="ct-office">
              <li>
                <MapPin size={20} aria-hidden="true" />
                {site.address}
              </li>
              <li>
                <Clock size={20} aria-hidden="true" />
                {site.officeHours}
              </li>
            </ul>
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
