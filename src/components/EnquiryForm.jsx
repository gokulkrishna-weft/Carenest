import { useEffect, useId, useRef, useState } from 'react'
import { CheckCheck, CircleAlert, Copy, Gift, LoaderCircle, Lock, X } from 'lucide-react'
import { inSentence, services } from '../data/services'
import { site, waLink } from '../data/site'
import { addLead, normalisePhone } from '../lib/leads'
import { WhatsAppIcon } from './Icon'
import LocationPicker from './LocationPicker'

const WHO = ['Myself', 'My parent', 'My spouse', 'Another family member']
const WHEN = ['As soon as possible', 'Within a week', 'Later, I am planning ahead']
const TIMES = ['Morning, 8 am to 12 pm', 'Afternoon, 12 to 4 pm', 'Evening, 4 to 8 pm', 'Night, 8 pm onwards']

const validators = {
  name: (v) => (v.trim().length < 2 ? 'Enter your name so we know who to ask for.' : ''),
  phone: (v) => (normalisePhone(v) ? '' : 'Enter a UAE mobile number, for example 050 123 4567.'),
  service: (v) => (v ? '' : 'Choose the service you are asking about.'),
  area: (v) => (v.trim() ? '' : 'Search for your area, or use your current location, so we can check we cover it.'),
}

const empty = {
  name: '',
  phone: '',
  service: '',
  care: '',
  date: '',
  time: '',
  area: '',
  who: '',
  when: WHEN[0],
  note: '',
  website: '',
}

const isoDay = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const longDay = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
const noLoc = { address: '', lat: null, lng: null }

/* Optional, used by the service pages:
   options   the ways that service can be booked ("12-hour shift"), offered as "Type of care"
   schedule  ask for a preferred date and time instead of "When should care start?"
   topic     what the enquiry is about, saved at the start of the note ("Package: Shift care") */
export default function EnquiryForm({
  defaultService = '',
  compact = false,
  heading = 'Request a callback',
  offer = null,
  options = null,
  schedule = false,
  topic = '',
}) {
  const uid = useId()
  const [today] = useState(() => isoDay(new Date()))
  const [values, setValues] = useState({ ...empty, service: defaultService })
  const [loc, setLoc] = useState(noLoc)
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle') // idle | sending | done
  const [lead, setLead] = useState(null)
  const [copied, setCopied] = useState(false)
  const [claim, setClaim] = useState(offer)
  const formRef = useRef(null)
  const doneRef = useRef(null)

  // Bring the confirmation into view and move focus to it for screen readers.
  useEffect(() => {
    if (state === 'done') {
      doneRef.current?.scrollIntoView({ block: 'start' })
      doneRef.current?.focus({ preventScroll: true })
    }
  }, [state])

  const set = (name) => (e) => {
    const value = e.target.value
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: validators[name]?.(value) ?? '' }))
  }
  const blur = (name) => () => {
    if (validators[name]) setErrors((er) => ({ ...er, [name]: validators[name](values[name]) }))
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
    // Honeypot: real people never fill this hidden field.
    if (values.website) return

    setState('sending')
    setTimeout(() => {
      const saved = addLead({
        name: values.name.trim(),
        phone: normalisePhone(values.phone),
        service: values.service,
        area: values.area.trim(),
        address: loc.address.trim(),
        lat: loc.lat,
        lng: loc.lng,
        offer: claim ? claim.title : '',
        note: [
          topic,
          values.care && `Type of care: ${values.care}`,
          values.who && `Care for: ${values.who}`,
          schedule
            ? values.date
              ? `Preferred start: ${longDay(values.date)}${values.time ? `, ${values.time.toLowerCase()}` : ''}`
              : values.time && `Preferred time: ${values.time}`
            : !compact && values.when,
          values.note.trim(),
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

  if (state === 'done' && lead) {
    const first = lead.name.split(' ')[0]
    return (
      <div className="enquiry enquiry-done" role="status" aria-live="polite" tabIndex={-1} ref={doneRef}>
        <span className="enquiry-done-badge">
          <CheckCheck size={26} aria-hidden="true" />
        </span>
        <h2>Enquiry received, {first}</h2>
        <p className="muted">
          A care coordinator will call {lead.phone} {site.callbackPromise}. Keep this reference number handy.
        </p>
        <div className="ref-box">
          <div>
            <span className="small muted">Your reference number</span>
            <strong>{lead.ref}</strong>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={copyRef}>
            <Copy size={16} aria-hidden="true" />
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <div className="wa-preview" aria-label="WhatsApp confirmation sent to your number">
          <div className="wa-preview-head">
            <WhatsAppIcon size={18} />
            Sent to your WhatsApp
          </div>
          <div className="bubble bubble-in">
            Hello {first}, thank you for contacting Carenest Home Healthcare. We have your enquiry about{' '}
            <b>{inSentence(lead.service)}</b> in {lead.area}.
            {lead.offer && (
              <>
                {' '}
                Offer noted: <b>{lead.offer}</b>.
              </>
            )}
            <br />
            <br />
            Reference: <b>{lead.ref}</b>
            <br />A care coordinator will call you {site.callbackPromise}.
            <span className="bubble-time">
              {new Date(lead.createdAt).toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' })}
            </span>
          </div>
        </div>
        <div className="btn-row">
          <a
            className="btn btn-wa"
            href={waLink(`Hello Carenest, my enquiry reference is ${lead.ref}.`)}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon size={20} />
            Continue on WhatsApp
          </a>
          <button
            className="btn btn-ghost"
            onClick={() => {
              setValues({ ...empty, service: defaultService })
              setLoc(noLoc)
              setState('idle')
              setLead(null)
            }}
          >
            Send another enquiry
          </button>
        </div>
      </div>
    )
  }

  const field = (name, label, control, hint) => (
    <div className={`field${errors[name] ? ' has-error' : ''}`}>
      <label htmlFor={`${uid}-${name}`}>{label}</label>
      {control}
      {errors[name] ? (
        <p className="field-error" id={`${uid}-${name}-err`}>
          <CircleAlert size={16} aria-hidden="true" />
          {errors[name]}
        </p>
      ) : (
        hint && <p className="field-hint">{hint}</p>
      )}
    </div>
  )
  const common = (name) => ({
    id: `${uid}-${name}`,
    name,
    value: values[name],
    onChange: set(name),
    onBlur: blur(name),
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${uid}-${name}-err` : undefined,
  })

  return (
    <form className="enquiry" onSubmit={submit} noValidate ref={formRef}>
      <div className="enquiry-head">
        <h2>{heading}</h2>
        <p className="muted">
          Four details are all we need. A coordinator calls you back, usually {site.callbackPromise}.
        </p>
      </div>

      {claim && (
        <div className="enquiry-offer">
          <Gift size={20} aria-hidden="true" />
          <span>
            <small>Offer</small>
            {claim.title}
          </span>
          <button type="button" onClick={() => setClaim(null)} aria-label="Remove this offer from the enquiry">
            <X size={16} />
          </button>
        </div>
      )}

      <div className="field-grid">
        {field('name', 'Your name', <input type="text" autoComplete="name" {...common('name')} />)}
        {field(
          'phone',
          'Mobile number',
          <input type="tel" inputMode="tel" autoComplete="tel" placeholder="050 123 4567" {...common('phone')} />,
          'We send your reference number to this number on WhatsApp.',
        )}
        {field(
          'service',
          'Service needed',
          <select {...common('service')}>
            <option value="">Choose a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet, please advise</option>
          </select>,
        )}
        {options &&
          field(
            'care',
            'Type of care',
            <select {...common('care')}>
              <option value="">Not sure yet, please advise</option>
              {options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>,
          )}
        {schedule && field('date', 'Preferred date', <input type="date" min={today} {...common('date')} />)}
        {schedule &&
          field(
            'time',
            'Preferred time',
            <select {...common('time')}>
              <option value="">Any time</option>
              {TIMES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>,
            'We confirm the exact time with you on the call.',
          )}
        {!compact &&
          !schedule &&
          field(
            'when',
            'When should care start?',
            <select {...common('when')}>
              {WHEN.map((w) => (
                <option key={w}>{w}</option>
              ))}
            </select>,
          )}
      </div>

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

      {!compact && (
        <>
          <fieldset className="choice-set">
            <legend>Who needs care? (optional)</legend>
            <div className="choice-row">
              {WHO.map((w) => (
                <label key={w} className="choice">
                  <input type="radio" name="who" value={w} checked={values.who === w} onChange={set('who')} />
                  <span>{w}</span>
                </label>
              ))}
            </div>
          </fieldset>
          {field(
            'note',
            'Anything we should know? (optional)',
            <textarea
              rows={3}
              placeholder="For example: discharge date, current condition, preferred timings"
              {...common('note')}
            />,
          )}
        </>
      )}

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

      <button className="btn btn-primary btn-block" type="submit" disabled={state === 'sending'}>
        {state === 'sending' ? (
          <>
            <LoaderCircle size={18} className="spin" aria-hidden="true" />
            Sending enquiry
          </>
        ) : (
          'Send enquiry'
        )}
      </button>
      <p className="enquiry-foot">
        <Lock size={15} aria-hidden="true" />
        Your details are used only to arrange care. We never share them.
      </p>
    </form>
  )
}
