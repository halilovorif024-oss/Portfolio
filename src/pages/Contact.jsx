import { FaGithub, FaTelegram } from 'react-icons/fa'
import { profile } from '../data/portfolio'

const channels = [
  { label: 'Telegram', hint: 'Прямая связь', href: profile.telegram, icon: FaTelegram },
  { label: 'GitHub', hint: 'Код и проекты', href: profile.github, icon: FaGithub },
]

function Contact() {
  return (
    <section className="page-shell page-shell-narrow py-10 sm:py-14 lg:py-20">
      <h1 className="text-[clamp(2rem,7cqw,3rem)] font-bold tracking-tight">
        Контакты
      </h1>
      <p className="mt-5 max-w-xl text-sm leading-7 text-base-content/60 sm:text-[15px] sm:leading-8">
        По вопросам сотрудничества и проектной работы пишите в Telegram. Код и публичные репозитории — на GitHub.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4">
        {channels.map(({ label, hint, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="card min-w-0 border border-base-300 bg-base-200/70 transition-colors hover:border-primary/40"
          >
            <div className="card-body flex-row items-center gap-3 p-4 sm:gap-4 sm:p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-field bg-primary/10 text-xl text-primary">
                <Icon aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{label}</span>
                <span className="block text-xs text-base-content/45">{hint}</span>
              </span>
              <span className="ml-auto text-base-content/30" aria-hidden="true">↗</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

export default Contact
