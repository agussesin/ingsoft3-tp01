import './Ruta.css'

// Breadcrumb del panel. "← Fichero" siempre es la primera forma de volver.
function Ruta({ categoria, actual, onFichero, onCategoria }) {
  return (
    <nav className="ruta" aria-label="Ruta">
      <button type="button" className="enlace" onClick={onFichero}>
        ← Fichero
      </button>

      {categoria && (
        <>
          <span className="ruta__separador" aria-hidden="true">/</span>
          <button type="button" className="enlace" onClick={onCategoria}>
            {categoria.nombre}
          </button>
        </>
      )}

      <span className="ruta__separador" aria-hidden="true">/</span>
      <span className="ruta__actual" aria-current="page">{actual}</span>
    </nav>
  )
}

export default Ruta
