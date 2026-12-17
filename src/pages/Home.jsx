import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, PhoneCall } from 'lucide-react'
import { photo, site, waLink } from '../data/site'
import { getService, inSentence, services } from '../data/services'
import { commitments } from '../data/content'
import Icon, { WhatsAppIcon } from '../components/Icon'
import { EnquirySection } from '../components/Enquiry'
import { HeroOffer } from '../components/Offers'
import PackageShowcase from '../components/PackageShowcase'
import Licence from '../components/Licence'
import { useLiveOffers } from '../lib/offers'
import useReveal from '../lib/useReveal'

const HEADLINE = 'Skilled healthcare that comes home to your family.'

function Hero() {
  // The strip under the hero shows the leading offer; with no offer running it
  // falls back to the list of services.
  const live = useLiveOffers()
  const lead = live.find((o) => o.inBar) || live[0]
  // The round window is a clear spot on the stage's own washed skyline, so the
  // city inside and outside line up. Its centre and radius are measured from
  // the round that holds the pair and handed to the stage as CSS variables.
  const stageRef = useRef(null)
  const roundRef = useRef(null)
  useLayoutEffect(() => {
    const stage = stageRef.current
    const round = roundRef.current
    if (!stage || !round) return undefined
    const place = () => {
      const s = stage.getBoundingClientRect()
      const r = round.getBoundingClientRect()
      stage.style.setProperty('--wx', `${r.left - s.left + r.width / 2}px`)
      stage.style.setProperty('--wy', `${r.top - s.top + r.height / 2}px`)
      stage.style.setProperty('--wr', `${r.width / 2}px`)
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(stage)
    ro.observe(round)
    return () => ro.disconnect()
  }, [])
  return (
    <section className="hero">
      <div className="hero-stage" ref={stageRef}>
        <img className="hero-sky" src={photo('hero-skyline', 1672, 941)} alt="" fetchPriority="high" />
        <div className="hero-window" aria-hidden="true">
          <img src={photo('hero-skyline', 1672, 941)} alt="" />
        </div>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="hero-live hero-rise" style={{ '--d': '0.05s' }}>
              <span className="hero-dot" aria-hidden="true" />
              Care team on call now in {site.city}
            </p>
            {/* Each word rises from behind a mask; the label keeps the heading readable as one sentence */}
            <h1 aria-label={HEADLINE}>
              {HEADLINE.split(' ').map((word, i) => (
                <span key={i} aria-hidden="true">
                  <span className="hero-word">
                    <span style={{ '--i': i }}>{word}</span>
                  </span>{' '}
                </span>
              ))}
            </h1>
            <p className="hero-lede hero-rise" style={{ '--d': '0.8s' }}>
              Registered nurses, doctors, physiotherapists and caregivers at your door.
            </p>
            {/* The callback promise sits with the buttons, where it answers "what happens if I press this?" */}
            <div className="hero-act hero-rise" style={{ '--d': '0.95s' }}>
              <div className="btn-row">
                <a className="btn btn-primary" href="#enquire">
                  Request a callback
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a className="btn btn-wa-outline" href={waLink()} target="_blank" rel="noreferrer">
                  <WhatsAppIcon size={20} />
                  Chat on WhatsApp
                </a>
              </div>
              <p className="hero-promise">
                <PhoneCall size={18} aria-hidden="true" />A coordinator calls you back {site.callbackPromise}.
              </p>
            </div>
          </div>

          <div className="hero-visual">
            {/* The pair, held inside the round */}
            <div className="hero-round" ref={roundRef}>
              <img
                className="hero-pair"
                src={photo('hero-pair', 1376, 1143).replace('.jpg', '.webp')}
                width="1376"
                height="1143"
                alt="A Carenest nurse in a white hijab and blue uniform smiling with an elderly man in a white kandura and ghutra"
                fetchPriority="high"
              />
            </div>
            {/* The ring hugs the round: deep violet beneath, dissolving as it rises.
                A thin second ring keeps it company on the outside. */}
            <svg className="hero-ring" viewBox="0 0 100 100" aria-hidden="true">
              <defs>
                <linearGradient id="hero-ring-grad" gradientUnits="userSpaceOnUse" x1="7" y1="46" x2="93" y2="46">
                  <stop offset="0" stopColor="#4b1fa5" />
                  <stop offset="0.45" stopColor="#6a48d6" />
                  <stop offset="1" stopColor="#b6bff5" />
                </linearGradient>
                <linearGradient id="hero-ring-fade" gradientUnits="userSpaceOnUse" x1="0" y1="38" x2="0" y2="64">
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset="1" stopColor="#fff" stopOpacity="1" />
                </linearGradient>
                <linearGradient id="hero-thin-grad" gradientUnits="userSpaceOnUse" x1="4" y1="46" x2="96" y2="46">
                  <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
                  <stop offset="1" stopColor="#bfc6f6" />
                </linearGradient>
                <linearGradient id="hero-thin-fade" gradientUnits="userSpaceOnUse" x1="0" y1="30" x2="0" y2="88">
                  <stop offset="0" stopColor="#fff" stopOpacity="0" />
                  <stop offset="0.32" stopColor="#fff" stopOpacity="1" />
                  <stop offset="0.6" stopColor="#fff" stopOpacity="1" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <mask id="hero-ring-mask">
                  <rect x="-10" y="-10" width="120" height="120" fill="url(#hero-ring-fade)" />
                </mask>
                <mask id="hero-thin-mask">
                  <rect x="-10" y="-10" width="120" height="120" fill="url(#hero-thin-fade)" />
                </mask>
              </defs>
              <g mask="url(#hero-thin-mask)">
                <path
                  className="hero-ring-thin"
                  pathLength="1"
                  d="M 50 -0.5 A 46.5 46.5 0 1 0 50 92.5 A 46.5 46.5 0 1 0 50 -0.5"
                />
              </g>
              <g mask="url(#hero-ring-mask)">
                <path className="hero-ring-main" pathLength="1" d="M 50 3 A 43 43 0 1 0 50 89 A 43 43 0 1 0 50 3" />
              </g>
            </svg>
          </div>
        </div>
      </div>

      <div className="wrap">
        {lead ? (
          <HeroOffer offers={[lead, ...live.filter((o) => o !== lead)]} />
        ) : (
          <div className="need">
            <h2 className="need-title">What do you need help with?</h2>
            <ul className="need-list">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`}>
                    <Icon name={s.icon} size={20} />
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}

/* ---------- Below the hero ---------- */

/* 1. The two services Carenest leads with, side by side and given equal
      weight: home blood sample collection and IV infusion. */
const KEY = [
  { slug: 'blood-sample-collection', cta: 'Book a home blood test', tone: 'blue' },
  { slug: 'iv-infusion', cta: 'Book an IV infusion', tone: 'violet' },
]
const KEY_FOCUS = { 'blood-sample-collection': '50% 45%', 'iv-infusion': '50% 66%' }

function KeyServices() {
  const items = KEY.map((k) => ({ ...k, service: getService(k.slug) })).filter((k) => k.service)
  return (
    <section className="hm-key" aria-labelledby="hm-key-title">
      <div className="wrap">
        <div className="hm-key-head" data-reveal>
          <h2 id="hm-key-title">Blood tests and IV infusions, at home</h2>
          <p>Booked at a time that suits you and carried out by licensed professionals, in your own home.</p>
        </div>
        <div className="hm-key-grid" data-reveal-stagger>
          {items.map(({ slug, cta, tone, service: s }) => (
            <article key={slug} className={`hm-key-card is-${tone}`}>
              <div className="hm-key-photo">
                <img
                  src={photo(s.photo, 900, 560)}
                  alt={s.alt}
                  loading="lazy"
                  style={{ objectPosition: KEY_FOCUS[slug] }}
                />
                <span className="hm-key-icon">
                  <Icon name={s.icon} size={26} />
                </span>
              </div>
              <div className="hm-key-body">
                <h3>
                  <Link to={`/services/${slug}`}>{s.name}</Link>
                </h3>
                <p>{s.short}</p>
                <ul className="hm-key-points">
                  {s.highlights.map((h) => (
                    <li key={h}>
                      <Check size={17} strokeWidth={2.5} aria-hidden="true" />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="hm-key-act">
                  <Link className="btn btn-primary" to={`/services/${slug}#enquire`}>
                    {cta}
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                  <a
                    className="btn btn-ghost"
                    href={waLink(`Hello Carenest, I would like to book ${inSentence(s.name)}.`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <WhatsAppIcon size={18} />
                    WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 2. Every service as a rail of tall photographs that runs off the edge of
      the page, in Carenest's own order. Where each photograph's subject sits: */
const RAIL_FOCUS = {
  'blood-sample-collection': '50% 45%',
  'iv-infusion': '40% 60%',
  'home-nursing': '50% 25%',
  'elder-care': '62% 50%',
  'wound-care': '45% 55%',
  'post-operative-care': '44% 50%',
  'doctor-home-visits': '50% 40%',
  'chronic-disease-management': '58% 50%',
  'medication-administration': '50% 30%',
}

function ServiceRail() {
  const rail = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const [side, setSide] = useState(null)

  useEffect(() => {
    const el = rail.current
    if (!el) return
    const update = () => {
      const start = el.scrollLeft < 8
      const end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8
      setEdge((prev) => (prev.start === start && prev.end === end ? prev : { start, end }))
    }
    const frame = requestAnimationFrame(update)
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const move = (dir) => {
    const el = rail.current
    const item = el?.querySelector('li')
    if (!item) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * (item.getBoundingClientRect().width + 20) * 2, behavior: reduce ? 'auto' : 'smooth' })
  }

  // The arrows sit on the photographs and appear on the side the mouse is on.
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const next = e.clientX > r.left + r.width / 2 ? 'next' : 'prev'
    setSide((prev) => (prev === next ? prev : next))
  }

  return (
    <section className="hm-svc" aria-labelledby="hm-svc-title">
      <div className="wrap hm-svc-head" data-reveal>
        <h2 id="hm-svc-title">Complete healthcare at home</h2>
        <p>
          From a blood test to round-the-clock nursing. Use one service on its own, or let us combine them into one
          plan.
        </p>
      </div>
      <div className="hm-rail-wrap" onMouseMove={onMove} onMouseLeave={() => setSide(null)}>
        <button
          type="button"
          className={`hm-rail-btn is-prev${side === 'prev' ? ' is-on' : ''}`}
          onClick={() => move(-1)}
          disabled={edge.start}
          aria-label="Show earlier services"
        >
          <ArrowLeft size={22} aria-hidden="true" />
        </button>
        <button
          type="button"
          className={`hm-rail-btn is-next${side === 'next' ? ' is-on' : ''}`}
          onClick={() => move(1)}
          disabled={edge.end}
          aria-label="Show more services"
        >
          <ArrowRight size={22} aria-hidden="true" />
        </button>
        <div className="hm-rail" ref={rail}>
          <ul data-reveal-stagger>
            {services.map((s) => (
              <li key={s.slug}>
                <Link className="hm-panel" to={`/services/${s.slug}`}>
                  <img
                    src={photo(s.photo, 640, 880)}
                    alt=""
                    loading="lazy"
                    style={{ objectPosition: RAIL_FOCUS[s.slug] }}
                  />
                  <span className="hm-panel-go" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                  <span className="hm-panel-text">
                    <span className="hm-panel-name">{s.name}</span>
                    <span className="hm-panel-short">{s.short}</span>
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link className="hm-panel hm-panel-all" to="/services">
                <span className="hm-panel-text">
                  <span className="hm-panel-name">All services</span>
                  <span className="hm-panel-short">See every service, who it helps and how it is booked.</span>
                </span>
                <span className="hm-panel-go" aria-hidden="true">
                  <ArrowRight size={18} />
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

/* 3. The promise: the one dark moment on the page. The portrait rises out of
      the band into the section above. */
function Pledge() {
  return (
    <section className="hm-promise">
      <div className="wrap">
        <div className="hm-promise-head">
          <h2 data-reveal>You are letting someone into your home. We take that seriously.</h2>
          <Link className="hm-promise-link" to="/about" data-reveal>
            More about how we work
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ul className="hm-commit" data-reveal-stagger>
          {commitments.map((c) => (
            <li key={c.title}>
              <span className="hm-commit-icon">
                <Icon name={c.icon} size={22} />
              </span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* 4 is the offers (components/Offers.jsx).
   5. Where we work: one photograph of the city, shaped like the hero stage. */
/* How quickly care can start: the four steps from first message to first
   visit, with the time each one takes set large. The line draws across as
   the section arrives and each stop lights in turn. */
const JOURNEY = [
  {
    pre: 'Takes',
    big: '2 minutes',
    title: 'You contact us',
    text: 'Call, send a WhatsApp message or fill in the form.',
  },
  {
    pre: 'Usually within',
    big: '30 minutes',
    title: 'We call you back',
    text: 'A care coordinator calls to understand what you need.',
  },
  {
    pre: 'Often the',
    big: 'Same day',
    title: 'A nurse visits you',
    text: 'The nurse writes a care plan and tells you the cost.',
  },
  {
    pre: 'Start date',
    big: 'You decide',
    title: 'Care begins',
    text: 'Your nurse or caregiver begins, with an update on WhatsApp after every visit.',
  },
]

function Journey() {
  return (
    <section className="hm-jr" aria-labelledby="hm-jr-title">
      <div className="wrap">
        <div className="hm-jr-head" data-reveal>
          <h2 id="hm-jr-title">How quickly care can start</h2>
          <Link className="hm-jr-more" to="/how-it-works">
            See how it works
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ol className="hm-jr-line" data-reveal="line">
          {JOURNEY.map((j, i) => (
            <li key={j.title} style={{ '--i': i }}>
              <span className="hm-jr-dot" aria-hidden="true" />
              <p className="hm-jr-time">
                <small>{j.pre}</small>
                <b>{j.big}</b>
              </p>
              <h3>{j.title}</h3>
              <p className="hm-jr-text">{j.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Areas() {
  return (
    <section className="hm-areas" aria-labelledby="hm-areas-title">
      <div className="hm-areas-stage">
        <img
          className="hm-areas-photo"
          src={photo('dubai-palm', 1600, 1200)}
          alt="Waterfront villas seen from the air, with a city skyline behind"
          loading="lazy"
        />
        <div className="wrap hm-areas-inner" data-reveal-stagger>
          <h2 id="hm-areas-title">We come to you, all over {site.region}</h2>
          <ul className="hm-areas-list">
            {site.areas.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <p className="hm-areas-ask">
            Not sure we reach your area?{' '}
            <a href={waLink('Hello Carenest, do you cover my area?')} target="_blank" rel="noreferrer">
              Ask us and we will check
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  useReveal()
  return (
    <>
      <title>Carenest Home Healthcare | Blood tests, IV infusions, nursing and doctor visits at home in the UAE</title>
      <Hero />
      <KeyServices />
      <PackageShowcase />
      <ServiceRail />
      <Licence />
      <Pledge />
      <Journey />
      <Areas />
      <EnquirySection
        title="Book a free nurse visit"
        text={`Tell us who needs care and where. A care coordinator calls you back, usually ${site.callbackPromise}, and a nurse visits at no charge before anything is agreed.`}
      />
    </>
  )
}
