const fs = require('node:fs')
const path = require('node:path')
const { loadEnvConfig } = require('@next/env')

const outputPath = path.join(process.cwd(), 'src/app/blog/data/prebuild/data.json')
const locale = 'en-CA'

function getAttributes(entry) {
    return entry && typeof entry === 'object' && 'attributes' in entry
        ? entry.attributes
        : entry
}

function getRelationAttributes(relation) {
    return getAttributes(relation?.data ?? relation)
}

function toDate(value) {
    if (typeof value !== 'string' || !value) return ''
    return value.slice(0, 10)
}

function getBlockContent(blocks) {
    if (!Array.isArray(blocks)) return ''

    return blocks
        .map((block) => {
            const title = typeof block?.title === 'string' ? block.title.trim() : ''
            const body = typeof block?.body === 'string' ? block.body.trim() : ''
            return [title ? `## ${title}` : '', body].filter(Boolean).join('\n\n')
        })
        .filter(Boolean)
        .join('\n\n')
}

function normalizeProjectBlocks(blocks) {
    if (!Array.isArray(blocks)) return []

    return blocks.map((block) => {
        const blockData = getAttributes(block) || {}
        const servicecards = Array.isArray(blockData.servicecard)
            ? blockData.servicecard.flatMap((service) => {
                const title = typeof service?.title === 'string' ? service.title.trim() : ''
                return title
                    ? [{ title, description: typeof service.description === 'string' ? service.description.trim() : '' }]
                    : []
            })
            : []
        const rawFiles = Array.isArray(blockData.files?.data)
            ? blockData.files.data
            : Array.isArray(blockData.files)
                ? blockData.files
                : []
        const files = rawFiles.flatMap((file) => {
            const asset = getAttributes(file) || {}
            const url = typeof asset.url === 'string' ? asset.url.trim() : ''
            if (!url) return []

            return [{
                url,
                alternativeText: typeof asset.alternativeText === 'string' ? asset.alternativeText.trim() : '',
                name: typeof asset.name === 'string' ? asset.name.trim() : '',
                width: typeof asset.width === 'number' ? asset.width : undefined,
                height: typeof asset.height === 'number' ? asset.height : undefined,
            }]
        })

        return {
            title: typeof blockData.title === 'string' ? blockData.title.trim() : '',
            body: typeof blockData.body === 'string' ? blockData.body.trim() : '',
            servicecards,
            files,
        }
    })
}

async function fetchCollection(baseUrl, collection, populate, populateNestedBlocks = false) {
    const entries = []
    let page = 1
    let pageCount = 1

    do {
        const url = new URL(`/api/${collection}`, baseUrl)
        url.searchParams.set('locale', locale)
        url.searchParams.set('pagination[page]', String(page))
        url.searchParams.set('pagination[pageSize]', '100')
        if (populateNestedBlocks) {
            populate.forEach((value) => url.searchParams.set(`populate[${value}]`, '*'))
           // url.searchParams.set('populate[blocks][populate]', '*')
        } else {
            populate.forEach((value, index) => url.searchParams.set(`populate[${index}]`, value))
        }

        const response = await fetch(url, { headers: getRequestHeaders() })
        const payload = await response.json().catch(() => null)
        if (!response.ok) {
            throw new Error(`Strapi ${collection} request failed (${response.status}): ${payload?.error?.message || response.statusText}`)
        }
        if (!Array.isArray(payload?.data)) {
            throw new Error(`Strapi ${collection} response did not contain a data array`)
        }

        entries.push(...payload.data)
        pageCount = Number(payload.meta?.pagination?.pageCount) || 1
        page += 1
    } while (page <= pageCount && page <= 100)

    if (page <= pageCount) {
        throw new Error(`Strapi ${collection} exceeded the 100-page prebuild safety limit`)
    }

    return entries
}

function getRequestHeaders() {
    const token = process.env.CMS_API_TOKEN
    return token ? { Authorization: `Bearer ${token}` } : {}
}

function normalizeNavigation(entries) {
    return entries
        .filter((entry) => getAttributes(entry)?.locale === locale)
        .flatMap((entry) => {
            const attributes = getAttributes(entry)
            return (Array.isArray(attributes?.menu) ? attributes.menu : [])
                .flatMap((component) => Array.isArray(component?.Menu) ? component.Menu : [])
                .map((item) => ({
                    order: Number(item.order) || 0,
                    label: String(item.title || '').trim(),
                    href: String(item.url || '').trim(),
                }))
        })
        .filter((item) => item.label && item.href)
        .sort((a, b) => a.order - b.order)
}

function normalizeArticles(entries) {
    return entries.map((entry) => {
        const attributes = getAttributes(entry) || {}
        const category = getRelationAttributes(attributes.category)
        return {
            slug: String(attributes.slug || ''),
            title: String(attributes.title || ''),
            description: String(attributes.description || ''),
            date: toDate(attributes.publishedAt || attributes.createdAt),
            category: String(category?.name || attributes.categoryName || 'Notes'),
            body: getBlockContent(attributes.blocks),
        }
    }).filter((article) => article.slug && article.title)
}

function normalizeProjects(entries, baseUrl) {
    return entries.map((entry) => {
        const attributes = getAttributes(entry) || {}
        const cover = getRelationAttributes(attributes.cover)
        const image = getRelationAttributes(attributes.image)
        const coverUrl = typeof cover?.url === 'string' && cover.url
            ? new URL(cover.url, baseUrl).toString()
            : ''
        const imageUrl = typeof image?.url === 'string' && image.url
            ? new URL(image.url, baseUrl).toString()
            : ''
        const tags = Array.isArray(attributes.tags)
            ? attributes.tags.map((tag) => typeof tag === 'string' ? tag : tag?.name).filter(Boolean)
            : []
        const hasOrder = attributes.order !== undefined && attributes.order !== null && attributes.order !== '' && Number.isFinite(Number(attributes.order))
        return {
            slug: String(attributes.slug || ''),
            title: String(attributes.title || ''),
            description: String(attributes.description || ''),
            date: toDate(attributes.publishedAt || attributes.createdAt),
            client: typeof attributes.client === 'string' ? attributes.client : '',
            role: typeof attributes.role === 'string' ? attributes.role : '',
            stack: Array.isArray(attributes.stack) ? attributes.stack.filter((item) => typeof item === 'string') : tags,
            blocks: normalizeProjectBlocks(attributes.blocks),
            cover: coverUrl,
            image: imageUrl,
            ...(hasOrder ? { order: Number(attributes.order) } : {}),
            body: getBlockContent(attributes.blocks),
            category: String(getRelationAttributes(attributes.category)?.name || attributes.categoryName),
            blocks: normalizeProjectBlocks(attributes.blocks),
        }
    }).filter((project) => project.slug && project.title)
}

async function preBuild() {
    loadEnvConfig(process.cwd(), true)
    const configuredUrl = process.env.CMS_API_URL || process.env.NEXT_PUBLIC_BACKEND_URL;

    if (!configuredUrl) {
        console.info('CMS_API_URL is not set; keeping the local v0-cms content source.')
        return
    }
  if (!configuredUrl) {
    try {
      const currentData = JSON.parse(fs.readFileSync(outputPath, 'utf8'))
      if (currentData.source === 'strapi') {
        fs.writeFileSync(outputPath, `${JSON.stringify({
          source: 'v0-cms',
          navigation: [],
          articles: [],
          projects: [],
        }, null, 2)}\n`, 'utf8')
      }
    } catch {
      // An absent or invalid generated snapshot should not block the Markdown fallback.
    }
    console.info('CMS_API_URL is not set; using the local v0-cms content source.')
    return
  }

    let baseUrl
    try {
        baseUrl = new URL(configuredUrl)
    } catch {
        throw new Error('CMS_API_URL must be a valid absolute URL, such as http://localhost:1337')
    }

    const [menus, articles, projects] = await Promise.all([
        fetchCollection(baseUrl, 'menus', ['menu.Menu']),
        fetchCollection(baseUrl, 'articles', ['cover', 'category', 'blocks']),
        fetchCollection(baseUrl, 'projects', ['image', 'cover', 'category', 'blocks' ], true),
    ])

  const data = {
    source: 'strapi',
    navigation: normalizeNavigation(menus),
    articles: normalizeArticles(articles),
    projects: normalizeProjects(projects, baseUrl),
  }

    fs.mkdirSync(path.dirname(outputPath), { recursive: true })
    fs.writeFileSync(outputPath, `${JSON.stringify(data, null, 2)}\n`, 'utf8')
    console.info(`Prebuilt Strapi content: ${data.navigation.length} menu items, ${data.articles.length} articles, ${data.projects.length} projects.`)
}

module.exports.preBuildDevelopment = preBuild
module.exports.preBuildProduction = preBuild
