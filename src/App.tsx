import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Check,
  ChevronDown,
  Code2,
  Database,
  GitBranch,
  Mail,
  MapPin,
  Menu,
  MonitorCog,
  Phone,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react'
import { navigation, personalInfo, projects, skillGroups } from './data/portfolio'
import { PortalTransition } from './components/PortalTransition'
import './App.css'

const PAGE_VISIT_STORAGE_KEY = 'portfolio-page-visits'
const PAGE_VISIT_WINDOW_MS = 3_000
const PAGE_VISIT_LIMIT = 3
const PAGE_VISIT_COOLDOWN_MS = 10_000

let initialRateLimitUntil: number | null | undefined

function registerPageVisit() {
  if (initialRateLimitUntil !== undefined) return initialRateLimitUntil

  const now = Date.now()
  const [storedBlockUntil = '', storedVisits = ''] = (
    localStorage.getItem(PAGE_VISIT_STORAGE_KEY) ?? ''
  ).split('|')
  const blockUntil = Number(storedBlockUntil)

  if (blockUntil > now) {
    initialRateLimitUntil = blockUntil
    return blockUntil
  }

  const recentVisits = storedVisits
    .split(',')
    .map(Number)
    .filter(
      (timestamp) =>
        Number.isFinite(timestamp) &&
        timestamp > now - PAGE_VISIT_WINDOW_MS &&
        timestamp <= now,
    )
  recentVisits.push(now)

  if (recentVisits.length >= PAGE_VISIT_LIMIT) {
    initialRateLimitUntil = now + PAGE_VISIT_COOLDOWN_MS
    localStorage.setItem(PAGE_VISIT_STORAGE_KEY, `${initialRateLimitUntil}|`)
    return initialRateLimitUntil
  }

  localStorage.setItem(PAGE_VISIT_STORAGE_KEY, `0|${recentVisits.join(',')}`)
  initialRateLimitUntil = null
  return null
}

const categoryIcons = {
  code: Code2,
  frontend: MonitorCog,
  backend: Server,
  database: Database,
  tools: Wrench,
  delivery: ShieldCheck,
}

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({
  eyebrow,
  title,
  number,
}: {
  eyebrow: string
  title: string
  number: string
}) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
    </div>
  )
}

function Navbar() {
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pendingNavigation = useRef<{
    id: string
    direction: 1 | -1
    lastScrollY: number
  } | null>(null)

  useEffect(() => {
    const updateNavigation = () => {
      setScrolled(window.scrollY > 24)
      const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0
      const activationPoint = headerHeight + 32
      const currentSection = [...navigation].reverse().find(({ id }) => {
        const section = document.getElementById(id)
        return section !== null && section.getBoundingClientRect().top <= activationPoint
      })
      const isAtPageBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1
      const pending = pendingNavigation.current

      if (pending) {
        const scrollDelta = window.scrollY - pending.lastScrollY
        if (scrollDelta !== 0 && Math.sign(scrollDelta) !== pending.direction) {
          pendingNavigation.current = null
        } else {
          pending.lastScrollY = window.scrollY
          if (currentSection?.id === pending.id || isAtPageBottom && pending.id === navigation[navigation.length - 1].id) {
            pendingNavigation.current = null
          } else {
            setActive(pending.id)
            return
          }
        }
      }

      setActive(isAtPageBottom ? navigation[navigation.length - 1].id : currentSection?.id ?? '')
    }

    updateNavigation()
    window.addEventListener('scroll', updateNavigation, { passive: true })
    window.addEventListener('resize', updateNavigation)

    return () => {
      window.removeEventListener('scroll', updateNavigation)
      window.removeEventListener('resize', updateNavigation)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const handleNavigationClick = (id: string) => {
    const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0
    const activationPoint = headerHeight + 32
    const target = document.getElementById(id)
    pendingNavigation.current = target
      ? {
          id,
          direction: target.getBoundingClientRect().top > activationPoint ? 1 : -1,
          lastScrollY: window.scrollY,
        }
      : null
    setActive(id)
    closeMenu()
  }

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <nav className="nav-shell" aria-label="Main navigation">
       
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div className={`nav-links${menuOpen ? ' menu-open' : ''}`}>
          {navigation.map(({ label, id }) => (
            <a
              className={active === id ? 'active' : ''}
              href={`#${id}`}
              key={id}
              onClick={() => handleNavigationClick(id)}
            >
              {label}
              {active === id && <span className="nav-active-mark" />}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}

function Hero() {
  const reduceMotion = useReducedMotion()
  const [codeSnippet, setCodeSnippet] = useState(
    'const builder = "Arman"\nwhile (ideas) { create() }\nreturn impact',
  )

  return (
    <section className="hero-section" id="home">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-orbit orbit-one" aria-hidden="true" />
      <div className="hero-orbit orbit-two" aria-hidden="true" />
      <div className="hero-content page-width">
        <div className="hero-copy">
          
          <motion.p
            className="hero-overline"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            FULL-STACK WEB DEVELOPER
          </motion.p>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="hero-first-name">Arman{' '}Maloles </span>
          </motion.h1>
          <motion.p
            className="hero-tagline"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
          >
            Building modern applications.
            <br />
            
          </motion.p>
          <motion.p
            className="hero-description"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.48 }}
          >
            Fourth-year BSIT student majoring in Business Analytics, passionate about
            full-stack applications, real-time systems, and scalable software.
          </motion.p>
          
        </div>

        <motion.div
          className="hero-visual"
          aria-label="Abstract developer interface illustration"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94, x: 18 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="visual-topline">
            <span><i /> SYSTEM ONLINE</span>
            <span>ARM / 001</span>
          </div>
          <div className="visual-core">
            <div className="core-ring ring-outer" />
            <div className="core-ring ring-middle" />
            <div className="core-ring ring-inner" />
            <div className="core-center"><Code2 size={37} strokeWidth={1.3} /></div>
            <div className="core-crosshair crosshair-h" />
            <div className="core-crosshair crosshair-v" />
            <span className="core-label label-left">BUILD / DEPLOY</span>
            <span className="core-label label-right">DIGITAL SYSTEMS</span>
            <span className="core-label label-bottom">MALVAR · BATANGAS</span>
            <span className="orbit-node node-a" />
            <span className="orbit-node node-b" />
          </div>
          <div className="visual-code">
            <div className="code-gutter" aria-hidden="true">
              {codeSnippet.split('\n').map((_, index) => (
                <span key={index}>{String(index + 1).padStart(2, '0')}</span>
              ))}
            </div>
            <textarea
              className="code-editor"
              aria-label="Editable code sample. Changes reset when the page is refreshed."
              value={codeSnippet}
              onChange={(event) => setCodeSnippet(event.target.value)}
              rows={Math.max(3, codeSnippet.split('\n').length)}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
            />
          </div>
          <span className="visual-coordinate">14°02&apos;N&nbsp; 121°09&apos;E</span>
          <Sparkles className="visual-spark" size={14} />
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about">
        <span>SCROLL TO EXPLORE</span><ArrowDown size={14} />
      </a>
      <span className="hero-index">01 — 06</span>
    </section>
  )
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="page-width">
        <Reveal><SectionHeading eyebrow="A LITTLE ABOUT ME" title="The person behind the code" number="01" /></Reveal>
        <div className="about-layout">
          <Reveal className="about-main">
            <p className="about-lead">
              I turn thoughtful ideas into <span>useful digital products</span> - from
              the first interface to the systems running behind it.
            </p>
            <p>
              I&apos;m a fourth-year Bachelor of Science in Information Technology student
              majoring in Business Analytics at Batangas State University - Malvar Campus.
              I specialize in full-stack web applications and real-time systems.
            </p>
            <p>
              I enjoy shaping efficient backend architectures, integrating databases,
              and building responsive user interfaces. I keep learning through modern
              frameworks, software testing, deployment, and DevOps.
            </p>
          </Reveal>
          <Reveal className="about-aside" delay={0.1}>
            <div className="about-facts">
              <div><span>BASED IN</span><strong><MapPin size={14} /> Malvar, Batangas, Philippines</strong></div>
              <div><span>DEGREE</span><strong>BS Information Technology</strong></div>
              <div><span>MAJOR</span><strong>Business Analytics</strong></div>
              <div><span>ACADEMIC YEARS</span><strong>2023 - 2027 | Expected graduation</strong></div>
              <div><span>FOCUS</span><strong>Full-Stack Web Development</strong></div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="page-width">
        <Reveal><SectionHeading eyebrow="TECHNOLOGIES I WORK WITH" title="Tech Stack" number="02" /></Reveal>
        <p className="section-intro">Tools I use to build, test, and ship reliable digital products.</p>
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = categoryIcons[group.icon as keyof typeof categoryIcons]
            return (
              <Reveal className="skill-card" key={group.name} delay={index * 0.055}>
                <div className="skill-card-head">
                  <span className="skill-icon"><Icon size={18} /></span>
                  <span className="skill-index">0{index + 1}</span>
                </div>
                <h3>{group.name}</h3>
                <div className="skill-tags">
                  {group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const [expanded, setExpanded] = useState<string | null>(null)
  const [expandedTech, setExpandedTech] = useState<string[]>([])

  return (
    <section className="section projects-section" id="projects">
      <div className="page-width">
        <Reveal><SectionHeading eyebrow="PROJECT TIMELINE / DEC 2026 → DEC 2024" title="Mission archives" number="03" /></Reveal>
        <div className="projects-intro">
          <p>Real-world builds. Practical solutions. A little bit of everything under the hood.</p>
          <span>04 PROJECTS <span className="red-slash">/</span> PERSONAL &amp; ACADEMIC</span>
        </div>
        <div className="project-archive">
          <svg className="timeline-curve" viewBox="0 0 48 1000" preserveAspectRatio="none" aria-hidden="true">
            <path d="M24 0 L24 1000" />
          </svg>
          {projects.map((project, index) => {
            const isExpanded = expanded === project.name
            const isTechExpanded = expandedTech.includes(project.name)
            const visibleTechnologies = isTechExpanded
              ? project.technologies
              : project.technologies.slice(0, 5)
            return (
              <Fragment key={project.code}>
                <a className="timeline-stop" href={`#project-${project.code}`}>
                  <span className="timeline-node"><i /></span>
                  <span className="timeline-copy">
                    <strong>{project.date}</strong>
                    <small>{project.name}</small>
                  </span>
                </a>
                <Reveal
                  className="project-card"
                  delay={index * 0.06}
                >
                  <div className="project-content">
                    <div className="project-title-line" id={`project-${project.code}`}>
                      <div className="project-title-group">
                        <h3>{project.name}</h3>
                        <span className="project-type">{project.projectType}</span>
                      </div>
                      <span className="project-number">{project.code}</span>
                    </div>
                    <p className="project-category">{project.category}</p>
                    <p className="project-description">{project.description}</p>
                    <div className="project-tech">
                      {visibleTechnologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                      {project.technologies.length > 5 && (
                        <button
                          type="button"
                          className="project-tech-toggle"
                          aria-expanded={isTechExpanded}
                          aria-label={
                            isTechExpanded
                              ? `Show fewer technologies for ${project.name}`
                              : `Show ${project.technologies.length - 5} more technologies for ${project.name}`
                          }
                          onClick={() =>
                            setExpandedTech((current) =>
                              isTechExpanded
                                ? current.filter((name) => name !== project.name)
                                : [...current, project.name],
                            )
                          }
                        >
                          {isTechExpanded ? 'Show less' : `+${project.technologies.length - 5}`}
                        </button>
                      )}
                    </div>
                    {isExpanded && (
                      <div className="project-details">
                        <h4>FEATURES</h4>
                        <ul>{project.features.map((feature) => <li key={feature}><Check size={13} />{feature}</li>)}</ul>
                      </div>
                    )}
                    <div className="project-links">
                      <button
                        type="button"
                        className="text-link"
                        aria-expanded={isExpanded}
                        onClick={() => setExpanded(isExpanded ? null : project.name)}
                      >
                        {isExpanded ? 'Hide details' : 'Explore details'}
                        {isExpanded ? <ChevronDown className="chevron-up" size={15} /> : <ArrowDownRight size={15} />}
                      </button>
                      {project.liveUrl && (
                        <a className="project-live" href={project.liveUrl} target="_blank" rel="noreferrer">
                          Live project <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </Reveal>
              </Fragment>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Credentials() {
  return (
    <section className="section credentials-section" id="credentials">
      <div className="page-width">
        <Reveal><SectionHeading eyebrow="CREDENTIALS" title="Certifications" number="04" /></Reveal>
        <div className="credentials-grid">
          <Reveal className="credential-card">
            <div className="credential-emblem"><Award size={28} /><span>IT</span></div>
            <div className="credential-info">
              <span className="credential-kicker"><BadgeCheck size={13} /> FOUNDATIONAL CERTIFICATION</span>
              <h3>IT Specialist - Data Analytics</h3>
              <p>Certiport <span>/</span> Pearson VUE</p>
              <a className="text-link" href="https://www.credly.com/users/arman-maloles/badges/credly" target="_blank" rel="noreferrer">
                View credential <ArrowUpRight size={15} />
              </a>
            </div>
            <span className="credential-watermark">CERTIFIED</span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [feedback, setFeedback] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const subject = String(formData.get('subject') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    if (email.toLowerCase() === personalInfo.email.toLowerCase()) {
      setFeedback(`Please use an email address other than ${personalInfo.email}.`)
      return
    }

    const body = `From: ${name} (${email})\n\n${message}`
    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: personalInfo.email,
      su: subject,
      body,
    })
    setFeedback('Opening Gmail with your message. It has not been sent by this website.')
    window.open(`https://mail.google.com/mail/?${params.toString()}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="page-width">
        <Reveal><SectionHeading eyebrow="HAVE SOMETHING IN MIND?" title="Initiate communication" number="05" /></Reveal>
        <div className="contact-layout">
          <Reveal className="contact-copy">
            <p className="contact-lead">Let&apos;s build something <span>meaningful.</span></p>
            <p>Have a project in mind or want to collaborate? I&apos;d love to hear what you&apos;re working on.</p>
            <div className="contact-methods">
              <a href={`mailto:${personalInfo.email}`}><span className="contact-icon"><Mail size={16} /></span><span><small>EMAIL ME</small><b>{personalInfo.email}</b></span></a>
              <a href={`tel:${personalInfo.phone}`}><span className="contact-icon"><Phone size={16} /></span><span><small>GIVE ME A CALL</small><b>{personalInfo.phone}</b></span></a>
              <div><span className="contact-icon"><MapPin size={16} /></span><span><small>FIND ME IN</small><b>{personalInfo.location}</b></span></div>
              <a href={personalInfo.github} target="_blank" rel="noreferrer"><span className="contact-icon"><GitBranch size={16} /></span><span><small>FOLLOW MY WORK</small><b>github.com/armanmaloles</b></span></a>
            </div>
          </Reveal>
          <Reveal className="contact-form-wrap" delay={0.1}>
            <div className="form-topline"><span>NEW MESSAGE</span></div>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <label>Name<input name="name" type="text" autoComplete="name" placeholder="Jane Smith" required /></label>
                <label>From<input name="email" type="email" autoComplete="email" placeholder="jane@example.com" required /></label>
              </div>
              <label>Subject<input name="subject" type="text" placeholder="Let's work together" required /></label>
              <label>Your message<textarea name="message" rows={4} placeholder="Tell me a little about what you have in mind..." required /></label>
              <div className="form-footer">
                <button className="button button-primary" type="submit">Prepare email <Send size={14} /></button>
              </div>
              {feedback && <p className="form-feedback" role="status">{feedback}</p>}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-content">
        <div className="footer-right">
          <span>© {new Date().getFullYear()} ARM. ALL RIGHTS RESERVED.</span>
          <a className="back-top" href="#home" aria-label="Back to top"><ArrowDown className="up-arrow" size={15} /></a>
        </div>
      </div>
    </footer>
  )
}

function RateLimitScreen({ secondsRemaining }: { secondsRemaining: number }) {
  return (
    <main className="rate-limit-screen" role="alert">
      <img src="/rate.gif" alt="" />
      <p>
        Too many requests. Returning in {secondsRemaining} second
        {secondsRemaining === 1 ? '' : 's'}.
      </p>
    </main>
  )
}

function App() {
  const [rateLimitUntil, setRateLimitUntil] = useState(registerPageVisit)
  const [secondsRemaining, setSecondsRemaining] = useState(() =>
    rateLimitUntil === null
      ? 0
      : Math.max(0, Math.ceil((rateLimitUntil - Date.now()) / 1000)),
  )

  useEffect(() => {
    if (rateLimitUntil === null) return

    const updateCountdown = () => {
      const remainingMs = rateLimitUntil - Date.now()
      if (remainingMs <= 0) {
        setRateLimitUntil(null)
        return
      }

      setSecondsRemaining(Math.ceil(remainingMs / 1000))
    }

    updateCountdown()
    const intervalId = window.setInterval(updateCountdown, 1000)
    return () => window.clearInterval(intervalId)
  }, [rateLimitUntil])

  if (rateLimitUntil !== null) {
    return <RateLimitScreen secondsRemaining={secondsRemaining} />
  }

  return (
    <PortalTransition>
      <Navbar />
      <main className="min-h-screen">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </PortalTransition>
  )
}

export default App
