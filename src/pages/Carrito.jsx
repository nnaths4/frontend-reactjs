import React, { useContext } from "react";
import { CarritoContext } from "../context/CarritoContext";
import "./carrito.css";

export default function Carrito() {
  const {
    carrito,
    eliminarDelCarrito,
    disminuirCantidad,
    aumentarCantidad,
    vaciarCarrito,
  } = useContext(CarritoContext);

  const total = carrito.reduce(
    (sum, item) => sum + item.precioVenta * item.cantidad,
    0
  );

  return (
    <div className="pagina-carrito">
      {/* Encabezado */}
      <div className="encabezado">
        <h1>Tu carrito</h1>
      </div>

      {/* Contenedor principal: columnas */}
      <div className="carrito-contenedor">
        {/* Columna izquierda */}
        {carrito.length === 0 ? (
          <h2>Tu carrito está vacío.</h2>
        ) : (
          <>
            <div className="lista-carrito">
              {carrito.map((item) => (
                <div key={item.idProducto} className="item-carrito">
                  <img
                    src={`/images/${item.idProducto}.jpg`}
                    alt={item.nombre}
                  />
                  <div className="info-item">
                    <h3>{item.nombre}</h3>
                    <p>${Number(item.precioVenta).toLocaleString("es-CO")}</p>

                    <div className="cantidad">
                      <button onClick={() => disminuirCantidad(item.idProducto)}>
                        -
                      </button>
                      <span>{item.cantidad}</span>
                      <button onClick={() => aumentarCantidad(item.idProducto)}>
                        +
                      </button>
                    </div>

                    <button
                      className="btn-eliminar"
                      onClick={() => eliminarDelCarrito(item.idProducto)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Columna derecha: resumen */}
            <div className="resumen">
              <h2>Resumen de compra</h2>
              <p>Total de productos: {carrito.length}</p>
              <h3>Total: ${Number(total).toLocaleString("es-CO")}</h3>
              <button className="btn-vaciar" onClick={vaciarCarrito}>
                Vaciar carrito
              </button>
              <button className="btn-pagar">Proceder al pago</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
