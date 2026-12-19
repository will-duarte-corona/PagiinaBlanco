"use client";

import PageHero from "./PageHero";

const contactEmail = "presupuestos@blancorespaldiza.com";

function Contacto() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = `Consulta web de ${formData.get("name")}`;
    const body = [
      `Nombre: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      "",
      "Mensaje:",
      formData.get("message"),
    ].join("\n");
    const query = new URLSearchParams({ subject, body });

    window.location.href = `mailto:${contactEmail}?${query.toString()}`;
  };

  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Hablemos de tu "
        highlight="próximo viaje."
        description="Cuéntanos qué necesitas. Te ayudaremos a encontrar la mejor opción para tu trayecto."
        imagePosition="center 48%"
      />

      <section className="contact-page section-pad" id="datos-contacto">
        <div className="container contact-page__grid">
          <div className="contact-form">
            <span className="eyebrow">
              <span /> Escríbenos
            </span>
            <h2>
              ¿En qué podemos <em>ayudarte?</em>
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="contact-name">Nombre</label>
                <input
                  autoComplete="name"
                  id="contact-name"
                  maxLength="100"
                  name="name"
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">Correo electrónico</label>
                <input
                  autoComplete="email"
                  id="contact-email"
                  maxLength="254"
                  name="email"
                  required
                  type="email"
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-message">Mensaje</label>
                <textarea
                  id="contact-message"
                  maxLength="2000"
                  name="message"
                  required
                  rows="5"
                />
              </div>
              <button className="button button--dark" type="submit">
                Enviar
              </button>
            </form>
          </div>

          <aside className="contact-details" aria-label="Datos de contacto">
            <div className="contact-details__intro">
              <span className="eyebrow eyebrow--light">
                <span /> Estamos en Bilbao
              </span>
              <h2>
                Conectemos
                <br />
                <em>en directo.</em>
              </h2>
              <p>
                También puedes contactar con nosotros por teléfono o correo.
              </p>
            </div>

            <div className="contact-details__block">
              <h3>Teléfono</h3>
              <a href="tel:+34944102922">94 410 29 22</a>
              <a href="tel:+34607975616">607 97 56 16</a>
            </div>
            <div className="contact-details__block">
              <h3>Correo electrónico</h3>
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </div>
            <div className="contact-details__block">
              <h3>Oficina</h3>
              <address>
                Galería Comercial, Zabalburu Plaza, s/n
                <br />
                48002 Bilbao, Vizcaya
              </address>
              <a
                className="contact-details__map"
                href="https://maps.google.com/?q=Galer%C3%ADa+Comercial+Zabalburu+Plaza+Bilbao"
                rel="noreferrer"
                target="_blank"
              >
                Cómo llegar <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="contact-details__block">
              <h3>Talleres</h3>
              <address>
                Barrio de Barrondo, 3<br />
                Polígono Industrial Ugarte
                <br />
                48480 Zaratamo, Bizkaia
              </address>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export default Contacto;
