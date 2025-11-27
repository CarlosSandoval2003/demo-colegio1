import React from "react";
import { useInView } from "../hooks/useInView";

const About = () => {
  const [ref, visible] = useInView();

  return (
    <section
      ref={ref}
      className={`about-section fade-up ${visible ? "is-visible" : ""}`}
    >
      <div className="about-grid">
        <div className="about-text-block">
          <h2>Sobre Nosotros</h2>
          <p>
            Colegio Mixto Horizonte Dorado es una institución educativa privada
            y mixta, ubicada en la ciudad ficticia de Nueva Aurora, en el
            país de Terranova Central. Nació en 2020 como un proyecto familiar
            que soñaba con un colegio cercano, moderno y lleno de color.
          </p>
          <p>
            Combinamos metodologías internacionales con la calidez de un colegio
            de barrio. Creemos en el estudio con alegría, la disciplina con
            respeto y la tecnología al servicio del aprendizaje, nunca al
            revés.
          </p>
        </div>

        <div className="about-image about-image-large">
          <div className="about-image-inner about-image-1" />
        </div>

        <div className="about-image about-image-small">
          <div className="about-image-inner about-image-2" />
        </div>

        <div className="about-text-block">
          <h3>Misión</h3>
          <p>
            Formar niños y jóvenes curiosos, creativos y responsables, capaces
            de aprender de manera autónoma y de impactar positivamente en su
            entorno, siempre desde el respeto y la empatía.
          </p>

          <h3>Visión</h3>
          <p>
            Ser un colegio referente en Nueva Aurora por su calidad académica,
            su ambiente sano y su fuerte formación en valores, preparando
            estudiantes listos para un mundo cambiante sin perder su esencia
            humana.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
