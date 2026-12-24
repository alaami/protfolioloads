import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p>© {new Date().getFullYear()} Loadstar Tech · Ontario, Canada</p>
        <nav aria-label="Footer navigation" className="footer-links">
          <Link href="/portfolio">Selected work</Link>
          <Link href="/blog">Journal</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  )
}
