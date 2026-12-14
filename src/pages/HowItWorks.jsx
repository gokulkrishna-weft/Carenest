import { Link } from 'react-router-dom'
import {
  BadgeCheck,
  ChevronRight,
  ClipboardCheck,
  Clock,
  HeartHandshake,
  MessageCircle,
  Phone,
  PhoneCall,
  ReceiptText,
  UserRound,
} from 'lucide-react'
import { site, waLink } from '../data/site'
import { faqs } from '../data/content'
import { WhatsAppIcon } from '../components/Icon'
import { Faq, Seo } from '../components/Shared'
import WhatsAppDemo from '../components/WhatsAppDemo'
import useReveal from '../lib/useReveal'

const STEPS = [
  {
    icon: MessageCircle,
    title: 'You contact us',
    body: 'Call, send a WhatsApp message or fill in the form.',
    time: 'Takes 2 minutes',
  },
  {
    icon: PhoneCall,
    title: 'We call you back',
    body: 'A care coordinator calls to understand what you need.',
    time: `Usually ${site.callbackPromise}`,
  },
  {
    icon: ClipboardCheck,
    title: 'A nurse visits you',
    body: 'The visit is free. The nurse writes a care plan and tells you the cost.',
    time: 'Often the same day',
  },
  {
    icon: HeartHandshake,
    title: 'Care starts',
    body: 'Your nurse or caregiver begins. You get an update on WhatsApp after every visit.',
    time: 'When you are ready',
  },
]

const PROMISES = [
  { icon: BadgeCheck, text: 'The first nurse visit is free' },
  { icon: ReceiptText, text: 'You agree the cost before care starts' },
  { icon: UserRound, text: 'One coordinator you can always call' },
]

export default function HowItWorks() {
  useReveal()
  return (
    <>
      <Seo
        title="How Carenest works"
        description="Getting care at home in Dubai takes four simple steps: contact us, we call you back, a nurse visits for free, and care starts."
      />

      <section className="hw-top">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">How it works</span>
          </nav>
          <h1>How it works</h1>
          <p className="lede">Getting care at home takes four simple steps.</p>
        </div>
      </section>

      <section className="hw-steps-section">
        <div className="wrap">
          <div className="hw-journey">
            {/* One curved path through the four steps, like the cradle in the logo */}
            <svg className="hw-path" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="hw-path-grad" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#d9cdf3" stopOpacity="0" />
                  <stop offset="0.1" stopColor="#d9cdf3" />
                  <stop offset="0.45" stopColor="#5222a8" />
                  <stop offset="0.9" stopColor="#2863d8" />
                  <stop offset="1" stopColor="#2863d8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                pathLength="1"
                d="M 0 100 C 60 100 70 56 125 56 C 230 56 270 144 375 144 C 480 144 520 56 625 56 C 730 56 770 144 875 144 C 930 144 940 100 1000 100"
              />
            </svg>
            <ol className="hw-steps">
              {STEPS.map((s, i) => (
                <li key={s.title} style={{ '--i': i }}>
                  <div className="hw-node">
                    <s.icon size={34} strokeWidth={1.75} aria-hidden="true" />
                    <span className="hw-badge">{i + 1}</span>
                  </div>
                  <div className="hw-text">
                    <h2>{s.title}</h2>
                    <p>{s.body}</p>
                    <span className="hw-time">
                      <Clock size={16} aria-hidden="true" />
                      {s.time}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <ul className="hw-promises" data-reveal-stagger>
            {PROMISES.map((p) => (
              <li key={p.text}>
                <p.icon size={22} aria-hidden="true" />
                {p.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section hw-wa">
        <div className="wrap hw-wa-grid" data-reveal-stagger>
          <div className="hw-wa-copy">
            <h2>You can also do it all on WhatsApp</h2>
            <p className="lede">
              Tap a few buttons in the chat and you get a reference number straight away. Try it on the phone.
            </p>
            <div>
              <a className="btn btn-wa" href={waLink()} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={20} />
                Open WhatsApp
              </a>
            </div>
            <p className="small hw-wa-note">The phone is a preview. It sends nothing.</p>
          </div>
          <WhatsAppDemo />
        </div>
      </section>

      <section className="section">
        <div className="wrap-narrow">
          <h2 className="hw-faq-title" data-reveal>Common questions</h2>
          <div data-reveal>
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <section className="hw-end-section">
        <div className="wrap">
          <div className="hw-end" data-reveal="zoom">
            <h2>Ready to start?</h2>
            <p className="lede">Step 1 takes about 2 minutes.</p>
            <div className="btn-row">
              <Link className="btn btn-primary" to="/contact">
                Request a callback
              </Link>
              <a className="btn btn-wa" href={waLink()} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={20} />
                Chat on WhatsApp
              </a>
              <a className="btn btn-ghost" href={site.phoneHref}>
                <Phone size={18} aria-hidden="true" />
                {site.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
