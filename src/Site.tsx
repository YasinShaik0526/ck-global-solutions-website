import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  CloudCog,
  Cpu,
  Globe2,
  Mail,
  Menu,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
  Wrench,
  X,
} from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { Link, NavLink, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import './App.css'

const companyName = 'C&K Global Solutions (OPC) Private Limited'
const siteUrl = 'https://ckglobals.com'
const whatsappUrl = 'https://wa.me/919985727179'

const services = [
  {
    icon: Cpu,
    number: '01',
    slug: 'ai-custom-software',
    title: 'AI & Custom Software',
    description: 'Intelligent software systems, automation platforms, and custom applications designed around your operations.',
    deliverables: ['Discovery and solution architecture', 'Custom web and enterprise applications', 'Workflow automation and AI integration', 'Quality assurance and deployment support'],
    technologies: ['Cloud-native architecture', 'APIs and integrations', 'AI-enabled workflows', 'Modern web platforms'],
    outcome: 'Software aligned with your operating model, designed to scale as business needs evolve.',
  },
  {
    icon: CloudCog,
    number: '02',
    slug: 'cloud-transformation',
    title: 'Cloud & Transformation',
    description: 'Cloud-native applications, IT consulting, and digital transformation that help your business scale with confidence.',
    deliverables: ['Technology assessment and roadmap', 'Cloud migration planning', 'Application modernization', 'Process and platform integration'],
    technologies: ['Public and hybrid cloud', 'Containerized workloads', 'Data integration', 'DevOps practices'],
    outcome: 'A practical modernization path that reduces operational friction and supports sustainable growth.',
  },
  {
    icon: Wrench,
    number: '03',
    slug: 'application-support',
    title: 'Application Support',
    description: 'Dependable application support and maintenance that keeps critical systems available, secure, and effective.',
    deliverables: ['Application monitoring and maintenance', 'Incident and problem management', 'Performance and security improvements', 'Release and enhancement support'],
    technologies: ['Monitoring and diagnostics', 'Security maintenance', 'Release automation', 'Service management'],
    outcome: 'More dependable systems and a clear support model that keeps internal teams focused on core priorities.',
  },
  {
    icon: UsersRound,
    number: '04',
    slug: 'hr-workforce-solutions',
    title: 'HR & Workforce Solutions',
    description: 'Recruitment, staffing, payroll, compliance, HR consulting, and training for modern organizations.',
    deliverables: ['Recruitment and staffing support', 'Payroll and compliance services', 'HR policy and process consulting', 'Training and development programs'],
    technologies: ['Talent operations', 'HR process design', 'Compliance workflows', 'Learning programs'],
    outcome: 'Responsive workforce support that helps organizations hire, develop, and manage people effectively.',
  },
]

const industries = [
  'Technology and software companies',
  'Manufacturing and engineering',
  'Healthcare and life sciences',
  'Retail, e-commerce, startups, and SMEs',
]

const faqs = [
  ['What services does C&K provide?', 'C&K provides AI-enabled custom software, cloud and digital transformation, application support, recruitment, staffing, payroll support, HR consulting, compliance workflows, and training.'],
  ['How does a typical engagement start?', 'We begin with a consultation to understand the business need, constraints, stakeholders, and desired outcome. We then propose scope, responsibilities, delivery stages, and pricing in a written agreement.'],
  ['Can you support an existing application?', 'Yes. We can assess an existing application, improve maintenance and reliability, address incidents, plan enhancements, and help with modernization or integrations.'],
  ['Do you provide both IT and workforce solutions?', 'Yes. C&K combines technology delivery with recruitment, staffing, payroll, compliance, HR process consulting, and learning support.'],
  ['How is pricing determined?', 'Pricing depends on scope, complexity, duration, team size, and support requirements. We confirm commercial terms in writing before work begins.'],
]

const routeMeta: Record<string, { title: string; description: string }> = {
  '/': { title: 'C&K Global Solutions | AI, IT & HR Services', description: 'AI-enabled software, cloud applications, managed IT, and HR solutions for modern businesses.' },
  '/about': { title: 'About C&K Global Solutions', description: 'Learn about C&K Global Solutions, an IT and HR solutions partner focused on reliable, scalable delivery.' },
  '/services': { title: 'IT, AI & HR Services | C&K Global', description: 'Explore custom software, cloud transformation, application support, recruitment, payroll, and HR consulting.' },
  '/industries': { title: 'Industries | C&K Global Solutions', description: 'Technology and workforce solutions for software, manufacturing, healthcare, retail, startups, and SMEs.' },
  '/contact': { title: 'Contact C&K Global Solutions', description: 'Contact C&K Global Solutions for software, cloud, managed IT, or HR service enquiries.' },
  '/privacy': { title: 'Privacy Policy | C&K Global Solutions', description: 'How C&K Global Solutions handles website enquiries and personal information.' },
  '/terms': { title: 'Website Terms | C&K Global Solutions', description: 'Terms governing use of the C&K Global Solutions website.' },
  '/careers': { title: 'Careers | C&K Global Solutions', description: 'Explore career opportunities and connect with C&K Global Solutions.' },
}

type SubmitStatus = 'idle' | 'sending' | 'success' | 'activation' | 'error'

function usePageMetadata() {
  const location = useLocation()

  useEffect(() => {
    const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID
    if (!measurementId) return
    if (window.localStorage.getItem('ck-analytics-consent') !== 'accepted') return
    const analytics = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
    analytics.dataLayer = analytics.dataLayer ?? []
    analytics.gtag = analytics.gtag ?? ((...args: unknown[]) => analytics.dataLayer?.push(args))
    analytics.gtag('js', new Date())
    analytics.gtag('config', measurementId, { send_page_view: false })
    if (!document.querySelector(`script[src*="${measurementId}"]`)) {
      const script = document.createElement('script')
      script.async = true
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
      document.head.appendChild(script)
    }
  }, [])

  useEffect(() => {
    const service = services.find(({ slug }) => location.pathname === `/services/${slug}`)
    const meta = service
      ? { title: `${service.title} | C&K Global Solutions`, description: service.description }
      : routeMeta[location.pathname] ?? routeMeta['/']
    document.title = meta.title

    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector)
      if (!element) {
        element = document.createElement('meta')
        const [name, key] = selector.includes('property=') ? ['property', selector.match(/"(.+)"/)?.[1]] : ['name', selector.match(/"(.+)"/)?.[1]]
        if (key) element.setAttribute(name, key)
        document.head.appendChild(element)
      }
      element.setAttribute(attribute, value)
    }

    setMeta('meta[name="description"]', 'content', meta.description)
    setMeta('meta[property="og:title"]', 'content', meta.title)
    setMeta('meta[property="og:description"]', 'content', meta.description)
    setMeta('meta[property="og:url"]', 'content', `${siteUrl}${location.pathname}`)
    const googleVerification = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION
    const bingVerification = import.meta.env.VITE_BING_SITE_VERIFICATION
    if (googleVerification) setMeta('meta[name="google-site-verification"]', 'content', googleVerification)
    if (bingVerification) setMeta('meta[name="msvalidate.01"]', 'content', bingVerification)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = `${siteUrl}${location.pathname}`

    let structuredData = document.head.querySelector<HTMLScriptElement>('script[data-route-jsonld]')
    if (!structuredData) {
      structuredData = document.createElement('script')
      structuredData.type = 'application/ld+json'
      structuredData.dataset.routeJsonld = 'true'
      document.head.appendChild(structuredData)
    }
    structuredData.textContent = JSON.stringify(service
      ? { '@context': 'https://schema.org', '@type': 'Service', name: service.title, description: service.description, provider: { '@type': 'Organization', name: companyName, url: siteUrl } }
      : { '@context': 'https://schema.org', '@type': 'Organization', name: companyName, url: siteUrl, email: 'support@ckglobals.com' })

    const analytics = window as Window & { gtag?: (...args: unknown[]) => void }
    analytics.gtag?.('event', 'page_view', { page_path: location.pathname, page_title: meta.title })
    window.scrollTo({ top: 0 })
  }, [location.pathname])
}

function Header({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: (open: boolean) => void }) {
  const [servicesOpen, setServicesOpen] = useState(false)
  const servicesRef = useRef<HTMLDivElement>(null)
  const closeMenu = () => { setMenuOpen(false); setServicesOpen(false) }

  useEffect(() => {
    if (!servicesOpen) return
    const handleOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !servicesRef.current?.contains(event.target)) setServicesOpen(false)
    }
    document.addEventListener('pointerdown', handleOutsideClick)
    return () => document.removeEventListener('pointerdown', handleOutsideClick)
  }, [servicesOpen])

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="C and K Global home" onClick={closeMenu}>
        <img className="brand-mark" src="/logo.png" alt="" />
        <span className="brand-copy"><strong>C&K Global</strong><small>Solutions OPC Pvt Ltd</small></span>
      </Link>
      <button className="menu-button" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => { setMenuOpen(!menuOpen); setServicesOpen(false) }}>
        {menuOpen ? <X /> : <Menu />}
      </button>
      <nav id="main-navigation" className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation" onKeyDown={(event) => {
        if (event.key === 'Escape') {
          if (servicesOpen) { setServicesOpen(false); document.getElementById('services-menu-button')?.focus() }
          else if (menuOpen) { closeMenu(); document.querySelector<HTMLButtonElement>('.menu-button')?.focus() }
        }
      }}>
        <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        <div className="nav-services" ref={servicesRef}>
          <NavLink to="/services" onClick={closeMenu}>Services</NavLink>
          <button id="services-menu-button" className="services-menu-button" type="button" aria-label="Service links" aria-expanded={servicesOpen} aria-controls="service-links" onClick={() => setServicesOpen((open) => !open)}><ChevronRight size={16} aria-hidden="true" /></button>
          <div id="service-links" className="services-menu" hidden={!servicesOpen}>
            <span>Explore our services</span>
            {services.map(({ slug, title, icon: Icon }) => <Link key={slug} to={`/services/${slug}`} onClick={closeMenu}><Icon size={18} aria-hidden="true" />{title}<ArrowRight size={15} aria-hidden="true" /></Link>)}
          </div>
        </div>
        <NavLink to="/industries" onClick={closeMenu}>Industries</NavLink>
        <NavLink className="nav-cta" to="/contact" onClick={closeMenu}>Let&apos;s talk <ArrowRight size={16} /></NavLink>
      </nav>
    </header>
  )
}

function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map(({ icon: Icon, number, slug, title, description, technologies }) => (
        <article className="service-card" key={slug}>
          <div className="service-top"><span>{number} / 04</span><span className="service-icon"><Icon aria-hidden="true" /></span></div>
          <h3>{title}</h3><p>{description}</p>
          <span className="service-capability">{technologies[0]}</span>
          <Link to={`/services/${slug}`} aria-label={`View ${title} details`}>Explore service <ArrowRight size={17} /></Link>
        </article>
      ))}
    </div>
  )
}

function HomePage() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <img className="hero-image" src="/hero-office.webp" alt="Modern collaborative office prepared for a strategic workshop" fetchPriority="high" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow"><Sparkles size={15} /> Intelligent systems. Human expertise.</p>
          <h1>AI-enabled software & enterprise solutions.</h1>
          <p className="hero-lead">Practical technology and workforce solutions, built around your business.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/contact">Book a consultation <ArrowRight size={18} /></Link>
            <Link className="text-link" to="/services">Explore services <ChevronRight size={18} /></Link>
          </div>
        </div>
        <div className="hero-proof" aria-label="Company highlights">
          <div><strong>AI-enabled</strong><span>Technology</span></div>
          <div><strong>IT + HR</strong><span>Expertise</span></div>
          <div><strong>Scalable</strong><span>Delivery</span></div>
        </div>
      </section>
      <div className="capability-strip" aria-label="Areas of expertise"><span>Our expertise</span><span>AI & automation</span><span>Cloud & applications</span><span>IT support</span><span>Workforce solutions</span></div>
      <section className="home-services section">
        <div className="section-heading"><div><p className="section-kicker">Our services</p><h2>Built for what<br />comes next.</h2></div><p>From software and cloud to workforce support, explore capabilities designed around your goals.</p></div>
        <ServiceCards />
        <div className="section-action"><Link className="back-link" to="/services">Explore all services <ArrowRight size={17} /></Link></div>
      </section>
      <section className="projects-section section" aria-labelledby="projects-heading">
        <div className="section-heading"><div><p className="section-kicker">Selected work</p><h2 id="projects-heading">Projects in focus.</h2></div><p>A selection of website and application work for our clients.</p></div>
        <div className="projects-grid">
          <article className="project-card">
            <div className="project-card-top"><span>01 / Project</span><Globe2 size={26} aria-hidden="true" /></div>
            <h3>Zenvira LIora</h3>
            <p>Website and sales application.</p>
            <ul aria-label="Project scope"><li>Website</li><li>Sales app</li></ul>
          </article>
          <article className="project-card">
            <div className="project-card-top"><span>02 / Project</span><Globe2 size={26} aria-hidden="true" /></div>
            <h3>Kindred Academy</h3>
            <p>Website.</p>
            <ul aria-label="Project scope"><li>Website</li></ul>
          </article>
        </div>
      </section>
      <section className="why-section section section-view">
        <div className="section-heading"><div><p className="section-kicker">Why C&K</p><h2>One partner for<br />technology and talent.</h2></div><p>Practical expertise, clear communication, and delivery shaped around your operating environment.</p></div>
        <div className="why-grid">
          <article><Target aria-hidden="true" /><h3>Outcome-led</h3><p>We align requirements and delivery stages with measurable business needs.</p></article>
          <article><ShieldCheck aria-hidden="true" /><h3>Responsible delivery</h3><p>We prioritize dependable systems, secure practices, and transparent accountability.</p></article>
          <article><UsersRound aria-hidden="true" /><h3>Integrated expertise</h3><p>Technology and workforce capabilities work together under one relationship.</p></article>
        </div>
      </section>
      <section className="process-section section section-view">
        <div className="section-heading"><div><p className="section-kicker">How we work</p><h2>A clear path from<br />need to outcome.</h2></div></div>
        <ol className="process-grid">
          <li><span>01</span><h3>Discover</h3><p>Understand goals, users, constraints, and success criteria.</p></li>
          <li><span>02</span><h3>Define</h3><p>Agree scope, responsibilities, architecture, milestones, and commercial terms.</p></li>
          <li><span>03</span><h3>Deliver</h3><p>Build and test iteratively with transparent progress and quality checks.</p></li>
          <li><span>04</span><h3>Support</h3><p>Improve, maintain, and scale the solution as needs evolve.</p></li>
        </ol>
      </section>
      <section className="proof-section section section-view">
        <div className="proof-copy"><p className="section-kicker">Let&apos;s get started</p><h2>Have a challenge?<br />Let&apos;s find a way forward.</h2><p>Tell us what you&apos;re working on and explore the right technology or workforce support for your business.</p></div>
        <Link className="button button-primary" to="/contact">Start a conversation <ArrowRight size={18} /></Link>
      </section>
      <section className="faq-section section section-view">
        <div className="section-heading"><div><p className="section-kicker">Frequently asked</p><h2>Questions, answered.</h2></div><p>Everything you need to start a conversation with our team.</p></div>
        <div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>
    </div>
  )
}

function AboutPage() {
  return (
    <div className="about-page">
      <section className="intro-section section section-view legal-width">
        <div className="section-label">Who we are</div>
        <div className="intro-copy about-content">
          <div><h2>Technology and people.<br />One reliable partner.</h2><p className="about-lead">{companyName} delivers reliable, innovative IT and HR solutions tailored to modern business needs.</p></div>
          <div className="proof-grid" aria-label="Company credentials">
            <div><strong>Integrated expertise</strong><span>Software, cloud, managed IT, and workforce services.</span></div>
            <div><strong>Practical delivery</strong><span>Cost-effective and scalable solutions shaped around client needs.</span></div>
            <div><strong>Cross-industry</strong><span>Support for technology, manufacturing, healthcare, retail, and SMEs.</span></div>
          </div>
        </div>
      </section>
      <section className="mission-section section section-view">
        <article><p className="section-kicker">Vision</p><h2>Progress through technology and people.</h2><p>To be a trusted solutions partner that helps organizations improve capability, operate confidently, and grow sustainably.</p></article>
        <article><p className="section-kicker">Mission</p><h2>Deliver useful, dependable solutions.</h2><p>To combine practical technology, skilled people, transparent communication, and accountable delivery for every client.</p></article>
      </section>
    </div>
  )
}

function ServicesPage() {
  return (
    <section className="services-section section section-view">
      <div className="section-heading">
        <div><p className="section-kicker">What we do</p><h2>Solutions across<br />technology and talent.</h2></div>
        <p>Explore deliverables, technologies, and expected outcomes for each service.</p>
      </div>
      <ServiceCards />
    </section>
  )
}

function ServiceDetailPage() {
  const { slug } = useParams()
  const service = services.find((item) => item.slug === slug)
  if (!service) return <Navigate to="/services" replace />
  const Icon = service.icon
  return (
    <section className="service-detail section section-view">
      <div className="service-detail-heading">
        <Link className="back-link" to="/services"><ArrowLeft size={17} /> All services</Link>
        <Icon aria-hidden="true" />
        <p className="section-kicker">{service.number} / Service</p>
        <h1>{service.title}</h1>
        <p>{service.description}</p>
      </div>
      <div className="service-detail-grid">
        <div><h2>What we deliver</h2><ul>{service.deliverables.map((item) => <li key={item}><CheckCircle2 size={18} />{item}</li>)}</ul></div>
        <div><h2>Capabilities</h2><ul>{service.technologies.map((item) => <li key={item}><CheckCircle2 size={18} />{item}</li>)}</ul></div>
        <div className="outcome-panel"><h2>Expected outcome</h2><p>{service.outcome}</p><Link className="button button-primary" to={`/contact?service=${service.slug}`}>Discuss this service <ArrowRight size={18} /></Link></div>
      </div>
    </section>
  )
}

function IndustriesPage() {
  return (
    <div className="industries-page">
      <section className="approach-section section-view">
        <div className="approach-image-wrap">
          <img src="/industries-network.png" alt="Abstract illustration of connected technology, industry, cloud, and healthcare systems" width="1536" height="1024" fetchPriority="high" />
          <div className="image-note"><Globe2 size={21} /><span>Built for diverse<br />industries.</span></div>
        </div>
        <div className="approach-copy">
          <p className="section-kicker">Who we support</p><h2>Cross-industry experience, focused delivery.</h2>
          <p>We support organizations across diverse industries with dependable IT and HR solutions shaped around each client&apos;s operating environment.</p>
          <ul>{industries.map((industry) => <li key={industry}><CheckCircle2 size={20} /> {industry}</li>)}</ul>
        </div>
      </section>
      <section className="industry-needs section section-view">
        <div className="section-heading"><div><p className="section-kicker">Industry fit</p><h2>Solutions shaped to<br />the operating context.</h2></div></div>
        <div className="industry-grid">
          <article><h3>Technology and software</h3><p>Cloud platforms, integrations, delivery automation, application operations, and technical talent.</p></article>
          <article><h3>Manufacturing and engineering</h3><p>Digital workflows, enterprise applications, operational support, recruitment, and workforce planning.</p></article>
          <article><h3>Healthcare and life sciences</h3><p>Reliable software, secure operating practices, process improvement, and specialist staffing support.</p></article>
          <article><h3>Retail, startups, and SMEs</h3><p>Scalable applications, pragmatic modernization, flexible support, and cost-conscious workforce services.</p></article>
        </div>
      </section>
    </div>
  )
}

function ContactPage() {
  const location = useLocation()
  const preselectedService = new URLSearchParams(location.search).get('service') ?? ''
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle')
  const [whatsappLink, setWhatsappLink] = useState(whatsappUrl)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    if (String(formData.get('website') ?? '')) return
    const name = String(formData.get('name') ?? '')
    const email = String(formData.get('email') ?? '')
    const service = String(formData.get('service') ?? 'General enquiry')
    const message = String(formData.get('message') ?? '')
    const phone = String(formData.get('phone') ?? '')
    const contactMethod = String(formData.get('contactMethod') ?? 'email')
    const whatsappMessage = encodeURIComponent(`Hello C&K Global,\n\nName: ${name}\nEmail: ${email}${phone ? `\nPhone: ${phone}` : ''}\nService: ${service}\nPreferred contact: ${contactMethod}\n\n${message}`)
    setSubmitStatus('sending')
    setWhatsappLink(`${whatsappUrl}?text=${whatsappMessage}`)

    try {
      const response = await fetch('https://formsubmit.co/ajax/support@ckglobals.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, phone, contactMethod, service, message, _subject: `New ${service} enquiry from ${name}`, _template: 'table', _captcha: 'true', _honey: '' }),
      })
      const result = await response.json() as { success?: boolean | string; message?: string }
      if (!response.ok) throw new Error('Unable to submit enquiry')
      if (result.success !== true && result.success !== 'true') {
        if (result.message?.toLowerCase().includes('activation')) { setSubmitStatus('activation'); return }
        throw new Error(result.message || 'Unable to submit enquiry')
      }
      setSubmitStatus('success')
      form.reset()
    } catch { setSubmitStatus('error') }
  }

  return (
    <section className="contact-section section section-view">
      <div className="contact-copy">
        <p className="section-kicker">Start a conversation</p><h2>Build your next solution with us.</h2>
        <p>Tell us about your technology or workforce challenge. We&apos;ll help you find a practical way forward.</p>
        <div className="contact-links"><a href="mailto:support@ckglobals.com"><Mail size={18} /> support@ckglobals.com</a><a href={whatsappUrl} target="_blank" rel="noreferrer"><UsersRound size={18} /> WhatsApp: +91 99857 27179</a></div>
        <a className="whatsapp-qr" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Open WhatsApp chat with C and K Global"><span className="qr-code"><QRCodeSVG value={whatsappUrl} size={132} level="H" marginSize={1} title="C&K Global WhatsApp QR code" /></span><span className="qr-copy"><strong>Scan to chat</strong><small>Open C&K Global on WhatsApp</small></span></a>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="field-row"><label>Name<input type="text" name="name" autoComplete="name" placeholder="Your name" required /></label><label>Email<input type="email" name="email" autoComplete="email" placeholder="you@example.com" required /></label></div>
        <div className="field-row"><label>Phone (optional)<input type="tel" name="phone" autoComplete="tel" placeholder="+91..." /></label><label>Preferred contact<select name="contactMethod" defaultValue="email"><option value="email">Email</option><option value="whatsapp">WhatsApp</option><option value="phone">Phone</option></select></label></div>
        <label>Service<select name="service" defaultValue={preselectedService} required><option value="" disabled>Select a service</option>{services.map((service) => <option value={service.slug} key={service.slug}>{service.title}</option>)}<option value="general">General enquiry</option></select></label>
        <label className="honey-field" aria-hidden="true">Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
        <label>How can we help?<textarea name="message" rows={3} placeholder="Tell us a little about your challenge" required /></label>
        <label className="consent-field"><input type="checkbox" required /> <span>I agree to the processing of my enquiry as described in the <Link to="/privacy">Privacy Policy</Link>.</span></label>
        <button className="button button-dark" type="submit" disabled={submitStatus === 'sending'}>{submitStatus === 'sending' ? 'Sending...' : 'Send enquiry'}{submitStatus !== 'sending' && <ArrowRight size={18} />}</button>
        {submitStatus === 'success' && <div className="form-success" role="status"><CheckCircle2 size={20} aria-hidden="true" /><p>Your enquiry was sent successfully by email.</p><a className="whatsapp-button" href={whatsappLink} target="_blank" rel="noreferrer">Send on WhatsApp <ArrowRight size={17} /></a></div>}
        {submitStatus === 'error' && <p className="form-error" role="alert">We could not send your enquiry. Please email support@ckglobals.com or use WhatsApp.</p>}
        {submitStatus === 'activation' && <div className="form-error" role="alert"><p>Email delivery is being activated. Please continue on WhatsApp.</p><a className="whatsapp-button" href={whatsappLink} target="_blank" rel="noreferrer">Continue on WhatsApp <ArrowRight size={17} /></a></div>}
      </form>
    </section>
  )
}

function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const privacy = type === 'privacy'
  return (
    <article className="legal-page section section-view">
      <p className="section-kicker">Legal</p><h1>{privacy ? 'Privacy Policy' : 'Website Terms'}</h1><p className="legal-updated">Effective 30 August 2026</p>
      {privacy ? <>
        <h2>Information we collect</h2><p>When you submit an enquiry, we collect the name, email address, service interest, and message you provide.</p>
        <h2>How we use information</h2><p>We use this information to respond to enquiries, provide requested information, and maintain appropriate business records. Form submissions are processed by FormSubmit for delivery to our support inbox.</p>
        <h2>Optional analytics</h2><p>Analytics is not loaded until you accept optional analytics in the consent banner. If declined or dismissed by leaving analytics disabled, Google Analytics configuration will not run.</p>
        <h2>Sharing and retention</h2><p>We do not sell personal information. Information may be handled by service providers necessary to operate this website and deliver enquiries. We retain enquiry information only as long as reasonably required for business and legal purposes.</p>
        <h2>Your choices</h2><p>You may request access, correction, or deletion of enquiry information by emailing <a href="mailto:support@ckglobals.com">support@ckglobals.com</a>. WhatsApp interactions are also subject to WhatsApp&apos;s privacy terms.</p>
      </> : <>
        <h2>Website use</h2><p>This website provides general information about {companyName} and its services. You may use it only for lawful purposes.</p>
        <h2>No professional commitment</h2><p>Website content and enquiry responses do not create a binding service agreement. Services, scope, pricing, and timelines are confirmed only through a written agreement.</p>
        <h2>Intellectual property</h2><p>Website text, branding, design, and original materials belong to {companyName} or their respective licensors and may not be reused without permission.</p>
        <h2>Availability and liability</h2><p>We aim to keep information accurate and the website available, but do not warrant uninterrupted access. To the extent permitted by law, we are not liable for losses arising solely from reliance on general website information.</p>
      </>}
      <h2>Contact</h2><p>Questions can be sent to <a href="mailto:support@ckglobals.com">support@ckglobals.com</a>.</p>
    </article>
  )
}

function Footer() {
  return <footer><Link className="brand footer-brand" to="/"><img className="brand-mark" src="/logo.png" alt="" /><span className="brand-copy"><strong>C&K Global</strong><small>Solutions OPC Pvt Ltd</small></span></Link><p>AI-enabled IT and HR solutions for modern business.</p><div className="footer-end"><span>© {new Date().getFullYear()} C&K Global Solutions OPC Pvt Ltd</span><span><Link to="/careers">Careers</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></span></div></footer>
}

function CareersPage() {
  return (
    <section className="legal-page section section-view">
      <p className="section-kicker">Careers</p><h1>Build useful work with C&K.</h1>
      <p>We welcome interest from professionals across software engineering, cloud, application support, recruitment, HR operations, and business development.</p>
      <h2>How to apply</h2><p>Send your résumé, area of interest, location, notice period, and salary expectations to <a href="mailto:support@ckglobals.com">support@ckglobals.com</a>.</p>
      <h2>Current opportunities</h2><p>There are no publicly listed openings at this time. Suitable applications are retained only when you indicate that this is permitted.</p>
    </section>
  )
}

function NotFoundPage() {
  return (
    <section className="legal-page section section-view not-found">
      <p className="section-kicker">404</p><h1>Page not found.</h1><p>The requested page may have moved or no longer exists.</p>
      <Link className="button button-primary" to="/">Return home <ArrowRight size={18} /></Link>
    </section>
  )
}

function AnalyticsConsent() {
  const [visible, setVisible] = useState(() => {
    const consent = window.localStorage.getItem('ck-analytics-consent')
    return Boolean(import.meta.env.VITE_GA_MEASUREMENT_ID) && consent === null
  })
  if (!visible) return null
  const choose = (value: 'accepted' | 'declined') => {
    window.localStorage.setItem('ck-analytics-consent', value)
    setVisible(false)
  }
  return <aside className="consent-banner" aria-label="Analytics consent"><p>We use optional analytics to understand website usage and improve the experience.</p><div><button type="button" onClick={() => choose('accepted')}>Accept analytics</button><button type="button" onClick={() => choose('declined')}>Decline</button></div></aside>
}

export default function Site() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  usePageMetadata()
  return <div className="site-shell"><a className="skip-link" href="#main-content">Skip to content</a><Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} /><main id="main-content"><Routes><Route path="/" element={<HomePage />} /><Route path="/about" element={<AboutPage />} /><Route path="/services" element={<ServicesPage />} /><Route path="/services/:slug" element={<ServiceDetailPage />} /><Route path="/industries" element={<IndustriesPage />} /><Route path="/contact" element={<ContactPage />} /><Route path="/careers" element={<CareersPage />} /><Route path="/privacy" element={<LegalPage type="privacy" />} /><Route path="/terms" element={<LegalPage type="terms" />} /><Route path="*" element={<NotFoundPage />} /></Routes></main><Footer />{!menuOpen && pathname !== '/contact' && <Link className="mobile-contact" to="/contact">Let&apos;s talk <ArrowRight size={16} aria-hidden="true" /></Link>}<AnalyticsConsent /></div>
}