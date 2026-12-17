import { Link } from 'react-router-dom'
import { ArrowRight, Check, ClipboardCheck, Clock, Gift, ReceiptText, Stethoscope } from 'lucide-react'
import { featuredPackages, packages } from '../data/packages'
import { photo } from '../data/site'
import '../styles/packages.css'

/* The care packages, advertised on the home page straight after the hero:
   the four featured ones, and a link to all of them (/packages). Each card
   opens that package's booking page (/packages/:slug). Data lives in
   data/packages.js. */

// What comes with every package (the same promises as data/content.js)
const EVERY = [
  { icon: Stethoscope, text: 'A free nurse visit first' },
  { icon: ClipboardCheck, text: 'A written care plan' },
  { icon: ReceiptText, text: 'Costs agreed in writing before care starts' },
]

/* One package card. The whole card is clickable: the link's ::after covers it. */
export function PackageCard({ pack }) {
  return (
    <li className={`pk-card tone-${pack.tone}`}>
      <img
        className="pk-photo"
        src={`/photos/${pack.photo}.jpg`}
        alt=""
        loading="lazy"
        style={{ objectPosition: pack.photoAt }}
      />
      <p className="pk-fit">{pack.fit}</p>
      <h3>{pack.name}</h3>
      <p className="pk-price">
        <span className="pk-from">From</span>
        <b>
          <small>AED</small> {pack.price.from.toLocaleString('en-US')}
        </b>
        <span className="pk-per">{pack.price.per}</span>
      </p>
      <p className="pk-hours">
        <Clock size={16} aria-hidden="true" />
        {pack.hours}
      </p>
      <ul className="pk-incl">
        {pack.includes.slice(0, 3).map((item) => (
          <li key={item}>
            <Check size={17} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <div className="pk-foot">
        <Link className="btn pk-btn" to={`/packages/${pack.slug}`}>
          View package
          <span className="sr-only">: {pack.name.toLowerCase()}</span>
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </li>
  )
}

/* Carenest's own offer, wherever packages are booked */
export function PackageGift() {
  return (
    <aside className="pk-gift" aria-label="Offer">
      <span className="pk-gift-icon" aria-hidden="true">
        <Gift size={22} />
      </span>
      <div className="pk-gift-text">
        <b>A free lipid profile for someone you love</b>
        <p>Book a package for yourself, and a loved one gets a free lipid profile, collected at home.</p>
      </div>
      <img className="pk-gift-photo" src={photo('lab-tubes')} alt="" loading="lazy" />
    </aside>
  )
}

/* What every package includes, under the cards */
export function PackageEvery() {
  return (
    <ul className="pk-every">
      <li className="pk-every-title">Every package includes</li>
      {EVERY.map(({ icon: Ico, text }) => (
        <li key={text}>
          <Ico size={18} aria-hidden="true" />
          {text}
        </li>
      ))}
    </ul>
  )
}

export default function PackageShowcase() {
  return (
    <section className="section pk" aria-labelledby="pk-title">
      <div className="wrap">
        <div className="pk-head" data-reveal>
          <div>
            <h2 id="pk-title">Care packages for every family</h2>
            <p>
              From a single visit to a caregiver who lives in. Every package starts with a free nurse visit and a
              written plan.
            </p>
          </div>
          <Link className="pk-all" to="/packages">
            {packages.length > featuredPackages.length ? `See all ${packages.length} packages` : 'See all packages'}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <ul className="pk-grid" data-reveal-stagger>
          {featuredPackages.map((p) => (
            <PackageCard key={p.slug} pack={p} />
          ))}
        </ul>

        <div data-reveal>
          <PackageEvery />
        </div>
        <p className="pk-note">
          Starting prices in UAE dirhams. Your exact price depends on the care needed and is confirmed in writing after
          the free nurse visit.
        </p>
      </div>
    </section>
  )
}
