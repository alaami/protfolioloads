import 'server-only'

export type ContactTopic = {
  id: string
  title: string
}

type UnknownRecord = Record<string, unknown>

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function normalizeTopic(value: unknown, index: number): ContactTopic | null {
  if (!isRecord(value)) return null

  const attributes = isRecord(value.attributes) ? value.attributes : value
  const title = typeof attributes.title === 'string' ? attributes.title.trim() : ''
  if (!title || attributes.active !== true || title === 'Something else') return null

  return {
    id: String(value.id ?? index),
    title,
  }
}

export async function getContactTopics(): Promise<ContactTopic[]> {
  const backendUrl = process.env.CMS_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:1337'
  const url = new URL('/api/topics', backendUrl)
  url.searchParams.set('filters[active][$eq]', 'true')

  const token = process.env.CMS_API_TOKEN
  const response = await fetch(url, {
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    next: { revalidate: 60 },
    signal: AbortSignal.timeout(5000),
  })
  if (!response.ok) {
    throw new Error(`Strapi topics request failed (${response.status}): ${response.statusText}`)
  }

  const payload: unknown = await response.json()
  const data = isRecord(payload) ? payload.data : null
  if (!Array.isArray(data)) {
    throw new Error('Strapi topics response did not contain a data array')
  }

  return data
    .map((topic, index) => normalizeTopic(topic, index))
    .filter((topic): topic is ContactTopic => topic !== null)
}
