import Link from 'next/link'
import type { PortfolioService } from '@/lib/services'

type HomeServicesProps = {
  services: PortfolioService[]
}

export function HomeServices({ services }: HomeServicesProps) {
  return (
    <section aria-labelledby="services-title" className="section services-section" id="services">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow font-mono">Services</p>
            <h2 id="services-title">Practical help for the next stage.</h2>
          </div>
          <Link className="text-link" href="/contact">Talk through your project <span aria-hidden="true">↗</span></Link>
        </div>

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
  )
}
