import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="not-found section-pad">
      <div className="container">
        <span className="eyebrow"><span /> 404</span>
        <h1>Esta ruta no está disponible.</h1>
        <Link className="button button--dark" href="/">Volver al inicio</Link>
      </div>
    </section>
  )
}
