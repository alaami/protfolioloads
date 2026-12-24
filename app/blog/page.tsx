import type { Metadata } from 'next'
import { BlogBrowser } from '@/components/blog-browser'
import { getJournalPosts } from '@/lib/site-content'

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Notes on building thoughtful web and mobile products, from Loadstar Tech.',
}

export default async function BlogPage() {
  const posts = await getJournalPosts()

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
