import { Link } from 'react-router-dom'
import { FaCode, FaMobileAlt, FaPlug } from 'react-icons/fa'

const facts = [
  { label: 'Специализация', value: 'Frontend-разработка' },
  { label: 'Основной стек', value: 'React, JavaScript, CSS' },
  { label: 'Формат работы', value: 'Проектная и постоянная' },
]

function ProfilePanel() {
  return (
    <div className="min-w-0 rounded-box border border-base-300 bg-base-200 p-6 sm:p-7">
      <h2 className="text-sm font-semibold">Краткие сведения</h2>
      <dl className="mt-3 divide-y divide-base-300">
        {facts.map(({ label, value }) => (
          <div key={label} className="grid gap-1 py-4 sm:grid-cols-[0.8fr_1.2fr] sm:gap-4">
            <dt className="text-xs text-base-content/40">{label}</dt>
            <dd className="text-sm font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

const directions = [
  {
    icon: FaCode,
    title: 'Разработка интерфейсов',
    text: 'Компоненты, состояние приложения и аккуратная логика без лишней сложности.',
  },
  {
    icon: FaMobileAlt,
    title: 'Адаптивная вёрстка',
    text: 'Корректное отображение на телефонах, планшетах и широких экранах.',
  },
  {
    icon: FaPlug,
    title: 'Интеграция с API',
    text: 'Подключение внешних данных и понятная работа с состояниями загрузки.',
  },
]

function Home() {
  return (
    <section className="page-shell page-shell-wide py-12 sm:py-16 lg:py-20">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
        <div className="min-w-0">
          <h1 className="text-[clamp(2rem,7.5cqw,3.5rem)] font-bold leading-[1.1] tracking-[-0.03em]">
            Аббос — frontend-разработчик
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-base-content/60 sm:text-base sm:leading-8">
            Разрабатываю веб-интерфейсы на React: компоненты, состояние приложения, адаптивную вёрстку и подключение к API. В разделе «Проекты» собраны публичные репозитории с GitHub.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link to="/projects" className="btn btn-primary w-full sm:w-auto">Проекты</Link>
            <Link to="/contact" className="btn btn-outline w-full sm:w-auto">Контакты</Link>
          </div>
        </div>

        <ProfilePanel />
      </div>

      <div className="mt-16 grid gap-7 border-t border-base-300 pt-8 sm:grid-cols-3 sm:gap-8">
        {directions.map(({ icon: Icon, title, text }) => (
          <div key={title}>
            <Icon className="text-xl text-primary" aria-hidden="true" />
            <h2 className="mt-4 text-sm font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-base-content/50">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Home
