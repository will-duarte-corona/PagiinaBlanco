import PageHero from './PageHero'
import Link from 'next/link'

const principles = [
  {
    number: '01',
    title: 'Atención cercana',
    description: 'Tratamos directamente contigo y adaptamos cada servicio a tus necesidades.',
  },
  {
    number: '02',
    title: 'Cuidado en cada detalle',
    description: 'Revisamos el itinerario y los detalles del viaje antes de la salida.',
  },
  {
    number: '03',
    title: 'Seguridad y evolución',
    description: 'Seguimos avanzando en tecnología, mantenimiento y formación profesional.',
  },
]

function BlancoRespaldiza() {
  return (
    <>
      <PageHero
        eyebrow="Quiénes somos"
        title="Una historia que "
        highlight="sigue en marcha."
        description="Desde 1967, acompañamos a nuestros viajeros con experiencia, cercanía y una forma de trabajar que evoluciona con cada generación."
        imagePosition="center 60%"
      />

      <section className="about-story section-pad">
        <div className="container about-story__grid">
          <div className="about-story__milestone">
            <span className="about-story__year">1967</span>
            <span>El inicio de nuestra trayectoria</span>
          </div>
          <div className="about-story__copy">
            <span className="eyebrow"><span /> Blanco Respaldiza</span>
            <h2>Experiencia que<br />sigue <em>en marcha.</em></h2>
            <p>
              Autocares Blanco inició su trayectoria en 1967. Hoy, bajo la marca
              Blanco Respaldiza Confort Class, ofrece una nueva manera de
              entender el alquiler de autobuses de lujo.
            </p>
            <p>
              La experiencia nos guía; la innovación, la formación, la
              tecnología y la seguridad nos ayudan a seguir avanzando y a
              responder a las necesidades de cada cliente.
            </p>
          </div>
        </div>
      </section>

      <section className="about-principles section-pad">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow"><span /> Nuestra forma de trabajar</span>
              <h2>Un buen viaje se prepara <em>antes de salir.</em></h2>
            </div>
            <p>Nos ocupamos de organizar el servicio y confirmar contigo los detalles del itinerario.</p>
          </div>
          <div className="principle-grid">
            {principles.map((principle) => (
              <article className="principle-card" key={principle.number}>
                <span>{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-promise section-pad">
        <div className="container about-promise__inner">
          <span className="eyebrow eyebrow--light"><span /> Nuestro compromiso</span>
          <h2>Flexibilidad, confort<br />y atención <em>de calidad.</em></h2>
          <Link className="text-link text-link--light" href="/contacto">
            Cuéntanos qué necesitas <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  )
}

export default BlancoRespaldiza
