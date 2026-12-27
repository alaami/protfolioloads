import type { MetadataRoute } from 'next'
import { getJournalPosts, getPortfolioProjects } from '@/lib/site-content'

export const dynamic = 'force-static'

const siteUrl = 'https://www.loadstartech.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects] = await Promise.all([
    getJournalPosts(),
    getPortfolioProjects(),
  ])
  return [
    { url: siteUrl, changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}/portfolio`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/about`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${siteUrl}/blog`, changeFrequency: 'weekly', priority: 0.8 },
    ...posts.map((post) => ({ url: `${siteUrl}/blog/${post.slug}`, lastModified: new Date(post.date), changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...projects.map((project) => ({ url: `${siteUrl}/projects/${project.slug}`, lastModified: new Date(project.date), changeFrequency: 'yearly' as const, priority: 0.7 })),
  ]
}
