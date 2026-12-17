import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, Phone, ShieldCheck } from 'lucide-react'
import { site, waLink } from '../data/site'
import { commitments } from '../data/content'
import { WhatsAppIcon } from '../components/Icon'
import { Seo } from '../components/Shared'
import Licence from '../components/Licence'
import useReveal from '../lib/useReveal'
import '../styles/about.css'

const CHECKS = [
  { title: 'Qualifications', body: 'Certificates and DHA licence checked at the source.' },
  { title: 'Identity', body: 'Government ID and home address confirmed in person.' },
  { title: 'References', body: 'We speak with previous employers and families.' },
  { title: 'Skills', body: 'A senior nurse watches their clinical and bedside skills.' },
  { title: 'Supervised start', body: 'A supervisor visits during the first week of every placement.' },
]

export default function About() {
  useReveal()
  return (
    <>
      <Seo
        title="About Carenest"
        description="Carenest Home Healthcare brings quality healthcare closer to patients across the UAE through professional, compassionate and personalised care at home."
      />

      {/* Opening: the heading held in the two-tone arc from the logo's hands,
          drawn as the page loads */}
      <section className="abx-hero">
        <div className="wrap abx-hero-inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">About</span>
          </nav>
          <div className="abx-cradle">
            <h1>
              <span>Good care</span> <span>belongs at home</span>
            </h1>
            <svg className="abx-arc" viewBox="0 0 560 100" aria-hidden="true">
              <path d="M6 6 A274 88 0 0 0 272 94" pathLength="1" />
              <path d="M554 6 A274 88 0 0 1 288 94" pathLength="1" />
            </svg>
          </div>
          <p className="abx-hero-lede">
            Carenest Home Healthcare is dedicated to bringing quality healthcare services closer to patients through
            professional, compassionate and personalised care at home.
          </p>
          <ul className="abx-hero-facts">
            <li>
              <b>Blood tests, IV infusions, nursing and more</b>
              <Link to="/services">
                See them all <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </li>
            <li>
              <b>Care team on call</b>
              <span>24 hours, every day</span>
            </li>
            <li>
              <b>Free first nurse visit</b>
              <span>before any care starts</span>
            </li>
          </ul>
        </div>
      </section>

      {/* What we believe: Carenest's own words */}
      <section className="section abx-why">
        <div className="wrap abx-why-grid">
          <h2 data-reveal>What we believe</h2>
          <div className="abx-why-copy" data-reveal-stagger>
            <p className="abx-why-big">
              We believe that healthcare should be accessible, convenient and centred around individual needs.
            </p>
            <p>
              Our approach combines clinical professionalism, patient safety and compassionate service to deliver
              reliable healthcare beyond traditional medical settings.
            </p>
            <p>
              From home blood sample collection and IV infusion services to comprehensive nursing and patient care,
              Carenest aims to make quality healthcare more accessible, comfortable and dependable.
            </p>
          </div>
        </div>
      </section>

      <Licence />

      {/* The promise, set like a signed letter */}
      <section className="section abx-promise">
        <div className="wrap abx-promise-grid">
          <header className="abx-promise-head" data-reveal>
            <img src="/brand/logo-mark.png" alt="" width="52" height="52" />
            <h2>Our promise to every family</h2>
          </header>
          <div className="abx-promise-body">
            <ul className="abx-promises" data-reveal-stagger>
              {commitments.map((c) => (
                <li key={c.title}>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </li>
              ))}
            </ul>
            <p className="abx-sign" data-reveal>
              The Carenest care team
            </p>
          </div>
        </div>
      </section>

      <Checks />

      {/* Closing */}
      <section className="section abx-end">
        <div className="wrap abx-end-grid">
          <div className="abx-end-copy" data-reveal>
            <h2>Tell us about your family</h2>
            <p>
              A care coordinator will listen, answer your questions and suggest what would help. There is no obligation.
            </p>
          </div>
          <div className="abx-end-actions" data-reveal>
            <div className="btn-row">
              <Link className="btn btn-primary" to="/contact">
                Request a callback
              </Link>
              <a className="btn btn-wa" href={waLink()} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={20} />
                WhatsApp
              </a>
            </div>
            <p className="abx-end-call">
              <Phone size={18} aria-hidden="true" />
              <span>
                Or call <a href={site.phoneHref}>{site.phone}</a>
              </span>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

/* The five checks. As the list scrolls up the screen a line runs down through
   the steps, lighting each one, and ends on "Cleared for a first visit".
   The line follows the scroll position; with reduced motion it is drawn in full. */
function Checks() {
  const track = useRef(null)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const steps = Array.from(el.querySelectorAll('[data-step]'))
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    // Centre of a step's numbered node, measured from the top of the track
    // (the track is the nodes' offset parent)
    const centre = (step) => {
      const node = step.querySelector('.abx-node')
      return node.offsetTop + node.offsetHeight / 2
    }

    const update = () => {
      frame = 0
      const first = centre(steps[0])
      const length = centre(steps.at(-1)) - first
      const reach = still.matches ? length : window.innerHeight * 0.62 - el.getBoundingClientRect().top - first
      const fill = Math.min(length, Math.max(0, reach))
      el.style.setProperty('--line-top', `${first}px`)
      el.style.setProperty('--line', `${length}px`)
      el.style.setProperty('--fill', `${fill}px`)
      steps.forEach((step) => step.toggleAttribute('data-lit', centre(step) - first <= fill + 1))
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

  return (
    <section className="abx-checks-section">
      <div className="wrap abx-checks-grid">
        <div className="abx-checks-head" data-reveal>
          <h2>Five checks before anyone enters your home</h2>
          <p>Every nurse and caregiver passes all five, however experienced they are.</p>
        </div>
        <div className="abx-track" ref={track}>
          <ol className="abx-checks">
            {CHECKS.map((c, i) => (
              <li key={c.title} data-step>
                <span className="abx-node" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="abx-cleared" data-step>
            <span className="abx-node" aria-hidden="true">
              <ShieldCheck size={20} />
            </span>
            <b>Cleared for a first visit</b>
          </p>
        </div>
      </div>
    </section>
  )
}
