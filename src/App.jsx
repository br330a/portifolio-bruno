import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'
import { ServicesPage, ProjectPreviewDialog } from './pages/Services.jsx'
import { SocialLinks } from './components/ProfessionalPortfolio'
import { HomePage } from './pages/Home.jsx'
import { ProjectsPage } from './pages/Projects.jsx'
import { ProjectPage } from './pages/ProjectDetails.jsx'
import { AboutPage } from './pages/About.jsx'
import { resolvePage, navigation } from './data/routes.js'

import { contact } from './data/contact.js'

function ThemeIcon({ theme }) {
  return theme === 'dark' ? (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.25 15.1A8.2 8.2 0 0 1 8.9 3.75 8.5 8.5 0 1 0 20.25 15.1Z" />
    </svg>
  )
}

function App() {
  const page = resolvePage(window.location.pathname)
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem('bm-theme') === 'dark' ? 'dark' : 'light'
    } catch {
      return 'light'
    }
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const headerRef = useRef(null)
  const [activeProject, setActiveProject] = useState(null)
  const [previewDevice, setPreviewDevice] = useState('desktop')
  const closePreview = useCallback(() => setActiveProject(null), [])
  const openPreview = useCallback((project) => {
    setPreviewDevice(window.matchMedia('(max-width: 600px)').matches ? 'mobile' : 'desktop')
    setActiveProject(project)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem('bm-theme', theme)
    } catch {
      // O site continua funcional se o navegador bloquear armazenamento.
    }
  }, [theme])

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const closeOnOutside = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOnOutside)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOnOutside)
    }
  }, [menuOpen])

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return
    const frame = window.requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView())
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#inicio">Ir para o conteúdo</a>

      <header ref={headerRef} className="site-header" onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false)
      }}>
        <div className="container header-inner">
          <a className="brand" href="/" aria-label="Bruno Minitti, início">Bruno<span>.</span></a>
          <nav id="main-navigation" className={`header-nav ${menuOpen ? 'header-nav-open' : ''}`} aria-label="Navegação principal">
            {navigation.map(item => <a key={item.path} href={item.path} aria-current={(page.id === item.id || (page.id === 'project' && item.id === 'projects')) ? 'page' : undefined} onClick={closeMenu}>{item.label}</a>)}
          </nav>
          <div className="header-actions">
            <SocialLinks />
            <button type="button" className="theme-toggle" onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')} aria-label={theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro'} aria-pressed={theme === 'dark'} title={theme === 'light' ? 'Tema escuro' : 'Tema claro'}>
              <ThemeIcon theme={theme} />
            </button>
            <button ref={menuButtonRef} type="button" className={`menu-toggle ${menuOpen ? 'menu-toggle-open' : ''}`} onClick={() => setMenuOpen((current) => !current)} aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <main id="inicio" tabIndex={-1} className={`page-main page-${page.id}`}>
        {page.id === 'home' && <HomePage />}
        {page.id === 'projects' && <ProjectsPage />}
        {page.id === 'project' && <ProjectPage project={page.project} />}
        {page.id === 'about' && <AboutPage />}
        {page.id === 'not-found' && <section className="container page-intro"><h1>Página não encontrada.</h1><p>Explore os projetos ou volte ao início.</p><a className="button button-primary" href="/">Voltar ao início</a></section>}
        {page.id === 'services' && <ServicesPage openPreview={openPreview} />}
      </main>

      <a className="whatsapp-float" href={contact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Conversar com Bruno pelo WhatsApp" title="Conversar pelo WhatsApp">
        <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.966-.273-.099-.472-.148-.67.15-.198.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.058-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.496.099-.198.05-.372-.025-.52-.074-.149-.669-1.612-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.875 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.695.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.85 9.85 0 0 1-5.031-1.378l-.361-.214-3.741.98.998-3.648-.235-.374a9.855 9.855 0 0 1-1.51-5.256c.002-5.446 4.435-9.878 9.884-9.878a9.81 9.81 0 0 1 6.985 2.9 9.825 9.825 0 0 1 2.893 6.99c-.003 5.447-4.436 9.88-9.878 9.88m8.406-18.29A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.334.157 11.893a11.86 11.86 0 0 0 1.587 5.936L.057 24l6.3-1.654a11.85 11.85 0 0 0 5.687 1.448h.005c6.557 0 11.893-5.334 11.896-11.893a11.81 11.81 0 0 0-3.49-8.406Z" />
        </svg>
      </a>
      {activeProject && (
        <ProjectPreviewDialog
          project={activeProject}
          device={previewDevice}
          onDeviceChange={setPreviewDevice}
          onClose={closePreview}
        />
      )}

      <footer className="site-footer">
        <div className="container compact-footer">
          <div className="footer-top"><a className="brand" href="/">Bruno<span>.</span></a><span>© {new Date().getFullYear()} Bruno Minitti</span></div><a href="#inicio" className="back-to-top">Voltar ao topo ↑</a>
        </div>
      </footer>
    </>
  )
}

export default App
