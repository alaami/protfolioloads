'use client'

import { useState, type FormEvent } from 'react'
import type { ContactTopic } from '@/lib/contact-topics'

const contactEmail = 'info@loadstartech.com'

export function ContactForm({ topics }: { topics: ContactTopic[] }) {
  const [draftReady, setDraftReady] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const values = new FormData(event.currentTarget)
    const name = String(values.get('name') ?? '').trim()
    const email = String(values.get('email') ?? '').trim()
    const projectType = String(values.get('project-type') ?? '').trim()
    const message = String(values.get('message') ?? '').trim()
    const subject = `Project inquiry from ${name}`
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      projectType ? `Project type: ${projectType}` : '',
      '',
      message,
    ].filter((line, index) => line || index === 3).join('\n')

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setDraftReady(true)
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-fields-row">
        <label className="form-field">
          <span>Your name</span>
          <input autoComplete="name" maxLength={100} name="name" required />
        </label>
        <label className="form-field">
          <span>Email address</span>
          <input autoComplete="email" maxLength={254} name="email" required type="email" />
        </label>
      </div>
      <label className="form-field">
        <span>What do you need help with?</span>
        <select defaultValue="" name="project-type">
          <option value="">Choose a topic</option>
          {topics.map((topic) => (
            <option key={topic.id} value={topic.title}>{topic.title}</option>
          ))}
          <option value="Something else">Something else</option>
        </select>
      </label>
      <label className="form-field">
        <span>A little about your project</span>
        <textarea maxLength={5000} name="message" required rows={6} />
      </label>
      <div className="form-submit-row">
        <button className="button" type="submit">Prepare email <span aria-hidden="true">↗</span></button>
        <p className="form-note">Your message opens in your email app so you can review it before sending.</p>
      </div>
      <p aria-live="polite" className="form-status" role="status">
        {draftReady ? <>If no email draft opened, <a href={`mailto:${contactEmail}`}>email us directly</a>.</> : null}
      </p>
    </form>
  )
}
