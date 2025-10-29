import React, { useState, useEffect, useContext } from "react";
import { CarritoContext } from "../context/CarritoContext";
import "../App.css";
import "./catalogo.css";
import Popup from "../components/Popup";

export default function Catalogo() {
  const { agregarAlCarrito } = useContext(CarritoContext);
  const [productos, setProductos] = useState([]);
  const [todosLosProductos, setTodosLosProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Estado para el popup
  const [popupVisible, setPopupVisible] = useState(false);
  const [popupMensaje, setPopupMensaje] = useState("");

  useEffect(() => {
    fetch("http://localhost:8081/api/producto-categoria")
      .then((response) => {
        if (!response.ok) throw new Error("Error al obtener productos");
        return response.json();
      })
      .then((data) => {
        const productosValidos = data.filter((item) => item.producto && item.categoria);
        setTodosLosProductos(productosValidos);
        setProductos(productosValidos);

        const categoriasUnicas = [...new Set(productosValidos.map((p) => p.categoria.nombre))];
        setCategorias(categoriasUnicas);
        setCargando(false);
      })
      .catch((error) => {
        console.error("Error:", error);
        setError(error.message);
        setCargando(false);
      });
  }, []);

  // Filtro por categoria (menu lateral)
  const filtrarPorCategoria = (categoria) => {
    if (categoria === "Todos" || categoria === categoriaSeleccionada) {
      setProductos(todosLosProductos);
      setCategoriaSeleccionada(null);
    } else {
      const filtrados = todosLosProductos.filter((p) => p.categoria.nombre === categoria);
      setProductos(filtrados);
      setCategoriaSeleccionada(categoria);
    }
  };

  // Manejar agregar + popup
  const manejarAgregarCarrito = (producto) => {
    agregarAlCarrito(producto);
    setPopupMensaje(`"${producto.nombre}" se añadió al carrito`);
    setPopupVisible(true);
  };

  if (cargando) return <p>Cargando productos...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="pagina-catalogo">
      <div className="encabezado">
        <h1>Descubre lo mejor del skincare, a tu alcance.</h1>
      </div>

      <div className="catalogo-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <h2>Categorías</h2>
          <ul>
            <li
              onClick={() => filtrarPorCategoria("Todos")}
              className={categoriaSeleccionada === null ? "activo" : ""}
            >
              Ver todo
            </li>
            {categorias.map((cat) => (
              <li
                key={cat}
                onClick={() => filtrarPorCategoria(cat)}
                className={cat === categoriaSeleccionada ? "activo" : ""}
              >
                {cat}
              </li>
            ))}
          </ul>
        </aside>

        {/* Contenido principal */}
        <div className="contenido">
          <div className="lista-productos">
            {productos.length === 0 ? (
              <p>No hay productos en esta categoría.</p>
            ) : (
              productos.map((p) => (
                <div
                  key={`${p.producto.idProducto}-${p.categoria.idCategoria}`}
                  className="producto"
                >
                  <img
                    src={`/images/${p.producto.idProducto}.jpg`}
                    alt={p.producto.nombre}
                    className="imagen-producto"
                    onError={(e) => {
                      if (!e.target.src.includes("default.jpg")) {
                        e.target.src = "/images/default.jpg";
                      }
                    }}
                  />
                  <h3>{p.producto.nombre}</h3>
                  <p>{p.producto.descripcion}</p>
                  <p className="precio">
                    ${Number(p.producto.precioVenta).toLocaleString("es-CO")}
                  </p>

                  {/* Aquí se llama a manejarAgregarCarrito para que salga el popup*/}
                  <button
                    className="btn-agregar"
                    onClick={() => manejarAgregarCarrito(p.producto)}
                  >
                    Agregar al carrito
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Popup visible al agregar */}
      <Popup
        mensaje={popupMensaje}
        visible={popupVisible}
        onClose={() => setPopupVisible(false)}
      />
    </div>
  );
}
