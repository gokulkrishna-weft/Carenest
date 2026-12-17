import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ChevronRight, Clock, Mail, MapPin, Menu, Phone, TriangleAlert, X } from 'lucide-react'
import { nav, site, waLink } from '../data/site'
import { services } from '../data/services'
import { WhatsAppIcon } from './Icon'
import { EnquiryProvider } from './Enquiry'
import { useEnquiry } from '../lib/enquiry'

function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Carenest Home Healthcare, home page">
      <img src="/brand/logo-mark.png" alt="" width="430" height="370" />
      <span className="brand-text">
        <span className="brand-name">{site.name}</span>
        <span className="brand-desc">{site.descriptor}</span>
      </span>
    </Link>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const enquiry = useEnquiry()
  const [stuck, setStuck] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className={`header${stuck || open ? ' is-stuck' : ''}`}>
        <div className="wrap header-bar">
          <Brand />
          <nav className="nav" aria-label="Main">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <a className="header-phone" href={site.phoneHref}>
              <Phone size={18} aria-hidden="true" />
              {site.phone}
            </a>
            <button className="btn btn-primary btn-sm" type="button" onClick={() => enquiry.open()}>
              Request a callback
            </button>
          </div>
          <button
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>
      {open && (
        <div className="mobile-menu" id="mobile-menu">
          <nav aria-label="Main">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to}>
                {item.label}
                <ChevronRight size={22} aria-hidden="true" />
              </NavLink>
            ))}
            <NavLink to="/contact">
              Contact
              <ChevronRight size={22} aria-hidden="true" />
            </NavLink>
          </nav>
          <div className="btn-row">
            <a className="btn btn-ghost btn-block" href={site.phoneHref}>
              <Phone size={18} aria-hidden="true" />
              Call {site.phone}
            </a>
          </div>
        </div>
      )}
    </>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo" aria-label="Carenest home page">
              <img src="/brand/logo-mark.png" alt="" width="430" height="370" />
              <span>{site.name}</span>
            </Link>
            <p>
              Blood tests, IV infusions, nursing and doctor visits, delivered at home all over {site.region} by licensed
              healthcare professionals.
            </p>
          </div>
          <div className="footer-col">
            <h3>Services</h3>
            <ul>
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
              <li>
                <Link to="/services">All services</Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Carenest</h3>
            <ul>
              <li>
                <Link to="/about">About us</Link>
              </li>
              <li>
                <Link to="/how-it-works">How it works</Link>
              </li>
              <li>
                <Link to="/care-plans">Care plans and offers</Link>
              </li>
              <li>
                <Link to="/resources">Resources</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Reach us</h3>
            <ul className="footer-contact">
              <li>
                <Phone size={18} aria-hidden="true" />
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
              <li>
                <Mail size={18} aria-hidden="true" />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <MapPin size={18} aria-hidden="true" />
                <span>{site.address}</span>
              </li>
              <li>
                <Clock size={18} aria-hidden="true" />
                <span>{site.hours}</span>
              </li>
            </ul>
          </div>
        </div>
        <p className="footer-emergency">
          <TriangleAlert size={18} aria-hidden="true" />
          <span>
            Carenest is not an emergency service. For chest pain, breathing difficulty, stroke symptoms or serious
            injury, call 998 for an ambulance or go to the nearest hospital.
          </span>
        </p>
        <div className="footer-base">
          <span>
            © {new Date().getFullYear()} {site.name} {site.descriptor}
          </span>
          <span>
            <Link to="/admin">Team sign-in</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}

function ActionBar() {
  const enquiry = useEnquiry()
  return (
    <>
      <nav className="action-bar" aria-label="Quick contact">
        <a className="is-call" href={site.phoneHref}>
          <Phone size={18} aria-hidden="true" />
          Call
        </a>
        <a className="is-wa" href={waLink()} target="_blank" rel="noreferrer">
          <WhatsAppIcon size={18} />
          WhatsApp
        </a>
        <button className="is-enquire" type="button" onClick={() => enquiry.open()}>
          Request callback
        </button>
      </nav>
      <a className="wa-fab" href={waLink()} target="_blank" rel="noreferrer">
        <WhatsAppIcon size={30} />
        <span className="sr-only">Chat on WhatsApp</span>
      </a>
    </>
  )
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

export default function Layout() {
  return (
    <EnquiryProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollToTop />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <ActionBar />
    </EnquiryProvider>
  )
}
