import { Link, useParams } from 'react-router'
import { getProjectCategory, projectCategories } from '../projectData'

export default function ProjectCategoryPage() {
  const { category: slug } = useParams()
  const category = getProjectCategory(slug)

  if (!category) {
    return (
      <main className="not-found">
        <p>PROJECT CATEGORY NOT FOUND</p>
        <h1>This project page doesn’t exist.</h1>
        <Link className="button button--primary" to="/#projects">Return to projects ↗</Link>
      </main>
    )
  }

  return (
    <main className="project-page">
      <header className="project-page-nav">
        <Link className="wordmark" to="/"><span>Portfolio.</span><span>Koketso</span></Link>
        <Link className="back-link" to="/#projects">← Back to portfolio</Link>
      </header>

      <section className="category-hero">
        <div className="category-orbit" aria-hidden="true" />
        <div className="category-hero-inner">
          <p className="category-breadcrumb">PROJECTS / {category.number}</p>
          <div className="category-title-row">
            <div>
              <span className="category-number">{category.number}</span>
              <h1>{category.title}</h1>
            </div>
            <p className="category-count">{category.countLabel}</p>
          </div>
          <p className="category-intro">{category.description}</p>
          {category.note && <p className="scope-note"><strong>SCOPE NOTE</strong>{category.note}</p>}
        </div>
      </section>

      <section className="project-list-section">
        <div className="project-list-heading">
          <p>SELECTED WORK</p>
          <span>{category.projects.length.toString().padStart(2, '0')} ENTRIES</span>
        </div>
        <div className="project-list">
  {category.projects.map((project, index) => {
    const content = (
      <>
        <span className="entry-number">{(index + 1).toString().padStart(2, '0')}</span>
        <div className="entry-copy">
          <p>{project.type}</p>
          <h2>{project.name}</h2>
          <span>{project.summary}</span>
        </div>
        <div className="entry-arrow" aria-hidden="true">↗</div>
      </>
    )

    return project.url ? (
      <a
        className="project-entry"
        key={project.name}
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    ) : (
      <article className="project-entry" key={project.name}>
        {content}
      </article>
    )
  })}
</div>
      </section>

      <nav className="category-switcher" aria-label="Project categories">
        <p>EXPLORE OTHER WORK</p>
        <div>
          {projectCategories.map((item) => (
            <Link className={item.slug === category.slug ? 'current' : ''} to={`/projects/${item.slug}`} key={item.slug}>
              <span>{item.number}</span>
              {item.title}
              <b>↗</b>
            </Link>
          ))}
        </div>
      </nav>

      <footer className="project-page-footer">
        <span>Koketso Legoabe · Software Engineer</span>
        <Link to="/#contact">Let’s work together ↗</Link>
      </footer>
    </main>
  )
}
