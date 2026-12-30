import generatedContent from '@/src/app/blog/data/prebuild/data.json'
import { cms } from '@/lib/cms'
import type { StrapiPageBlock } from './strapi-pages'

type JournalPost = {
  slug: string
  title: string
  description: string
  date: string
  category: string
  body: string
}

type PortfolioProject = {
  slug: string
  title: string
  description: string
  date: string
  client: string
  role: string
  stack: string[]
  blocks: StrapiPageBlock[]
  body: string
  cover?: string
  order?: number
  category?: string
}

type NavigationItem = {
  order: number
  label: string
  href: string
}

type StrapiProject = Omit<PortfolioProject, 'blocks'> & {
  blocks?: StrapiPageBlock[]
}

type StrapiContent = {
  source?: 'strapi' | 'v0-cms'
  navigation: NavigationItem[]
  articles: JournalPost[]
  projects: StrapiProject[]
}

const strapiContent = generatedContent as unknown as StrapiContent
const useStrapiContent = strapiContent.source === 'strapi'
const fallbackNavigation = [
  { label: 'Work', href: '/portfolio' },
  { label: 'About', href: '/about' },
  { label: 'Journal', href: '/blog' },
]

function byDateDescending<T extends { date: string }>(items: T[]) {
  return [...items].sort((a, b) => b.date.localeCompare(a.date))
}

export async function getJournalPosts(): Promise<JournalPost[]> {
  if (useStrapiContent) {
    return byDateDescending(strapiContent.articles)
  }

  const posts = await cms.getEntries('blog')
  return byDateDescending(posts
    .filter((post) => post.data.status === 'published')
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      description: post.data.description,
      date: String(post.data.date),
      category: post.data.category,
      body: post.body,
    })))
}

export async function getJournalPost(slug: string): Promise<JournalPost | undefined> {
  return (await getJournalPosts()).find((post) => post.slug === slug)
}

export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  
  if (useStrapiContent) {
    return strapiContent.projects
      .map((project) => ({
        ...project,
        //blocks: project.blocks || [],
      }))
      .sort((a, b) => {
        if (a.order !== undefined && b.order !== undefined && a.order !== b.order) {
          return a.order - b.order
        }
        if (a.order !== undefined && b.order === undefined) return -1
        if (a.order === undefined && b.order !== undefined) return 1
        return b.date.localeCompare(a.date)
      })
  }

  const projects = await cms.getEntries('projects')
  return byDateDescending(projects
    .filter((project) => project.data.status === 'published')
    .map((project) => ({
      slug: project.slug,
      title: project.title,
      description: project.data.description,
      image: project.data.image || undefined,
      cover: project.data.cover || undefined,
      date: String(project.data.date),
      client: project.data.client || '',
      role: project.data.role || '',
      stack: project.data.stack || [],
      blocks: project.data.blocks,
      body: project.body,
      category: project.data.category
    })))
}

export async function getPortfolioProject(slug: string): Promise<PortfolioProject | undefined> {
  return (await getPortfolioProjects()).find((project) => project.slug === slug)
}

function isSafeNavigationHref(href: string) {
  if (href.startsWith('/') && !href.startsWith('//') && !href.includes('\\')) return true

  try {
    const url = new URL(href)
    return ['https:', 'http:', 'mailto:', 'tel:'].includes(url.protocol)
  } catch {
    return false
  }
}

export function getNavigationItems() {
  if (!useStrapiContent) return fallbackNavigation

  const links = strapiContent.navigation
    .filter((item) => item.label.trim() && isSafeNavigationHref(item.href))
    .map((item) => ({ label: item.label.trim(), href: item.href.trim() }))

  return links.length ? links : fallbackNavigation
}
