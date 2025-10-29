import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { CarritoContext } from "../context/CarritoContext"; // importa el contexto del carrito
import "./header.css";

export default function Header() {
  const location = useLocation();
  const { carrito } = useContext(CarritoContext); // accede al carrito

  // Calcula el total de productos en el carrito
  const cantidadTotal = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo o nombre principal */}
        <h1 className="logo">OK, But Skincare</h1>

        {/* Menú de navegación */}
        <nav>
          <ul className="nav-links">
            <li className={location.pathname === "/" ? "active" : ""}>
              <Link to="/">Inicio</Link>
            </li>
            <li className={location.pathname === "/catalogo" ? "active" : ""}>
              <Link to="/catalogo">Catálogo</Link>
            </li>
            <li className={location.pathname === "/contacto" ? "active" : ""}>
              <Link to="/contacto">Contacto</Link>
            </li>

            {/* Carrito con icono y contador */}
            <li className={location.pathname === "/carrito" ? "active" : ""}>
              <Link to="/carrito" className="link-carrito">
                <FaShoppingCart size={22} />
                {cantidadTotal > 0 && (
                  <span className="contador-carrito">{cantidadTotal}</span>
                )}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
