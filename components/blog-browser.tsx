'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'

type BlogPost = {
  slug: string
  title: string
  description: string
  date: string
  category: string
}

export function BlogBrowser({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const categories = useMemo(
    () => ['All', ...new Set(posts.map((post) => post.category))],
    [posts],
  )
  const filteredPosts = posts.filter((post) => {
    const matchesCategory = category === 'All' || post.category === category
    const searchableText = `${post.title} ${post.description} ${post.category}`.toLowerCase()
    return matchesCategory && searchableText.includes(query.trim().toLowerCase())
  })

  return (
    <>
      <div className="blog-tools">
        <label className="sr-only" htmlFor="journal-search">Search articles</label>
        <input
          className="search-input"
          id="journal-search"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search the journal"
          type="search"
          value={query}
        />
        <div aria-label="Filter by topic" className="filter-list" role="group">
          {categories.map((item) => (
            <button
              aria-pressed={category === item}
              className="filter-button"
              key={item}
              onClick={() => setCategory(item)}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      {filteredPosts.length ? (
        <div aria-live="polite" className="article-grid">
          {filteredPosts.map((post) => (
            <Link className="article-card" href={`/blog/${post.slug}`} key={post.slug}>
              <div>
                <div className="article-meta">
                  <span className="article-category">{post.category}</span>
                  <time dateTime={post.date}>{new Date(`${post.date}T12:00:00`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
                </div>
                <h2>{post.title}</h2>
                <p>{post.description}</p>
              </div>
              <span aria-hidden="true" className="text-link">Read article ↗</span>
            </Link>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <p className="empty-state" role="status">
          No published articles yet. <Link href="/blog/no-articles">View journal status</Link>
        </p>
      ) : (
        <p className="empty-state" role="status">No articles match that search. Try another topic or phrase.</p>
      )}
    </>
  )
}
