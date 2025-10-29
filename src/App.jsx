import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// se importan componentes comunes
import Header from "./components/header";
// se importan las paginas
import Home from "./pages/home";
import Catalogo from "./pages/Catalogo";
import Contacto from "./pages/contacto";
import Carrito from "./pages/Carrito";
// se importan los estilos
import "./App.css";

function App() {
  return (
    <Router>
        {/*para que Header se muestre siempre*/}
        <Header/>
        <Routes>
          {/*para definir las rutas o paginas de navegacion*/}
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="*" element={<h2>Página no encontrada</h2>} />
        </Routes>
      </Router>
  );
}

export default App;
