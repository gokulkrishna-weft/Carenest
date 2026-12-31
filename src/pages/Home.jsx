import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, PhoneCall } from 'lucide-react'
import { photo, site, waLink } from '../data/site'
import { services } from '../data/services'
import { commitments } from '../data/content'
import Icon, { WhatsAppIcon } from '../components/Icon'
import { EnquirySection } from '../components/Enquiry'
import { HeroOffer } from '../components/Offers'
import PackageShowcase from '../components/PackageShowcase'
import Licence from '../components/Licence'
import { useLiveOffers } from '../lib/offers'
import useReveal from '../lib/useReveal'

/* The words change every few seconds: the promise first, then the services
   people come for most, each with its own button, photograph and card.
   Every headline is a full sentence that fits two lines on a computer. */
const SLIDES = [
  {
    title: 'Skilled healthcare that comes home to your family.',
    text: 'Registered nurses, doctors, physiotherapists and caregivers at your door.',
    cta: 'Request a callback',
    to: '',
    img: 'nurse-portrait',
    at: '50% 22%',
    alt: 'A smiling nurse in a red hijab and blue scrubs with a stethoscope',
    tag: {
      icon: 'BadgeCheck',
      title: 'Licensed nurses and doctors',
      text: 'Qualified professionals at your door',
      to: '/about',
    },
  },
  {
    title: 'IV infusions given safely in the comfort of your home.',
    text: 'Prescribed IV treatment, given by a qualified nurse who checks you first and stays to monitor you until it is finished.',
    cta: 'Book an IV infusion',
    to: '/services/iv-infusion#enquire',
    img: 'iv-drip',
    at: '50% 18%',
    alt: 'Two IV infusion bags hanging from a drip stand',
    tag: {
      icon: 'Droplet',
      title: 'IV infusions at home',
      text: 'On prescription, with monitoring',
      to: '/services/iv-infusion',
    },
  },
  {
    title: 'Blood tests taken at home, at a time that suits you.',
    text: 'A trained professional collects the sample at home, and we take it to the laboratory and share your results.',
    cta: 'Book a blood test',
    to: '/services/blood-sample-collection#enquire',
    img: 'lab-tubes',
    at: '50% 50%',
    alt: 'Labelled blood sample tubes in a rack, ready for the laboratory',
    tag: {
      icon: 'TestTubeDiagonal',
      title: 'Home blood tests',
      text: 'Collected at home, results shared',
      to: '/services/blood-sample-collection',
    },
  },
  {
    title: 'Doctor visits at home, for consultations and checks.',
    text: 'Medical consultations and assessments in your own home, by qualified doctors, so you do not have to travel to a clinic.',
    cta: 'Book a doctor visit',
    to: '/services/doctor-home-visits#enquire',
    img: 'doctor-visit',
    at: '58% 50%',
    alt: 'A doctor listening to a patient’s chest with a stethoscope',
    tag: {
      icon: 'Stethoscope',
      title: 'Doctor home visits',
      text: 'Consultations and checks at home',
      to: '/services/doctor-home-visits',
    },
  },
]
const HOLD = 8000 // how long each slide stays
const LEAVE = 600 // how long the old words take to leave

function useSlides() {
  const [i, setI] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [turned, setTurned] = useState(false) // after the first change the words come in sooner
  const [paused, setPaused] = useState(false)
  const swap = useRef(null)

  useEffect(() => {
    if (paused) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const t = setTimeout(
      () => {
        setLeaving(true)
        swap.current = setTimeout(() => {
          setI((n) => (n + 1) % SLIDES.length)
          setTurned(true)
          setLeaving(false)
        }, LEAVE)
      },
      HOLD + (turned ? 0 : 2000),
    )
    return () => clearTimeout(t)
  }, [i, paused, turned])

  useEffect(() => () => clearTimeout(swap.current), [])
  return { i, leaving, turned, setPaused }
}

function Hero() {
  // The strip under the hero shows the leading offer; with no offer running it
  // falls back to the list of services.
  const live = useLiveOffers()
  const { i, leaving, turned, setPaused } = useSlides()
  const slide = SLIDES[i]
  const pause = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
  }
  const lead = live.find((o) => o.inBar) || live[0]
  return (
    <section className="hero">
      <div className="hero-stage">
        <img className="hero-sky" src={photo('hero-skyline', 1672, 941)} alt="" fetchPriority="high" />
        <div className="wrap hero-grid">
          <div className={`hero-copy${leaving ? ' is-leaving' : ''}`} {...pause}>
            <p className="hero-live hero-rise" style={{ '--d': '0.05s' }}>
              <span className="hero-dot" aria-hidden="true" />
              Care team on call now in {site.city}
            </p>
            {/* Each word rises from behind a mask; the label keeps the heading readable as one sentence */}
            <h1 key={`h${i}`} aria-label={slide.title}>
              {slide.title.split(' ').map((word, n) => (
                <span key={n} aria-hidden="true">
                  <span className="hero-word">
                    <span style={{ '--i': n }}>{word}</span>
                  </span>{' '}
                </span>
              ))}
            </h1>
            <p key={`p${i}`} className="hero-lede hero-rise" style={{ '--d': turned ? '0.35s' : '0.8s' }}>
              {slide.text}
            </p>
            {/* The callback promise sits with the buttons, where it answers "what happens if I press this?" */}
            <div className="hero-act hero-rise" style={{ '--d': '0.95s' }}>
              <div key={`b${i}`} className="btn-row hero-rise" style={{ '--d': turned ? '0.45s' : '0s' }}>
                {slide.to ? (
                  <Link className="btn btn-primary" to={slide.to}>
                    {slide.cta}
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                ) : (
                  <a className="btn btn-primary" href="#enquire">
                    {slide.cta}
                    <ArrowRight size={18} aria-hidden="true" />
                  </a>
                )}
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

          {/* An arched window, the shape of the arches in homes across the UAE.
              The photograph inside follows the words; the card names the service. */}
          <div className="hero-visual" {...pause}>
            <span className="hv-echo" aria-hidden="true" />
            <div className="hv-arch">
              {SLIDES.map((sl, n) => (
                <img
                  key={sl.img}
                  className={`hero-shot${n === i ? ' is-on' : ''}`}
                  src={photo(sl.img)}
                  alt={n === i ? sl.alt : ''}
                  aria-hidden={n === i ? undefined : true}
                  style={{ objectPosition: sl.at }}
                  fetchPriority={n === 0 ? 'high' : undefined}
                />
              ))}
            </div>
            <Link key={`t${i}`} className={`hv-card${leaving ? ' is-leaving' : ''}`} to={slide.tag.to}>
              <span className="hv-card-icon" aria-hidden="true">
                <Icon name={slide.tag.icon} size={22} />
              </span>
              <span className="hv-card-text">
                <b>{slide.tag.title}</b>
                <small>{slide.tag.text}</small>
              </span>
              <ArrowUpRight className="hv-card-go" size={18} aria-hidden="true" />
            </Link>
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

/* 2. Every service as a rail of tall photographs that runs off the edge of
      the page, in Carenest's own order. Where each photograph's subject sits: */
const RAIL_FOCUS = {
  'blood-sample-collection': '50% 45%',
  'iv-infusion': '50% 25%',
  'home-nursing': '50% 25%',
  'elder-care': '62% 50%',
  'wound-care': '45% 55%',
  'post-operative-care': '44% 50%',
  'doctor-home-visits': '50% 40%',
  'chronic-disease-management': '58% 50%',
  'medication-administration': '52% 45%',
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

// Some of the Dubai communities we visit most, spread across the city
const DUBAI_AREAS = [
  'Dubai Marina',
  'Downtown Dubai',
  'Palm Jumeirah',
  'Jumeirah',
  'Business Bay',
  'Al Barsha',
  'Deira',
  'Mirdif',
  'Arabian Ranches',
  'Jumeirah Village Circle',
]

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
          <h2 id="hm-areas-title">We come to you, all over Dubai</h2>
          <ul className="hm-areas-list">
            {DUBAI_AREAS.map((a) => (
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
