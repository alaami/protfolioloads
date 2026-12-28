import Link from 'next/link'
import { HomeServices } from '@/components/home-services'
import { getServices } from '@/lib/services'
import { getJournalPosts, getPortfolioProjects } from '@/lib/site-content'
import page from './services/page'

export default async function HomePage() {
  const [allProjects, allPosts, services] = await Promise.all([
    getPortfolioProjects(),
    getJournalPosts(),
    getServices(),
  ])
  const projects = allProjects.slice(0, 4)
  const featuredProject = projects.find((project) => project.order === 0) ?? projects[0]
  const supportingProjects = projects
    .filter((project) => project.slug !== featuredProject?.slug)
    .slice(0, 3)
  const posts = allPosts.slice(0, 2)

  return (
    <main id="main-content">
      <section className="container hero" aria-labelledby="hero-title">
        <div>
          <p className="eyebrow font-mono">Independent development · Canada</p>
          <h1 className="font-serif" id="hero-title">Thoughtful software, <em>built to move you forward.</em></h1>
          <p className="hero-copy">
            Loadstar Tech partners with ambitious teams to design and build useful web and mobile products—from the first conversation to the details that make them last.
          </p>
          <div className="hero-actions">
            <Link className="button" href="/portfolio">Explore selected work <span aria-hidden="true">↗</span></Link>
            <Link className="button button-secondary" href="/contact">Start a conversation</Link>
          </div>
        </div>
        <div className="portrait-wrap">
          <img className="portrait" src="/images/bio.png" alt="Loadstar Tech founder and full-stack developer" fetchPriority="high" />
          <div className="portrait-note"><strong>12+ years</strong>building and improving digital products</div>
        </div>
      </section>

      <HomeServices services={services} />

      <section aria-labelledby="work-title" className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow font-mono">Selected projects</p>
              <h2 id="work-title">Work shaped around real needs.</h2>
            </div>
            <Link className="text-link" href="/portfolio">View all work <span aria-hidden="true">↗</span></Link>
          </div>
          {featuredProject ? (
            <div className="project-grid">
              <Link
                className={`project-featured${featuredProject.cover ? '' : ' project-featured-no-image'}`}
                href={`/projects/${featuredProject.slug}`}
              >
                {featuredProject.cover ? (
                  <img
                    className="project-featured-image"
                    src={featuredProject.cover}
                    alt={featuredProject.title}
                  />
                ) : null}
                <div className="project-featured-copy">
                  <div className="project-card-top">
                    <span className="project-featured-label">Priority project</span>
                    <span aria-hidden="true" className="text-link">↗</span>
                  </div>
                  <p className="mono-label">{featuredProject.client || 'Product development'}</p>
                  <h3>{featuredProject.title}</h3>
                  <p>{featuredProject.description}</p>
                  {featuredProject.stack?.length ? <ul className="tag-list">{featuredProject.stack.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}</ul> : null}
                </div>
              </Link>
              {supportingProjects.length ? (
                <div className="project-supporting-grid">
                  {supportingProjects.map((project) => {
                    return (

                      <Link className="project-card" href={`/projects/${project.slug}`} key={project.slug}>
                        {project.cover ? (
                          <img className="project-card-image" src={project.cover} alt={project.title} />
                        ) : null}
                        <div className="project-card-copy">
                          <p className="mono-label">{project.client || 'Product development'}</p>
                          <h3>{project.title}</h3>
                          <p>{project.description}</p>
                          {project.stack?.length ? <ul className="tag-list">{project.stack.slice(0, 3).map((tag) => <li key={tag}>{tag}</li>)}</ul> : null}
                        </div>
                        <span aria-hidden="true" className="text-link">View project ↗</span>
                      </Link>
                    )
                  })
                  }
                </div>
              ) : null}
            </div>
          ) : null}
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
              <div><p className="eyebrow font-mono">From the blog</p><h2 id="journal-title">Ideas from the work.</h2></div>
              <Link className="text-link" href="/blog">Visit the blog <span aria-hidden="true">↗</span></Link>
            </div>
            <div className="article-grid">
              {posts.map((post) => (
                <Link className="article-card" href={`/blog/${post.slug}`} key={post.slug}>
                  <div>
                    <div className="article-meta"><span className="article-category">{post.category}</span><time dateTime={String(post.date)}>{String(post.date)}</time></div>
                    <h2>{post.title}</h2><p>{post.description}</p>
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
