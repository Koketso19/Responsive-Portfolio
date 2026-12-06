import { FormEvent, useState } from 'react'
import { Link } from 'react-router'

const capabilities = [
  ['01', 'Enterprise systems', 'Developing, maintaining and improving business software.'],
  ['02', 'Backend & APIs', 'Connecting systems with clear, dependable integrations.'],
  ['03', 'Databases', 'Working with data, queries and hands-on troubleshooting.'],
  ['04', 'Web applications', 'Turning practical ideas into useful digital experiences.'],
]

const skills = [
  ['01', 'Backend & integration', ['Backend systems', 'API development & integration', 'Business logic']],
  ['02', 'Data & reliability', ['Database development', 'Troubleshooting & debugging', 'Software maintenance']],
  ['03', 'Web & software delivery', ['Web applications', 'Enterprise software', 'Practical problem-solving']],
]

const learning = [
  ['01', 'Learning through enterprise work', 'Developing and maintaining software in real business environments.'],
  ['02', 'Exploring through independent projects', 'Applying ideas, experimenting and building practical solutions.'],
  ['03', 'Growing through continuous learning', 'Deepening my understanding of backend systems, APIs and web development.'],
]

function SectionLabel({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`section-label ${dark ? 'section-label--dark' : ''}`}>{children}</p>
}

function ProjectPreview({ type }: { type: 'systems' | 'api' | 'web' }) {
  if (type === 'systems') {
    return (
      <div className="project-preview system-preview">
        <div className="preview-header"><span>SYSTEM OVERVIEW</span><span>● CONNECTED</span></div>
        <div className="system-list">
          {['Business applications', 'Services & integrations', 'Data & persistence'].map((item, index) => (
            <div className="system-row" key={item}><span>0{index + 1}</span><strong>{item}</strong><span>↗</span></div>
          ))}
        </div>
      </div>
    )
  }

  if (type === 'api') {
    return (
      <div className="project-preview api-preview">
        <div className="api-route"><span>GET</span><strong>/api/resources</strong></div>
        <div className="preview-rule" />
        <pre>{`{\n  "status": "success",\n  "data": {\n    "connected": true\n  }\n}`}</pre>
        <div className="preview-header"><span>● 200 OK</span><span>JSON RESPONSE</span></div>
      </div>
    )
  }

  return (
    <div className="project-preview web-preview">
      <div className="browser-card">
        <div className="preview-header"><span>● ● ●</span><span>APPLICATION</span></div>
        <div className="preview-rule" />
        <h4>Ideas into<br />useful software.</h4>
        <p>Purpose-built. Connected. Practical.</p>
        <div className="browser-panels"><span>BUILD</span><span>CONNECT</span><span>IMPROVE</span></div>
      </div>
    </div>
  )
}

function ProjectCard({
  number,
  title,
  description,
  tags,
  type,
  featured = false,
  slug,
  count,
}: {
  number: string
  title: string
  description: string
  tags: string[]
  type: 'systems' | 'api' | 'web'
  featured?: boolean
  slug: string
  count: number
}) {
  return (
    <article className={`project-card ${featured ? 'project-card--featured' : ''}`}>
      <ProjectPreview type={type} />
      <div className="project-copy">
        <span className="project-kicker">WORK FOCUS / {number}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <Link className="project-link" to={`/projects/${slug}`}>
          Explore {count} projects <span>↗</span>
        </Link>
      </div>
    </article>
  )
}

export default function HomePage() {
  const [sent, setSent] = useState(false)

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
  }

  return (
    <main id="top">
      <section className="hero" id="home">
        <img className="wireframe" src="/assets/dcf0f.svg" alt="" />
        <nav className="nav shell" aria-label="Main navigation">
          <a className="wordmark" href="#top"><span>Portfolio.</span><span>Koketso</span></a>
          <div className="nav-links">
            <a className="active" href="#home">Home</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#about">About</a>
            <a className="nav-contact" href="#contact">Let’s talk ↗</a>
          </div>
        </nav>

        <div className="hero-content shell">
          <div className="eyebrow"><img src="/assets/e2206.svg" alt="" /> SOFTWARE ENGINEER</div>
          <h1>KOKETSO<br />LEGOABE</h1>
          <h2>Thoughtful engineering.<br />Practical software solutions.</h2>
          <p>I build backend systems, APIs and web applications—bringing enterprise experience and an independent maker’s mindset to every solution.</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#projects">View My Projects <span>↗</span></a>
            <a className="button button--secondary" href="#contact">Contact Me <span>↗</span></a>
          </div>
        </div>
        <div className="hero-footer shell">
          <span>BACKEND SYSTEMS&nbsp; / &nbsp;APIs&nbsp; / &nbsp;WEB APPLICATIONS</span>
          <a href="#about">SCROLL TO EXPLORE ↓</a>
        </div>
      </section>

      <section className="section section--light" id="about">
        <div className="shell">
          <SectionLabel>01 / ABOUT ME</SectionLabel>
          <div className="about-grid">
            <div>
              <h2 className="display">Engineering software.<br />Solving real problems.</h2>
              <p className="lead-note">Enterprise experience.<br />Independent thinking.</p>
            </div>
            <div className="bio">
              <h3>I’m Koketso, a Software Engineer focused on building dependable software that makes everyday work simpler.</h3>
              <p>My experience spans developing and maintaining enterprise software, integrating APIs, and working with databases to investigate issues and keep business systems running reliably.</p>
              <p>Alongside enterprise work, I build independent web applications and practical software solutions. I’m continuously learning, testing ideas and sharpening my craft through hands-on development.</p>
            </div>
          </div>
          <div className="capabilities">
            {capabilities.map(([number, title, copy]) => (
              <article key={number}>
                <div><span>{number}</span><h3>{title}</h3></div>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark projects" id="projects">
        <div className="shell">
          <SectionLabel dark>02 / PROJECTS</SectionLabel>
          <div className="section-heading dark-heading">
            <div><h2 className="display">Built for the real world.</h2><p>From enterprise systems to independent applications,<br />I focus on software that solves practical problems.</p></div>
            <div className="aside-note"><strong>PROJECT SHOWCASE</strong><span>Case studies and project links to be added.</span></div>
          </div>
          <div className="project-grid">
            <ProjectCard featured number="01" count={6} slug="enterprise-systems" title="Enterprise systems" type="systems" tags={['Business systems', 'Databases']} description="Reliable software for everyday business operations, with maintainability and practical problem-solving at its core." />
            <ProjectCard number="02" count={4} slug="backend-api-integration" title="Backend & API integration" type="api" tags={['Backend', 'API integration']} description="Connecting applications and data through backend services and dependable API integrations." />
            <ProjectCard number="03" count={4} slug="web-applications" title="Web applications" type="web" tags={['Web development', 'Independent work']} description="Useful web experiences that connect thoughtful interfaces with practical software solutions." />
          </div>
        </div>
      </section>

      <section className="section section--dark skills" id="skills">
        <div className="shell">
          <SectionLabel dark>03 / SKILLS</SectionLabel>
          <div className="section-heading dark-heading">
            <h2 className="display">A practical engineering toolkit.</h2>
            <p>The capabilities behind reliable systems<br />and useful digital products.</p>
          </div>
          <div className="skills-grid">
            {skills.map(([number, title, items]) => (
              <article className="skill-card" key={number as string}>
                <header><span>{number as string}</span><h3>{title as string}</h3></header>
                {(items as string[]).map((item) => <p key={item}><span>+</span>{item}</p>)}
              </article>
            ))}
          </div>
          <div className="approach"><strong>MY APPROACH</strong><span>Understand the problem. Build with intent. Keep improving.</span></div>
        </div>
      </section>

      <section className="section section--light learning">
        <div className="shell">
          <SectionLabel>04 / EDUCATION & GROWTH</SectionLabel>
          <div className="learning-grid">
            <div><h2 className="display">Always learning.<br />Always building.</h2><p>Curiosity becomes capability through practice.</p></div>
            <div className="learning-list">
              {learning.map(([number, title, copy]) => (
                <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="shell">
          <SectionLabel>05 / CONTACT</SectionLabel>
          <div className="contact-grid">
            <div className="contact-copy">
              <h2 className="display">Let’s build<br />something useful.</h2>
              <p>Have an engineering opportunity or a software problem worth solving? Let’s start a conversation.</p>
              <div className="socials"><a href="https://github.com/Koketso19">GitHub ↗</a><a href="https://www.linkedin.com/in/koketso-legoabe-6283ba335">LinkedIn ↗</a></div>
              <small>Add your email and profile links before publishing.</small>
            </div>
            <form onSubmit={submitForm}>
              <div className="form-row">
                <label>Your name<input name="name" placeholder="Enter your name" required /></label>
                <label>Email address<input type="email" name="email" placeholder="you@example.com" required /></label>
              </div>
              <label>Your message<textarea name="message" placeholder="Tell me a little about your opportunity or project…" required /></label>
              <button className="button button--primary" type="submit">{sent ? 'Message ready' : 'Send Message'} <span>↗</span></button>
              <small>{sent ? 'Thanks — connect a delivery service before publishing to receive this message.' : 'Form layout preview · connect a delivery service before publishing.'}</small>
            </form>
          </div>
        </div>
      </section>

      <footer className="footer shell">
        <strong>Koketso Legoabe · Software Engineer</strong>
        <span>© 2026 Koketso Legoabe</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  )
}
