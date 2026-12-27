import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { getJournalPost, getJournalPosts } from '@/lib/site-content'

export const dynamicParams = false

const emptyJournalSlug = 'no-articles'

export async function generateStaticParams() {
  const posts = await getJournalPosts()
  return posts.length
    ? posts.map((post) => ({ slug: post.slug }))
    : [{ slug: emptyJournalSlug }]
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await getJournalPost(slug)
  if (!post && slug === emptyJournalSlug && (await getJournalPosts()).length === 0) {
    return {
      title: 'No articles yet | Journal',
      description: 'There are no published journal articles yet.',
    }
  }
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    openGraph: { type: 'article', title: post.title, description: post.description },
  }
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const posts = await getJournalPosts()
  const post = posts.find((item) => item.slug === slug)
  if (!post && slug === emptyJournalSlug && posts.length === 0) {
    return (
      <main id="main-content" className="container">
        <header className="article-header">
          <p className="eyebrow">The Loadstar journal</p>
          <h1 className="font-serif">No articles yet</h1>
          <p className="article-description">There are no published journal articles yet. Please check back soon.</p>
        </header>
      </main>
    )
  }
  if (!post) notFound()

  return (
    <main id="main-content" className="container">
      <header className="article-header">
        <p className="eyebrow">{post.category} · {post.date}</p>
        <h1 className="font-serif">{post.title}</h1>
        <p className="article-description">{post.description}</p>
      </header>
      <article className="section" style={{ paddingTop: '2rem' }}>
        <Content className="prose" markdown={post.body} />
      </article>
    </main>
  )
}
