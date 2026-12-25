import { FaCode, FaCodeBranch, FaGithub, FaStar } from 'react-icons/fa'

const languageColors = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#663399',
  Python: '#3572a5',
}

function formatDate(value) {
  const date = new Date(value)
  if (!value || Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('ru-RU', { month: 'short', year: 'numeric' }).format(date)
}

function projectUrlFromRepo({ homepage, htmlUrl, name, hasPages }) {
  const link = homepage?.trim()
  if (link) {
    try {
      const url = new URL(/^[\w.-]+\.[a-z]{2,}(?:\/|$)/i.test(link) ? `https://${link}` : link)
      if (url.protocol === 'https:' || url.protocol === 'http:') return url.href
    } catch {
      // Если адрес проекта неверный, используем GitHub Pages или репозиторий.
    }
  }
  const match = htmlUrl?.match(/^https:\/\/github\.com\/([^/]+)\//)
  if (!match || hasPages === false) return htmlUrl
  const host = `${match[1].toLowerCase()}.github.io`
  return name.toLowerCase() === host ? `https://${host}/` : `https://${host}/${name}/`
}

function RepoCard({ repo }) {
  const projectUrl = projectUrlFromRepo(repo)

  return (
    <article className="relative card h-full min-w-0 border border-base-300 bg-base-200/70 transition-colors hover:border-primary/40">
      <div className="card-body gap-4 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h2 className="min-w-0 break-all font-mono text-base font-semibold">
            <a
              href={projectUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary after:absolute after:inset-0 after:content-['']"
            >
              {repo.name}
            </a>
          </h2>
          <FaGithub className="mt-0.5 shrink-0 text-lg text-base-content/25" aria-hidden="true" />
        </div>

        <p className="line-clamp-3 min-h-12 text-sm leading-6 text-base-content/55">
          {repo.description || 'Описание не добавлено в репозитории.'}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {repo.language && (
            <span className="badge badge-outline gap-1.5 text-xs">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: languageColors[repo.language] ?? '#8aa2ff' }}
              />
              {repo.language}
            </span>
          )}
          {repo.topics?.slice(0, 2).map((topic) => (
            <span key={topic} className="badge badge-ghost text-xs">{topic}</span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-base-300 pt-4 text-xs text-base-content/45">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5" title="Звёзды">
              <FaStar aria-hidden="true" /> {repo.stars}
            </span>
            <span className="inline-flex items-center gap-1.5" title="Форки">
              <FaCodeBranch aria-hidden="true" /> {repo.forks}
            </span>
            <span>{formatDate(repo.updatedAt)}</span>
          </div>
          <a
            href={repo.htmlUrl}
            target="_blank"
            rel="noreferrer"
            className="relative z-10 inline-flex items-center gap-1.5 text-primary hover:underline"
          >
            <FaCode aria-hidden="true" /> Kod ko'rish
          </a>
        </div>
      </div>
    </article>
  )
}

export default RepoCard
