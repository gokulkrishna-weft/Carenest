import { Link } from 'react-router-dom'
import { BadgePercent, CalendarRange, Check, ChevronRight, Gift, Minus, Phone } from 'lucide-react'
import { site, waLink } from '../data/site'
import { faqs, offers, plans } from '../data/content'
import { WhatsAppIcon } from '../components/Icon'
import { CheckList, Faq, Seo } from '../components/Shared'
import useReveal from '../lib/useReveal'

/* How much of the day each plan covers, drawn as a 24-hour dial */
const DIAL = {
  visit: { arcs: [2], label: '1–2', unit: 'hours a visit' },
  shift: { arcs: [12, 8], label: '8–12', unit: 'hours a day' },
  'live-in': { arcs: [24], label: '24', unit: 'hours a day' },
}

function Dial({ slug }) {
  const d = DIAL[slug]
  const r = 52
  const c = 2 * Math.PI * r
  return (
    <div className="pl-dial" aria-hidden="true">
      <svg viewBox="0 0 128 128">
        <circle className="pl-dial-track" cx="64" cy="64" r={r} />
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * 2 * Math.PI - Math.PI / 2
          return (
            <circle
              key={i}
              className="pl-dial-tick"
              cx={64 + Math.cos(a) * 38}
              cy={64 + Math.sin(a) * 38}
              r={i % 6 === 0 ? 1.8 : 1}
            />
          )
        })}
        {d.arcs.map((h, i) => (
          <circle
            key={h}
            className={`pl-dial-arc${i === 0 && d.arcs.length > 1 ? ' is-soft' : ''}`}
            cx="64"
            cy="64"
            r={r}
            strokeDasharray={`${(h / 24) * c} ${c}`}
            style={{ '--len': (h / 24) * c, '--c': c }}
          />
        ))}
      </svg>
      <span className="pl-dial-label">
        <b>{d.label}</b>
        <small>{d.unit}</small>
      </span>
    </div>
  )
}

const ROWS = [
  ['Injections, dressings and vitals', [true, true, true]],
  ['Doctor, physiotherapy and lab visits', [true, 'Add on', 'Add on']],
  ['Personal care and mobility help', [false, true, true]],
  ['Meals and feeding support', [false, true, true]],
  ['Update on WhatsApp', ['After each visit', 'After each shift', 'After each shift']],
  ['Weekly supervisor review', [false, true, true]],
  ['Night-time monitoring', [false, false, true]],
  ['Backup caregiver assigned', [false, false, true]],
  ['Priority line to your coordinator', [false, false, true]],
]

function Cell({ v }) {
  if (v === true)
    return (
      <span className="pl-yes">
        <Check size={18} strokeWidth={2.5} aria-hidden="true" />
        <span className="sr-only">Included</span>
      </span>
    )
  if (v === false)
    return (
      <span className="pl-no">
        <Minus size={18} aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    )
  return <span className="pl-text">{v}</span>
}

const OFFER_TAGS = [
  { icon: Gift, tag: 'Free' },
  { icon: CalendarRange, tag: '2 or 4 weeks' },
  { icon: BadgePercent, tag: '3+ months' },
]

export default function Plans() {
  useReveal()
  return (
    <>
      <Seo
        title="Care plans and offers"
        description="Compare Carenest care plans in Dubai: visit care, shift care and 24-hour live-in care. Every plan starts with a free nurse assessment and a written quote."
      />

      <section className="pl-top">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">Care plans</span>
          </nav>
          <h1>Choose how much help you need</h1>
          <p className="lede">
            Three plans, from a single visit to care around the clock. Each starts with a free nurse visit and a written
            quote, and you can switch plans as needs change.
          </p>
        </div>
      </section>

      <section className="pl-plans-section">
        <div className="wrap">
          <ul className="pl-plans">
            {plans.map((p) => (
              <li key={p.slug} className={`pl-plan${p.featured ? ' is-featured' : ''}`}>
                {p.featured && <span className="pl-flag">Chosen by most families</span>}
                <Dial slug={p.slug} />
                <h2>{p.name}</h2>
                <p className="pl-fit">{p.fit}</p>
                <p className="pl-summary">{p.summary}</p>
                <CheckList items={p.includes} />
                <div className="pl-foot">
                  <Link className={`btn btn-block ${p.featured ? 'btn-light' : 'btn-primary'}`} to="/contact">
                    Get a quote
                  </Link>
                  <span>Priced after a free assessment</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section pl-compare-section">
        <div className="wrap">
          <div className="pl-head" data-reveal-stagger>
            <h2>Compare the plans</h2>
            <p className="lede">Every plan includes a free nurse assessment and one coordinator you can call.</p>
          </div>
          <div className="pl-table-wrap" data-reveal>
            <table className="pl-table">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">What is included</span>
                  </th>
                  {plans.map((p) => (
                    <th key={p.slug} scope="col" className={p.featured ? 'is-featured' : ''}>
                      {p.name}
                      <small>{p.hours}</small>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([label, vals]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {vals.map((v, i) => (
                      <td key={i} className={plans[i].featured ? 'is-featured' : ''} data-plan={plans[i].name}>
                        <Cell v={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section pl-offers-section">
        <div className="wrap">
          <div className="pl-head" data-reveal-stagger>
            <h2>Current offers</h2>
            <p className="lede">Ask your coordinator which ones apply to your family.</p>
          </div>
          <ul className="pl-offers" data-reveal-stagger="left">
            {offers.map((o, i) => {
              const t = OFFER_TAGS[i % OFFER_TAGS.length]
              return (
                <li key={o.title} className="pl-ticket">
                  <div className="pl-ticket-stub">
                    <t.icon size={26} aria-hidden="true" />
                    <span>{t.tag}</span>
                  </div>
                  <div className="pl-ticket-body">
                    <h3>{o.title}</h3>
                    <p>{o.body}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap pl-billing" data-reveal-stagger>
          <div>
            <h2>How pricing works</h2>
            <ol className="pl-price-steps" data-reveal-stagger>
              <li>
                <b>A free visit at home</b>
                <span>A nurse sees what is needed before any price is given.</span>
              </li>
              <li>
                <b>A written quote</b>
                <span>The full cost, in writing. Nothing starts until you agree.</span>
              </li>
              <li>
                <b>A clear invoice</b>
                <span>Weekly or monthly. Pay by card, bank transfer or a secure link.</span>
              </li>
            </ol>
          </div>
          <Faq
            items={[
              faqs[3],
              {
                q: 'Is there a minimum booking period?',
                a: 'No. Visit care is booked per visit. Shift and live-in care can be stopped or changed with one day’s notice.',
              },
              {
                q: 'How do we pay?',
                a: 'You receive a clear invoice each week or month and can pay by card or bank transfer, or online through a secure payment link.',
              },
              faqs[4],
            ]}
          />
        </div>
      </section>

      <section className="pl-end-section">
        <div className="wrap">
          <div className="pl-end" data-reveal="zoom">
            <div>
              <h2>Get a written quote</h2>
              <p>Tell us what you need. A coordinator calls, usually {site.callbackPromise}, and books the free nurse visit.</p>
            </div>
            <div className="btn-row">
              <Link className="btn btn-light" to="/contact">
                Request a quote
              </Link>
              <a className="btn btn-wa" href={waLink()} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={20} />
                WhatsApp
              </a>
              <a className="btn btn-outline-light" href={site.phoneHref}>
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
