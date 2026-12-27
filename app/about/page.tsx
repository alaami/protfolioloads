import type { Metadata } from 'next'
import { AboutPageContent } from '@/components/about-page-content'
import { getAboutPage } from '@/lib/strapi-pages'

const locale = 'en-CA'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getAboutPage('about', locale)

  return {
    title: page?.seo?.metaTitle || page?.title || 'About',
    description: page?.seo?.metaDescription || undefined,
    keywords: page?.seo?.keywords || undefined,
    robots: page?.seo?.preventIndexing ? { index: false, follow: false } : undefined,
    openGraph: {
      locale: 'en_CA',
      title: page?.seo?.metaTitle || page?.title,
      description: page?.seo?.metaDescription || undefined,
    },
  }
}

export default async function AboutPage() {
  const page = await getAboutPage('about', locale)

  return <AboutPageContent locale={locale} page={page} />
}
