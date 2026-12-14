import { Link } from 'react-router-dom'
import {
  BadgeCheck,
  ChevronRight,
  ClipboardList,
  Clock,
  FileCheck2,
  IdCard,
  MapPin,
  MessagesSquare,
  Phone,
  ShieldCheck,
  Stethoscope,
  UserCheck,
} from 'lucide-react'
import { photo, site, waLink } from '../data/site'
import { commitments } from '../data/content'
import Icon, { WhatsAppIcon } from '../components/Icon'
import { Seo } from '../components/Shared'
import useReveal from '../lib/useReveal'

const CHECKS = [
  { icon: FileCheck2, title: 'Qualifications', body: 'Certificates and DHA licence checked at the source.' },
  { icon: IdCard, title: 'Identity', body: 'Government ID and home address confirmed in person.' },
  { icon: MessagesSquare, title: 'References', body: 'We speak with previous employers and families.' },
  { icon: Stethoscope, title: 'Skills', body: 'A senior nurse watches their clinical and bedside skills.' },
  { icon: UserCheck, title: 'Supervised start', body: 'A supervisor visits during the first week of every placement.' },
]

export default function About() {
  useReveal()
  return (
    <>
      <Seo
        title="About Carenest"
        description="Carenest is a home healthcare team in Dubai. Learn why we started, what we promise every family and how we choose the people we send."
      />

      {/* Opening: words on the left, a cradle of photos on the right */}
      <section className="ab-top">
        <div className="wrap ab-top-grid">
          <div className="ab-top-copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">About</span>
            </nav>
            <h1>Good care belongs at home</h1>
            <p className="lede">
              Carenest is a {site.city} team of nurses, doctors, therapists and care coordinators. We bring clinical care
              to the people who need it, in the place they know best.
            </p>
            <ul className="ab-facts">
              <li>
                <b>8</b>
                <span>kinds of care at home</span>
              </li>
              <li>
                <b>24/7</b>
                <span>care team on call</span>
              </li>
              <li>
                <b>Free</b>
                <span>first nurse visit</span>
              </li>
            </ul>
          </div>

          <div className="ab-collage">
            <div className="ab-arch">
              <img
                src={photo('photo-1631217868264-e5b90bb7e133', 760, 940)}
                alt="A Carenest doctor smiling while reviewing notes with a patient"
              />
            </div>
            <div className="ab-round">
              <img src={photo('photo-1584515933487-779824d29309', 360, 360)} alt="" />
            </div>
            <div className="ab-note">
              <span>
                <ClipboardList size={20} aria-hidden="true" />
              </span>
              <p>
                <b>A written plan</b>
                for every family we care for
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why: one large statement, then the story */}
      <section className="section ab-why">
        <div className="wrap">
          <p className="ab-statement" data-reveal>
            People recover better, and age better, in the place they know. Our job is to make that safe.
          </p>
          <div className="ab-story" data-reveal-stagger>
            <h2>Why we started Carenest</h2>
            <div className="ab-story-cols">
              <p>
                Hospital stays are getting shorter and families are spread further apart. A parent comes home after
                surgery and the family is suddenly managing dressings, medicines and physiotherapy alone, often from
                another city or another country.
              </p>
              <p>
                Carenest fills that gap with clinical care that is organised, accountable and kind. Every family gets a
                written plan, a named coordinator and staff we would trust with our own parents.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The promise, written like a letter */}
      <section className="ab-letter-section">
        <div className="wrap">
          <div className="ab-letter" data-reveal="zoom">
            <div className="ab-letter-head">
              <img src="/brand/logo-mark.png" alt="" width="56" height="56" />
              <h2>Our promise to every family</h2>
            </div>
            <ul className="ab-promises" data-reveal-stagger>
              {commitments.map((c) => (
                <li key={c.title}>
                  <span className="ab-promise-ico">
                    <Icon name={c.icon} size={24} />
                  </span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </li>
              ))}
            </ul>
            <p className="ab-sign" data-reveal>The Carenest care team</p>
          </div>
        </div>
      </section>

      {/* Vetting: five checks, ending in a clearance */}
      <section className="section">
        <div className="wrap">
          <div className="ab-head" data-reveal-stagger>
            <h2>Five checks before anyone enters your home</h2>
            <p className="lede">Every nurse and caregiver passes all five, however experienced they are.</p>
          </div>
          <ol className="ab-checks" data-reveal-stagger>
            {CHECKS.map((c, i) => (
              <li key={c.title}>
                <span className="ab-check-ico">
                  <c.icon size={24} aria-hidden="true" />
                  <span className="ab-check-num">{i + 1}</span>
                </span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </li>
            ))}
          </ol>
          <p className="ab-cleared" data-reveal="zoom">
            <ShieldCheck size={22} aria-hidden="true" />
            Cleared for a first visit
          </p>
        </div>
      </section>

      {/* Where we work */}
      <section className="section ab-areas-section">
        <div className="wrap ab-areas">
          <div data-reveal="left">
            <h2>We come to you, across {site.city}</h2>
            <p className="lede">Homes, apartments and villas in these communities, and nearby. Just outside them? Ask and we will check.</p>
            <p className="ab-hours">
              <Clock size={18} aria-hidden="true" />
              {site.hours}
            </p>
          </div>
          <ul data-reveal-stagger>
            {site.areas.map((a) => (
              <li key={a}>
                <MapPin size={16} aria-hidden="true" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing */}
      <section className="section ab-end-section">
        <div className="wrap ab-end">
          <div className="ab-end-photo" data-reveal="left">
            <img
              src={photo('photo-1609220136736-443140cffec6', 900, 700)}
              alt="A smiling father carrying his two young children"
              loading="lazy"
            />
          </div>
          <div className="ab-end-copy" data-reveal-stagger>
            <BadgeCheck size={28} aria-hidden="true" />
            <h2>Tell us about your family</h2>
            <p className="lede">
              A care coordinator will listen, answer your questions and suggest what would help. There is no obligation.
            </p>
            <div className="btn-row">
              <Link className="btn btn-primary" to="/contact">
                Request a callback
              </Link>
              <a className="btn btn-wa" href={waLink()} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={20} />
                WhatsApp
              </a>
              <a className="btn btn-ghost" href={site.phoneHref}>
                <Phone size={18} aria-hidden="true" />
                Call
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
