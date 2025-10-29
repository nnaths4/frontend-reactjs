import React, { createContext, useState, useEffect } from "react";

export const CarritoContext = createContext();

export const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);

  // Recuperar carrito desde localStorage al cargar
  useEffect(() => {
    const carritoGuardado = localStorage.getItem("carrito");
    if (carritoGuardado) {
      setCarrito(JSON.parse(carritoGuardado));
    }
  }, []);

  // Guardar cambios en localStorage
  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  // Agregar al carrito
  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => {
      const existente = prev.find((p) => p.idProducto === producto.idProducto);
      if (existente) {
        return prev.map((p) =>
          p.idProducto === producto.idProducto
            ? { ...p, cantidad: p.cantidad + 1 }
            : p
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

// Aumentar cantidad
  const aumentarCantidad = (idProducto) => {
    setCarrito((prev) =>
      prev
        .map((p) =>
          p.idProducto === idProducto
            ? { ...p, cantidad: Math.max(p.cantidad + 1, 1) }
            : p
        )
        .filter((p) => p.cantidad > 0)
    );
  };

  // Disminuir cantidad
  const disminuirCantidad = (idProducto) => {
    setCarrito((prev) =>
      prev
        .map((p) =>
          p.idProducto === idProducto
            ? { ...p, cantidad: Math.max(p.cantidad - 1, 1) }
            : p
        )
        .filter((p) => p.cantidad > 0)
    );
  };

  // Eliminar del carrito
  const eliminarDelCarrito = (idProducto) => {
    setCarrito((prev) => prev.filter((item) => item.idProducto !== idProducto));
  };

  // Vaciar carrito
  const vaciarCarrito = () => setCarrito([]);

  return (
    <CarritoContext.Provider
      value={{
        carrito,
        agregarAlCarrito,
        aumentarCantidad,
        disminuirCantidad,
        eliminarDelCarrito,
        vaciarCarrito,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
};