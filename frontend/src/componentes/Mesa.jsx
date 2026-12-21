import Despliegue from './Despliegue'
import Fichero from './Fichero'
import './Mesa.css'

const ID_DESPLIEGUE = 'despliegue-lugares'

// Zona del objeto: el fichero y, sobre él, las fichas de la categoría abierta.
// En el DOM el fichero va primero (elegir categoría → ver lugares); en desktop
// el despliegue se muestra visualmente arriba, como fichas que salen del cajón.
// Con un panel abierto la mesa queda oculta e inerte (sin foco ni lectura).
function Mesa({
  archivo,
  categoriaActiva,
  cargando,
  sinDatos,
  oculta,
  aviso,
  onAlternarCategoria,
  onCerrarCategoria,
  onAbrirLugar,
}) {
  const categoria = archivo.find((c) => c.id === categoriaActiva) ?? null

  return (
    <section
      className={`mesa${categoria ? ' mesa--categoria' : ''}${oculta ? ' mesa--oculta' : ''}`}
      aria-labelledby="titulo-fichero"
      inert={oculta}
    >
      <h2 id="titulo-fichero" className="sr-only">
        Fichero de lugares
      </h2>

      {aviso && <div className="mesa__aviso">{aviso}</div>}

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
        sinDatos={sinDatos}
        onFichero={onCerrarCategoria}
        onAbrirLugar={onAbrirLugar}
      />
    </section>
  )
}

export default Mesa
