import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, RotateCcw } from 'lucide-react'
import { site, waLink } from '../data/site'
import { makeRef } from '../lib/leads'
import { WhatsAppIcon } from './Icon'

// A tappable walk-through of the WhatsApp assistant conversation.
// It mirrors the designed flow: welcome, menu, details one at a time, confirmation.
const flow = {
  welcome: {
    bot: ['Hello, this is Carenest Home Healthcare. We are here day and night.', 'How can we help you today?'],
    options: [
      { label: 'Book a consultation', next: 'who' },
      { label: 'See our services', next: 'services' },
      { label: 'Talk to our team', next: 'human' },
    ],
  },
  services: {
    bot: [
      'We bring blood tests, IV infusions, nursing, elderly care and doctor visits to your home. Which one are you looking for?',
    ],
    options: [
      { label: 'Blood test at home', next: 'who', set: { service: 'a home blood test' } },
      { label: 'IV infusion', next: 'who', set: { service: 'an IV infusion' } },
      { label: 'Home nursing', next: 'who', set: { service: 'home nursing' } },
      { label: 'Something else', next: 'who', set: { service: 'care at home' } },
    ],
  },
  who: {
    bot: ['Happy to arrange that. Who needs care?'],
    options: [
      { label: 'Myself', next: 'service', set: { who: 'you' } },
      { label: 'My parent', next: 'service', set: { who: 'your parent' } },
      { label: 'Another family member', next: 'service', set: { who: 'your family member' } },
    ],
  },
  service: {
    skipIf: (d) => Boolean(d.service),
    skipTo: 'area',
    bot: ['Which service do you need?'],
    options: [
      { label: 'Blood test at home', next: 'area', set: { service: 'a home blood test' } },
      { label: 'Home nursing', next: 'area', set: { service: 'home nursing' } },
      { label: 'Doctor visit', next: 'area', set: { service: 'a doctor visit' } },
      { label: 'Not sure yet', next: 'area', set: { service: 'care at home' } },
    ],
  },
  area: {
    bot: ['Which emirate are you in?'],
    options: [
      { label: 'Dubai', next: 'done', set: { area: 'Dubai' } },
      { label: 'Abu Dhabi', next: 'done', set: { area: 'Abu Dhabi' } },
      { label: 'Sharjah', next: 'done', set: { area: 'Sharjah' } },
      { label: 'Another emirate', next: 'done', set: { area: 'your area' } },
    ],
  },
  done: {
    bot: (d) => [
      `Thank you. We have your request for ${d.service} for ${d.who} in ${d.area}.`,
      `Reference: ${d.ref}\nA care coordinator will call you ${site.callbackPromise}.`,
    ],
    options: [],
  },
  human: {
    bot: [
      'Of course. A care coordinator will join this chat shortly. You can type your question here in the meantime.',
    ],
    options: [],
  },
}

const resolve = (key, data) => {
  const step = flow[key]
  return step.skipIf?.(data) ? step.skipTo : key
}

export default function WhatsAppDemo() {
  const [messages, setMessages] = useState([])
  const [stepKey, setStepKey] = useState('welcome')
  const [data, setData] = useState({})
  const [typing, setTyping] = useState(false)
  const scroller = useRef(null)
  const timers = useRef([])

  const say = (key, d) => {
    const step = flow[key]
    const lines = typeof step.bot === 'function' ? step.bot(d) : step.bot
    setTyping(true)
    lines.forEach((text, i) => {
      timers.current.push(
        setTimeout(
          () => {
            setMessages((m) => [...m, { from: 'bot', text }])
            if (i === lines.length - 1) setTyping(false)
          },
          650 * (i + 1),
        ),
      )
    })
  }

  useEffect(() => {
    say('welcome', {})
    const pending = timers.current
    return () => pending.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  const choose = (opt) => {
    let next = { ...data, ...opt.set }
    const key = resolve(opt.next, next)
    if (key === 'done') next = { ...next, ref: makeRef() }
    setData(next)
    setMessages((m) => [...m, { from: 'me', text: opt.label }])
    setStepKey(key)
    say(key, next)
  }

  const restart = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setMessages([])
    setData({})
    setStepKey('welcome')
    say('welcome', {})
  }

  const step = flow[stepKey]
  const ended = step.options.length === 0

  return (
    <div className="phone">
      <div className="phone-head">
        <ArrowLeft size={20} aria-hidden="true" />
        <img src="/brand/favicon.png" alt="" width="36" height="36" />
        <div>
          <strong>Carenest Home Healthcare</strong>
          <span>Verified business account</span>
        </div>
      </div>
      <div className="phone-body" ref={scroller} aria-live="polite">
        <span className="phone-day">Today</span>
        {messages.map((m, i) => (
          <div key={i} className={`bubble ${m.from === 'bot' ? 'bubble-in' : 'bubble-out'}`}>
            {m.text}
          </div>
        ))}
        {typing && (
          <div className="bubble bubble-in bubble-typing" aria-label="Carenest is typing">
            <i />
            <i />
            <i />
          </div>
        )}
      </div>
      <div className="phone-foot">
        {!typing && !ended && (
          <div className="phone-options">
            {step.options.map((opt) => (
              <button key={opt.label} onClick={() => choose(opt)}>
                {opt.label}
              </button>
            ))}
          </div>
        )}
        {!typing && ended && (
          <div className="phone-end">
            <a className="btn btn-wa btn-sm" href={waLink()} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={18} />
              Start a real chat
            </a>
            <button className="btn btn-ghost btn-sm" onClick={restart}>
              <RotateCcw size={16} aria-hidden="true" />
              Start again
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
