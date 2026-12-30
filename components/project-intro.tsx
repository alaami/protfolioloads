type ProjectIntroProps = {
  title: string
  description: string
  client: string
  cover?: string
  image?: string
  markdown: string
}

function safeImageSource(source?: string) {
  if (!source || source.startsWith('//') || source.includes('\\')) return undefined
  if (source.startsWith('/')) return source

  try {
    const url = new URL(source)
    return url.protocol === 'https:' ? url.href : undefined
  } catch {
    return undefined
  }
}

export function ProjectIntro({ project }: { project: ProjectIntroProps }) {
  const markdownImage = project.markdown.match(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/)
  const imageSource = safeImageSource(project.image) || safeImageSource(markdownImage?.[2])
  const imageAlt = project.image
    ? `Cover image for ${project.title}`
    : markdownImage?.[1].trim() || `Cover image for ${project.title}`

  return (
    <header className={`project-intro${imageSource ? ' has-cover' : ''}`}>
      <div className="project-intro-copy">
        <p className="eyebrow font-mono">Selected work · {project.client || 'Loadstar Tech'}</p>
        <h1 className="font-serif">{project.title}</h1>
        <p className="article-description">{project.description}</p>
      </div>
      {imageSource ? (
        <figure className="project-cover">
          <img
            src={imageSource}
            alt={imageAlt}
            fetchPriority="high"
            decoding="async"
          />
        </figure>
      ) : null}
    </header>
  )
}
