import FichaLugar from './FichaLugar'
import './Despliegue.css'

// Lugares de la categoría abierta. El contenedor existe siempre porque las
// pestañas lo referencian con aria-controls.
function Despliegue({ id, categoria, cargando }) {
  return (
    <div id={id} className="despliegue">
      {categoria ? (
        <>
          <h3 className="sr-only">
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
              />
            ))}
          </ul>
        </>
      ) : (
        <p className="despliegue__pista mono">
          Elegí una categoría del fichero para ver sus lugares
        </p>
      )}
    </div>
  )
}

export default Despliegue
