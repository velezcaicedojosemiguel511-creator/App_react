import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import API_URL from '../../config/api_url'

function Editar_producto() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [producto, guardarProducto] = useState({ title: '', price: '' })
  const [cargando, guardarCargando] = useState(true)
  const [guardando, guardarGuardando] = useState(false)
  const [error, guardarError] = useState('')
  const [mensaje, guardarMensaje] = useState('')

  useEffect(() => {
    const consultar_producto = async () => {
      try {
        const respuesta = await fetch(`${API_URL}/products/${id}`)
        if (!respuesta.ok) throw new Error('No se pudo obtener el producto seleccionado.')
        const datos = await respuesta.json()
        guardarProducto({ title: datos.title || '', price: datos.price ?? '' })
      } catch (err) {
        guardarError(err.message || 'Error al consultar el producto.')
      } finally {
        guardarCargando(false)
      }
    }
    consultar_producto()
  }, [id])

  const leer_datos = (e) => guardarProducto({ ...producto, [e.target.name]: e.target.value })

  const actualizar_producto = async (e) => {
    e.preventDefault()
    guardarError('')
    guardarMensaje('')
    if (!producto.title.trim() || producto.price === '' || Number(producto.price) <= 0) {
      guardarError('Ingresa un nombre y un precio válido mayor que cero.')
      return
    }
    guardarGuardando(true)
    try {
      const respuesta = await fetch(`${API_URL}/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: producto.title, price: Number(producto.price) }),
      })
      if (!respuesta.ok) throw new Error('No fue posible actualizar el producto.')
      const datos = await respuesta.json()
      guardarMensaje(`Actualización enviada correctamente. Respuesta de la API: ${JSON.stringify(datos)}`)
    } catch (err) {
      guardarError(err.message || 'Ocurrió un error al actualizar el producto.')
    } finally {
      guardarGuardando(false)
    }
  }

  if (cargando) return <div className="mensaje mensaje-info"><i className="fas fa-spinner fa-spin"></i> Cargando información del producto...</div>

  return (
    <section>
      <div className="encabezado-seccion"><div><h2>Actualizar producto</h2><p className="texto-secundario">Modifica el nombre y el precio del producto seleccionado.</p></div><Link to="/productos" className="btn btn-gris"><i className="fas fa-arrow-left"></i> Volver</Link></div>
      {error && <div className="mensaje mensaje-error">{error}</div>}
      {mensaje && <div className="mensaje mensaje-exito"><strong><i className="fas fa-check-circle"></i> Actualización realizada</strong><p>{mensaje}</p><small>Fake Store API simula el PUT; el cambio no se guarda permanentemente.</small></div>}
      {!error && <form className="formulario" onSubmit={actualizar_producto}>
        <legend>Editar producto #{id}</legend>
        <div className="campo"><label htmlFor="title">Nombre</label><input id="title" name="title" value={producto.title} onChange={leer_datos} required /></div>
        <div className="campo"><label htmlFor="price">Precio ($)</label><input id="price" name="price" type="number" min="0.01" step="0.01" value={producto.price} onChange={leer_datos} required /></div>
        <div className="enviar"><button type="submit" className="btn btn-azul" disabled={guardando}>{guardando ? 'Actualizando...' : 'Guardar cambios'}</button></div>
      </form>}
    </section>
  )
}

export default Editar_producto
