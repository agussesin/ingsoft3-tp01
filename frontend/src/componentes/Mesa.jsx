import Despliegue from './Despliegue'
import Fichero from './Fichero'
import './Mesa.css'

const ID_DESPLIEGUE = 'despliegue-lugares'

// Zona del objeto: el fichero y, sobre él, las fichas de la categoría abierta.
// En el DOM el fichero va primero (elegir categoría → ver lugares); en desktop
// el despliegue se muestra visualmente arriba, como fichas que salen del cajón.
function Mesa({ archivo, categoriaActiva, cargando, onAlternarCategoria }) {
  const categoria = archivo.find((c) => c.id === categoriaActiva) ?? null

  return (
    <section className="mesa" aria-labelledby="titulo-fichero">
      <h2 id="titulo-fichero" className="sr-only">
        Fichero de lugares
      </h2>

      <Fichero
        categorias={archivo}
        activa={categoria ? categoria.id : null}
        controla={ID_DESPLIEGUE}
        onAlternar={onAlternarCategoria}
      />

      <Despliegue
        id={ID_DESPLIEGUE}
        categoria={categoria}
        cargando={cargando}
      />
    </section>
  )
}

export default Mesa
