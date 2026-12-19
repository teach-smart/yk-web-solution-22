import { useState } from 'react'
import { BRAND, nav, plans, projects, reviews, services, why } from './data'

const icons = [
  'M3 5h18v14H3zM3 9h18m-14 4h4m-4 3h9',
  'M3 9l9-5 9 5-9 5-9-5zm4 2v5l5 3 5-3v-5m4-2v7',
  'M5 8h14l2 12H3L5 8zm4 1V6a3 3 0 016 0v3',
  'M3 5h18v14H3zM3 16l5-4 4 3 4-5 5 5m-13-6h.01',
  'M4 6h16v14H4zM4 10h16M8 4v4m8-4v4m-7 7 2 2 4-4',
  'M8 6l-6 6 6 6m8-12 6 6-6 6m-3-14-2 16',
]

function Arrow({ diagonal = false }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d={diagonal ? 'M6 18 18 6M8 6h10v10' : 'M3 12h17m-6-6 6 6-6 6'} /></svg>
}

function Brand() {
  return <a className="brand" href="#top" aria-label={`${BRAND} home`}><img src="/favicon.svg" width="34" height="34" alt="" /><span>YK<span> WEB SOLUTIONS</span></span></a>
}

function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="site-header" onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false) }}>
    <div className="shell header-inner">
      <Brand />
      <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}<span aria-hidden="true">{open ? '×' : '☰'}</span></button>
      <nav id="site-nav" className={open ? 'navigation open' : 'navigation'} aria-label="Main navigation">
        {nav.filter(([, section]) => section !== 'contact').map(([label, section]) => <a key={section} href={`#${section}`} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Get in touch <Arrow diagonal /></a>
      </nav>
    </div>
  </header>
}

const meshPath = (line, cross) => Array.from({ length: 145 }, (_, index) => {
  const step = index * Math.PI / 72
  const turn = cross ? line : step
  const ring = cross ? step : line
  const twist = ring + turn * 2
  const radius = 116 + (35 + 13 * Math.cos(twist)) * Math.cos(ring)
  const depth = (35 + 13 * Math.cos(twist)) * Math.sin(ring)
  const horizontal = radius * Math.cos(turn)
  const vertical = radius * Math.sin(turn)
  const tilt = horizontal * 0.85 + (vertical * 0.58 + depth * 0.8) * 0.42
  const rise = (vertical * 0.58 + depth * 0.8) * 0.83 - horizontal * 0.34
  return `${index ? 'L' : 'M'}${(255 + tilt).toFixed(1)} ${(212 + rise).toFixed(1)}`
}).join(' ')

const mesh = Array.from({ length: 58 }, (_, index) => index < 26 ? meshPath(index * Math.PI / 13, false) : meshPath((index - 26) * Math.PI / 16, true))

function Hero() {
  return <section className="hero shell" aria-labelledby="hero-heading">
    <div className="hero-copy">
      <p className="eyebrow"><span className="signal" /> INDEPENDENT WEB STUDIO</p>
      <h1 id="hero-heading">Your ideas.<br /> <em>Our digital<br className="hero-break" /> solutions.</em></h1>
      <p className="hero-description">From your first business website to the systems you run every day, we design and build for the way you work.</p>
      <div className="hero-actions"><a className="action primary" href="#contact">Start a project <Arrow diagonal /></a><a className="action secondary" href="#projects">Explore our work <Arrow /></a></div>
    </div>
    <figure className="hero-figure" aria-hidden="true">
      <div className="figure-top"><span><b>✦</b> FORM STUDY</span><span>FIG. 01</span></div>
      <svg className="mesh" viewBox="0 0 510 414" fill="none">
        <defs><linearGradient id="mesh-ink" x1="135" y1="102" x2="365" y2="308" gradientUnits="userSpaceOnUse"><stop stopColor="#cdf3aa" /><stop offset=".53" stopColor="#7ebc83" /><stop offset="1" stopColor="#4b7a51" /></linearGradient></defs>
        <path d="M255 32v350M40 212h430" stroke="#91bd8e" strokeOpacity=".25" strokeDasharray="3 8" />
        <circle cx="255" cy="212" r="177" stroke="#91bd8e" strokeOpacity=".27" strokeDasharray="3 7" />
        <circle cx="255" cy="212" r="149" stroke="#91bd8e" strokeOpacity=".15" />
        <g stroke="url(#mesh-ink)" strokeWidth=".86">{mesh.map((path, index) => <path key={index} d={path} opacity={index < 26 ? '.85' : '.65'} />)}</g>
        <path d="M87 82h18m-9-9v18m309 234h18m-9-9v18" stroke="#c6edab" strokeOpacity=".64" />
        <circle cx="255" cy="35" r="3" fill="#c6edab" /><circle cx="432" cy="212" r="3" fill="#c6edab" />
      </svg>
      <figcaption><span>DESIGN × ENGINEERING</span><span>YK / 01</span></figcaption>
    </figure>
  </section>
}

function SectionHeading({ number, label, title, description }) {
  return <div className="section-heading"><p className="eyebrow"><span>{number} /</span> {label}</p><h2>{title}</h2>{description && <p>{description}</p>}</div>
}

function Services() {
  return <section id="services" className="section dark-section">
    <div className="shell">
      <SectionHeading number="01" label="SERVICES" title="What we build." description="Focused websites and web applications for the real work your business does." />
      <div className="service-grid">{services.map(([title, description], index) => <article className="service" key={title}><div className="service-top"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d={icons[index]} /></svg><span>{String(index + 1).padStart(2, '0')}</span></div><h3>{title}</h3><p>{description}</p></article>)}</div>
    </div>
  </section>
}

function ProjectArtwork({ index }) {
  return <div className={`project-art art-${index + 1}`} aria-hidden="true"><div className="project-window"><div className="window-bar"><i /><i /><i /></div><div className="window-body"><div className="window-sidebar"><i /><i /><i /><i /></div><div className="window-main"><i /><div className="window-panels"><i /><i /><i /></div><div className="window-detail"><i /><i /><i /><i /><i /><i /></div></div></div></div></div>
}

function Projects() {
  return <section id="projects" className="section light-section"><div className="shell">
    <SectionHeading number="02" label="PROJECT EXAMPLES" title="What it can look like." description="Four examples of how we approach different kinds of work." />
    <div className="project-grid">{projects.map(([title, category, description], index) => <article key={title} className="project"><ProjectArtwork index={index} /><div className="project-details"><p className="eyebrow">{category}</p><h3>{title}</h3><p>{description}</p></div></article>)}</div>
  </div></section>
}

function About() {
  return <section id="about" className="section dark-section"><div className="shell about-grid">
    <SectionHeading number="03" label="ABOUT THE STUDIO" title="Built to do a job." description="A website is only useful if it helps people do what they came to do. We start there, then design and build around it." />
    <div className="principles">{why.map(([title, description], index) => <article key={title}><span className="eyebrow">0{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
  </div></section>
}

function Pricing({ onSelect }) {
  return <section id="pricing" className="section light-section"><div className="shell">
    <SectionHeading number="04" label="PRICING" title="A starting point for every scope." description="Compare the packages below. We agree on the scope and price with you before work starts." />
    <div className="price-grid">{plans.map(([title, price, note, features, featured]) => <article key={title} className={featured ? 'price featured' : 'price'}><p className="eyebrow">{note}</p><h3>{title}</h3><p className="price-value">{price}</p><ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul><a className="action secondary" href="#contact" onClick={() => onSelect(title)}>Enquire about {title} <Arrow diagonal /></a></article>)}</div>
  </div></section>
}

function Testimonials() {
  return <section className="section dark-section"><div className="shell">
    <SectionHeading number="05" label="SAMPLE TESTIMONIALS" title="What good work should do." />
    <div className="quote-grid">{reviews.map(([quote, name, role]) => <figure className="quote" key={name}><span aria-hidden="true">“</span><blockquote>{quote}</blockquote><figcaption>{name}<small>{role}</small></figcaption></figure>)}</div>
  </div></section>
}

function Contact({ selected, onSelect }) {
  const [status, setStatus] = useState('idle')
  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('submitting')
    try {
      const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)) })
      if (!response.ok) throw new Error('Enquiry submission failed')
      form.reset()
      onSelect('')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }
  return <section id="contact" className="section contact-section"><div className="shell contact-grid">
    <SectionHeading number="06" label="GET IN TOUCH" title="Tell us what you want to build." description="Share a little about your business, what you need and when you need it. We’ll take it from there." />
    <form name="enquiry" method="POST" className="enquiry" onSubmit={submit}>
      <input type="hidden" name="form-name" value="enquiry" /><div hidden><label>Leave this blank <input name="bot-field" /></label></div>
      <div className="form-row"><label htmlFor="enquiry-name">Your name<input id="enquiry-name" name="name" autoComplete="name" maxLength={120} required /></label><label htmlFor="enquiry-email">Your email<input id="enquiry-email" name="email" type="email" autoComplete="email" maxLength={254} required /></label></div>
      <div className="form-field"><label htmlFor="enquiry-package">Package</label><select id="enquiry-package" name="package" value={selected} onChange={(event) => onSelect(event.target.value)}><option value="">Not sure yet</option>{plans.map(([title]) => <option key={title}>{title}</option>)}</select></div>
      <label htmlFor="enquiry-message">What are you working on?<textarea id="enquiry-message" name="message" rows={4} maxLength={3000} required /></label>
      <button type="submit" className="action primary" disabled={status === 'submitting'}>{status === 'submitting' ? 'Sending…' : 'Send enquiry'} <Arrow diagonal /></button>
      <div className="form-status" role="status">{status === 'success' ? 'Thanks. Your enquiry was sent.' : status === 'error' ? 'We couldn’t send your enquiry. Please try again.' : ''}</div>
    </form>
  </div></section>
}

export default function App() {
  const [selected, setSelected] = useState('')
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div id="top"><Navbar /><main id="main-content">
      <Hero />
      <div className="work-strip"><div className="shell"><span>WEBSITES</span><i /><span>E-COMMERCE</span><i /><span>CUSTOM WEB APPS</span><i /><span>BOOKING SYSTEMS</span></div></div>
      <Services /><Projects /><About /><Pricing onSelect={setSelected} /><Testimonials /><Contact selected={selected} onSelect={setSelected} />
    </main>
    <footer className="site-footer"><div className="shell footer-inner"><Brand /><small>© {new Date().getFullYear()} {BRAND}</small><a href="#top">Back to top ↑</a></div></footer></div>
  </>
}
