import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BadgeCheck, CalendarDays, ChevronRight, Clock, Info } from 'lucide-react'
import { photo, waLink } from '../data/site'
import { WhatsAppIcon } from '../components/Icon'
import { getPost, posts } from '../data/content'
import { PageHero, Seo } from '../components/Shared'
import useReveal from '../lib/useReveal'

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

function readTime(p) {
  return `${p.minutes} min read`
}

export function Resources() {
  useReveal()
  const categories = ['All', ...new Set(posts.map((p) => p.category))]
  const [cat, setCat] = useState('All')
  const list = cat === 'All' ? posts : posts.filter((p) => p.category === cat)
  const [lead, ...rest] = list

  return (
    <>
      <Seo
        title="Resources for families caring at home"
        description="Practical guides from Carenest nurses on recovery after surgery, elder care, preventing falls and arranging care while you work."
      />

      <section className="rs-top">
        <div className="wrap rs-top-grid">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">Resources</span>
            </nav>
            <h1>Guides for families caring at home</h1>
            <p className="lede">Short, practical reads from our nurses, based on the questions families ask us every week.</p>
          </div>
          <a className="rs-ask" href={waLink('Hello, I have a question for a nurse.')} target="_blank" rel="noreferrer">
            <span className="rs-ask-ico">
              <WhatsAppIcon size={24} />
            </span>
            <span>
              <b>Ask a nurse</b>
              <small>Send your question on WhatsApp</small>
            </span>
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="rs-library">
        <div className="wrap">
          <div className="rs-filter" role="group" aria-label="Filter guides by topic">
            {categories.map((c) => (
              <button key={c} className={c === cat ? 'is-active' : ''} aria-pressed={c === cat} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>

          {lead && (
            <Link key={lead.slug} to={`/resources/${lead.slug}`} className="rs-cover">
              <img src={photo(lead.photo, 1400, 760)} alt="" />
              <div className="rs-cover-copy">
                <span className="rs-cat is-light">{lead.category}</span>
                <h2>{lead.title}</h2>
                <p>{lead.excerpt}</p>
                <span className="rs-meta is-light">
                  <Clock size={16} aria-hidden="true" />
                  {readTime(lead)}
                  <span className="rs-read">
                    Read the guide
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </span>
                </span>
              </div>
            </Link>
          )}

          {rest.length > 0 && (
            <ul className="rs-grid" data-reveal-stagger>
              {rest.map((p) => (
                <li key={p.slug}>
                  <Link to={`/resources/${p.slug}`} className="rs-card">
                    <div className="rs-card-photo">
                      <img src={photo(p.photo, 720, 540)} alt="" loading="lazy" />
                    </div>
                    <span className="rs-cat">{p.category}</span>
                    <h3>{p.title}</h3>
                    <p>{p.excerpt}</p>
                    <span className="rs-meta">
                      <Clock size={16} aria-hidden="true" />
                      {readTime(p)}, {fmt(p.date)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="section rs-ask-section">
        <div className="wrap rs-ask-band">
          <div className="rs-ask-copy" data-reveal="left">
            <h2>Have a question a guide does not answer?</h2>
            <p className="lede">Ask on WhatsApp. A nurse from our team replies, usually within minutes during the day.</p>
            <div className="btn-row">
              <a className="btn btn-wa" href={waLink('Hello, I have a question for a nurse.')} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={20} />
                Ask a nurse on WhatsApp
              </a>
              <Link className="btn btn-outline-light" to="/contact">
                Request a callback
              </Link>
            </div>
          </div>
          <div className="rs-chat" aria-hidden="true" data-reveal-stagger="right">
            <p className="rs-chat-out">
              My father gets dizzy when he stands up after his nap. Is that something to worry about?
              <small>4:12 pm</small>
            </p>
            <p className="rs-chat-in">
              Thank you for asking. A few questions first, so we can help properly. Is he on any blood pressure medicine?
              <small>4:15 pm</small>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

const slugify = (t) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

/* Follows the reader: fills the thin bar at the top of the window and
   reports which section of the guide is being read */
function useReading(bar, body, ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = body.current
      if (!el) return
      const line = window.innerHeight * 0.35
      const r = el.getBoundingClientRect()
      const done = Math.min(1, Math.max(0, (line - r.top) / Math.max(1, r.height)))
      if (bar.current) bar.current.style.transform = `scaleX(${done})`
      let current = ids[0]
      for (const id of ids) {
        const h = document.getElementById(id)
        if (h && h.getBoundingClientRect().top <= line) current = id
      }
      setActive((prev) => (prev === current ? prev : current))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [bar, body, ids])
  return active
}

export function Article() {
  useReveal()
  const { slug } = useParams()
  const post = getPost(slug)
  const bar = useRef(null)
  const body = useRef(null)
  const headings = useMemo(() => (post ? post.body.filter((b) => b.h).map((b) => ({ id: slugify(b.h), label: b.h })) : []), [post])
  const ids = useMemo(() => headings.map((h) => h.id), [headings])
  const active = useReading(bar, body, ids)
  if (!post) return <Navigate to="/resources" replace />
  const idx = posts.findIndex((p) => p.slug === slug)
  const more = [1, 2, 3].map((n) => posts[(idx + n) % posts.length]).filter((p) => p.slug !== slug)
  const ask = `Hello Carenest, I read your guide "${post.title}" and have a question.`

  return (
    <>
      <Seo title={post.title} description={post.excerpt} />
      <div className="ar-progress" aria-hidden="true">
        <span ref={bar} />
      </div>

      <header className="ar-top">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/resources">Resources</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{post.category}</span>
          </nav>
          <div className="ar-head">
            <span className="rs-cat">{post.category}</span>
            <h1>{post.title}</h1>
            <p className="ar-excerpt">{post.excerpt}</p>
            <ul className="ar-meta">
              <li>
                <Clock size={18} aria-hidden="true" />
                {post.minutes} minute read
              </li>
              <li>
                <CalendarDays size={18} aria-hidden="true" />
                {fmt(post.date)}
              </li>
              <li>
                <BadgeCheck size={18} aria-hidden="true" />
                Reviewed by the Carenest nursing team
              </li>
            </ul>
          </div>
          <div className="ar-photo">
            <img src={photo(post.photo, 1800, 820)} alt="" />
          </div>
        </div>
      </header>

      <div className="wrap ar-layout">
        {headings.length > 1 && (
          <aside className="ar-side">
            <nav className="ar-toc" aria-label="In this guide">
              <p>In this guide</p>
              <ol>
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className={active === h.id ? 'is-active' : undefined}>
                      {h.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <a className="ar-ask" href={waLink(ask)} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={22} />
              <span>
                <b>Ask a nurse</b>
                Free advice on WhatsApp
              </span>
            </a>
          </aside>
        )}

        <article className="ar-body" ref={body}>
          {post.body.map((block, i) => {
            if (block.h)
              return (
                <h2 key={i} id={slugify(block.h)}>
                  {block.h}
                </h2>
              )
            if (block.ul)
              return (
                <ul key={i}>
                  {block.ul.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )
            return <p key={i}>{block.p}</p>
          })}
          <p className="ar-note">
            <Info size={20} aria-hidden="true" />
            This guide is general information and is not a substitute for advice from your own doctor. In an
            emergency, call 998.
          </p>
        </article>
      </div>

      <section className="section ar-help-section">
        <div className="wrap ar-help" data-reveal>
          <div>
            <h2>Want a nurse to look at your situation?</h2>
            <p>
              Every family is different. A Carenest nurse can visit, assess at home for free and tell you what help
              makes sense.
            </p>
          </div>
          <div className="ar-help-actions">
            <Link className="btn btn-primary" to="/contact">
              Request a callback
            </Link>
            <a className="btn btn-wa" href={waLink(ask)} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={20} />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="section ar-more-section">
        <div className="wrap">
          <div className="sd-more-head">
            <h2>Keep reading</h2>
            <Link className="sd-all" to="/resources">
              All guides
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <ul className="rs-grid ar-more" data-reveal-stagger>
            {more.map((p) => (
              <li key={p.slug}>
                <Link to={`/resources/${p.slug}`} className="rs-card">
                  <div className="rs-card-photo">
                    <img src={photo(p.photo, 720, 540)} alt="" loading="lazy" />
                  </div>
                  <span className="rs-cat">{p.category}</span>
                  <h3>{p.title}</h3>
                  <span className="rs-meta">
                    <Clock size={16} aria-hidden="true" />
                    {readTime(p)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export function NotFound() {
  return (
    <>
      <Seo title="Page not found" />
      <PageHero
        title="This page is not here"
        lede="The link may be old or mistyped. The pages below will get you where you need to go."
      >
        <div className="btn-row">
          <Link className="btn btn-primary" to="/">
            Go to the home page
          </Link>
          <Link className="btn btn-ghost" to="/services">
            See all services
          </Link>
        </div>
      </PageHero>
    </>
  )
}
