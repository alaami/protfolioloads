import type { Metadata } from 'next'
import Link from 'next/link'
import { cms } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Selected work',
  description: 'A selection of Loadstar Tech web, mobile and product development projects.',
}

export default async function PortfolioPage() {
  const projects = (await cms.getEntries('projects'))
    .filter((project) => project.data.status === 'published')
    .sort((a, b) => String(b.data.date).localeCompare(String(a.data.date)))

  return (
    <main id="main-content" className="container">
      <header className="page-intro">
        <p className="eyebrow font-mono">Selected work · Loadstar Tech</p>
        <h1 className="font-serif">Useful products, made with care.</h1>
        <p>A closer look at the challenges, choices and craft behind a selection of web and mobile projects.</p>
      </header>
      <section aria-label="Selected projects" className="section" style={{ paddingTop: 0 }}>
        {projects.length ? (
          <div className="project-grid">
            {projects.map((project, index) => (
              <Link className="project-card" href={`/projects/${project.slug}`} key={project.slug}>
                <div className="project-card-top"><span className="project-index">{String(index + 1).padStart(2, '0')}</span><span aria-hidden="true" className="text-link">↗</span></div>
                <div>
                  <p className="mono-label">{project.data.client || 'Product development'}</p>
                  <h2>{project.title}</h2>
                  <p>{project.data.description}</p>
                  {project.data.tags?.length ? <ul className="tag-list">{project.data.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul> : null}
                </div>
              </Link>
            ))}
          </div>
        ) : <p className="empty-state">New projects are on the way.</p>}
      </section>
    </main>
  )
}
