import React from "react";
import { useInView } from "../hooks/useInView";
import { Link } from "react-router-dom";

const Levels = () => {
  const [ref, visible] = useInView();

  const levels = [
    { title: "Preprimaria", icon: "🧩", schedule: "07:00 a 11:30 horas" },
    { title: "Primaria", icon: "✏️", schedule: "07:00 a 12:30 horas" },
    { title: "Básicos", icon: "📚", schedule: "07:00 a 13:00 horas" },
    { title: "Diversificado", icon: "🎓", schedule: "07:00 a 13:00 horas" },
  ];

  return (
    <section
      ref={ref}
      className={`levels-section fade-up ${visible ? "is-visible" : ""}`}
    >
      <div className="section-header">
        <h2>Nuestros Niveles Académicos</h2>
        <p>Modalidad presencial, con grupos reducidos y atención personalizada.</p>
      </div>

      <div className="levels-grid">
        {levels.map((level) => (
          <div key={level.title} className="level-card">
            <div className="level-icon">{level.icon}</div>
            <h3>{level.title}</h3>
            <p>{level.schedule}</p>
          </div>
        ))}
      </div>

      <div className="levels-cta-wrapper">
        <Link to="/contacto" className="btn btn-primary">
          Descubre el proceso de admisión
        </Link>
      </div>
    </section>
  );
};

export default Levels;
