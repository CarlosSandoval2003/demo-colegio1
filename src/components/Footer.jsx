import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-wave" />
      <div className="footer-inner">
        <div className="footer-social">
          <a href="#" aria-label="Facebook">
            <span className="icon-circle">f</span>
          </a>
          <a href="#" aria-label="Instagram">
            <span className="icon-circle">ig</span>
          </a>
          <a href="#" aria-label="TikTok">
            <span className="icon-circle">tt</span>
          </a>
        </div>

        <div className="footer-contact">
          <p>
            Dirección: Avenida del Sol Poniente 17-45, Barrio Jardines del
            Horizonte, Nueva Aurora, Terranova Central.
          </p>
          <p>
            Teléfono: +999 1200-4500 · WhatsApp: +999 7700-1234 ·
            info@colegiohorizontedorado.edu.demo
          </p>
        </div>

        <div className="footer-bottom">
          <span>
            Derechos Reservados © 2024 Colegio Mixto Horizonte Dorado (Demo)
          </span>
          <span>
            Demo desarrollada por <strong>Tu Agencia Web</strong>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
