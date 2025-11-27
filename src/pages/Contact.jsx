import React from "react";
import { useInView } from "../hooks/useInView";

const Contact = () => {
  const [ref, visible] = useInView();

  return (
    <section
      ref={ref}
      className={`contact-section fade-up ${visible ? "is-visible" : ""}`}
    >
      <div className="section-header">
        <h2>Contáctenos</h2>
        <p>
          Agenda una cita, solicita información de colegiaturas o resuelve tus
          dudas. Será un gusto atenderte en Horizonte Dorado.
        </p>
      </div>

      <div className="contact-grid">
        {/* Columna teléfonos */}
        <div className="contact-card">
          <h3>Teléfonos</h3>
          <p>
            <strong>Llamadas directas:</strong> +999 1200-4500
            <br />
            <strong>Coordinación académica:</strong> +999 1200-4501
          </p>
          <p>
            <strong>WhatsApp:</strong>{" "}
            <a
              href="https://wa.me/99977001234"
              target="_blank"
              rel="noreferrer"
            >
              +999 7700-1234
            </a>
          </p>
          <p>
            <strong>Correo general:</strong>{" "}
            <a href="mailto:info@colegiohorizontedorado.edu.demo">
              info@colegiohorizontedorado.edu.demo
            </a>
          </p>
          <p>
            <strong>Admisiones:</strong>{" "}
            <a href="mailto:admisiones@colegiohorizontedorado.edu.demo">
              admisiones@colegiohorizontedorado.edu.demo
            </a>
          </p>

          <div className="contact-buttons">
            <a
              href="https://wa.me/99977001234"
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
            >
              Escribir por WhatsApp
            </a>
            <a href="tel:+99912004500" className="btn btn-outline">
              Llamar ahora
            </a>
          </div>
        </div>

        {/* Columna ubicación */}
        <div className="contact-card">
          <h3>Ubicación</h3>
          <p>
            Avenida del Sol Poniente 17-45,
            <br />
            Barrio Jardines del Horizonte,
            <br />
            Nueva Aurora, Terranova Central.
          </p>
          <p>
            Nos encontramos a una cuadra del Parque de las Luciérnagas, frente
            al centro recreativo municipal.
          </p>

          <div className="map-wrapper">
            <iframe
              title="Mapa Colegio Mixto Horizonte Dorado"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15507.0!2d-90.52!3d14.62!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sNueva%20Aurora%20-%20Terranova%20Central!5e0!3m2!1ses-419!2sxx!4v1700000000000"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Columna formulario */}
        <div className="contact-card">
          <h3>Formulario rápido</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert(
                "Esta es una demo. Aquí podrías conectar el formulario con tu backend o un servicio de correo real."
              );
            }}
          >
            <div className="form-group">
              <label>Nombre del responsable</label>
              <input type="text" placeholder="Nombre completo" required />
            </div>
            <div className="form-group">
              <label>Teléfono</label>
              <input type="tel" placeholder="+999 ..." required />
            </div>
            <div className="form-group">
              <label>Grado de interés</label>
              <select required>
                <option value="">Selecciona una opción</option>
                <option>Prejardín</option>
                <option>Primaria</option>
                <option>Básicos</option>
                <option>Bachillerato</option>
              </select>
            </div>
            <div className="form-group">
              <label>Mensaje</label>
              <textarea
                rows="4"
                placeholder="Cuéntanos cómo podemos ayudarte"
              />
            </div>
            <button type="submit" className="btn btn-primary full-width">
              Enviar solicitud
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
