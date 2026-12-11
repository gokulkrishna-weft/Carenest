import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowUpRight, ChevronRight, Clock } from 'lucide-react'
import { photo, waLink } from '../data/site'
import { WhatsAppIcon } from '../components/Icon'
import { getPost, posts } from '../data/content'
import { CtaBand, PageHero, Seo } from '../components/Shared'

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

function readTime(p) {
  return `${p.minutes} min read`
}

export function Resources() {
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
            <ul className="rs-grid">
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
          <div className="rs-ask-copy">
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
          <div className="rs-chat" aria-hidden="true">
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

export function Article() {
  const { slug } = useParams()
  const post = getPost(slug)
  if (!post) return <Navigate to="/resources" replace />
  const more = posts.filter((p) => p.slug !== slug).slice(0, 2)

  return (
    <>
      <Seo title={post.title} description={post.excerpt} />
      <PageHero crumbs={[{ label: 'Resources', to: '/resources' }, { label: post.category }]} title={post.title} lede={post.excerpt}>
        <span className="post-meta">
          {fmt(post.date)}, {post.minutes} minute read, reviewed by the Carenest nursing team
        </span>
      </PageHero>
      <article className="section">
        <div className="wrap-narrow prose">
          <img className="prose-photo" src={photo(post.photo, 1200, 640)} alt="" />
          {post.body.map((block, i) => {
            if (block.h) return <h2 key={i}>{block.h}</h2>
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
          <p className="prose-note">
            This guide is general information and is not a substitute for advice from your own doctor.
          </p>
        </div>
      </article>
      <section className="section section-tint">
        <div className="wrap-narrow">
          <div className="section-head">
            <h2>Keep reading</h2>
          </div>
          <ul className="post-list" style={{ marginTop: 0 }}>
            {more.map((p) => (
              <li key={p.slug}>
                <Link to={`/resources/${p.slug}`}>
                  <div className="post-thumb">
                    <img src={photo(p.photo, 400, 400)} alt="" loading="lazy" />
                  </div>
                  <div>
                    <h3>{p.title}</h3>
                    <span className="post-meta">{p.minutes} minute read</span>
                  </div>
                  <ChevronRight className="svc-chev" size={22} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div style={{ height: 'var(--section)' }} />
      <CtaBand />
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
