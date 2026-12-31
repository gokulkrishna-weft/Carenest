import { Link, useSearchParams } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { site } from '../data/site'
import { packages, packagesByCategory } from '../data/packages'
import { Seo } from '../components/Shared'
import useReveal from '../lib/useReveal'
import { PackageCard, PackageEvery, PackageGift } from '../components/PackageShowcase'
import '../styles/packages.css'

/* Every care plan (/care-plans), grouped by category, with a filter to
   show one category. Plans come from data/packages.js. */

const toKey = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-')

// "All" lists every package in one grid until there are enough to group
const GROUP_FROM = 9

export default function Packages() {
  useReveal()
  const [params] = useSearchParams()
  const key = params.get('category')
  const active = packagesByCategory.find((c) => toKey(c.name) === key)
  const shown = active
    ? [active]
    : packages.length >= GROUP_FROM
      ? packagesByCategory
      : [{ name: 'All care plans', items: packages, hidden: true }]

  return (
    <div className="pka">
      <Seo
        title={`Care plans in ${site.region}`}
        description="Home care plans with starting prices: visits, care after a hospital stay, daily shifts and live-in care."
      />

      <div className="wrap">
        {/* The introduction and the offer share one row, so the plans start high on the screen */}
        <div className="pka-top">
          <header className="pka-head">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">Care plans</span>
            </nav>
            <h1>Care plans</h1>
            <p>
              {packages.length} plans, from a single visit to a caregiver who lives in. Choose one to see what it
              includes and book it.
            </p>
          </header>
          <PackageGift />
        </div>

        {/* With only a few plans they are all on screen already, so there is nothing to filter */}
        {(active || packages.length >= GROUP_FROM) && (
          <nav className="pka-filter" aria-label="Filter plans by category">
            <Link to="/care-plans" aria-current={active ? undefined : 'page'}>
              All <span>{packages.length}</span>
            </Link>
            {packagesByCategory.map((c) => (
              <Link
                key={c.name}
                to={`/care-plans?category=${toKey(c.name)}`}
                aria-current={active === c ? 'page' : undefined}
              >
                {c.name} <span>{c.items.length}</span>
              </Link>
            ))}
          </nav>
        )}

        {shown.map((c) => (
          <section key={c.name} className="pka-group" aria-labelledby={`pka-${toKey(c.name)}`}>
            <h2 id={`pka-${toKey(c.name)}`} className={c.hidden ? 'sr-only' : undefined}>
              {c.name}
            </h2>
            <ul className="pk-grid" data-reveal-stagger>
              {c.items.map((p) => (
                <PackageCard key={p.slug} pack={p} />
              ))}
            </ul>
          </section>
        ))}

        <div className="pka-foot">
          <PackageEvery />
          <p className="pk-note">
            Starting prices in UAE dirhams. Your exact price depends on the care needed and is confirmed in writing
            after the free nurse visit.
          </p>
        </div>
      </div>
    </div>
  )
}
