import { NavLink } from 'react-router-dom'

function Navegacion() {
  return (
    <aside className="sidebar col-3">
      <h2>Administración</h2>
      <nav className="navegacion">
        <NavLink to="/productos" className="productos"><i className="fas fa-box"></i> Productos</NavLink>
        <NavLink to="/productos/nuevo" className="nuevo"><i className="fas fa-plus-circle"></i> Nuevo producto</NavLink>
      </nav>
      <div className="api-info">
        <strong>API utilizada</strong>
        <span>Fake Store API</span>
        <small>fakestoreapi.com</small>
      </div>
    </aside>
  )
}

export default Navegacion
