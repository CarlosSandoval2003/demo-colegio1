import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    "nav-link" + (isActive ? " nav-link-active" : "");

  return (
    <header className="navbar">
      <div className="navbar-inner">

        {/* LOGO CLICKEABLE PERO SIN PARECER LINK */}
        <NavLink to="/" className="navbar-logo-clean">
          <span className="navbar-logo-text">Colegio Mixto Horizonte Dorado</span>
        </NavLink>

        <nav className="navbar-links">
          <NavLink to="/" end className={linkClass}>
            Inicio
          </NavLink>
          <NavLink to="/niveles" className={linkClass}>
            Niveles
          </NavLink>
          <NavLink to="/sobre-nosotros" className={linkClass}>
            Sobre Nosotros
          </NavLink>
          <NavLink to="/metodologia" className={linkClass}>
            Metodología
          </NavLink>
          <NavLink to="/valores" className={linkClass}>
            Valores
          </NavLink>
          <NavLink to="/contacto" className={linkClass}>
            Contáctenos
          </NavLink>
        </nav>

        <NavLink to="/contacto" className="navbar-cta">
          Contáctenos
        </NavLink>

      </div>
    </header>
  );
};

export default Navbar;
