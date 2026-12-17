import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight, Check, ChevronRight, Clock } from 'lucide-react'
import { site } from '../data/site'
import { formatPrice, getPackage, packages, relatedPackages } from '../data/packages'
import { Seo } from '../components/Shared'
import useReveal from '../lib/useReveal'
import PackageBooking from '../components/PackageBooking'
import { PackageCard, PackageGift } from '../components/PackageShowcase'
import '../styles/package-page.css'

/* One care package (/packages/:slug). Every package uses this one template,
   filled from data/packages.js. The first screen is split in two: the
   package's photo with its name, price and inclusions on the left, and the
   booking form on the right. Details and other packages follow. */

const STEPS = [
  { title: 'A coordinator calls you', text: `Usually ${site.callbackPromise}, to understand what is needed.` },
  { title: 'A nurse visits, free', text: 'At home, to assess the care before anything starts.' },
  { title: 'Your price, in writing', text: 'The exact cost and the care plan, before anything is booked.' },
]

export default function PackageDetail() {
  const { slug } = useParams()
  const pack = getPackage(slug)
  if (!pack) return <Navigate to="/packages" replace />
  return <PackagePage key={pack.slug} pack={pack} />
}

function PackagePage({ pack }) {
  useReveal()
  const price = formatPrice(pack.price)
  const name = pack.name.toLowerCase()
  const others = relatedPackages(pack)

  return (
    <>
      <Seo title={`Book ${name} in ${site.region}`} description={`${pack.summary} From ${price} ${pack.price.per}.`} />

      <section className={`px tone-${pack.tone}`} aria-labelledby="px-title">
        <div className="px-media">
          <img src={`/photos/${pack.photo}.jpg`} alt="" style={{ objectPosition: pack.photoAt }} fetchPriority="high" />
          <div className="px-media-in">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link to="/packages">Care packages</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">{pack.name}</span>
            </nav>

            <div className="px-info">
              <p className="px-fit">{pack.fit}</p>
              <h1 id="px-title">{pack.name}</h1>
              <p className="px-summary">{pack.summary}</p>
              <div className="px-price">
                <p>
                  <span>From</span>
                  <b>
                    <small>AED</small> {pack.price.from.toLocaleString('en-US')}
                  </b>
                  <span>{pack.price.per}</span>
                </p>
                <p className="px-hours">
                  <Clock size={16} aria-hidden="true" />
                  {pack.hours}
                </p>
              </div>
              <ul className="px-incl" aria-label="Included">
                {pack.includes.map((item) => (
                  <li key={item}>
                    <Check size={15} strokeWidth={3} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="px-form" id="book">
          <PackageBooking pack={pack} />
        </div>
      </section>

      <section className="section px-more">
        <div className="wrap px-gift">
          <PackageGift />
        </div>
        <div className="wrap px-more-grid">
          {/* On phones the photo is shorter, so what is included is listed here */}
          <div className="px-incl-mobile">
            <h2>What {name} includes</h2>
            <ul>
              {pack.includes.map((item) => (
                <li key={item}>
                  <Check size={17} strokeWidth={3} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="px-who" data-reveal>
            <h2>Who {name} suits</h2>
            <ul>
              {pack.whoFor.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
          <div className="px-how" data-reveal>
            <h2>What happens after you book</h2>
            <ol>
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <span aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="px-cost">
              {price} {pack.price.per} is the starting price. Your exact price depends on who comes, how often and for
              how long.
            </p>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="px-others" aria-labelledby="px-others-title">
          <div className="wrap">
            <div className="px-others-head">
              <h2 id="px-others-title">Other packages</h2>
              <Link className="px-all" to="/packages">
                See all {packages.length} packages
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <ul className="pk-grid px-pk-grid">
              {others.map((p) => (
                <PackageCard key={p.slug} pack={p} />
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
