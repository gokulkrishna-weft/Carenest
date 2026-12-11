import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Download, Globe, Inbox, MapPin, RotateCcw, Search } from 'lucide-react'
import { mapsLink } from '../lib/geo'
import { getLeads, resetLeads, STATUSES, toCsv, updateLead } from '../lib/leads'
import { WhatsAppIcon } from '../components/Icon'
import '../styles/admin.css'

const when = (iso) => {
  const mins = Math.round((Date.now() - new Date(iso)) / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins} min ago`
  if (mins < 60 * 24) return `${Math.round(mins / 60)} hr ago`
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

const statusClass = (s) => s.toLowerCase().replace(' ', '-')

export default function Admin() {
  const [leads, setLeads] = useState(getLeads)
  const [status, setStatus] = useState('All')
  const [source, setSource] = useState('All')
  const [query, setQuery] = useState('')

  const counts = useMemo(
    () => Object.fromEntries(['All', ...STATUSES].map((s) => [s, s === 'All' ? leads.length : leads.filter((l) => l.status === s).length])),
    [leads],
  )

  const shown = leads.filter((l) => {
    const q = query.trim().toLowerCase()
    return (
      (status === 'All' || l.status === status) &&
      (source === 'All' || l.source === source) &&
      (!q || [l.ref, l.name, l.phone, l.service, l.area].some((v) => v?.toLowerCase().includes(q)))
    )
  })

  const exportCsv = () => {
    const url = URL.createObjectURL(new Blob([toCsv(shown)], { type: 'text/csv' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: 'carenest-leads.csv' })
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="admin">
      <title>Lead list | Carenest team</title>
      <header className="admin-top">
        <Link to="/" className="brand" aria-label="Back to the Carenest website">
          <img src="/brand/logo-mark.png" alt="" width="430" height="370" />
          <span className="brand-text">
            <span className="brand-name">Carenest</span>
            <span className="brand-desc">Team dashboard</span>
          </span>
        </Link>
        <p className="admin-demo">Preview with sample data, stored in this browser only</p>
      </header>

      <main className="admin-main">
        <div className="admin-head">
          <div>
            <h1>Lead list</h1>
            <p className="muted">Website and WhatsApp enquiries in one place, newest first.</p>
          </div>
          <div className="btn-row">
            <button className="btn btn-ghost btn-sm" onClick={() => setLeads(resetLeads())}>
              <RotateCcw size={16} aria-hidden="true" />
              Reset sample data
            </button>
            <button className="btn btn-primary btn-sm" onClick={exportCsv} disabled={!shown.length}>
              <Download size={16} aria-hidden="true" />
              Export {shown.length} to CSV
            </button>
          </div>
        </div>

        <div className="admin-tabs" role="group" aria-label="Filter by status">
          {['All', ...STATUSES].map((s) => (
            <button key={s} className={s === status ? 'is-active' : ''} aria-pressed={s === status} onClick={() => setStatus(s)}>
              <span>{s}</span>
              <b>{counts[s]}</b>
            </button>
          ))}
        </div>

        <div className="admin-tools">
          <label className="admin-search">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Search leads</span>
            <input
              type="search"
              placeholder="Search by name, phone, reference or area"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <label className="admin-select">
            <span>Source</span>
            <select value={source} onChange={(e) => setSource(e.target.value)}>
              {['All', 'Website', 'WhatsApp'].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>

        {shown.length === 0 ? (
          <div className="admin-empty">
            <Inbox size={36} aria-hidden="true" />
            <h2>No leads match these filters</h2>
            <p className="muted">Clear the search or choose a different status to see more.</p>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setQuery('')
                setStatus('All')
                setSource('All')
              }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th scope="col">Reference</th>
                  <th scope="col">Contact</th>
                  <th scope="col">Need</th>
                  <th scope="col">Source</th>
                  <th scope="col">Received</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((l) => (
                  <tr key={l.ref}>
                    <td data-label="Reference">
                      <span className="admin-ref">{l.ref}</span>
                    </td>
                    <td data-label="Contact">
                      <b>{l.name}</b>
                      <a href={`tel:${l.phone.replace(/\s/g, '')}`}>{l.phone}</a>
                    </td>
                    <td data-label="Need">
                      <b>{l.service}</b>
                      <span>{l.address && l.address !== l.area ? l.address : l.area}</span>
                      {l.lat != null && (
                        <a className="admin-map" href={mapsLink(l.lat, l.lng)} target="_blank" rel="noreferrer">
                          <MapPin size={14} aria-hidden="true" />
                          Open in Google Maps
                        </a>
                      )}
                      {l.note && <span className="admin-note">{l.note}</span>}
                    </td>
                    <td data-label="Source">
                      <span className={`admin-source is-${l.source.toLowerCase()}`}>
                        {l.source === 'WhatsApp' ? <WhatsAppIcon size={15} /> : <Globe size={15} aria-hidden="true" />}
                        {l.source}
                      </span>
                    </td>
                    <td data-label="Received">{when(l.createdAt)}</td>
                    <td data-label="Status">
                      <select
                        className={`admin-status is-${statusClass(l.status)}`}
                        value={l.status}
                        aria-label={`Status for ${l.ref}`}
                        onChange={(e) => setLeads(updateLead(l.ref, { status: e.target.value }))}
                      >
                        {STATUSES.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  )
}
