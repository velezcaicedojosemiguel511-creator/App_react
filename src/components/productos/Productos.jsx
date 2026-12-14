import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API_URL from '../../config/api_url'
import Producto from './Producto'

function Productos() {
  const [productos, guardarProductos] = useState([])
  const [cargando, guardarCargando] = useState(true)
  const [error, guardarError] = useState('')

  const consultar_api = async () => {
    guardarCargando(true)
    guardarError('')
    try {
      const respuesta = await fetch(`${API_URL}/products`)
      if (!respuesta.ok) throw new Error('No fue posible consultar los productos.')
      const datos = await respuesta.json()
      guardarProductos(datos)
    } catch (err) {
      guardarError(err.message || 'Ocurrió un error al conectar con la API.')
    } finally {
      guardarCargando(false)
    }
  }

  useEffect(() => {
    consultar_api()
  }, [])

  return (
    <section>
      <div className="encabezado-seccion">
        <div>
          <h2>Listado de productos</h2>
          <p className="texto-secundario">Consulta y administra los productos disponibles en la API.</p>
        </div>
        <Link to="/productos/nuevo" className="btn btn-verde"><i className="fas fa-plus-circle"></i> Nuevo producto</Link>
      </div>

      {cargando && <div className="mensaje mensaje-info"><i className="fas fa-spinner fa-spin"></i> Cargando productos...</div>}
      {error && <div className="mensaje mensaje-error">{error} <button className="btn-pequeno" onClick={consultar_api}>Reintentar</button></div>}

      {!cargando && !error && (
        <>
          <div className="resumen-listado"><span><strong>{productos.length}</strong> productos encontrados</span><button className="btn-recargar" onClick={consultar_api}><i className="fas fa-rotate"></i> Actualizar listado</button></div>
          <ul className="listado-productos">
            {productos.map((producto) => <Producto key={producto.id} producto={producto} />)}
          </ul>
        </>
      )}
    </section>
  )
}

export default Productos
