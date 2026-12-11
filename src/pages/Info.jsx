import { useSearchParams } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { site, waLink } from '../data/site'
import { getService } from '../data/services'
import { WhatsAppIcon } from '../components/Icon'
import { PageHero, Seo } from '../components/Shared'
import EnquiryForm from '../components/EnquiryForm'

export function Contact() {
  const [params] = useSearchParams()
  const preset = getService(params.get('service') ?? '')
  return (
    <>
      <Seo
        title="Contact Carenest"
        description="Request a callback from Carenest Home Healthcare in Dubai, chat with us on WhatsApp or call. A care coordinator usually responds within 30 minutes."
      />
      <PageHero
        crumbs={[{ label: 'Contact' }]}
        title="Tell us what you need. We will call you back."
        lede={`Send the form, message us on WhatsApp or call. Whichever you choose, you get a reference number and a callback, usually ${site.callbackPromise}.`}
      />
      <section className="section">
        <div className="wrap contact">
          <EnquiryForm
            key={preset?.slug ?? 'any'}
            defaultService={preset?.name ?? ''}
            heading={preset ? `Book ${preset.name.toLowerCase()}` : 'Request a callback'}
          />
          <div className="contact-side">
            <a className="contact-way contact-way-wa" href={waLink()} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={26} />
              <div>
                <h3>Chat on WhatsApp</h3>
                <p>Answers in seconds, at any hour</p>
              </div>
            </a>
            <a className="contact-way" href={site.phoneHref}>
              <Phone size={24} aria-hidden="true" />
              <div>
                <h3>{site.phone}</h3>
                <p>{site.hours}</p>
              </div>
            </a>
            <a className="contact-way" href={`mailto:${site.email}`}>
              <Mail size={24} aria-hidden="true" />
              <div>
                <h3>{site.email}</h3>
                <p>We reply within one working day</p>
              </div>
            </a>
            <div className="contact-place">
              <div className="contact-place-body">
                <h3>
                  <MapPin size={20} aria-hidden="true" />
                  {site.address}
                </h3>
                <p className="muted small">{site.officeHours}</p>
                <h4>Areas we cover</h4>
                <ul className="area-list">
                  {site.areas.map((a) => (
                    <li key={a} className="chip">
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
