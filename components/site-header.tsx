import Link from 'next/link'
import { getNavigationItems } from '@/lib/site-content'

export async function SiteHeader() {
  const links = getNavigationItems()

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link aria-label="Loadstar Tech home" className="brand" href="/">
          <span aria-hidden="true" className="brand-mark">L</span>
          <span>Loadstar Tech</span>
        </Link>
        <nav aria-label="Main navigation" className="primary-nav">
          {links.map((link) => (
            link.href.startsWith('/') && !link.href.startsWith('//') ? (
              <Link href={link.href} key={link.href}>{link.label}</Link>
            ) : (
              <a href={link.href} key={link.href}>{link.label}</a>
            )
          ))}
          <a className="nav-contact" href="mailto:info@loadstartech.com">Let&apos;s talk <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  )
}
