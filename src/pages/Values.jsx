import React from "react";
import { useInView } from "../hooks/useInView";
import { Link } from "react-router-dom";

const Values = () => {
  const [ref, visible] = useInView();

  const left = ["Respeto", "Fraternidad", "Puntualidad", "Honestidad", "Fe"];
  const right = [
    "Excelencia",
    "Responsabilidad",
    "Humildad",
    "Perseverancia",
    "Generosidad",
  ];

  return (
    <section
      ref={ref}
      className={`values-section fade-up ${visible ? "is-visible" : ""}`}
    >
      <div className="section-header">
        <h2>Valores</h2>
        <p>
          Estos valores orientan nuestro trabajo diario y el acompañamiento a
          cada estudiante y familia.
        </p>
      </div>

      <div className="values-columns">
        <div className="values-column">
          {left.map((value) => (
            <span key={value} className="value-item">
              {value}
            </span>
          ))}
        </div>

        <div className="values-divider" />

        <div className="values-column">
          {right.map((value) => (
            <span key={value} className="value-item">
              {value}
            </span>
          ))}
        </div>
      </div>

      <div className="values-cta-wrapper">
        <Link to="/contacto" className="btn btn-primary">
          Contáctanos para más información
        </Link>
      </div>
    </section>
  );
};

export default Values;
