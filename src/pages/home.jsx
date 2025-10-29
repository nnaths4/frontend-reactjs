import React from 'react';
import './home.css';
const exfolianteImg = "/images/inkey-bha.jpg";
const hidratanteImg = "/images/moisturizing.jpg";
const fondoEncabezado = "/images/textura4.jpg";

import { Link } from 'react-router-dom';

const Home = () => {
  return (
  <div className="home-container">
    <header
      className="home-hero"
      style={{ backgroundImage: `url(${fondoEncabezado})` }}
    >
      <div className="home-header">
        <h1>¡Hola de nuevo!</h1>
        <p>Descubre nuestros productos favoritos a tu alcance.</p>
        <a href="/catalogo" className="home-cta-button">IR AL CATÁLOGO</a>
      </div>
    </header>

    <section className="featured-products-vertical">
      <div className="product-inline">
        <img src={exfolianteImg} alt="Exfoliante" />
        <div className="info">
          <h3>Nuestro exfoliante favorito</h3>
          <p>El ideal para una piel grasa, con tendencia a granitos.</p>
          <div className="buttons">
            <button className="ver-mas">Ver más</button>
            <button className="carrito">Añadir al carrito</button>
          </div>
        </div>
      </div>

      <div className="product-inline">
        <img src={hidratanteImg} alt="Hidratante" />
        <div className="info">
          <h3>El hidratante más popular</h3>
          <p>Ideal para todo tipo de piel, sin acabado grasoso.</p>
          <div className="buttons">
            <button className="ver-mas">Ver más</button>
            <button className="carrito">Añadir al carrito</button>
          </div>
        </div>
      </div>
    </section>
  </div>
);
}

export default Home;
