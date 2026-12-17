import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CheckCheck,
  ChevronRight,
  ClipboardCheck,
  Clock,
  FileText,
  HeartHandshake,
  MessageCircle,
  Phone,
  PhoneCall,
  PhoneOff,
  ReceiptText,
  UserRound,
} from 'lucide-react'
import { photo, site, waLink } from '../data/site'
import { faqs } from '../data/content'
import { WhatsAppIcon } from '../components/Icon'
import { Faq, Seo } from '../components/Shared'
import useReveal from '../lib/useReveal'
import '../styles/how.css'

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

const KEEPS = [
  {
    title: 'The first nurse visit is free',
    text: 'A senior nurse assesses what is needed and writes the care plan before you commit to anything.',
  },
  {
    title: 'You agree the cost before care starts',
    text: 'Prices and terms are given to you in writing first. Nothing is added without asking you.',
  },
  {
    title: 'One coordinator you can always call',
    text: 'A single named person handles your questions, schedule changes and updates.',
  },
]

/* What to expect from a home visit, from booking to follow-up. The same for
   every service: a blood test, an infusion, a doctor visit or nursing care.
   Draft wording: confirm with Carenest before launch. */
const EXPECT = [
  {
    when: 'Booking',
    title: 'How appointments are arranged',
    points: [
      'Call, send a WhatsApp message or fill in the form, on any day.',
      'A coordinator confirms the service, your address and a time that suits you.',
      'We tell you what to have ready, such as a doctor’s prescription, or fasting before a blood test.',
    ],
  },
  {
    when: 'Before the visit',
    title: 'Who is coming, and when',
    points: [
      'You receive the time and the name of the professional coming to you on WhatsApp.',
      'Every professional holds a valid DHA licence and has been checked by our team.',
      'They arrive in Carenest uniform, with everything the visit needs.',
    ],
  },
  {
    when: 'At the visit',
    title: 'How care is given at home',
    points: [
      'Care follows your doctor’s prescription, a clinical assessment and our safety protocols.',
      'Sterile, single-use equipment is used and disposed of safely.',
      'The professional explains each step and answers your questions.',
    ],
  },
  {
    when: 'After the visit',
    title: 'What happens next',
    points: [
      'Notes from the visit are recorded and shared with you, and with your doctor if you wish.',
      'Samples go to the laboratory, and results are shared as soon as they are ready.',
      'Your coordinator arranges any follow-up visits.',
    ],
  },
]

function Expect() {
  return (
    <section className="hw-expect" aria-labelledby="hw-expect-title">
      <div className="wrap hw-expect-grid">
        <div className="hw-expect-head" data-reveal>
          <h2 id="hw-expect-title">What to expect when we come to your home</h2>
          <p className="lede">
            Every home visit follows the same careful routine, whether it is a blood test, an IV infusion, a doctor
            visit or nursing care.
          </p>
        </div>
        <ol className="hw-expect-list">
          {EXPECT.map((e) => (
            <li key={e.title} data-reveal>
              <p className="hw-expect-when">{e.when}</p>
              <h3>{e.title}</h3>
              <ul>
                {e.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* What the family sees on their phone at each step. Sample messages only. */
function Screen({ n }) {
  if (n === 1) {
    return (
      <div className="hw-call">
        <span className="hw-call-ring">
          <img src="/brand/favicon.png" alt="" width="52" height="52" />
        </span>
        <strong>Carenest care coordinator</strong>
        <span>Calling about CN-2481</span>
        <span className="hw-call-btns">
          <span className="is-no">
            <PhoneOff size={22} />
          </span>
          <span className="is-yes">
            <Phone size={22} />
          </span>
        </span>
      </div>
    )
  }
  if (n === 2) {
    return (
      <div className="hw-chat">
        <span className="hw-day">Today</span>
        <div className="hw-msg">
          Your free nurse visit is booked.
          <span className="hw-attach">
            <CalendarCheck size={20} />
            <span>
              <b>Nurse visit at home</b>
              Today at 4:30 pm. No charge.
            </span>
          </span>
          <time>10:41</time>
        </div>
        <div className="hw-msg">
          Here is the care plan your nurse wrote, with the full cost.
          <span className="hw-attach is-file">
            <FileText size={20} />
            <span>
              <b>Care plan CN-2481.pdf</b>
              Written after today&rsquo;s visit
            </span>
          </span>
          <time>17:20</time>
        </div>
      </div>
    )
  }
  if (n === 3) {
    return (
      <div className="hw-chat">
        <span className="hw-day">Today</span>
        <div className="hw-msg">
          <b className="hw-msg-title">Visit update</b>
          Your nurse visited at 9:40 am. The dressing was changed and the wound is healing well. Next visit at 6 pm.
          <time>10:05</time>
        </div>
        <div className="hw-msg is-out">
          Thank you, that is good to hear.
          <time>
            10:07 <CheckCheck size={14} />
          </time>
        </div>
      </div>
    )
  }
  return (
    <div className="hw-chat">
      <span className="hw-day">Today</span>
      <div className="hw-msg is-out">
        Hello, my father comes home from hospital on Thursday. Can a nurse visit him at home?
        <time>
          10:02 <CheckCheck size={14} />
        </time>
      </div>
      <div className="hw-msg">
        Thank you. Your reference is <b>CN-2481</b>. A care coordinator will call you {site.callbackPromise}.
        <time>10:02</time>
      </div>
    </div>
  )
}

function StoryPhone({ active }) {
  return (
    <div className="hw-phone" aria-hidden="true">
      <div className="hw-phone-head">
        <img src="/brand/favicon.png" alt="" width="36" height="36" />
        <span>
          <strong>Carenest Home Healthcare</strong>
          <small>Verified business account</small>
        </span>
      </div>
      <div className="hw-phone-body">
        {[0, 2, 3].map((n) => (
          <div key={n} className={`hw-screen${active === n ? ' is-on' : ''}`}>
            <Screen n={n} />
          </div>
        ))}
      </div>
      {/* the call takes over the whole phone */}
      <div className={`hw-screen hw-screen-call${active === 1 ? ' is-on' : ''}`}>
        <Screen n={1} />
      </div>
    </div>
  )
}

/* The phone on its own. On screens tall and wide enough, the section pins
   in place and scrolling moves it through the four steps: the line on the
   left fills, the current step opens, and the phone shows what the family
   receives at that point. Phones pin too, with the steps as a row of
   numbers over the phone. Only very short screens (a phone on its side)
   fall back to tapping the steps. */
const PIN = '(min-width: 900px) and (min-height: 640px), (max-width: 899px) and (min-height: 560px)'

function PhonePreview() {
  const ref = useRef(null)
  const [on, setOn] = useState(0)
  const [prog, setProg] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia(PIN)
    let frame = 0
    const update = () => {
      frame = 0
      const el = ref.current
      if (!el || !mq.matches) return
      const head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 76
      const r = el.getBoundingClientRect()
      const run = r.height - (window.innerHeight - head)
      const p = Math.min(1, Math.max(0, (head - r.top) / run))
      setProg(p)
      setOn(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Pinned: scroll to the middle of that step's stretch. Otherwise just show it.
  const pick = (i) => {
    const el = ref.current
    if (!el || !window.matchMedia(PIN).matches) {
      setOn(i)
      return
    }
    const head = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 76
    const top = el.getBoundingClientRect().top + window.scrollY
    const run = el.offsetHeight - (window.innerHeight - head)
    window.scrollTo({ top: top - head + run * ((i + 0.5) / STEPS.length), behavior: 'smooth' })
  }

  const fill = window.matchMedia(PIN).matches ? prog : on / (STEPS.length - 1)

  return (
    <section className="hw-preview" aria-labelledby="hw-preview-title" ref={ref}>
      <div className="hw-preview-pin">
        <div className="wrap hw-preview-grid">
          <div className="hw-preview-copy">
            <h2 id="hw-preview-title">What it looks like on your phone</h2>
            <p className="lede">Most of it happens on WhatsApp. Here is what you receive at each step.</p>
            <ol className="hw-flow" style={{ '--p': fill }}>
              {STEPS.map((s, i) => (
                <li key={s.title} className={i === on ? 'is-on' : i < on ? 'is-past' : ''}>
                  <button type="button" aria-current={i === on ? 'step' : undefined} onClick={() => pick(i)}>
                    <span className="hw-flow-num" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="hw-flow-title">{s.title}</span>
                  </button>
                  <div className="hw-flow-body">
                    <div>
                      <strong className="hw-flow-name">{s.title}</strong>
                      <p>{s.body}</p>
                      <span className="hw-flow-time">
                        <Clock size={15} aria-hidden="true" />
                        {s.time}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
            <p className="hw-phone-note">Sample messages. The phone is a preview and sends nothing.</p>
          </div>
          <div className="hw-preview-phone">
            <StoryPhone active={on} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function HowItWorks() {
  useReveal()
  return (
    <>
      <Seo
        title="How Carenest works"
        description="How Carenest home healthcare works across the UAE: how appointments are arranged, what to expect at a home visit, and how our licensed professionals deliver care at home."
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

      <Expect />

      <PhonePreview />

      <section className="hw-keep" aria-labelledby="hw-keep-title">
        <div className="wrap">
          <h2 id="hw-keep-title" data-reveal>
            Whatever care you choose, three things stay the same
          </h2>
          <ul data-reveal-stagger>
            {KEEPS.map((k) => (
              <li key={k.title}>
                <strong>{k.title}</strong>
                <p>{k.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section hw-faq">
        <div className="wrap hw-faq-grid">
          <div className="hw-faq-side" data-reveal>
            <h2>Common questions</h2>
            <p>
              Not answered here? Call us on <a href={site.phoneHref}>{site.phone}</a> or{' '}
              <a href={waLink()} target="_blank" rel="noreferrer">
                message us on WhatsApp
              </a>
              .
            </p>
          </div>
          <div data-reveal>
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <section className="hw-go" aria-labelledby="hw-go-title">
        <div className="wrap hw-go-grid">
          <figure className="hw-go-photo" data-reveal="wipe">
            <img src={photo('family-call')} alt="A woman on the phone at home, arranging care" loading="lazy" />
            <figcaption>
              <span className="hw-go-live" aria-hidden="true" />
              {site.hours}
            </figcaption>
          </figure>
          <div className="hw-go-copy">
            <h2 id="hw-go-title" data-reveal>
              Ready to start?
            </h2>
            <p className="lede" data-reveal>
              Step 1 takes about 2 minutes. Choose the way that suits you.
            </p>
            <ul className="hw-go-list" data-reveal-stagger>
              <li>
                <Link className="hw-go-row" to="/contact">
                  <span className="hw-go-icon">
                    <PhoneCall size={20} aria-hidden="true" />
                  </span>
                  <span className="hw-go-text">
                    <strong>Request a callback</strong>
                    <small>A coordinator calls you back {site.callbackPromise}.</small>
                  </span>
                  <ArrowRight className="hw-go-arrow" size={22} aria-hidden="true" />
                </Link>
              </li>
              <li>
                <a className="hw-go-row" href={waLink()} target="_blank" rel="noreferrer">
                  <span className="hw-go-icon is-wa">
                    <WhatsAppIcon size={21} />
                  </span>
                  <span className="hw-go-text">
                    <strong>Chat on WhatsApp</strong>
                    <small>You get a reference number straight away.</small>
                  </span>
                  <ArrowRight className="hw-go-arrow" size={22} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a className="hw-go-row" href={site.phoneHref}>
                  <span className="hw-go-icon is-call">
                    <Phone size={19} aria-hidden="true" />
                  </span>
                  <span className="hw-go-text">
                    <strong>Call {site.phone}</strong>
                    <small>Answered by the care team, day or night.</small>
                  </span>
                  <ArrowRight className="hw-go-arrow" size={22} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
