import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ContactForm } from '@/components/contact-form'
import { getContactTopics } from '@/lib/contact-topics'

export const metadata: Metadata = {
  title: 'Let’s talk',
  description: 'Tell Loadstar Tech what you are building, improving, or figuring out. Start a conversation about your next digital product.',
}

export default async function ContactPage() {
  const topics = await getContactTopics()

  return (
    <main className="container contact-page" id="main-content">
      <header className="page-intro contact-intro">
        <p className="eyebrow font-mono">A good place to start</p>
        <h1 className="font-serif">Let&apos;s make your next step clearer.</h1>
        <p>Share a little about what you&apos;re working on. A rough idea, a thorny problem, or a project already in motion are all welcome.</p>
      </header>

      <div className="contact-layout">
        <section aria-labelledby="contact-form-title" className="contact-form-panel">
          <div className="contact-panel-heading">
            <p className="eyebrow font-mono">Tell me about it</p>
            <h2 id="contact-form-title">What can I help you move forward?</h2>
          </div>
          <ContactForm topics={topics} />
        </section>

        <aside aria-labelledby="contact-help-title" className="contact-help">
          <figure className="contact-portrait">
            <Image alt="Loadstar Tech founder, ready to discuss your project" height={1024} src="/images/contact.png" width={1536} />
          </figure>
          <div className="contact-help-copy">
            <p className="eyebrow font-mono">Not sure where to begin?</p>
            <h2 id="contact-help-title">A first conversation can be simple.</h2>
            <p>You don&apos;t need a polished brief. Tell me what feels difficult, who it affects, and what a better outcome would look like. We can figure out the right next step together.</p>
            <a className="contact-email" href="mailto:info@loadstartech.com">info@loadstartech.com <span aria-hidden="true">↗</span></a>
            <p className="contact-response-note">Prefer email? Write directly and include a time that works for you.</p>
            <Link className="text-link" href="/portfolio">See selected work <span aria-hidden="true">↗</span></Link>
          </div>
        </aside>
      </div>
    </main>
  )
}
