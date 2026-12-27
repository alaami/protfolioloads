import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { getPortfolioProject, getPortfolioProjects } from '@/lib/site-content'

export const dynamicParams = false

export async function generateStaticParams() {
  const projects = await getPortfolioProjects()
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = await getPortfolioProject(slug)
  if (!project) return {}
  return { title: project.title, description: project.description }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await getPortfolioProject(slug)
  if (!project) notFound()

  const blocks = project.blocks ?? []
  const prjInfoBlock = blocks[2]?.servicecards.length
    ? blocks[2]
    : blocks.find((block) => block.servicecards.length)

  return (
    <main id="main-content" className="container">
      <header className="article-header">
        <p className="eyebrow font-mono">Selected work · {project.client || 'Loadstar Tech'}</p>
        <h1 className="font-serif">{project.title}</h1>
        <p className="article-description">{project.description}</p>
      </header>
      <div className="detail-layout">
        <article className="prose"><Content markdown={project.body} /></article>
        <div className="about-sidebar">
          <aside aria-label="Project details" className="detail-aside">
            <p>{project.role || 'Product development'}</p>
            {project.stack.length ? <><p className="mono-label">Focus</p><ul className="tag-list">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul></> : null}
            <Link className="text-link" href="/portfolio">← Back to selected work</Link>
          </aside>
          {prjInfoBlock && prjInfoBlock.servicecards.length > 0 && (
            <aside className="about-contact-panel">
              {prjInfoBlock.title && <h2>{prjInfoBlock.title}</h2>}
              <ul>
                {prjInfoBlock.servicecards.map((service, index) => (
                  <li key={`${service.title}-${index}`}>
                    <strong>{service.title}</strong>
                    {service.description && <p>{service.description}</p>}
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </div>
    </main>
  )
}
