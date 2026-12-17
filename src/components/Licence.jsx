import { ShieldCheck } from 'lucide-react'
import { site } from '../data/site'
import '../styles/licence.css'

/* The DHA licence: a seal beside a short statement. The licence number is
   shown once it is filled in (site.dhaLicence in data/site.js).
   Draft wording: confirm with Carenest before launch. */

const POINTS = [
  'A DHA-licensed home healthcare provider',
  'Every clinician holds a valid professional licence',
  'Care follows approved clinical guidelines and safety protocols',
]

function Seal() {
  return (
    <svg className="lic-seal" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <path id="lic-ring" d="M 100 100 m -76 0 a 76 76 0 1 1 152 0 a 76 76 0 1 1 -152 0" />
      </defs>
      <circle cx="100" cy="100" r="96" className="lic-seal-edge" />
      <circle cx="100" cy="100" r="60" className="lic-seal-core" />
      <text className="lic-seal-text">
        <textPath href="#lic-ring" startOffset="0" textLength="470" lengthAdjust="spacing">
          Licensed by the Dubai Health Authority ✦
        </textPath>
      </text>
    </svg>
  )
}

export default function Licence() {
  return (
    <section className="lic" aria-labelledby="lic-title">
      <div className="wrap lic-grid">
        <div className="lic-mark" data-reveal="zoom">
          <Seal />
          <ShieldCheck className="lic-shield" size={46} strokeWidth={1.6} aria-hidden="true" />
        </div>
        <div className="lic-copy">
          <h2 id="lic-title" data-reveal>
            Licensed by the Dubai Health Authority
          </h2>
          <ul className="lic-points" data-reveal-stagger>
            {POINTS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          {site.dhaLicence && (
            <p className="lic-number" data-reveal>
              DHA licence number <b>{site.dhaLicence}</b>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
