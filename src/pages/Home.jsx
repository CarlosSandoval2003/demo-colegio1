import React from "react";
import { Link } from "react-router-dom";
import { useInView } from "../hooks/useInView";

const Home = () => {
  const [ref, visible] = useInView();

  return (
    <section
      ref={ref}
      className={`hero-section fade-up ${visible ? "is-visible" : ""}`}
    >
      <div className="hero-bg" />
      <div className="hero-blobs hero-blob-left" />
      <div className="hero-blobs hero-blob-right" />

      <div className="hero-content">
        <h1 className="hero-title">
          Bienvenidos a
          <br />
          <span>Colegio Mixto Horizonte Dorado</span>
        </h1>
        <p className="hero-subtitle">
          Un colegio cercano, alegre y exigente, donde cada estudiante es
          acompañado de forma personalizada para descubrir sus talentos y
          construir su propio camino.
        </p>

        <div className="hero-actions">
          <Link to="/niveles" className="btn btn-primary">
            Nuestros niveles académicos
          </Link>
          <Link to="/contacto" className="btn btn-outline">
            Agendar visita guiada
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Home;
