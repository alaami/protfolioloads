type UnknownRecord = Record<string, unknown>

type StrapiAsset = {
  url: string
  alternativeText: string
  name: string
  width?: number
  height?: number
}

type StrapiServiceCard = {
  title: string
  description: string
}

export type StrapiPageBlock = {
  title: string
  body: string
  servicecards: StrapiServiceCard[]
  files: StrapiAsset[]
}

export type StrapiPage<TBlock = StrapiPageBlock> = {
  title: string
  locale: string
  cover: StrapiAsset | null
  blocks: TBlock[]
  seo: {
    metaTitle: string
    metaDescription: string
    keywords: string
    preventIndexing: boolean
  } | null
}

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function recordOf(value: unknown): UnknownRecord {
  if (!isRecord(value)) return {}
  return isRecord(value.attributes) ? value.attributes : value
}

function relatedRecords(value: unknown): unknown[] {
  const relation = isRecord(value) && 'data' in value ? value.data : value
  if (Array.isArray(relation)) return relation
  return relation === null || relation === undefined ? [] : [relation]
}

function stringValue(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function normalizeAsset(value: unknown): StrapiAsset | null {
  const record = recordOf(relatedRecords(value)[0])
  const url = stringValue(record.url)
  if (!url) return null

  return {
    url,
    alternativeText: stringValue(record.alternativeText),
    name: stringValue(record.name),
    width: typeof record.width === 'number' ? record.width : undefined,
    height: typeof record.height === 'number' ? record.height : undefined,
  }
}

function normalizeAssets(value: unknown): StrapiAsset[] {
  return relatedRecords(value)
    .map((asset) => normalizeAsset(asset))
    .filter((asset): asset is StrapiAsset => asset !== null)
}

function normalizeBlock(value: unknown): StrapiPageBlock {
  const block = recordOf(value)
  const servicecards = Array.isArray(block.servicecard)
    ? block.servicecard.map((item) => recordOf(item)).flatMap((item) => {
        const title = stringValue(item.title)
        return title ? [{ title, description: stringValue(item.description) }] : []
      })
    : []

  return {
    title: stringValue(block.title),
    body: stringValue(block.body),
    servicecards,
    files: normalizeAssets(block.files),
  }
}

type BlockNormalizer<TBlock> = (value: unknown) => TBlock

function normalizePage(value: unknown, locale: string): StrapiPage | null
function normalizePage<TBlock>(
  value: unknown,
  locale: string,
  blockNormalizer: BlockNormalizer<TBlock>,
): StrapiPage<TBlock> | null
function normalizePage<TBlock>(
  value: unknown,
  locale: string,
  blockNormalizer?: BlockNormalizer<TBlock>,
): StrapiPage | StrapiPage<TBlock> | null {
  const page = recordOf(value)
  const pageLocale = stringValue(page.locale)
  const title = stringValue(page.title)
  if (!title || (pageLocale && pageLocale !== locale)) return null

  const seoRecord = recordOf(page.seo)
  const hasSeo = Object.keys(seoRecord).length > 0

  const normalizedPage = {
    title,
    locale: pageLocale || locale,
    cover: normalizeAsset(page.cover),
    seo: hasSeo
      ? {
          metaTitle: stringValue(seoRecord.metaTitle),
          metaDescription: stringValue(seoRecord.metaDescription),
          keywords: stringValue(seoRecord.keywords),
          preventIndexing: seoRecord.preventIndexing === true,
        }
      : null,
  }
  const blocks = Array.isArray(page.blocks) ? page.blocks : []

  return blockNormalizer
    ? { ...normalizedPage, blocks: blocks.map(blockNormalizer) }
    : { ...normalizedPage, blocks: blocks.map(normalizeBlock) }
}

function getBackendUrl() {
  return process.env.CMS_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL || ''
}

export function getStrapiAssetUrl(asset: StrapiAsset | null): string | null {
  const backendUrl = getBackendUrl()
  if (!asset || !backendUrl) return null

  try {
    const url = new URL(asset.url, backendUrl)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.toString() : null
  } catch {
    return null
  }
}

export function getStrapiPage(
  pageName: string,
  locale: 'en-CA' | 'fr-CA',
): Promise<StrapiPage | null>
export function getStrapiPage<TBlock>(
  pageName: string,
  locale: 'en-CA' | 'fr-CA',
  blockNormalizer: BlockNormalizer<TBlock>,
): Promise<StrapiPage<TBlock> | null>
export async function getStrapiPage<TBlock>(
  pageName: string,
  locale: 'en-CA' | 'fr-CA',
  blockNormalizer?: BlockNormalizer<TBlock>,
): Promise<StrapiPage | StrapiPage<TBlock> | null> {
  const backendUrl = getBackendUrl()
  if (!backendUrl) return null

  const url = new URL(`/api/${encodeURIComponent(pageName)}`, backendUrl)
  url.searchParams.set('populate[blocks][populate]', '*')
  url.searchParams.set('populate[cover]', '*')
  url.searchParams.set('populate[seo]', '*')
  url.searchParams.set('locale', locale)

  const token = process.env.CMS_API_TOKEN
  const response = await fetch(url, {
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    next: { revalidate: 300 },
  })
  if (!response.ok) {
    throw new Error(`Strapi about page request failed (${response.status}): ${response.statusText}`)
  }

  const payload: unknown = await response.json()
  const data = isRecord(payload) ? payload.data : null
  const entries = Array.isArray(data) ? data : data ? [data] : []

  for (const entry of entries) {
    const page = blockNormalizer
      ? normalizePage(entry, locale, blockNormalizer)
      : normalizePage(entry, locale)
    if (page) return page
  }

  return null
}

export const getAboutPage = getStrapiPage
