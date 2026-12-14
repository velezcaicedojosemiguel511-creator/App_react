import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Header from './components/layout/Header'
import Navegacion from './components/layout/Navegacion'
import Productos from './components/productos/Productos'
import Nuevo_producto from './components/productos/Nuevo_producto'
import Editar_producto from './components/productos/Editar_producto'

function App() {
  return (
    <Router>
      <div>
        <Header />
        <div className="grid contenedor contenido-principal">
          <Navegacion />
          <main className="caja-contenido col-9">
            <Routes>
              <Route path="/" element={<Productos />} />
              <Route path="/productos" element={<Productos />} />
              <Route path="/productos/nuevo" element={<Nuevo_producto />} />
              <Route path="/productos/editar/:id" element={<Editar_producto />} />
            </Routes>
          </main>
        </div>
        <footer className="pie-pagina">Gestión de Productos · React y Fake Store API</footer>
      </div>
    </Router>
  )
}

export default App
