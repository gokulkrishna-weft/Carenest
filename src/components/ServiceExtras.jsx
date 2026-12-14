import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarDays, Phone, PhoneCall, ReceiptText, UserRound } from 'lucide-react'
import { photo, site, waLink } from '../data/site'
import { WhatsAppIcon } from './Icon'

/* Two sections that used to close the Services page: the sample week and
   "Not sure which service fits?". The Services page is now only the catalogue,
   so nothing imports these. They are kept here, with their styles in
   pages.css (.wk-*, .talk-*), ready to place on another page. */

/* A sample week: how several services fit into one plan */
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const WEEK = [
  { name: 'Nurse visit', time: '8:00', tone: 'violet', days: [0, 1, 2, 3, 4, 5, 6] },
  { name: 'Physiotherapy', time: '16:00', tone: 'blue', days: [0, 2, 4] },
  { name: 'Lab tests', time: '7:30', tone: 'sky', days: [0] },
  { name: 'Doctor review', time: '11:00', tone: 'green', days: [4] },
]

export function OnePlan() {
  return (
    <section className="section wk-section">
      <div className="wrap wk">
        <div className="wk-copy">
          <h2>Need more than one service? We make it one plan.</h2>
          <p className="lede">
            After a hospital stay a family might need a nurse every morning, physiotherapy three times a week and
            a doctor on Friday. You should not have to juggle three providers to arrange that.
          </p>
          <ul className="wk-points">
            <li>
              <CalendarDays size={22} aria-hidden="true" />
              <div>
                <b>One schedule</b>
                <span>Every visit planned around your family’s week</span>
              </div>
            </li>
            <li>
              <ReceiptText size={22} aria-hidden="true" />
              <div>
                <b>One invoice</b>
                <span>Costs agreed in writing before care starts</span>
              </div>
            </li>
            <li>
              <UserRound size={22} aria-hidden="true" />
              <div>
                <b>One coordinator</b>
                <span>The person you call about anything, any day</span>
              </div>
            </li>
          </ul>
        </div>

        <figure className="wk-card">
          <figcaption className="wk-head">
            <div>
              <b>Example week after a hip operation</b>
              <span>Four services, one plan</span>
            </div>
            <span className="wk-pill">Care plan</span>
          </figcaption>
          <table className="wk-grid">
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Service</span>
                </th>
                {DAYS.map((d) => (
                  <th key={d} scope="col">
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {WEEK.map((row) => (
                <tr key={row.name} className={`is-${row.tone}`}>
                  <th scope="row">{row.name}</th>
                  {DAYS.map((d, i) => (
                    <td key={d}>
                      {row.days.includes(i) ? (
                        <span className="wk-slot">
                          <span className="wk-time">{row.time}</span>
                          <span className="sr-only">visit</span>
                        </span>
                      ) : null}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="wk-foot">
            <WhatsAppIcon size={18} />
            A short update on WhatsApp after every visit
          </p>
        </figure>
      </div>
    </section>
  )
}

/* Closing: a person to talk to, not another banner */
export function TalkToUs() {
  return (
    <section className="section talk-section">
      <div className="wrap">
        <div className="talk">
          <div className="talk-photo">
            <img
              src={photo('doctor-portrait', 640, 760)}
              alt="A Carenest doctor in a white coat"
              loading="lazy"
            />
          </div>
          <div className="talk-body">
            <h2>Not sure which service fits?</h2>
            <p className="lede">
              Describe the situation in a sentence or two. A nurse coordinator will call, ask a few questions and
              suggest the right mix of care. There is no obligation.
            </p>
            <ul className="talk-ways">
              <li>
                <a className="talk-way is-wa" href={waLink()} target="_blank" rel="noreferrer">
                  <span className="talk-ico">
                    <WhatsAppIcon size={22} />
                  </span>
                  <span>
                    <b>Message us on WhatsApp</b>
                    <small>Answers at any hour</small>
                  </span>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a className="talk-way" href={site.phoneHref}>
                  <span className="talk-ico">
                    <Phone size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <b>Call {site.phone}</b>
                    <small>{site.hours}</small>
                  </span>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link className="talk-way" to="/contact">
                  <span className="talk-ico">
                    <PhoneCall size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <b>Request a callback</b>
                    <small>Usually {site.callbackPromise}</small>
                  </span>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
