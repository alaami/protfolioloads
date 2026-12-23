import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { cms } from '@/lib/cms'

export async function generateStaticParams() {
  const posts = await cms.getEntries('blog')
  return posts.filter((post) => post.data.status === 'published').map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await cms.getEntry('blog', slug)
  if (!post || post.data.status !== 'published') return {}
  return {
    title: post.title,
    description: post.data.description,
    openGraph: { type: 'article', title: post.title, description: post.data.description },
  }
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await cms.getEntry('blog', slug)
  if (!post || post.data.status !== 'published') notFound()

  return (
    <main id="main-content" className="container">
      <header className="article-header">
        <p className="eyebrow">{post.data.category} · {String(post.data.date)}</p>
        <h1 className="font-serif">{post.title}</h1>
        <p className="article-description">{post.data.description}</p>
      </header>
      <article className="section" style={{ paddingTop: '2rem' }}>
        <Content className="prose" markdown={post.body} />
      </article>
    </main>
  )
}
