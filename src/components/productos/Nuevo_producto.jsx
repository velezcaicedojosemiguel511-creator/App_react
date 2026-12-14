import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API_URL from '../../config/api_url'

const formularioInicial = { title: '', price: '', description: '', category: '', image: '' }

function Nuevo_producto() {
  const [producto, guardarProducto] = useState(formularioInicial)
  const [cargando, guardarCargando] = useState(false)
  const [mensaje, guardarMensaje] = useState('')
  const [error, guardarError] = useState('')
  const navigate = useNavigate()

  const leer_datos = (e) => guardarProducto({ ...producto, [e.target.name]: e.target.value })

  const agregarproducto = async (e) => {
    e.preventDefault()
    guardarMensaje('')
    guardarError('')
    if (!producto.title.trim() || !producto.price || !producto.description.trim() || !producto.category.trim() || !producto.image.trim()) {
      guardarError('Todos los campos son obligatorios.')
      return
    }
    if (Number(producto.price) <= 0) {
      guardarError('El precio debe ser mayor que cero.')
      return
    }

    guardarCargando(true)
    try {
      const respuesta = await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...producto, price: Number(producto.price) }),
      })
      if (!respuesta.ok) throw new Error('La API no pudo registrar el producto.')
      const datos = await respuesta.json()
      guardarMensaje(`Producto enviado correctamente. Respuesta de la API: ${JSON.stringify(datos)}`)
      guardarProducto(formularioInicial)
    } catch (err) {
      guardarError(err.message || 'Ocurrió un error al registrar el producto.')
    } finally {
      guardarCargando(false)
    }
  }

  return (
    <section>
      <div className="encabezado-seccion">
        <div><h2>Registrar producto</h2><p className="texto-secundario">Completa los datos para enviar un nuevo producto.</p></div>
        <Link to="/productos" className="btn btn-gris"><i className="fas fa-arrow-left"></i> Volver</Link>
      </div>
      {error && <div className="mensaje mensaje-error">{error}</div>}
      {mensaje && <div className="mensaje mensaje-exito"><strong><i className="fas fa-check-circle"></i> Registro realizado</strong><p>{mensaje}</p><small>La API simula el registro; no conserva el cambio permanentemente.</small></div>}
      <form className="formulario" onSubmit={agregarproducto}>
        <legend>Información del producto</legend>
        <div className="campo"><label htmlFor="title">Nombre</label><input id="title" name="title" value={producto.title} onChange={leer_datos} placeholder="Nombre del producto" required /></div>
        <div className="campo"><label htmlFor="price">Precio ($)</label><input id="price" name="price" type="number" min="0.01" step="0.01" value={producto.price} onChange={leer_datos} placeholder="0.00" required /></div>
        <div className="campo campo-textarea"><label htmlFor="description">Descripción</label><textarea id="description" name="description" value={producto.description} onChange={leer_datos} placeholder="Descripción del producto" required /></div>
        <div className="campo"><label htmlFor="category">Categoría</label><input id="category" name="category" value={producto.category} onChange={leer_datos} placeholder="Ej. electronics" required /></div>
        <div className="campo"><label htmlFor="image">URL de imagen</label><input id="image" name="image" type="url" value={producto.image} onChange={leer_datos} placeholder="https://..." required /></div>
        <div className="enviar"><button type="submit" className="btn btn-verde" disabled={cargando}>{cargando ? 'Enviando...' : 'Registrar producto'}</button></div>
      </form>
    </section>
  )
}

export default Nuevo_producto
