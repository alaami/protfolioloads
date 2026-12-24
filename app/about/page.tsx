import type { Metadata } from 'next'
import { AboutPageContent } from '@/components/about-page-content'
import { getAboutPage } from '@/lib/strapi-pages'

type AboutRouteProps = {
  searchParams: Promise<{ lang?: string | string[] }>
}

type Locale = 'en-CA' | 'fr-CA'

function resolveLocale(value: string | string[] | undefined): Locale {
  const locale = Array.isArray(value) ? value[0] : value
  return locale === 'fr' || locale === 'fr-CA' ? 'fr-CA' : 'en-CA'
}

export async function generateMetadata({ searchParams }: AboutRouteProps): Promise<Metadata> {
  const locale = resolveLocale((await searchParams).lang)
  const page = await getAboutPage(locale)

  return {
    title: page?.seo?.metaTitle || page?.title || (locale === 'fr-CA' ? 'À propos' : 'About'),
    description: page?.seo?.metaDescription || undefined,
    keywords: page?.seo?.keywords || undefined,
    robots: page?.seo?.preventIndexing ? { index: false, follow: false } : undefined,
    openGraph: {
      locale: locale === 'fr-CA' ? 'fr_CA' : 'en_CA',
      title: page?.seo?.metaTitle || page?.title,
      description: page?.seo?.metaDescription || undefined,
    },
  }
}

export default async function AboutPage({ searchParams }: AboutRouteProps) {
  const locale = resolveLocale((await searchParams).lang)
  const page = await getAboutPage(locale)

  return <AboutPageContent locale={locale} page={page} />
}
