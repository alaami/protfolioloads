import Image from 'next/image'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import { getStrapiAssetUrl, type StrapiPage } from '@/lib/strapi-pages'
import { getServices } from '@/lib/services'

type ServicesPageContentProps = {
  page: StrapiPage | null
  locale: 'en-CA' | 'fr-CA'
}

export async function ServicesPageContent({ page, locale }: ServicesPageContentProps) {
  const services = await getServices()
  const quoteBlock = page?.blocks[0]?.body
    ? page.blocks[0]
    : page?.blocks.find((block) => block.body)
  const bodyBlock = page?.blocks[1]?.body
    ? page.blocks[1]
    : page?.blocks.find((block) => block.body)
 /* const featuresBlock = page?.blocks[4]?.servicecards.length
    ? page.blocks[4]
    : page?.blocks.find((block) => block.servicecards.length)*/

  const coverUrl = getStrapiAssetUrl(page?.cover ?? null)

  if (!page) {
    return (
      <main id="main-content" className="container about-page" lang={locale}>
        <p className="empty-state" role="status">
          This page content is currently unavailable.
        </p>
      </main>
    )
  }

  return (
    <main id="main-content" className="container" lang={locale}>
      <div className="about-page-topline">
        <span className="eyebrow">{page.seo?.metaTitle || page.title}</span>
      </div>
      <header className="page-intro">
        <h1 className="font-serif">{quoteBlock?.title}</h1>
        <p>{quoteBlock?.body}</p>
      </header>
      <section aria-label="Selected services" className="section" style={{ paddingTop: 0, marginTop: 20 }}>
        <div className="container">
          <p>{bodyBlock?.body}</p>
          {services.length > 0 ? (
            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.id}>
                  <p className="service-label font-mono">{service.slug ? service.slug.replaceAll('-', ' ') : 'Loadstar Tech'}</p>
                  <h3>{service.title}</h3>
                  {service.description ? <p className="service-description">{service.description}</p> : null}
                </article>
              ))}
            </div>
          ) : (
            <div className="services-empty">
              <p>Service details are unavailable right now. Tell us what you&apos;re working on and we&apos;ll point you in the right direction.</p>
              <Link className="text-link" href="/contact">Contact Loadstar Tech <span aria-hidden="true">↗</span></Link>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
