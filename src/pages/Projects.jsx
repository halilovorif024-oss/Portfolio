import { useMemo, useState } from 'react'
import { matchSorter } from 'match-sorter'
import sortBy from 'sort-by'
import { FaGithub, FaSearch, FaSync } from 'react-icons/fa'
import RepoCard from '../components/RepoCard'
import { useGithubData } from '../hooks/useGithubData'
import { profile } from '../data/portfolio'

const sortOptions = [
  { value: '-updatedAt', label: 'Сначала новые' },
  { value: '-stars', label: 'По звёздам' },
  { value: 'name', label: 'По названию' },
]

function SkeletonCard() {
  return (
    <div className="h-52 animate-pulse rounded-box border border-base-300 bg-base-200/70 p-6">
      <div className="h-4 w-2/5 rounded bg-base-300" />
      <div className="mt-6 h-3 w-full rounded bg-base-300" />
      <div className="mt-3 h-3 w-4/5 rounded bg-base-300" />
      <div className="mt-8 h-3 w-1/3 rounded bg-base-300" />
    </div>
  )
}

function Projects() {
  const { repos, loading, source, error, refresh } = useGithubData()
  const [query, setQuery] = useState('')
  const [sortKey, setSortKey] = useState(sortOptions[0].value)
  const [language, setLanguage] = useState('all')

  const languages = useMemo(
    () => ['all', ...new Set(repos.map((repo) => repo.language).filter(Boolean))],
    [repos],
  )

  const activeLanguage = languages.includes(language) ? language : 'all'
  const visibleRepos = useMemo(() => {
    let result = activeLanguage === 'all' ? repos : repos.filter((repo) => repo.language === activeLanguage)

    if (query.trim()) {
      result = matchSorter(result, query.trim(), {
        keys: ['name', 'description', 'language', (repo) => repo.topics.join(' ')],
      })
    }

    return [...result].sort(sortBy(sortKey, (key, value) => key === 'name' ? String(value).toLowerCase() : value))
  }, [repos, query, sortKey, activeLanguage])

  return (
    <section className="page-shell page-shell-wide py-10 sm:py-14 lg:py-20">
      <div className="flex flex-wrap items-end justify-between gap-5 sm:gap-6">
        <div className="min-w-0">
          <h1 className="text-[clamp(2rem,7cqw,3rem)] font-bold tracking-tight">Проекты</h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-base-content/55 sm:text-[15px]">
            Публичные репозитории загружаются напрямую с GitHub. Поиск, фильтр по языку и сортировка работают локально.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {(source === 'github' || source === 'cache') && (
            <span className="font-mono text-xs text-base-content/40">
              {repos.length} публичных репозиториев
            </span>
          )}
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-outline">
            <FaGithub aria-hidden="true" /> Профиль
          </a>
        </div>
      </div>

      {error && (
        <div role="status" className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-field border border-warning/25 bg-warning/5 px-4 py-3 text-sm text-base-content/65">
          <span>
            {source === 'seed'
              ? 'GitHub API недоступен — показаны сохранённые данные проектов.'
              : 'Показана кешированная копия — получить свежие данные не удалось.'}
          </span>
          <button type="button" onClick={refresh} disabled={loading} className="btn btn-ghost btn-sm">
            <FaSync className={loading ? 'animate-spin' : ''} aria-hidden="true" /> Обновить
          </button>
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <label className="input input-bordered flex w-full min-w-0 items-center gap-2 sm:min-w-60 sm:flex-1">
          <FaSearch className="text-base-content/35" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Найти проект или язык"
            aria-label="Поиск по проектам"
            className="grow bg-transparent text-sm outline-none"
          />
        </label>

        <select
          value={activeLanguage}
          onChange={(event) => setLanguage(event.target.value)}
          aria-label="Фильтр по языку"
          className="select select-bordered w-full min-w-0 text-sm sm:w-auto"
        >
          <option value="all">Все языки</option>
          {languages.filter((item) => item !== 'all').map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>

        <select
          value={sortKey}
          onChange={(event) => setSortKey(event.target.value)}
          aria-label="Сортировка"
          className="select select-bordered w-full min-w-0 text-sm sm:w-auto"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>

      <p className="mt-5 font-mono text-xs text-base-content/35">
        {loading && !source ? 'Загружаем репозитории…' : `Показано ${visibleRepos.length} из ${repos.length}`}
      </p>

      <div className="mt-4 grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
        {loading && repos.length === 0 ? (
          <><SkeletonCard /><SkeletonCard /></>
        ) : (
          visibleRepos.map((repo) => <RepoCard key={repo.id} repo={repo} />)
        )}

        {!loading && visibleRepos.length === 0 && (
          <div className="col-span-full rounded-box border border-dashed border-base-300 bg-base-200/40 p-8 text-center sm:p-10">
            <p className="text-sm text-base-content/60">Ничего не нашлось по вашему запросу.</p>
            <button
              type="button"
              onClick={() => { setQuery(''); setLanguage('all') }}
              className="btn btn-ghost btn-sm mt-4"
            >
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default Projects
