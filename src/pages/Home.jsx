import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, PhoneCall } from 'lucide-react'
import { photo, site, waLink } from '../data/site'
import { getService, services } from '../data/services'
import { commitments } from '../data/content'
import Icon, { WhatsAppIcon } from '../components/Icon'
import { EnquirySection } from '../components/Enquiry'
import PackageShowcase from '../components/PackageShowcase'
import Licence from '../components/Licence'
import useReveal from '../lib/useReveal'

/* ---------- Hero ----------
   A night-time stage. The IV infusion photograph fills the right and its
   dark room runs into the page; the warm light on the nurse's face is the
   one accent colour, kept for what the visitor should notice first.

   The words change every few seconds: the promise first, then the services
   people come for most, each with its own button. Every headline is two
   short lines, so it fits a phone. */
const SLIDES = [
  {
    title: ['Healthcare', 'comes home.'],
    text: `Blood tests, IV infusions, nursing and doctor visits, given in your own home by licensed nurses and doctors, anywhere in ${site.region}.`,
    cta: 'Book a home visit',
    to: '',
    tag: {
      title: 'IV infusions at home',
      text: 'Given on prescription, monitored throughout',
      to: '/services/iv-infusion',
    },
  },
  {
    title: ['Blood tests,', 'at your door.'],
    text: 'Book a time that suits you. A trained professional collects the sample at home, and we take it to the laboratory and share your results.',
    cta: 'Book a blood test',
    to: '/services/blood-sample-collection#enquire',
    tag: {
      title: 'Home blood tests',
      text: 'Collected at home and taken to the laboratory',
      to: '/services/blood-sample-collection',
    },
  },
  {
    title: ['IV infusions,', 'at home.'],
    text: 'Prescribed IV treatment, given by a qualified nurse who checks you first and stays to monitor you until it is finished.',
    cta: 'Book an IV infusion',
    to: '/services/iv-infusion#enquire',
    tag: {
      title: 'Licensed professionals',
      text: 'Every nurse and doctor holds a valid DHA licence',
      to: '/about',
    },
  },
  {
    title: ['Nursing care,', 'day or night.'],
    text: 'Registered nurses for injections, dressings, care after surgery and long-term conditions, for an hour or around the clock.',
    cta: 'Book nursing care',
    to: '/services/home-nursing#enquire',
    tag: {
      title: 'Home nursing care',
      text: 'Short-term, long-term or after a hospital stay',
      to: '/services/home-nursing',
    },
  },
]
const HOLD = 8000 // how long each slide stays
const LEAVE = 650 // how long the old words take to leave

function useSlides() {
  const [i, setI] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [turned, setTurned] = useState(false) // after the first change the words swap quickly
  const [paused, setPaused] = useState(false)
  const swap = useRef(null)

  const go = () => {
    clearTimeout(swap.current)
    setLeaving(true)
    swap.current = setTimeout(() => {
      setI((n) => (n + 1) % SLIDES.length)
      setTurned(true)
      setLeaving(false)
    }, LEAVE)
  }

  useEffect(() => {
    if (paused) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const t = setTimeout(() => go(), HOLD + (turned ? 0 : 2500))
    return () => clearTimeout(t)
  }, [i, paused, turned])

  useEffect(() => () => clearTimeout(swap.current), [])
  return { i, leaving, turned, setPaused }
}

/* Under the banner: the services people come for most, one tap away */
const QUICK = [
  { slug: 'blood-sample-collection', name: 'Home blood tests', note: 'At a time that suits you' },
  { slug: 'iv-infusion', name: 'IV infusions', note: 'On prescription' },
  { slug: 'home-nursing', name: 'Nursing care', note: 'Short or long term' },
  { slug: 'doctor-home-visits', name: 'Doctor visits', note: 'Consultations at home' },
]

function QuickServices() {
  return (
    <nav className="h-quick" aria-label="Popular services">
      <ul>
        {QUICK.map((q) => {
          const s = getService(q.slug)
          if (!s) return null
          return (
            <li key={q.slug}>
              <Link to={`/services/${q.slug}`}>
                <span className="h-quick-icon">
                  <Icon name={s.icon} size={22} />
                </span>
                <span className="h-quick-text">
                  <b>{q.name}</b>
                  <small>{q.note}</small>
                </span>
              </Link>
            </li>
          )
        })}
        <li className="h-quick-all">
          <Link to="/services">
            All {services.length} services
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </li>
      </ul>
    </nav>
  )
}

function Hero() {
  const { i, leaving, turned, setPaused } = useSlides()
  const slide = SLIDES[i]
  // The first slide rises in with the page; later ones swap quickly
  const enter = turned ? 'h-swap' : 'h-rise'
  return (
    <section className="h-hero">
      <div className="h-hero-stage">
        <img
          className="h-hero-photo"
          src={photo('nurse-iv', 1600, 2400)}
          width="1600"
          height="2400"
          alt="A Carenest nurse in a hijab and face mask checks an IV infusion before giving it"
          fetchPriority="high"
        />
        <div
          className={`wrap h-hero-copy${leaving ? ' is-leaving' : ''}`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* Screen readers hear the promise once, not every change */}
          <h1 aria-label={SLIDES[0].title.join(' ')}>
            {slide.title.map((line, n) => (
              <span className="h-line" key={`${i}-${n}`} aria-hidden="true">
                <span style={{ '--i': n }}>{line}</span>
              </span>
            ))}
          </h1>
          <p className={`h-hero-lede ${enter}`} key={`t${i}`} style={{ '--d': turned ? '0.3s' : '0.55s' }}>
            {slide.text}
          </p>
          <div className={`btn-row ${enter}`} key={`b${i}`} style={{ '--d': turned ? '0.45s' : '0.7s' }}>
            {slide.to ? (
              <Link className="btn h-btn-lit" to={slide.to}>
                {slide.cta}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ) : (
              <a className="btn h-btn-lit" href="#enquire">
                {slide.cta}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            )}
            <a className="btn btn-outline-light h-hero-wa" href={waLink()} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={20} />
              Chat on WhatsApp
            </a>
          </div>
          <p className="h-hero-promise h-rise" style={{ '--d': '0.85s' }}>
            <PhoneCall size={18} aria-hidden="true" />A coordinator calls you back {site.callbackPromise}.
          </p>
        </div>
        {/* The tag on the photograph changes with the words */}
        <Link
          className={`h-hero-tag ${enter}${leaving ? ' is-leaving' : ''}`}
          key={`g${i}`}
          style={{ '--d': turned ? '0.55s' : '1.1s' }}
          to={slide.tag.to}
        >
          <span>{slide.tag.title}</span>
          {slide.tag.text}
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <div className="wrap h-hero-book h-rise" style={{ '--d': '1s' }}>
        <QuickServices />
      </div>
    </section>
  )
}

/* ---------- Below the hero ---------- */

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
