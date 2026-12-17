import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowRight, BadgeCheck, CalendarDays, ChevronRight, Clock, Info } from 'lucide-react'
import { photo, waLink } from '../data/site'
import { WhatsAppIcon } from '../components/Icon'
import { getPost, posts } from '../data/content'
import { PageHero, Seo } from '../components/Shared'
import useReveal from '../lib/useReveal'
import '../styles/resources.css'

const fmt = (d) =>
  new Date(d).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

function readTime(p) {
  return `${p.minutes} min read`
}

/* Resources and blog (/resources): helpful articles that bring in search
   traffic. The newest article leads, the rest follow in a grid, and topic
   links (/resources?topic=...) narrow the list. Articles come from
   data/content.js (posts), newest first. */
const topicKey = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-')

function PostCard({ post }) {
  return (
    <article className="bl-card">
      <Link to={`/resources/${post.slug}`} className="bl-card-photo" tabIndex={-1} aria-hidden="true">
        <img src={photo(post.photo, 720, 450)} alt="" loading="lazy" style={{ objectPosition: post.photoAt }} />
      </Link>
      <p className="bl-meta">
        <span className="bl-topic">{post.category}</span>
        <span>{readTime(post)}</span>
      </p>
      <h3>
        <Link to={`/resources/${post.slug}`}>{post.title}</Link>
      </h3>
      <p className="bl-excerpt">{post.excerpt}</p>
      <time className="bl-date" dateTime={post.date}>
        {fmt(post.date)}
      </time>
    </article>
  )
}

export function Resources() {
  const [params] = useSearchParams()
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date))
  const topics = [...new Set(sorted.map((p) => p.category))]
  const active = topics.find((t) => topicKey(t) === params.get('topic'))
  const list = active ? sorted.filter((p) => p.category === active) : sorted
  const [lead, ...rest] = list
  const topicsRef = useRef(null)

  // On phones the topic row scrolls sideways: keep the chosen topic in view
  useEffect(() => {
    const row = topicsRef.current
    const current = row?.querySelector('[aria-current="page"]')
    if (row && current) row.scrollTo({ left: current.offsetLeft - row.offsetLeft - 20, behavior: 'smooth' })
  }, [active])

  // Tells search engines this page is a blog and which articles it lists
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Carenest resources and blog',
    blogPost: sorted.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      description: p.excerpt,
      datePublished: p.date,
      url: `/resources/${p.slug}`,
    })),
  }

  return (
    <>
      <Seo
        title={active ? `${active}: articles for families` : 'Resources and blog for families caring at home'}
        description="Practical articles from Carenest nurses on recovery after surgery, elder care, preventing falls and arranging home care in the UAE."
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="wrap bl">
        <header className="bl-head">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">Resources</span>
          </nav>
          <h1>Resources and blog</h1>
          <p>Practical articles from our nurses for families arranging care at home.</p>
          <nav className="bl-topics" aria-label="Topics" ref={topicsRef}>
            <Link to="/resources" aria-current={active ? undefined : 'page'}>
              All articles
            </Link>
            {topics.map((t) => (
              <Link key={t} to={`/resources?topic=${topicKey(t)}`} aria-current={active === t ? 'page' : undefined}>
                {t}
              </Link>
            ))}
          </nav>
        </header>

        {lead && (
          <article className="bl-lead">
            <Link to={`/resources/${lead.slug}`} className="bl-lead-photo" tabIndex={-1} aria-hidden="true">
              <img src={photo(lead.photo, 1200, 800)} alt="" style={{ objectPosition: lead.photoAt }} />
            </Link>
            <div className="bl-lead-text">
              <p className="bl-meta">
                <span className="bl-topic">{lead.category}</span>
                <span>{readTime(lead)}</span>
              </p>
              <h2>
                <Link to={`/resources/${lead.slug}`}>{lead.title}</Link>
              </h2>
              <p className="bl-excerpt">{lead.excerpt}</p>
              <time className="bl-date" dateTime={lead.date}>
                {fmt(lead.date)}
              </time>
            </div>
          </article>
        )}

        {rest.length > 0 && (
          <section className="bl-more" aria-labelledby="bl-more-title">
            <h2 id="bl-more-title" className="sr-only">
              More articles
            </h2>
            <div className="bl-grid">
              {rest.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </section>
        )}

        <aside className="bl-cta">
          <p>
            <b>Need advice for your own family?</b> A nurse can answer on WhatsApp, usually within minutes during the
            day.
          </p>
          <a
            className="btn btn-wa"
            href={waLink('Hello, I have a question for a nurse.')}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon size={20} />
            Ask a nurse
          </a>
        </aside>
      </div>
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
  const headings = useMemo(
    () => (post ? post.body.filter((b) => b.h).map((b) => ({ id: slugify(b.h), label: b.h })) : []),
    [post],
  )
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
            <img src={photo(post.photo, 1800, 820)} alt="" style={{ objectPosition: post.photoAt }} />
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
            This guide is general information and is not a substitute for advice from your own doctor. In an emergency,
            call 998.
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
                    <img src={photo(p.photo, 720, 540)} alt="" loading="lazy" style={{ objectPosition: p.photoAt }} />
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
