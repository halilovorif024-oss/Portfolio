import { useState } from 'react'
import { NavLink, useLocation, useMatch } from 'react-router-dom'
import {
  FaChevronDown,
  FaChevronRight,
  FaComments,
  FaExternalLinkAlt,
  FaFolderOpen,
  FaGithub,
  FaHome,
  FaPalette,
  FaTelegram,
  FaUser,
} from 'react-icons/fa'
import { profile } from '../data/portfolio'
import { designSections } from '../data/design'

const linksBeforeDesign = [
  { to: '/', label: 'Главная', icon: FaHome, end: true },
  { to: '/about', label: 'Профиль', icon: FaUser },
  { to: '/projects', label: 'Проекты', icon: FaFolderOpen },
]

const linksAfterDesign = [
  { to: '/contact', label: 'Контакты', icon: FaComments },
]

const socials = [
  { label: 'GitHub', href: profile.github, icon: FaGithub },
  { label: 'Telegram', href: profile.telegram, icon: FaTelegram },
]

const linkClass = ({ isActive }) =>
  `flex min-h-11 items-center gap-3 rounded-field px-3 py-2.5 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-primary/10 text-primary'
      : 'text-base-content/55 hover:bg-base-300/60 hover:text-base-content'
  }`

function Sidebar({ onNavigate }) {
  const [designOpen, setDesignOpen] = useState(null)
  const location = useLocation()
  const isDesignRoute = Boolean(useMatch('/design/*'))
  const designExpanded = designOpen ?? isDesignRoute

  return (
    <aside className="flex h-dvh w-[min(18rem,85vw)] flex-col overflow-y-auto border-r border-base-300 bg-base-200 px-5 py-6 lg:h-screen lg:w-72">
      <div className="flex items-center gap-3 px-1">
        <div className="grid h-11 w-11 place-items-center rounded-field border border-primary/30 bg-base-100 text-base font-semibold text-primary">
          А
        </div>
        <div>
          <p className="text-base font-semibold leading-none">{profile.name}</p>
          <p className="mt-1.5 text-[11px] text-base-content/45">Frontend-разработчик</p>
        </div>
      </div>

      <nav aria-label="Основная навигация" className="mt-8 flex flex-col gap-1.5 sm:mt-10">
        {linksBeforeDesign.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} onClick={onNavigate} className={linkClass}>
            <Icon className="text-lg" aria-hidden="true" />
            {label}
          </NavLink>
        ))}

        <div>
          <div
            className={`flex items-center rounded-field transition-colors ${
              isDesignRoute
                ? 'bg-primary/10 text-primary'
                : 'text-base-content/55 hover:bg-base-300/60 hover:text-base-content'
            }`}
          >
            <NavLink to="/design" onClick={onNavigate} className="flex min-h-11 flex-1 items-center gap-3 px-3 py-2.5 text-sm font-medium">
              <FaPalette className="text-lg" aria-hidden="true" />
              Дизайн
            </NavLink>
            <button
              type="button"
              onClick={() => setDesignOpen(!designExpanded)}
              aria-label={designExpanded ? 'Свернуть Дизайн' : 'Развернуть Дизайн'}
              aria-expanded={designExpanded}
              className="mr-1 grid h-8 w-8 shrink-0 place-items-center rounded-field text-base-content/45 hover:bg-base-300/60 hover:text-base-content"
            >
              {designExpanded
                ? <FaChevronDown className="text-xs" aria-hidden="true" />
                : <FaChevronRight className="text-xs" aria-hidden="true" />}
            </button>
          </div>

          {designExpanded && (
            <div className="ml-5 mt-1 flex flex-col gap-1 border-l border-base-300 pl-3">
              {designSections.map(({ slug, name, title, href }) => (
                <div
                  key={slug}
                  className={`flex min-h-9 items-center gap-1 rounded-field px-2 py-1 transition-colors ${
                    location.pathname.replace(/\/$/, '') === `/design/${slug}`
                      ? 'bg-primary/10 text-primary'
                      : 'text-base-content/50 hover:bg-base-300/60 hover:text-base-content'
                  }`}
                >
                  <NavLink
                    to={`/design/${slug}`}
                    onClick={onNavigate}
                    title={title}
                    className="flex min-w-0 flex-1 items-center gap-2 px-1 text-xs"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-60" />
                    <span className="truncate">{name}</span>
                  </NavLink>
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    onClick={onNavigate}
                    title={`${name}: ссылка на проект`}
                    aria-label={`${name}: ссылка на проект`}
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-field text-base-content/40 hover:text-primary"
                  >
                    <FaExternalLinkAlt className="text-[10px]" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>

        {linksAfterDesign.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} onClick={onNavigate} className={linkClass}>
            <Icon className="text-lg" aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-6">
        <div className="mb-4 flex items-center gap-2 rounded-field border border-base-300 bg-base-100/60 px-3 py-2.5 text-xs text-base-content/60">
          <span className="h-2 w-2 shrink-0 rounded-full bg-success" />
          Доступен для проектной работы
        </div>

        <p className="mb-3 px-1 text-xs text-base-content/35">Ссылки</p>
        <div className="flex items-center gap-2">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              className="btn btn-square btn-ghost border border-base-300 text-base-content/55 hover:border-primary/40 hover:text-primary"
            >
              <Icon className="text-lg" />
            </a>
          ))}
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
