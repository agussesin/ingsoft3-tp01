import EstadoCarga from './EstadoCarga'
import FichaLugar from './FichaLugar'
import Ruta from './Ruta'
import './Despliegue.css'

// Lugares de la categoría abierta. El contenedor existe siempre porque las
// pestañas lo referencian con aria-controls.
// En móvil la categoría es una pantalla propia: la ruta (solo visible ahí)
// es la forma de volver al fichero, y el título recibe el foco al abrirla.
function Despliegue({ id, categoria, cargando, sinDatos, onFichero, onAbrirLugar }) {
  let contenido

  if (categoria) {
    contenido = (
      <>
        <div className="despliegue__ruta">
          <Ruta actual={categoria.nombre} onFichero={onFichero} />
        </div>

        <h3 id="titulo-lugares" className="sr-only" tabIndex={-1}>
          Lugares de {categoria.nombre}
        </h3>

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
