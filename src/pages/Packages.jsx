import { Link, useSearchParams } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { site } from '../data/site'
import { packages, packagesByCategory } from '../data/packages'
import { Seo } from '../components/Shared'
import useReveal from '../lib/useReveal'
import { PackageCard, PackageEvery, PackageGift } from '../components/PackageShowcase'
import '../styles/packages.css'

/* Every care package (/packages), grouped by category, with a filter to
   show one category. Packages come from data/packages.js. */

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
      : [{ name: 'All packages', items: packages, hidden: true }]

  return (
    <div className="pka">
      <Seo
        title={`Care packages in ${site.region}`}
        description="Home care packages with starting prices: visits, care after a hospital stay, daily shifts and live-in care."
      />

      <div className="wrap">
        <header className="pka-head">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">Care packages</span>
          </nav>
          <h1>Care packages</h1>
          <p>
            {packages.length} packages, from a single visit to a caregiver who lives in. Choose one to see what it
            includes and book it.
          </p>
        </header>

        <PackageGift />

        {packagesByCategory.length > 1 && (
          <nav className="pka-filter" aria-label="Filter packages by category">
            <Link to="/packages" aria-current={active ? undefined : 'page'}>
              All <span>{packages.length}</span>
            </Link>
            {packagesByCategory.map((c) => (
              <Link
                key={c.name}
                to={`/packages?category=${toKey(c.name)}`}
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
