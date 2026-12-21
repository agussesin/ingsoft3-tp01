import EstadoCarga from './EstadoCarga'
import FichaLugar from './FichaLugar'
import './Despliegue.css'

// Lugares de la categoría abierta. El contenedor existe siempre porque las
// pestañas lo referencian con aria-controls.
function Despliegue({ id, categoria, cargando, sinDatos, onAbrirLugar }) {
  let contenido

  if (categoria) {
    contenido = (
      <>
        <h3 className="sr-only">Lugares de {categoria.nombre}</h3>

        <ul className="despliegue__lista">
          {categoria.lugares.map((lugar, posicion) => (
            <FichaLugar
              key={lugar.clave}
              lugar={lugar}
              categoria={categoria}
              posicion={posicion}
              cargando={cargando}
              sinDatos={sinDatos}
              onAbrir={onAbrirLugar}
            />
          ))}
        </ul>
      </>
    )
  } else if (cargando) {
    contenido = <EstadoCarga />
  } else {
    contenido = (
      <p className="despliegue__pista mono">
        <span>Elegí una categoría del fichero para ver sus lugares</span>
        <span className="despliegue__atajo">Esc vuelve un nivel</span>
      </p>
    )
  }

  return (
    <div id={id} className="despliegue">
      {contenido}
    </div>
  )
}

export default Despliegue
