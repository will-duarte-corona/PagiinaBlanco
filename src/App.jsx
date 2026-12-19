'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import busPhoto from './assets/Autobus.png'
import brandLogo from './assets/logo.png'
import sportsPhoto from './assets/clubesdeportivos.jpg'
import pmrPhoto from './assets/pmr.jpg'
import seniorsPhoto from './assets/jubilados.jpg'
import weddingsPhoto from './assets/bodas.jpg'

const services = [
  {
    number: '01',
    title: 'Transporte escolar',
    description:
      'Seguridad y coordinación con el centro educativo.',
    details:
      'Autobuses con cinturones en todas las plazas. Coordinamos el calendario con el centro y aplicamos medidas de prevención, control y mantenimiento.',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85',
    alt: 'Entorno escolar',
  },
  {
    number: '02',
    title: 'Congresos y eventos',
    description:
      'Logística coordinada, puntualidad y respuesta ante imprevistos.',
    details:
      'Una persona responsable coordina la operativa con la organización. El equipo profesional y uniformado ayuda a gestionar cambios de última hora.',
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=85',
    alt: 'Asistentes en un evento',
  },
  {
    number: '03',
    title: 'Excursiones y circuitos',
    description:
      'Rutas locales, nacionales e internacionales planificadas a medida.',
    details:
      'Revisamos el itinerario y el vehículo adecuado para excursiones, circuitos, traslados y visitas. También puedes consultar servicios extra como guías y azafatas.',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85',
    alt: 'Paisaje de montaña para una excursión',
  },
  {
    number: '04',
    title: 'Clubes deportivos',
    description:
      'Desplazamientos organizados para equipos, entidades y federaciones.',
    details:
      'Planificamos el calendario de salidas junto al cliente y valoramos las opciones más adecuadas. Hay autobuses y minibuses configurados para las necesidades deportivas.',
    image: sportsPhoto,
    alt: 'Material deportivo sobre césped',
  },
  {
    number: '05',
    title: 'Empresas y particulares',
    description:
      'Traslados cómodos, puntuales y adaptados a cada horario.',
    details:
      'Organizamos transporte para profesionales, empresas y servicios privados. El equipo de coordinación atiende el servicio y ayuda a resolver cambios o imprevistos.',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85',
    alt: 'Espacio de trabajo para servicios de empresa',
  },
  {
    number: '06',
    title: 'Asociaciones de jubilados',
    description:
      'Salidas culturales y de ocio, coordinadas con cada asociación.',
    details:
      'Planificamos los itinerarios con asociaciones y entidades culturales, con autobuses y minibuses de distintas capacidades y coordinación durante el trayecto.',
    image: seniorsPhoto,
    alt: 'Grupo de jubilados en una celebración',
  },
  {
    number: '07',
    title: 'Bodas',
    description:
      'Traslados de invitados a la ceremonia, el convite y el regreso.',
    details:
      'Organizamos puntos de recogida y los trayectos a la ceremonia y al convite. También coordinamos la vuelta en los horarios acordados, con flexibilidad ante cambios.',
    image: weddingsPhoto,
    alt: 'Novios durante la celebración de su boda',
  },
  {
    number: '08',
    title: 'Transporte adaptado (PMR)',
    description:
      'Accesibilidad, comodidad y seguridad para personas con movilidad reducida.',
    details:
      'Los vehículos adaptados disponen de una puerta delantera más ancha y piso liso en el habitáculo para facilitar la maniobrabilidad de sillas de ruedas.',
    image: pmrPhoto,
    alt: 'Vehículo de transporte adaptado para personas con movilidad reducida',
  },
]

const pageTitles = {
  '/': 'Autocares Blanco | Viajar bien, llegar mejor',
  '/flota': 'Nuestra flota | Autocares Blanco',
  '/blanco-respaldiza': 'Quiénes somos | Autocares Blanco',
  '/contacto': 'Contacto | Autocares Blanco',
}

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

function FlipIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M20 7v5h-5M4 17v-5h5" />
      <path d="M5.3 9a7 7 0 0 1 11.8-2L20 9M4 15l2.9 2a7 7 0 0 0 11.8-2" />
    </svg>
  )
}

function ServiceCard({ service }) {
  const [flipped, setFlipped] = useState(false)
  const frontButtonRef = useRef(null)
  const backButtonRef = useRef(null)
  const previousFlipped = useRef(false)
  const suppressClickRef = useRef(false)
  const detailsId = `service-${service.number}-details`

  const handleCardClick = (event) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false
      return
    }

    if (event.target.closest('a, button')) {
      return
    }

    setFlipped((current) => !current)
  }

  const handleCardPointerUp = (event) => {
    if (event.pointerType !== 'touch' && event.pointerType !== 'pen') {
      return
    }

    if (event.target.closest('a, button')) {
      return
    }

    suppressClickRef.current = true
    setFlipped((current) => !current)

    window.setTimeout(() => {
      suppressClickRef.current = false
    }, 500)
  }

  useEffect(() => {
    if (previousFlipped.current !== flipped) {
      const activeButton = flipped ? backButtonRef : frontButtonRef
      activeButton.current?.focus({ preventScroll: true })
      previousFlipped.current = flipped
    }
  }, [flipped])

  return (
    <article
      className={`service-card${flipped ? ' service-card--flipped' : ''}`}
      onClick={handleCardClick}
      onPointerUp={handleCardPointerUp}
    >
      <div className="service-card__inner">
        <div className="service-card__face service-card__front" aria-hidden={flipped} inert={flipped}>
          <div className="service-card__image">
            <img src={typeof service.image === 'string' ? service.image : service.image.src} alt={service.alt} loading="lazy" />
            <span className="service-card__number">{service.number}</span>
            <button
              ref={frontButtonRef}
              className="service-card__flip"
              type="button"
              aria-expanded={flipped}
              aria-controls={detailsId}
              aria-label={`Voltear para ver información de ${service.title}`}
              onClick={() => setFlipped(true)}
            >
              <FlipIcon />
            </button>
          </div>
          <div className="service-card__copy">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <Link className="service-card__contact service-card__contact--front" href="/contacto">
              Pedir información <ArrowIcon />
            </Link>
          </div>
        </div>

        <div
          className="service-card__face service-card__back"
          id={detailsId}
          aria-hidden={!flipped}
          inert={!flipped}
        >
          <span className="service-card__back-number">{service.number} / 08</span>
          <button
            ref={backButtonRef}
            className="service-card__flip service-card__flip--back"
            type="button"
            aria-expanded={flipped}
            aria-controls={detailsId}
            aria-label={`Volver a la imagen de ${service.title}`}
            onClick={() => setFlipped(false)}
          >
            <FlipIcon />
          </button>
          <h3>{service.title}</h3>
          <p>{service.details}</p>
          <Link className="service-card__contact" href="/contacto">
            Pedir información <ArrowIcon />
          </Link>
        </div>
      </div>
    </article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const suppressMenuClickRef = useRef(false)
  const currentPath = usePathname() || '/'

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

  useEffect(() => {
    document.title = pageTitles[currentPath] || 'Página no encontrada | Autocares Blanco'
  }, [currentPath])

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
            <Link href="/#servicios" aria-current={currentPath === '/' ? 'page' : undefined} onClick={closeMenu}>Servicios</Link>
            <Link href="/flota" aria-current={currentPath === '/flota' ? 'page' : undefined} onClick={closeMenu}>Flota</Link>
            <Link href="/blanco-respaldiza" aria-current={currentPath === '/blanco-respaldiza' ? 'page' : undefined} onClick={closeMenu}>Quiénes somos</Link>
            <Link className="nav-cta" href="/contacto" aria-current={currentPath === '/contacto' ? 'page' : undefined} onClick={closeMenu}>
              Contacto <ArrowIcon />
            </Link>
          </nav>
        </div>
      </header>

      <main id="contenido">
        {currentPath === '/' && (
          <>
        <section className="hero" id="inicio">
          <img className="hero__image" src={busPhoto.src || busPhoto} alt="Autocar de Autocares Blanco" />
          <div className="hero__shade" />
          <div className="container hero__content">
            <p className="eyebrow hero__eyebrow">
              <span /> Autocares Blanco · Viajes a tu medida
            </p>
            <h1>
              El camino
              <br />
              también <em>importa.</em>
            </h1>
            <p className="hero__description">
              Alquiler de autobuses y minibuses para viajar juntos, con comodidad,
              seguridad y atención directa.
            </p>
            <div className="hero__actions">
              <a className="button button--light" href="#servicios">
                Descubre nuestros servicios <ArrowIcon />
              </a>
              <Link className="hero__secondary" href="/blanco-respaldiza">
                Conócenos <ArrowIcon />
              </Link>
            </div>
          </div>
          <div className="hero__caption">
            <span>Comodidad</span>
            <span>Seguridad</span>
            <span>Trato directo</span>
          </div>
          <div className="hero__note">
            <span className="hero__note-icon" aria-hidden="true">B</span>
            <span>
              <small>El viaje empieza contigo</small>
              <strong>Sin intermediarios</strong>
            </span>
          </div>
          <a className="hero__scroll" href="#nosotros">
            <span /> Desliza para descubrir
          </a>
        </section>

        <section className="intro section-pad" id="nosotros">
          <div className="container intro__grid">
            <div className="intro__label">
              <span className="eyebrow"><span /> Autocares Blanco</span>
              <span className="intro__index" aria-hidden="true">01 / 03</span>
            </div>
            <div className="intro__copy">
              <h2>
                El mejor servicio
                <br />
                empieza <em>escuchándote.</em>
              </h2>
              <div className="intro__bottom">
                <p>
                  Somos operadores de autobuses y tratamos directamente contigo.
                  Así entendemos lo que necesitas y cuidamos cada detalle del viaje.
                </p>
                <div className="intro__values">
                  <div>
                    <span className="value-icon">↗</span>
                    <strong>Sin intermediarios</strong>
                    <small>Trato directo contigo</small>
                  </div>
                  <div>
                    <span className="value-icon">✳</span>
                    <strong>La seguridad primero</strong>
                    <small>Conductores formados</small>
                  </div>
                  <div>
                    <span className="value-icon">◒</span>
                    <strong>Confort en ruta</strong>
                    <small>Autobuses y minibuses</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="services section-pad" id="servicios">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow"><span /> Nuestros servicios</span>
                <h2>Un servicio para <em>cada plan.</em></h2>
              </div>
              <p>
                Diferentes viajes, la misma atención. Cuéntanos cuál es el tuyo.
              </p>
            </div>

            <div className="service-grid">
              {services.map((service) => (
                <ServiceCard key={service.number} service={service} />
              ))}
            </div>
          </div>
        </section>

        <section className="safety">
          <img
            className="safety__image"
            src={busPhoto.src || busPhoto}
            alt=""
            loading="lazy"
          />
          <div className="safety__content">
            <span className="eyebrow eyebrow--light"><span /> Viaja con tranquilidad</span>
            <h2>La confianza<br />va <em>de camino.</em></h2>
            <p>
              Nuestros conductores cuentan con conocimientos de soporte vital
              básico y desfibrilación. Porque cuidar de las personas es parte
              esencial de cada trayecto.
            </p>
            <a className="text-link text-link--light" href="#contacto">
              Hablemos de tu próximo viaje <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="contact section-pad" id="contacto">
          <div className="container contact__inner">
            <span className="eyebrow"><span /> ¿Tienes un viaje en mente?</span>
            <div className="contact__row">
              <div>
                <h2>Vamos a ponerlo <em>en marcha.</em></h2>
                <p>Cuéntanos qué necesitas y te ayudaremos a organizar el trayecto.</p>
              </div>
              <Link className="button button--contact" href="/contacto">
                Contacta con nosotros <ArrowIcon diagonal />
              </Link>
            </div>
          </div>
        </section>
          </>
        )}
        {!Object.hasOwn(pageTitles, currentPath) && (
          <section className="not-found section-pad">
            <div className="container">
              <span className="eyebrow"><span /> 404</span>
              <h1>Esta ruta no está disponible.</h1>
              <Link className="button button--dark" href="/">Volver al inicio</Link>
            </div>
          </section>
        )}
      </main>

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
          {currentPath === '/' && <a href="#inicio">Volver arriba ↑</a>}
          <small>© {new Date().getFullYear()} Autocares Blanco</small>
        </div>
      </footer>
    </>
  )
}

export default App
