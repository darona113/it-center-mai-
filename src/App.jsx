import { useEffect, useState } from 'react'
import Hero from './sections/Hero'
import Admission from './sections/Admission'
import Directions from './sections/Directions'
import Projects from './sections/Projects'
import Gallery from './sections/Gallery'
import Campus from './sections/Campus'
import StudentGuide from './sections/StudentGuide'
import Teachers from './sections/Teachers'
import Daily from './sections/Daily'
import { Arrow, Icon, InstituteMark } from './ui'

const navigation = [
  ['admission', 'Поступление'],
  ['directions', 'Обучение'],
  ['it-floor', 'IT-этаж'],
  ['campus', 'Кампус'],
  ['student', 'Студентам'],
  ['teachers', 'Преподаватели'],
  ['hackathons', 'Хакатоны']
]

function initialTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {}
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme])

  useEffect(() => {
    let frame
    function scrollToSection() {
      cancelAnimationFrame(frame)
      const id = window.location.hash.slice(1)
      if (!id) return
      frame = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
      })
    }

    scrollToSection()
    window.addEventListener('hashchange', scrollToSection)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', scrollToSection)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    function closeOnEscape(event) {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      document.getElementById('menu-toggle')?.focus()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <>
      <a className="skip-link" href="#main">К содержанию</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#top" onClick={() => setMenuOpen(false)} aria-label="На главную — Институт № 8 МАИ">
            <InstituteMark />
            <span><strong>МАИ / 08</strong><small>Компьютерные науки</small></span>
          </a>
          <nav id="site-nav" className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Основное меню">
            {navigation.map(([id, label]) => (
              <a key={id} href={'#' + id} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </nav>
          <div className="header-actions">
            <button className="icon-button" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'} title="Сменить тему">
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
            </button>
            <button id="menu-toggle" type="button" className="icon-button menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="site-nav" aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}>
              <Icon name={menuOpen ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <Hero />
        <Admission />
        <Directions />
        <Gallery />
        <Campus />
        <StudentGuide />
        <Teachers />

        <Projects />
        <section className="wrap daily-chapter" aria-label="Задача дня">
          <details className="daily-details" id="daily">
            <summary>Задача дня <Icon name="plus" /></summary>
            <Daily />
          </details>
        </section>
      </main>

      <footer className="site-footer" id="news">
        <div className="wrap">
          <div className="footer-main">
            <div><p className="overline">Московский авиационный институт</p><a className="footer-name" href="#top">Институт № 8<br />Компьютерные науки</a></div>
            <div className="footer-links">
              <a href="#hackathons">Хакатоны и соревнования <Arrow /></a>
              <a href="https://institutes.mai.ru/computing/" target="_blank" rel="noreferrer">Официальная страница института <Arrow external /></a>
              <a href="https://t.me/itcmai" target="_blank" rel="noreferrer">Новости IT-центра в Telegram <Arrow external /></a>
              <a href="https://priem.mai.ru/" target="_blank" rel="noreferrer">Приёмная комиссия МАИ <Arrow external /></a>
            </div>
          </div>
          <div className="footer-bottom"><span>Студенческий путеводитель</span><a href="#top">Наверх ↑</a></div>
        </div>
      </footer>
    </>
  )
}
