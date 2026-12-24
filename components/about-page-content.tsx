import Image from 'next/image'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import { getStrapiAssetUrl, type StrapiAboutPage } from '@/lib/strapi-pages'

type AboutPageContentProps = {
  page: StrapiAboutPage | null
  locale: 'en-CA' | 'fr-CA'
}

function LanguageLinks({ locale }: { locale: 'en-CA' | 'fr-CA' }) {
  return (
    <nav aria-label={locale === 'fr-CA' ? 'Langue' : 'Language'} className="about-language-switcher">
      <Link aria-current={locale === 'en-CA' ? 'page' : undefined} href="/about?lang=en-CA">EN</Link>
      <Link aria-current={locale === 'fr-CA' ? 'page' : undefined} href="/about?lang=fr-CA">FR</Link>
    </nav>
  )
}

export function AboutPageContent({ page, locale }: AboutPageContentProps) {
  const quoteBlock = page?.blocks[0]?.body
    ? page.blocks[0]
    : page?.blocks.find((block) => block.body)
  const bodyBlock = page?.blocks[1]?.body
    ? page.blocks[1]
    : page?.blocks.find((block) => block.body)
  const featuresBlock = page?.blocks[4]?.servicecards.length
    ? page.blocks[4]
    : page?.blocks.find((block) => block.servicecards.length)
  const clientBlock = page?.blocks[5]?.files.length
    ? page.blocks[5]
    : page?.blocks.find((block) => block.files.length)
  const coverUrl = getStrapiAssetUrl(page?.cover ?? null)
  console.log('AboutPageContent', { featuresBlock, clientBlock, coverUrl })

  if (!page) {
    return (
      <main id="main-content" className="container about-page" lang={locale}>
        <LanguageLinks locale={locale} />
        <p className="empty-state" role="status">
          {locale === 'fr-CA' ? 'Le contenu de cette page est indisponible pour le moment.' : 'This page content is currently unavailable.'}
        </p>
      </main>
    )
  }

  return (
    <main id="main-content" className="container about-page" lang={locale}>
      <div className="about-page-topline">
        <span className="eyebrow">{page.seo?.metaTitle || page.title}</span>
        {/*<LanguageLinks locale={locale} />*/}
      </div>

      <header className="page-intro">
        <h1 className="font-serif">{quoteBlock?.title}</h1>
        <p>{quoteBlock?.body}</p>
      </header>
      <section className={`about-hero${coverUrl ? ' has-cover' : ''}`}>
        {/* {coverUrl && page.cover && (
          <figure className="about-cover">
            <Image
              alt={page.cover.alternativeText || page.title}
              height={page.cover.height || 900}
              src={coverUrl}
              unoptimized
              width={page.cover.width || 1200}
            />
          </figure>
        )}*/}
      </section>

      <div className="about-grid">
        <article className="about-copy prose">
          {bodyBlock?.body ? <ReactMarkdown>{bodyBlock.body}</ReactMarkdown> : null}
        </article>

        <div className="about-sidebar">
          {featuresBlock && featuresBlock.servicecards.length > 0 && (
            <aside className="about-contact-panel">
              {featuresBlock.title && <h2>{featuresBlock.title}</h2>}
              <ul>
                {featuresBlock.servicecards.map((service, index) => (
                  <li key={`${service.title}-${index}`}>
                    <strong>{service.title}</strong>
                    {service.description && <p>{service.description}</p>}
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <aside className="about-feature-panel">
            <p className="mono-label">Have a project in mind?</p>
            <h2>Let&apos;s talk through it.</h2>
            <p>Share what you&apos;re building, where you&apos;re stuck or what you&apos;d like to improve.</p>
            <a href="mailto:info@loadstartech.com">info@loadstartech.com ↗</a>
          </aside>
        </div>
      </div>

      {clientBlock && clientBlock.files.length > 0 && (
        <section aria-label={locale === 'fr-CA' ? 'Clients' : 'Clients'} className="about-clients">
          <div className="about-client-list">
            {clientBlock.files.map((asset, index) => {
              const imageUrl = getStrapiAssetUrl(asset)
              if (!imageUrl) return null
              return (
                <Image
                  alt={asset.alternativeText || asset.name}
                  height={asset.height || 100}
                  key={`${asset.url}-${index}`}
                  src={imageUrl}
                  unoptimized
                  width={asset.width || 220}
                />
              )
            })}
          </div>
        </section>
      )}
    </main>
  )
}
