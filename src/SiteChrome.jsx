'use client'

import { useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import brandLogo from './assets/logo.png'

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? 'arrow-icon arrow-icon--diagonal' : 'arrow-icon'}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  )
}

export default function SiteChrome({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const suppressMenuClickRef = useRef(false)
  const pathname = usePathname()
  const closeMenu = () => setMenuOpen(false)
  const toggleMenu = () => setMenuOpen((current) => !current)
  const handleMenuPointerUp = (event) => {
    if (event.pointerType !== 'touch' && event.pointerType !== 'pen') {
      return
    }

    suppressMenuClickRef.current = true
    toggleMenu()

    window.setTimeout(() => {
      suppressMenuClickRef.current = false
    }, 500)
  }
  const handleMenuClick = () => {
    if (suppressMenuClickRef.current) {
      return
    }

    toggleMenu()
  }

  const handleNavKeyDown = (event) => {
    if (event.key === 'Escape' && menuOpen) {
      closeMenu()
      menuButtonRef.current?.focus()
    }
  }

  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <div className="topline">
        <div className="container topline__inner">
          <span>Tu viaje empieza con confianza</span>
          <Link href="/flota">
            Descubre nuestra flota <ArrowIcon diagonal />
          </Link>
        </div>
      </div>

      <header className="site-header">
        <div className="container header__inner">
          <Link className="brand" href="/" aria-label="Autocares Blanco, inicio">
            <img className="brand__logo" src={brandLogo.src || brandLogo} alt="" />
            <span className="brand__name">
              AUTOCARES
              <strong>BLANCO</strong>
            </span>
          </Link>

          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            onClick={handleMenuClick}
            onPointerUp={handleMenuPointerUp}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>

          <nav
            className={menuOpen ? 'main-nav main-nav--open' : 'main-nav'}
            id="site-navigation"
            aria-label="Navegación principal"
            onKeyDown={handleNavKeyDown}
          >
            <Link href="/#servicios" aria-current={pathname === '/' ? 'page' : undefined} onClick={closeMenu}>Servicios</Link>
            <Link href="/flota" aria-current={pathname === '/flota' ? 'page' : undefined} onClick={closeMenu}>Flota</Link>
            <Link href="/blanco-respaldiza" aria-current={pathname === '/blanco-respaldiza' ? 'page' : undefined} onClick={closeMenu}>Quiénes somos</Link>
            <Link className="nav-cta" href="/contacto" aria-current={pathname === '/contacto' ? 'page' : undefined} onClick={closeMenu}>
              Contacto <ArrowIcon />
            </Link>
          </nav>
        </div>
      </header>

      <main id="contenido">{children}</main>

      <footer className="site-footer">
        <div className="container footer__inner">
          <Link className="brand brand--footer" href="/" aria-label="Autocares Blanco, inicio">
            <img className="brand__logo" src={brandLogo.src || brandLogo} alt="" />
            <span className="brand__name">AUTOCARES<strong>BLANCO</strong></span>
          </Link>
          <span>Viajar bien, llegar mejor.</span>
          <nav className="footer-nav" aria-label="Navegación del pie">
            <Link href="/flota">Flota</Link>
            <Link href="/blanco-respaldiza">Quiénes somos</Link>
            <Link href="/contacto">Contacto</Link>
          </nav>
          <small>© {new Date().getFullYear()} Autocares Blanco</small>
        </div>
      </footer>
    </>
  )
}
