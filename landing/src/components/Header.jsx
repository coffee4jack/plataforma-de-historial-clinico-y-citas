import { useState } from 'react'
import NavBarButton from './NavBarButton.jsx'
import { navigationLinks } from '../data/content.js'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="glass-navbar sticky top-0 z-50 border-b border-line/60">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-2 gap-y-3 px-4 py-3 sm:gap-4 sm:px-6 sm:py-3.5">
        <a href="#" className="text-lg font-semibold tracking-tight">Salud<span className="text-accent">HN</span></a>
        <button
          type="button"
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-ink hover:bg-soft focus-visible:outline-2 focus-visible:outline-accent md:hidden"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {menuOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <nav className="hidden gap-4 text-xs text-mute md:flex lg:gap-9 lg:text-sm">
          {navigationLinks.map(({ label, href }) => (
            <a key={href} href={href} className="transition-colors hover:text-ink">{label}</a>
          ))}
        </nav>
        <NavBarButton />
      </div>
      <nav
        id="mobile-navigation"
        className={`${menuOpen ? 'flex' : 'hidden'} glass-navbar-menu absolute left-0 right-0 top-full flex-col gap-4 border-b border-line/60 px-6 py-4 text-sm text-mute shadow-lg md:hidden`}
      >
        {navigationLinks.map(({ label, href }) => (
          <a key={href} href={href} className="transition-colors hover:text-ink" onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
      </nav>
    </header>
  )
}
