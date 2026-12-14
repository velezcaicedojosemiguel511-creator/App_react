# Gestión de Productos - React y Fake Store API

Aplicación de práctica desarrollada con React, Vite y React Router. Consume Fake Store API usando exclusivamente `fetch` y `async/await`.

## Requisitos
- Node.js (versión LTS recomendada)
- npm

## Instalación y ejecución
```bash
cd gestion_productos_react
npm install
npm run dev
```
Abre en el navegador la dirección local que indique Vite (normalmente http://localhost:5173).

## Comandos adicionales
```bash
npm run build
npm run preview
```

## Estructura
- `src/App.jsx`: rutas y estructura general.
- `src/config/api_url.js`: URL base de Fake Store API.
- `src/components/layout/`: encabezado y navegación lateral.
- `src/components/productos/Productos.jsx`: consulta GET y listado.
- `src/components/productos/Nuevo_producto.jsx`: formulario y petición POST.
- `src/components/productos/Editar_producto.jsx`: consulta individual y petición PUT.
- `src/components/productos/Producto.jsx`: tarjeta de producto.
- `src/css/app.css`: estilos de la aplicación.

## Nota sobre Fake Store API
Las operaciones POST y PUT devuelven una respuesta simulada. Los cambios no se guardan permanentemente en el servidor.
