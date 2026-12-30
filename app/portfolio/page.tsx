import type { Metadata } from 'next'
import Link from 'next/link'
import { getPortfolioProjects } from '@/lib/site-content'

export const metadata: Metadata = {
  title: 'Selected work',
  description: 'A selection of Loadstar Tech web, mobile and product development projects.',
}


export default async function PortfolioPage() {
  const projects = await getPortfolioProjects()
  const featuredProject = projects.find((project) => project.order === 0) ?? projects[0]
  const supportingProjects = projects.filter((project) => project.slug !== featuredProject?.slug)
  const displayProjects = featuredProject ? [featuredProject, ...supportingProjects] : []

  return (
    <main id="main-content" className="container">
      <header className="page-intro">
        <p className="eyebrow font-mono">Selected work · Loadstar Tech</p>
        <h1 className="font-serif">Useful products, made with care.</h1>
        <p>A closer look at the challenges, choices and craft behind a selection of web and mobile projects.</p>
      </header>
      <section aria-label="Selected projects" className="section" style={{ paddingTop: 0 }}>
        {displayProjects.length ? (
          <div className="portfolio-project-list">
            {displayProjects.map((project, index) => (
              <Link
                className={`project-card portfolio-project-row${index === 0 ? ' portfolio-project-row-featured' : ''}${project.cover ? '' : ' portfolio-project-row-no-image'}${index % 2 === 0 ? ' portfolio-project-row-image-right' : ' portfolio-project-row-image-left'}`}
                href={`/projects/${project.slug}`}
                key={project.slug}
              >
                {project.cover ? (
                  <figure className="project-cover portfolio-project-cover">
                    <img src={project.cover} alt={project.title} />
                  </figure>
                ) : null}
                <div className="project-card-copy">
                  <div className="project-card-top">
                    <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                    <span aria-hidden="true" className="text-link">↗</span>
                  </div>
                  <p className="mono-label">{project.category || 'Product development'}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.stack?.length ? <ul className="tag-list">{project.stack.map((tag) => <li key={tag}>{tag}</li>)}</ul> : null}
                </div>
              </Link>
            ))}
          </div>
        ) : <p className="empty-state">New projects are on the way.</p>}
      </section>
    </main>
  )
}
