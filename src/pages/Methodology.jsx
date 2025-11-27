import React from "react";
import { useInView } from "../hooks/useInView";

const Methodology = () => {
  const [ref, visible] = useInView();

  const items = [
    "Trabajo por proyectos",
    "Aprendizaje cooperativo",
    "Uso responsable de la tecnología",
    "Ferias científicas y exposiciones",
    "Evaluación formativa y continua",
    "Desarrollo de liderazgo",
    "Inteligencias múltiples",
    "Arte, música y deporte",
    "Educación emocional",
  ];

  return (
    <section
      ref={ref}
      className={`method-section fade-up ${visible ? "is-visible" : ""}`}
    >
      <div className="method-grid">
        <div className="method-image">
          <div className="method-image-inner" />
        </div>

        <div className="method-text">
          <h2>Metodología</h2>
          <p>
            Nuestra metodología se basa en el enfoque socio-constructivista: el
            alumno construye conocimiento a partir de la experiencia, el
            diálogo y la reflexión. El docente guía, acompaña y reta.
          </p>
          <p>
            Integramos recursos digitales, actividades lúdicas y proyectos
            interdisciplinares, cuidando siempre el desarrollo emocional y la
            convivencia sana entre compañeros.
          </p>

          <ul className="method-list">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Methodology;
