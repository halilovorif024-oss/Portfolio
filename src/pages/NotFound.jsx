import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="page-shell grid min-h-[70dvh] max-w-3xl place-items-center py-16 text-center">
      <div className="min-w-0">
        <p className="font-mono text-sm text-primary">404</p>
        <h1 className="mt-4 text-[clamp(2rem,7cqw,3rem)] font-bold tracking-tight">
          Страница не найдена
        </h1>
        <p className="mt-4 text-base-content/55">
          Запрошенная страница не существует. Вернитесь на главную или откройте раздел проектов.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary">На главную</Link>
          <Link to="/projects" className="btn btn-outline">Проекты</Link>
        </div>
      </div>
    </section>
  )
}

export default NotFound
