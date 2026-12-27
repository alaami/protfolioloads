import 'server-only'

export type PortfolioService = {
  id: string
  title: string
  description: string
  slug: string
}

type UnknownRecord = Record<string, unknown>

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function toText(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

function normalizeService(value: unknown, index: number): PortfolioService | null {
  if (!isRecord(value)) return null
  const attributes = isRecord(value.attributes) ? value.attributes : value
  const title = toText(attributes.title)
  if (!title) return null

  return {
    id: String(value.id ?? index),
    title,
    description: toText(attributes.description),
    slug: toText(attributes.slug),
  }
}

export async function getServices(): Promise<PortfolioService[]> {
  const backendUrl = process.env.CMS_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:1337'

  try {
    const url = new URL('/api/services', backendUrl)
    url.searchParams.set('sort[0]', 'flag:asc')
    const token = process.env.CMS_API_TOKEN
    const response = await fetch(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) return []

    const payload: unknown = await response.json()
    const data = isRecord(payload) ? payload.data : null
    if (!Array.isArray(data)) return []

    return data
      .map((service, index) => normalizeService(service, index))
      .filter((service): service is PortfolioService => service !== null)
  } catch {
    return []
  }
}
