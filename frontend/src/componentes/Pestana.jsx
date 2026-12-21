import { dosDigitos } from '../reservas'
import './Pestana.css'

// Pestaña de un separador de categoría: abre o cierra el despliegue de sus lugares.
function Pestana({ categoria, posicion, activa, controla, onAlternar }) {
  return (
    <button
      type="button"
      className={`pestana${activa ? ' pestana--activa' : ''}`}
      aria-expanded={activa}
      aria-controls={controla}
      data-categoria={categoria.id}
      onClick={() => onAlternar(categoria.id)}
    >
      <span className="pestana__numero mono" aria-hidden="true">
        {dosDigitos(posicion + 1)}
      </span>
      <span className="pestana__nombre">{categoria.nombre}</span>
    </button>
  )
}

export default Pestana
