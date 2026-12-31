import { useEffect, useState } from 'react'
import { exploring, profile, projects, skillGroups } from './data/portfolio.js'

function ArrowIcon({ diagonal = false, className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={`icon ${className}`}>
      {diagonal ? <path d="M5 15 15 5M6 5h9v9" /> : <path d="M3 10h13m-5-5 5 5-5 5" />}
    </svg>
  )
}

function SocialIcon({ type }) {
  if (type === 'github') {
    return <svg aria-hidden="true" viewBox="0 0 24 24" className="icon"><path d="M9 19c-4.3 1.3-4.3-2.2-6-2.5m12 5v-3.1a2.7 2.7 0 0 0-.8-2.1c2.7-.3 5.6-1.3 5.6-6.2a4.8 4.8 0 0 0-1.3-3.3 4.5 4.5 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6.2 0C6.4 4.2 5.4 4.5 5.4 4.5a4.5 4.5 0 0 0-.1 3.3A4.8 4.8 0 0 0 4 11.1c0 4.9 2.9 5.9 5.6 6.2a2.7 2.7 0 0 0-.8 2.1v2.1" /></svg>
  }
  if (type === 'linkedin') {
    return <svg aria-hidden="true" viewBox="0 0 24 24" className="icon"><path d="M5 9v10M5 5v.1M10 19v-6a4 4 0 0 1 8 0v6M10 9v10" /></svg>
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="icon"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
}

function isValidExternalUrl(value) {
  if (!value) return false
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}

function SectionHeading({ eyebrow, title, accent, copy, id }) {
  return (
    <div className="section-heading" data-reveal>
      <div>
        <p className="section-eyebrow">{eyebrow}</p>
        <h2 id={id}>{title} <span>{accent}</span></h2>
      </div>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  )
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Education', '#education'],
    ['Contact', '#contact'],
  ]

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Manthan Shah home" onClick={closeMenu}>
        <span className="brand-symbol">M<span>.</span></span>
        <span>Manthan Shah</span>
      </a>
      <button
        type="button"
        className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span /><span /><span />
      </button>
      <nav id="primary-navigation" className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
      </nav>
      <a className="nav-cta" href="#contact">Let’s connect <ArrowIcon diagonal /></a>
    </header>
  )
}

function SocialLinks({ compact = false }) {
  return (
    <div className={`social-links ${compact ? 'social-links--compact' : ''}`} aria-label="Social profiles">
      <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><SocialIcon type="github" />{!compact && <span>GitHub</span>}</a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><SocialIcon type="linkedin" />{!compact && <span>LinkedIn</span>}</a>
    </div>
  )
}

function ResumeActions() {
  if (!profile.resume) {
    return (
      <div className="resume-actions resume-actions--pending" aria-describedby="resume-pending-note">
        <button className="button button-primary" type="button" disabled>View Resume <ArrowIcon diagonal /></button>
        <button className="button button-quiet" type="button" disabled>Download Resume <ArrowIcon /></button>
        <p className="resume-pending" id="resume-pending-note">Original resume PDF needed — add it as public/resume.pdf to enable these actions.</p>
      </div>
    )
  }

  return (
    <div className="resume-actions">
      <a className="button button-primary" href={profile.resume} target="_blank" rel="noreferrer">View Resume <ArrowIcon diagonal /></a>
      <a className="button button-quiet" href={profile.resume} download="Manthan-Shah-Resume.pdf">Download Resume <ArrowIcon /></a>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-content hero-enter">
        <div className="availability"><span className="availability-pulse" /> Open to Internship & Full-Time Opportunities</div>
        <p className="hero-location"><span className="location-mark">↗</span> Ahmedabad, Gujarat, India</p>
        <h1>Manthan<br /><span>Shah<span className="hero-period">.</span></span></h1>
        <p className="hero-title">Full-Stack Developer <span>|</span> AI Enthusiast</p>
        <p className="hero-intro">Hi, I’m Manthan Shah, a Full-Stack Developer from Ahmedabad, India, passionate about building scalable backend systems and integrating AI-powered solutions into real-world applications.</p>
        <div className="hero-links">
          <a className="button button-primary" href="#projects">View Projects <ArrowIcon /></a>
          <a className="button button-outline" href="#contact">Contact Me <ArrowIcon diagonal /></a>
        </div>
        <ResumeActions />
        <SocialLinks />
      </div>
      <div className="portrait-column hero-enter hero-enter--delayed" aria-label="Profile photo">
        <div className="portrait-frame">
          <img src={profile.photo} alt="Portrait of Manthan Shah" width="560" height="640" fetchPriority="high" />
        </div>
        <p className="portrait-caption">A developer focused on the details behind great products.</p>
      </div>
      <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><i /></a>
    </section>
  )
}

function AboutSection() {
  const points = [
    ['Full-stack development', 'Building useful interfaces backed by reliable application logic.'],
    ['Backend architecture', 'Designing APIs, data models, and connected services.'],
    ['AI integration', 'Bringing machine learning and language-model capabilities into practical products.'],
  ]
  return (
    <section className="about-section section-wrap section-block" id="about">
      <SectionHeading eyebrow="ABOUT ME" title="Curious about" accent="how it works." copy="A Computer Science student who enjoys turning a real problem into a product that works end to end." />
      <div className="about-grid">
        <div className="about-story" data-reveal>
          <p>I’m interested in the full path from an idea to a dependable application: the interface, the API, the database, and the intelligence that makes a product more useful.</p>
          <p>My project work has given me hands-on practice with REST APIs, database management, authentication, real-time features, and AI integrations. I’m looking to keep learning on a team while contributing to practical software.</p>
          <a className="text-link" href="#contact">Let’s talk about what you’re building</a>
        </div>
        <div className="about-points">
          {points.map(([title, detail]) => (
            <article className="about-point" key={title} data-reveal>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillsSection() {
  return (
    <section className="skills-section section-block" id="skills">
      <div className="section-wrap">
        <SectionHeading eyebrow="TECHNICAL SKILLS" title="My tools of" accent="the trade." copy="A growing toolkit across product development, backend systems, and data." />
        <div className="skill-grid">
          {skillGroups.map((group, index) => (
            <article className="skill-card" key={group.title} data-reveal style={{ '--reveal-order': index }}>
              <div className="skill-card-top"><span className="skill-mark" aria-hidden="true">{group.icon}</span></div>
              <h3>{group.title}</h3>
              <div className="skill-list">{group.skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card ${project.featured ? 'project-card--featured' : ''} ${project.placeholder ? 'project-card--placeholder' : ''}`} id={project.id} data-reveal>
      <div className="project-card-header">
        <span className="project-kind-label">PROJECT</span>
        {project.status !== 'In Progress' && <span className="project-status"><i />{project.status}</span>}
      </div>
      <div className="project-card-body">
        <div className="project-topline">
          <div className="project-title-wrap">
            <p className="project-type">{project.type}</p>
            <div className="project-heading">
              <h3>{project.name}</h3>
              {project.status === 'In Progress' && <span className="project-title-status"><i />{project.status}</span>}
            </div>
          </div>
        </div>
        {project.role && <p className="project-role"><span>CONTRIBUTION</span>{project.role}</p>}
        <p className="project-description">{project.description}</p>
        <ul className="project-features">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        <div className="project-stack" aria-label={`${project.name} technologies`}>{project.stack.map((technology) => <span key={technology}>{technology}</span>)}</div>
        <div className="project-footer">
          <span className="project-footer-label">TECH STACK</span>
          <div className="project-actions">
            {isValidExternalUrl(project.repository) && <a href={project.repository} target="_blank" rel="noopener noreferrer"><SocialIcon type="github" /><span>View Source</span></a>}
            {isValidExternalUrl(project.demo) && <a href={project.demo} target="_blank" rel="noopener noreferrer"><span>Live Demo</span></a>}
            {project.note && <span className="project-note">{project.note}</span>}
          </div>
        </div>
      </div>
    </article>
  )
}

function ProjectsSection() {
  return (
    <section className="projects-section section-wrap section-block" id="projects">
      <SectionHeading eyebrow="SELECTED WORK" title="Projects with" accent="purpose." copy="Group work and personal builds, with my contribution called out clearly." />
      <div className="projects-grid">{projects.map((project) => <ProjectCard project={project} key={project.id} />)}</div>
    </section>
  )
}

function ExploringSection() {
  return (
    <section className="exploring-section section-block">
      <div className="section-wrap exploring-layout">
        <div className="exploring-intro" data-reveal>
          <p className="section-eyebrow">KEEPING CURIOSITY ACTIVE</p>
          <h2>Currently<br /><span>Exploring.</span></h2>
          <p>Learning is part of the build. These are the areas I’m spending time with now.</p>
        </div>
        <div className="exploring-list">
          {exploring.map((topic, index) => (
            <div className="exploring-item" key={topic} data-reveal style={{ '--reveal-order': index }}>
              <span className="exploring-icon" aria-hidden="true">{['TS', 'K', 'R', 'SD', 'AWS'][index]}</span>
              <span>{topic}</span><span className="exploring-state"><i /> EXPLORING</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function EducationSection() {
  return (
    <section className="education-section section-wrap section-block" id="education">
      <SectionHeading eyebrow="EDUCATION" title="Building a strong" accent="foundation." />
      <article className="education-card" data-reveal>
        <div className="education-monogram">LJ<span>.</span></div>
        <div className="education-details">
          <span className="education-degree">BACHELOR OF TECHNOLOGY · 2024 — 2028</span>
          <h3>Computer Science & Engineering</h3>
          <p>LJ University <span>/</span> Ahmedabad, Gujarat, India</p>
        </div>
        <div className="education-result"><span>CGPA</span><strong>8.89<small> / 10</small></strong></div>
      </article>
    </section>
  )
}

function ContactSection() {
  const emailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`

  return (
    <section className="contact-section section-block" id="contact">
      <div className="section-wrap contact-layout">
        <div className="contact-intro" data-reveal>
          <p className="section-eyebrow">CONTACT</p>
          <h2>Let’s build<br /><span>something useful.</span></h2>
          <p>I’m open to internship opportunities and conversations about thoughtful software.</p>
          <a className="contact-email" href={emailComposeUrl} target="_blank" rel="noopener noreferrer">{profile.email}<ArrowIcon diagonal /></a>
        </div>
        <div className="contact-details" data-reveal>
          <a href={emailComposeUrl} target="_blank" rel="noopener noreferrer" className="contact-row"><span className="contact-icon"><SocialIcon type="email" /></span><span><small>EMAIL</small><strong>{profile.email}</strong></span><ArrowIcon diagonal /></a>
          {profile.phone ? (
               <div className="contact-row contact-row--placeholder"><span className="contact-icon">☎</span><span><small>PHONE</small><strong>{profile.phone}</strong></span></div>
          ) : (
            <div className="contact-row contact-row--placeholder"><span className="contact-icon">☎</span><span><small>PHONE</small><strong>Phone number to be added</strong></span></div>
          )}
          <a href={profile.github} target="_blank" rel="noreferrer" className="contact-row"><span className="contact-icon"><SocialIcon type="github" /></span><span><small>GITHUB</small><strong>github.com/Manthanshah1406</strong></span><ArrowIcon diagonal /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-row"><span className="contact-icon"><SocialIcon type="linkedin" /></span><span><small>LINKEDIN</small><strong>linkedin.com/in/manthan-shah01</strong></span><ArrowIcon diagonal /></a>
          <div className="contact-row contact-row--location"><span className="contact-icon">⌖</span><span><small>LOCATION</small><strong>{profile.location}</strong></span></div>
        </div>
      </div>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer section-wrap">
      <a className="brand" href="#home"><span className="brand-symbol">M<span>.</span></span><span>Manthan Shah</span></a>
      <p>Designed &amp; Built by Manthan Shah <span aria-label="love">❤️</span> <i>|</i> © 2027</p>
      <SocialLinks compact />
    </footer>
  )
}

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    elements.forEach((element) => element.classList.add('reveal-pending'))
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
        } else {
          entry.target.classList.remove('is-visible')
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' })

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExploringSection />
        <EducationSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
