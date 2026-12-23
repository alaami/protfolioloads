import Link from 'next/link'
import { cms } from '@/lib/cms'

export default async function HomePage() {
  const [allProjects, allPosts] = await Promise.all([
    cms.getEntries('projects'),
    cms.getEntries('blog'),
  ])
  const projects = allProjects
    .filter((project) => project.data.status === 'published')
    .slice(0, 3)
  const posts = allPosts
    .filter((post) => post.data.status === 'published')
    .sort((a, b) => String(b.data.date).localeCompare(String(a.data.date)))
    .slice(0, 2)

  return (
    <main id="main-content">
      <section className="container hero" aria-labelledby="hero-title">
        <div>
          <p className="eyebrow font-mono">Independent development · Ontario, Canada</p>
          <h1 className="font-serif" id="hero-title">Thoughtful software, <em>built to move you forward.</em></h1>
          <p className="hero-copy">
            Loadstar Tech partners with ambitious teams to design and build useful web and mobile products—from the first conversation to the details that make them last.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/portfolio">Explore selected work <span aria-hidden="true">↗</span></Link>
            <a className="button button-secondary" href="mailto:info@loadstartech.com">Start a conversation</a>
          </div>
        </div>
        <div className="portrait-wrap">
          <img className="portrait" src="/images/bio.png" alt="Loadstar Tech founder and full-stack developer" fetchPriority="high" />
          <div className="portrait-note"><strong>12+ years</strong>building and improving digital products</div>
        </div>
      </section>

      <section aria-labelledby="work-title" className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow font-mono">Selected projects</p>
              <h2 id="work-title">Work shaped around real needs.</h2>
            </div>
            <Link className="text-link" href="/portfolio">View all work <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <Link className="project-card" href={`/projects/${project.slug}`} key={project.slug}>
                <div className="project-card-top">
                  <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                  <span aria-hidden="true" className="text-link">↗</span>
                </div>
                <div>
                  <p className="mono-label">{project.data.client || 'Product development'}</p>
                  <h3>{project.title}</h3>
                  <p>{project.data.description}</p>
                  {project.data.tags?.length ? <ul className="tag-list">{project.data.tags.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}</ul> : null}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow font-mono">How I work</p>
              <h2 id="approach-title">Clear thinking. Considered engineering.</h2>
            </div>
          </div>
          <div className="approach-grid">
            <article className="approach-item"><h3>Start with the problem</h3><p>Align on what people need and what success means before choosing a technical direction.</p></article>
            <article className="approach-item"><h3>Build for the whole journey</h3><p>Bring design, engineering and business goals together in one practical product experience.</p></article>
            <article className="approach-item"><h3>Make it dependable</h3><p>Keep performance, accessibility and maintainability in view from the first release onward.</p></article>
          </div>
        </div>
      </section>

      {posts.length > 0 ? (
        <section aria-labelledby="journal-title" className="section">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow font-mono">From the journal</p><h2 id="journal-title">Ideas from the work.</h2></div>
              <Link className="text-link" href="/blog">Visit the journal <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="article-grid">
              {posts.map((post) => (
                <Link className="article-card" href={`/blog/${post.slug}`} key={post.slug}>
                  <div>
                    <div className="article-meta"><span className="article-category">{post.data.category}</span><time dateTime={String(post.data.date)}>{String(post.data.date)}</time></div>
                    <h2>{post.title}</h2><p>{post.data.description}</p>
                  </div>
                  <span aria-hidden="true" className="text-link">Read article ↗</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="container section-heading">
          <div><p className="eyebrow font-mono">Have a product in mind?</p><h2>Let&apos;s make the next step a good one.</h2></div>
          <a className="button" href="mailto:info@loadstartech.com">Get in touch <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
  )
}
