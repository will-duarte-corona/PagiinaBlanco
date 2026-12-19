import PageHero from './PageHero'
import Link from 'next/link'

const capacities = [14, 22, 31, 55, 61]

const equipment = [
  'Asientos de cuero',
  'Conexión Wi-Fi',
  'Calefacción y aire acondicionado',
  'DVD, películas, música y radio',
  'Entrada USB',
  'Sistemas de seguridad avanzados',
]

function Flota() {
  return (
    <>
      <PageHero
        eyebrow="Nuestra flota"
        title="El vehículo adecuado "
        highlight="para cada viaje."
        description="Autobuses y minibuses de lujo, con distintas capacidades y equipamiento para adaptarse a cada trayecto."
      />

      <section className="fleet-intro section-pad">
        <div className="container fleet-intro__grid">
          <div>
            <span className="eyebrow"><span /> Viaja a tu manera</span>
            <h2>Espacio para viajar<br />juntos <em>y cómodos.</em></h2>
          </div>
          <div className="fleet-intro__copy">
            <p>
              Nuestra flota reúne autobuses y minibuses de primeras marcas,
              equipados para ofrecer comodidad y bienestar durante todo el
              recorrido. Elige la capacidad que mejor encaje con tu servicio.
            </p>
            <Link className="text-link fleet-intro__link" href="/contacto">
              Te ayudamos a elegir <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="fleet-capacities section-pad">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow"><span /> Diferentes capacidades</span>
              <h2>Tu grupo, <em>en buenas manos.</em></h2>
            </div>
            <p>Opciones para grupos pequeños y grandes, según la disponibilidad de la flota.</p>
          </div>
          <ul className="capacity-list" aria-label="Capacidades de la flota">
            {capacities.map((capacity) => (
              <li className="capacity-card" key={capacity}>
                <span className="capacity-card__number">{capacity}</span>
                <span className="capacity-card__label">plazas</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="fleet-equipment section-pad">
        <div className="container fleet-equipment__grid">
          <div>
            <span className="eyebrow eyebrow--light"><span /> Confort y seguridad</span>
            <h2>Todo listo para<br />disfrutar <em>del camino.</em></h2>
            <p>
              Renovamos y mantenemos nuestra flota con atención al confort,
              la seguridad y un uso responsable de los recursos.
            </p>
          </div>
          <ul className="equipment-list">
            {equipment.map((item, index) => (
              <li key={item}>
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-cta section-pad">
        <div className="container page-cta__inner">
          <div>
            <span className="eyebrow"><span /> ¿Tienes una ruta en mente?</span>
            <h2>Busquemos juntos<br /><em>la mejor opción.</em></h2>
          </div>
          <Link className="button button--contact" href="/contacto">
            Solicita información <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  )
}

export default Flota
