import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About',
  description: 'Meet Loadstar Tech: independent full-stack web and mobile development based in Ontario, Canada.',
}

export default function AboutPage() {
  return (
    <main id="main-content" className="container">
      <header className="page-intro">
        <p className="eyebrow">About Loadstar Tech</p>
        <h1 className="font-serif">Good technology starts with understanding people.</h1>
        <p>Independent web and mobile development for businesses with something useful to bring into the world.</p>
      </header>
      <div className="about-grid">
        <article className="about-copy">
          <p>For more than 12 years, Loadstar Tech has helped clients and teams turn ideas into dependable digital products. The work spans websites, custom web applications, mobile experiences and the systems that connect them.</p>
          <p>Every project starts by understanding the people using it, the goals behind it and the constraints that matter. From there, thoughtful technical choices and clear communication keep the work moving in the right direction.</p>
          <h2>Built for the long run</h2>
          <p>Good software is more than a successful launch. It should be understandable, accessible and ready to grow. That means balancing a smooth experience today with a solid foundation for the next iteration.</p>
          <p>Based in Ontario, Canada, Loadstar Tech works with clients and collaborators across locations and time zones.</p>
        </article>
        <aside className="contact-panel">
          <p className="mono-label">Have a project in mind?</p>
          <h2>Let&apos;s talk through it.</h2>
          <p>Share what you&apos;re building, where you&apos;re stuck or what you&apos;d like to improve.</p>
          <a href="mailto:info@loadstartech.com">info@loadstartech.com ↗</a>
        </aside>
      </div>
    </main>
  )
}
