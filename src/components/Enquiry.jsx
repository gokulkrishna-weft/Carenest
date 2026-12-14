import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { ClipboardCheck, PhoneCall, ReceiptText } from 'lucide-react'
import { site } from '../data/site'
import EnquiryForm from './EnquiryForm'
import { WhatsAppIcon } from './Icon'
import { EnquiryContext } from '../lib/enquiry'

/* One enquiry form that any button on the site can open, already set to the
   service or offer the visitor was looking at. */

export function EnquiryProvider({ children }) {
  const navigate = useNavigate()
  // Every "Request a callback" or offer button opens the full Contact page,
  // with the chosen offer already filled in.
  const open = useCallback(
    (opts = {}) => {
      const q = opts.offer ? `?offer=${encodeURIComponent(opts.offer.id)}` : ''
      navigate(`/contact${q}`)
    },
    [navigate],
  )
  return <EnquiryContext.Provider value={{ open }}>{children}</EnquiryContext.Provider>
}

export function EnquirySection({
  title = 'Tell us what you need. We will call you back.',
  text = `A care coordinator calls you, usually ${site.callbackPromise}, to understand what is needed and arrange a free nurse visit.`,
  service = '',
  heading = 'Request a callback',
  id = 'enquire',
}) {
  return (
    <section className="section eq-section" id={id}>
      <div className="wrap eq">
        <div className="eq-copy" data-reveal="left">
          <h2>{title}</h2>
          <p className="eq-lede">{text}</p>
          <ol className="eq-steps">
            <li>
              <span className="eq-icon">
                <WhatsAppIcon size={20} />
              </span>
              <div>
                <b>A reference number at once</b>
                <span>Sent to your WhatsApp the moment you send the form.</span>
              </div>
            </li>
            <li>
              <span className="eq-icon">
                <PhoneCall size={20} aria-hidden="true" />
              </span>
              <div>
                <b>A call from your coordinator</b>
                <span>Usually {site.callbackPromise}, any day of the week.</span>
              </div>
            </li>
            <li>
              <span className="eq-icon">
                <ClipboardCheck size={20} aria-hidden="true" />
              </span>
              <div>
                <b>A free nurse visit at home</b>
                <span>Before any care starts, with a written plan.</span>
              </div>
            </li>
            <li>
              <span className="eq-icon">
                <ReceiptText size={20} aria-hidden="true" />
              </span>
              <div>
                <b>A written quote</b>
                <span>The price you agree is the price you pay.</span>
              </div>
            </li>
          </ol>
          <p className="eq-call">
            Prefer to talk now? <a href={site.phoneHref}>{site.phone}</a>
          </p>
        </div>
        <div className="eq-form" data-reveal="right">
          <EnquiryForm defaultService={service} heading={heading} />
        </div>
      </div>
    </section>
  )
}
