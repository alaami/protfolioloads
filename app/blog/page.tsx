import type { Metadata } from 'next'
import { BlogBrowser } from '@/components/blog-browser'
import { cms } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Notes on building thoughtful web and mobile products, from Loadstar Tech.',
}

export default async function BlogPage() {
  const posts = (await cms.getEntries('blog'))
    .filter((post) => post.data.status === 'published')
    .sort((a, b) => String(b.data.date).localeCompare(String(a.data.date)))
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      description: post.data.description,
      date: String(post.data.date),
      category: post.data.category,
    }))

  return (
    <main id="main-content" className="container">
      <header className="page-intro">
        <p className="eyebrow font-mono">The Loadstar journal</p>
        <h1 className="font-serif">Notes on making digital things better.</h1>
        <p>Practical perspectives on product decisions, full-stack development and the small details that make software easier to use.</p>
      </header>
      <section aria-label="Journal articles" className="section" style={{ paddingTop: 0 }}>
        <BlogBrowser posts={posts} />
      </section>
    </main>
  )
}
