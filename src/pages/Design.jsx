import { Link, useParams } from 'react-router-dom'
import { FaExternalLinkAlt, FaRegFolder } from 'react-icons/fa'
import { designSections } from '../data/design'
import NotFound from './NotFound'

function Design() {
  const { section } = useParams()
  const activeSection = section
    ? designSections.find((group) => group.slug === section)
    : null
  if (section && !activeSection) return <NotFound />
  const groups = activeSection ? [activeSection] : designSections

  return (
    <section className="page-shell page-shell-wide py-10 sm:py-14 lg:py-20">
      <div className="flex flex-wrap items-end justify-between gap-5 sm:gap-6">
        <div className="min-w-0">
          <p className="font-mono text-xs text-primary/80">Дизайн</p>
          <h1 className="mt-2 text-[clamp(2rem,7cqw,3rem)] font-bold tracking-tight">
            {activeSection ? activeSection.name : 'Дизайн'}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-base-content/55 sm:text-[15px]">
            Крупные проекты и разделы дизайна. Каждая ссылка открывает отдельную работу в новой вкладке.
          </p>
        </div>
        {activeSection && (
          <Link to="/design" className="btn btn-outline">Все разделы</Link>
        )}
      </div>

      <div className="mt-10 grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
        {groups.map(({ slug, name, title, href, items }) => (
          <div
            key={slug}
            className="flex min-w-0 flex-col rounded-box border border-base-300 bg-base-200/70 p-5 transition-colors hover:border-primary/40 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs text-base-content/40">{title}</p>
                <h2 className="mt-1 break-all font-mono text-base font-semibold">{name}</h2>
              </div>
              <FaRegFolder className="mt-0.5 shrink-0 text-lg text-primary/60" aria-hidden="true" />
            </div>

            <div className="mt-5 flex flex-col gap-1.5 border-t border-base-300 pt-4">
              {items.map((item) => {
                const itemName = typeof item === 'string' ? item : item.name
                const itemHref = typeof item === 'string' ? href : item.href

                return (
                  <a
                    key={itemName}
                    href={itemHref}
                    target={itemHref.startsWith('http') ? '_blank' : undefined}
                    rel={itemHref.startsWith('http') ? 'noreferrer' : undefined}
                    className="flex items-center justify-between gap-2 rounded-field border border-base-300/70 bg-base-100/50 px-3 py-2 font-mono text-xs text-base-content/65 transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <span className="truncate" title={itemName}>{itemName}</span>
                    <FaExternalLinkAlt className="shrink-0 text-[10px] opacity-50" aria-hidden="true" />
                  </a>
                )
              })}
            </div>

            <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-xs text-base-content/40">
              <span>{items.length} элементов</span>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                Ссылка на проект <FaExternalLinkAlt aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Design
