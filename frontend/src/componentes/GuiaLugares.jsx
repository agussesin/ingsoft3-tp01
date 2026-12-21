import { sugerirLugares } from '../reservas'
import './GuiaLugares.css'

// Sugerencias del fichero para el campo Lugar. La categoría elegida acá es
// solo un filtro: no se guarda ni decide dónde se archiva la reserva (eso lo
// dice la línea "Se archiva en", calculada desde el texto real del campo).
function GuiaLugares({ archivo, lugar, filtro, onFiltro, onElegir }) {
  const grupo = archivo.find((categoria) => categoria.id === filtro) ?? null
  const categoria = grupo?.id ?? null
  const { lugares, restantes } = sugerirLugares(archivo, { categoria, texto: lugar })
  const escrito = lugar.trim()

  let vacio = null
  if (lugares.length === 0) {
    if (!escrito) {
      vacio = 'Elegí una categoría o empezá a escribir para ver lugares.'
    } else {
      vacio = grupo
        ? `Ningún lugar de ${grupo.nombre} coincide con «${escrito}».`
        : `Ningún lugar del fichero coincide con «${escrito}».`
    }
  }

  return (
    <div className="guia">
      <fieldset className="guia__filtro" aria-describedby="guia-nota">
        <legend className="guia__titulo mono">Sugerencias del fichero</legend>
        <p id="guia-nota" className="guia__nota">
          Elegí una categoría para encontrar el lugar. La reserva se archiva según el lugar elegido.
        </p>

        <div className="guia__categorias">
          {[{ id: null, nombre: 'Todas', codigo: '—' }, ...archivo].map((opcion) => {
            const activa = opcion.id === categoria

            return (
              <label
                key={opcion.id ?? 'todas'}
                className={`guia__categoria${activa ? ' guia__categoria--activa' : ''}`}
              >
                <input
                  type="radio"
                  className="sr-only"
                  name="filtro-lugares"
                  checked={activa}
                  onChange={() => onFiltro(opcion.id)}
                />
                <span className="guia__codigo mono" aria-hidden="true">{opcion.codigo}</span>
                {opcion.nombre}
              </label>
            )
          })}
        </div>
      </fieldset>

      {vacio ? (
        <p className="guia__vacio">{vacio}</p>
      ) : (
        <ul
          className="guia__lugares"
          aria-label={grupo ? `Lugares de ${grupo.nombre}` : 'Lugares que coinciden'}
        >
          {lugares.map((sugerido) => (
            <li key={sugerido.clave}>
              <button
                type="button"
                className="guia__lugar"
                aria-pressed={sugerido.elegido}
                onClick={() => onElegir(sugerido)}
              >
                <span className="guia__codigo mono" aria-hidden="true">{sugerido.codigo}</span>
                <span className="guia__nombre">{sugerido.nombre}</span>
                {!grupo && (
                  <span className="guia__de mono">{sugerido.categoria.nombre}</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}

      {restantes > 0 && (
        <p className="guia__vacio">
          {restantes === 1 ? 'Hay 1 lugar más' : `Hay ${restantes} lugares más`}: seguí escribiendo.
        </p>
      )}
    </div>
  )
}

export default GuiaLugares
