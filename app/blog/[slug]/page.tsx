import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { getJournalPost, getJournalPosts } from '@/lib/site-content'

export const dynamicParams = false

export async function generateStaticParams() {
  const posts = await getJournalPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await getJournalPost(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    openGraph: { type: 'article', title: post.title, description: post.description },
  }
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getJournalPost(slug)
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
