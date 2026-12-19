import busPhoto from '../assets/Autobus.png'

function PageHero({ eyebrow, title, highlight, description, imagePosition }) {
  return (
    <section className="subpage-hero">
      <img
        className="subpage-hero__image"
        src={busPhoto.src || busPhoto}
        alt="Autocar de Autocares Blanco Respaldiza"
        style={{ objectPosition: imagePosition || 'center 52%' }}
      />
      <div className="subpage-hero__shade" />
      <div className="container subpage-hero__content">
        <p className="eyebrow hero__eyebrow"><span /> {eyebrow}</p>
        <h1>
          {title}
          <em>{highlight}</em>
        </h1>
        <p className="subpage-hero__description">{description}</p>
      </div>
    </section>
  )
}

export default PageHero
