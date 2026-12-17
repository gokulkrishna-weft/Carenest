import { useEffect, useId, useRef, useState } from 'react'
import { CalendarDays, CheckCheck, CircleAlert, Copy, Gift, LoaderCircle, Lock, PhoneCall, X } from 'lucide-react'
import { site, waLink } from '../data/site'
import { formatPrice } from '../data/packages'
import { inSentence } from '../data/services'
import { addLead, normalisePhone } from '../lib/leads'
import { WhatsAppIcon } from './Icon'
import LocationPicker from './LocationPicker'

/* The booking form on a care package page (pages/Package.jsx) and on a
   service page (pages/Services.jsx): the right half of the page, beside the
   photo. Pass `pack` for a package, or `service` (and any live `offer`) for a
   service. Saved to the same lead list as every other enquiry. */

const TIMES = ['Morning', 'Afternoon', 'Evening', 'Night']

const isoDay = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const longDay = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

// Today and the six days after it, for the day buttons
const nextDays = () => {
  const now = new Date()
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i)
    return {
      iso: isoDay(d),
      top: i === 0 ? 'Today' : i === 1 ? 'Tmrw' : d.toLocaleDateString('en-GB', { weekday: 'short' }),
      day: d.getDate(),
    }
  })
}

const validators = {
  name: (v) => (v.trim().length < 2 ? 'Enter your name so we know who to ask for.' : ''),
  phone: (v) => (normalisePhone(v) ? '' : 'Enter a UAE mobile number, for example 050 123 4567.'),
  area: (v) => (v.trim() ? '' : 'Search for your area, or use your current location, so we can check we cover it.'),
}

const empty = { date: '', time: '', care: '', area: '', name: '', phone: '', website: '' }
const noLoc = { address: '', lat: null, lng: null }

export default function PackageBooking({ pack, service, offer = null }) {
  const uid = useId()
  const [days] = useState(nextDays)
  const [values, setValues] = useState(empty)
  const [otherDay, setOtherDay] = useState(false)
  const [loc, setLoc] = useState(noLoc)
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle') // idle | sending | done
  const [lead, setLead] = useState(null)
  const [copied, setCopied] = useState(false)
  const [claim, setClaim] = useState(offer)
  const formRef = useRef(null)
  const doneRef = useRef(null)

  const price = pack ? formatPrice(pack.price) : ''
  const name = service ? inSentence(service.name) : pack.name.toLowerCase()
  // A single appointment (a blood test, a doctor visit) or care that begins with a free nurse visit
  const visit = service?.booking === 'visit'
  const askAbout = service ? name : `the ${name} package`

  useEffect(() => {
    if (state === 'done') {
      doneRef.current?.scrollIntoView({ block: 'start' })
      doneRef.current?.focus({ preventScroll: true })
    }
  }, [state])

  const put = (field, value) => {
    setValues((v) => ({ ...v, [field]: value }))
    if (errors[field]) setErrors((er) => ({ ...er, [field]: validators[field]?.(value) ?? '' }))
  }
  const set = (field) => (e) => put(field, e.target.value)
  const blur = (field) => () => {
    if (validators[field]) setErrors((er) => ({ ...er, [field]: validators[field](values[field]) }))
  }

  const submit = (e) => {
    e.preventDefault()
    const next = Object.fromEntries(Object.entries(validators).map(([k, fn]) => [k, fn(values[k])]))
    setErrors(next)
    const firstBad = Object.keys(next).find((k) => next[k])
    if (firstBad) {
      formRef.current?.querySelector(`[name="${firstBad}"]`)?.focus()
      return
    }
    if (values.website) return // honeypot

    setState('sending')
    setTimeout(() => {
      const saved = addLead({
        name: values.name.trim(),
        phone: normalisePhone(values.phone),
        service: service ? service.name : pack.service || `${pack.name} package`,
        area: values.area.trim(),
        address: loc.address.trim(),
        lat: loc.lat,
        lng: loc.lng,
        offer: claim ? claim.title : '',
        note: [
          pack && `Package: ${pack.name} (from ${price} ${pack.price.per})`,
          values.care && `Type of care: ${values.care}`,
          values.date &&
            `Preferred start: ${longDay(values.date)}${values.time ? `, ${values.time.toLowerCase()}` : ''}`,
          !values.date && values.time && `Preferred time: ${values.time}`,
        ]
          .filter(Boolean)
          .join('. '),
      })
      setLead(saved)
      setState('done')
    }, 900)
  }

  const copyRef = async () => {
    try {
      await navigator.clipboard.writeText(lead.ref)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }

  const err = (field) =>
    errors[field] && (
      <p className="field-error" id={`${uid}-${field}-err`}>
        <CircleAlert size={16} aria-hidden="true" />
        {errors[field]}
      </p>
    )
  const text = (field) => ({
    id: `${uid}-${field}`,
    name: field,
    value: values[field],
    onChange: set(field),
    onBlur: blur(field),
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `${uid}-${field}-err` : undefined,
  })

  /* ---------- Sent ---------- */
  if (state === 'done' && lead) {
    const first = lead.name.split(' ')[0]
    return (
      <div className="bk bk-done" role="status" aria-live="polite" tabIndex={-1} ref={doneRef}>
        <span className="bk-done-badge">
          <CheckCheck size={28} aria-hidden="true" />
        </span>
        <h2>Thank you, {first}. Your request is in.</h2>
        <p>
          A care coordinator will call {lead.phone} {site.callbackPromise} to confirm {name} and{' '}
          {visit ? 'the time of your visit' : 'arrange the free nurse visit'}.
        </p>
        <div className="bk-ref">
          <span>Your reference number</span>
          <strong>{lead.ref}</strong>
          <button type="button" className="btn btn-ghost btn-sm" onClick={copyRef}>
            <Copy size={16} aria-hidden="true" />
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <div className="btn-row">
          <a
            className="btn btn-wa"
            href={waLink(`Hello Carenest, my booking reference is ${lead.ref}.`)}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon size={20} />
            Continue on WhatsApp
          </a>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setValues(empty)
              setLoc(noLoc)
              setOtherDay(false)
              setLead(null)
              setState('idle')
            }}
          >
            Make another booking
          </button>
        </div>
      </div>
    )
  }

  /* ---------- Booking ---------- */
  return (
    <form className="bk" onSubmit={submit} noValidate ref={formRef}>
      <div className="bk-head">
        <h2>Book {name}</h2>
        <p>Takes about a minute. Nothing is charged now: a coordinator calls you back {site.callbackPromise}.</p>
      </div>

      {claim && (
        <div className="enquiry-offer bk-offer">
          <Gift size={20} aria-hidden="true" />
          <span>
            <small>Offer</small>
            {claim.title}
          </span>
          <button type="button" onClick={() => setClaim(null)} aria-label="Remove this offer from the booking">
            <X size={16} />
          </button>
        </div>
      )}

      {service?.options && (
        <fieldset className="bk-set">
          <legend>What do you need?</legend>
          <div className="bk-pills bk-care">
            {service.options.map((o) => (
              <label key={o} className="bk-pill">
                <input
                  type="radio"
                  name="care"
                  value={o}
                  checked={values.care === o}
                  onChange={set('care')}
                  onClick={() => values.care === o && put('care', '')}
                />
                <span>{o}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset className="bk-set">
        <legend>{visit ? 'When would you like the visit?' : 'When should it start?'}</legend>
        <div className="bk-days">
          {days.map((d) => (
            <label key={d.iso} className="bk-day">
              <input
                type="radio"
                name="day"
                value={d.iso}
                checked={!otherDay && values.date === d.iso}
                onChange={() => {
                  setOtherDay(false)
                  put('date', d.iso)
                }}
                aria-label={longDay(d.iso)}
              />
              <span aria-hidden="true">
                <small>{d.top}</small>
                <b>{d.day}</b>
              </span>
            </label>
          ))}
          <label className="bk-day bk-day-later">
            <input
              type="radio"
              name="day"
              value="later"
              checked={otherDay}
              onChange={() => {
                setOtherDay(true)
                put('date', '')
              }}
              aria-label="A later date"
            />
            <span aria-hidden="true">
              <CalendarDays size={18} />
              <small>Later</small>
            </span>
          </label>
        </div>
        {otherDay && (
          <div className="field bk-later">
            <label htmlFor={`${uid}-date`}>Pick a date</label>
            <input id={`${uid}-date`} type="date" min={days[0].iso} value={values.date} onChange={set('date')} />
          </div>
        )}
        <div className="bk-pills bk-times" role="radiogroup" aria-label="Best time of day">
          {TIMES.map((t) => (
            <label key={t} className="bk-pill">
              <input type="radio" name="time" value={t} checked={values.time === t} onChange={set('time')} />
              <span>{t}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <LocationPicker
        label="Where is care needed?"
        error={errors.area}
        onChange={({ area, address, lat, lng }) => {
          setValues((v) => ({ ...v, area }))
          setLoc({ address, lat, lng })
          if (errors.area) setErrors((er) => ({ ...er, area: validators.area(area) }))
        }}
        onBlur={() => setErrors((er) => ({ ...er, area: '' }))}
      />

      <div className="bk-pair">
        <div className={`field${errors.name ? ' has-error' : ''}`}>
          <label htmlFor={`${uid}-name`}>Your name</label>
          <input type="text" autoComplete="name" {...text('name')} />
          {err('name')}
        </div>
        <div className={`field${errors.phone ? ' has-error' : ''}`}>
          <label htmlFor={`${uid}-phone`}>Mobile number</label>
          <input type="tel" inputMode="tel" autoComplete="tel" placeholder="050 123 4567" {...text('phone')} />
          {err('phone')}
        </div>
      </div>

      {/* Honeypot field, hidden from people and assistive technology */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}>
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={set('website')}
          />
        </label>
      </div>

      <div className="bk-send">
        <button className="btn btn-primary btn-block" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? (
            <>
              <LoaderCircle size={18} className="spin" aria-hidden="true" />
              Sending booking request
            </>
          ) : (
            <>Send booking request</>
          )}
        </button>
        <p className="bk-fine">
          <Lock size={14} aria-hidden="true" />
          We send your reference number to this mobile on WhatsApp. Your details are used only to arrange care.
        </p>
      </div>

      <p className="bk-talk">
        Prefer to talk?
        <a href={site.phoneHref}>
          <PhoneCall size={15} aria-hidden="true" />
          {site.phone}
        </a>
        <a href={waLink(`Hello Carenest, I would like to ask about ${askAbout}.`)} target="_blank" rel="noreferrer">
          <WhatsAppIcon size={15} />
          WhatsApp
        </a>
      </p>
    </form>
  )
}
