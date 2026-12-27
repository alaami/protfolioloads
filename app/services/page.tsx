import type { Metadata } from 'next'
import { getStrapiPage } from '@/lib/strapi-pages'
import { ServicesPageContent } from '@/components/services-page-content'

const locale = 'en-CA'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getStrapiPage('service-view', locale)

  return {
    title: page?.seo?.metaTitle || page?.title || 'Services',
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

export default async function ServicesPage() {
  const page = await getStrapiPage('services', locale)

  return <ServicesPageContent locale={locale} page={page} />
}