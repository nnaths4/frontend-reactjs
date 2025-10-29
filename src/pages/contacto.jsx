import React from "react";
import "./contacto.css";

const Contacto = () => {
 return (
    <div className="pagina-contacto">
      <div style={{ height: "var(--navbar-height)" }}></div>

      <header className="contacto-hero">
        <div className="contacto-encabezado">
          <h1>Contáctanos</h1>
          <p>¿Tienes dudas o sugerencias? ¡Escríbenos!</p>
        </div>
      </header>

      <section className="seccion-contacto">
        {/* Columna izquierda: formulario */}
        <div className="contacto-formulario">
          <h2>Déjanos tu mensaje</h2>
          <form>
            <input type="text" placeholder="Nombre" />
            <input type="email" placeholder="Correo electrónico" />
            <textarea placeholder="Escribe tu mensaje aquí" />
            <button type="submit">Enviar</button>
          </form>
        </div>

        {/* Columna derecha: redes + logo + info */}
        <div className="contacto-derecha">
          <div className="social">
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i> Instagram
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook"></i> Facebook
            </a>
            <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-whatsapp"></i> WhatsApp
            </a>
          </div>

          {/* Imagen del logo */}
          <div className="logo-contacto">
            <img src="/images/logo.png" alt="Logo OK, BUT SKINCARE" />
          </div>

          <div className="info">
            <p>📍 Estamos en Cali, Colombia.</p>
            <p>⏰ Atención de lunes a viernes, de 8:00 a.m. a 7:00 p.m.</p>
            <p>📧 Escríbenos a: contacto@okbutskincare.com</p>
          </div>
        </div>
      </section>
    </div>
  );
};


export default Contacto;