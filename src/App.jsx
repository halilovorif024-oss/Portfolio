import { useEffect, useRef, useState } from 'react'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import { FaBars, FaGithub } from 'react-icons/fa'
import Sidebar from './components/Sidebar'
import { profile } from './data/portfolio'

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const menuButton = useRef(null)
  const drawer = useRef(null)

  useEffect(() => {
    if (!drawerOpen) return
    const desktop = window.matchMedia('(min-width: 64rem)')
    const close = () => setDrawerOpen(false)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        close()
        requestAnimationFrame(() => menuButton.current?.focus())
      }
    }
    drawer.current.querySelector('nav a')?.focus({ preventScroll: true })
    desktop.addEventListener('change', close)
    window.addEventListener('hashchange', close)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      desktop.removeEventListener('change', close)
      window.removeEventListener('hashchange', close)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [drawerOpen])

  return (
    <div className="drawer lg:drawer-open">
      <input
        id="main-drawer"
        type="checkbox"
        tabIndex={-1}
        aria-hidden="true"
        className="drawer-toggle"
        checked={drawerOpen}
        onChange={(event) => setDrawerOpen(event.target.checked)}
      />

      <div inert={drawerOpen} className="drawer-content flex min-h-dvh flex-col bg-base-100">
        <div className="navbar sticky top-0 z-30 min-h-14 border-b border-base-300 bg-base-100/90 px-2 backdrop-blur sm:min-h-16 lg:hidden">
          <div className="flex flex-1 items-center">
            <button
              ref={menuButton}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="main-menu"
              className="btn btn-ghost btn-square"
              aria-label="Открыть меню"
            >
              <FaBars className="text-lg" />
            </button>
            <span className="ml-2 font-bold">{profile.name}</span>
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="btn btn-ghost btn-square"
          >
            <FaGithub className="text-lg" />
          </a>
        </div>

        <main className="@container min-w-0 flex-1">
          <Outlet />
        </main>
      </div>

      <div id="main-menu" ref={drawer} className="drawer-side z-40">
        <label htmlFor="main-drawer" aria-label="Закрыть меню" className="drawer-overlay" />
        <Sidebar onNavigate={() => setDrawerOpen(false)} />
      </div>
      <ScrollRestoration />
    </div>
  )
}

export default App
