import type { Metadata } from 'next'
import { getAboutPage } from '@/lib/strapi-pages'
import { ServicesPageContent } from '@/components/services-page-content'

const locale = 'en-CA'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getAboutPage('service-view', locale)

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

export default async function ServiceViewPage() {
  const page = await getAboutPage('service-view', locale)

  return <ServicesPageContent locale={locale} page={page} />
}