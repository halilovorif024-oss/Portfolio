import { Link } from 'react-router-dom'
import { skillGroups } from '../data/portfolio'

function About() {
  return (
    <section className="page-shell page-shell-narrow py-10 sm:py-14 lg:py-20">
      <h1 className="text-[clamp(2rem,7cqw,3rem)] font-bold tracking-tight">Профиль</h1>

      <div className="mt-8 grid gap-8 sm:mt-10 sm:gap-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        {/* Текст можно заменить своим — это заготовка под вашу биографию. */}
        <div className="min-w-0 space-y-6 text-sm leading-7 text-base-content/60 sm:text-[15px] sm:leading-8">
          <p>
            Frontend-разработчик. Специализируюсь на интерфейсах React: архитектура компонентов, состояние приложения, адаптивная вёрстка и работа с API.
          </p>
          <p>
            В работе ориентируюсь на предсказуемые решения: разбираюсь в задаче, оцениваю ограничения, затем реализую и проверяю результат на разных устройствах.
          </p>
          <p>
            Публичные репозитории собраны на странице «Проекты» и загружаются напрямую с GitHub. По вопросам сотрудничества можно связаться через Telegram.
          </p>
          <Link to="/contact" className="btn btn-primary mt-2">Контакты</Link>
        </div>

        <div className="h-fit min-w-0 rounded-box border border-base-300 bg-base-200/70 p-5 sm:p-6">
          <h2 className="text-sm font-semibold">Технологии и подходы</h2>
          <div className="mt-5 space-y-5">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <p className="text-xs text-base-content/40">{group.title}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="badge badge-outline badge-sm text-xs">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
