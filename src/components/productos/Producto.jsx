import { Link } from 'react-router-dom'

function Producto({ producto }) {
  const { id, title, price, category, image } = producto

  return (
    <li className="producto">
      <div className="imagen-producto">
        <img src={image} alt={title} loading="lazy" />
      </div>
      <div className="info-producto">
        <span className="categoria">{category}</span>
        <p className="nombre">{title}</p>
        <p className="precio">${Number(price).toFixed(2)}</p>
        <span className="id-producto">Código: {id}</span>
      </div>
      <div className="acciones">
        <Link to={`/productos/editar/${id}`} className="btn btn-azul"><i className="fas fa-pen-alt"></i> Editar producto</Link>
      </div>
    </li>
  )
}

export default Producto
