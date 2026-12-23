import type { MetadataRoute } from 'next'
import { cms } from '@/lib/cms'

const siteUrl = 'https://www.loadstartech.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects] = await Promise.all([
    cms.getEntries('blog'),
    cms.getEntries('projects'),
  ])
  return [
    { url: siteUrl, changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}/portfolio`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/about`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${siteUrl}/blog`, changeFrequency: 'weekly', priority: 0.8 },
    ...posts.filter((post) => post.data.status === 'published').map((post) => ({ url: `${siteUrl}/blog/${post.slug}`, lastModified: new Date(String(post.data.date)), changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...projects.filter((project) => project.data.status === 'published').map((project) => ({ url: `${siteUrl}/projects/${project.slug}`, lastModified: new Date(String(project.data.date)), changeFrequency: 'yearly' as const, priority: 0.7 })),
  ]
}
