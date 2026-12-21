import {
  codigoLugar,
  dosDigitos,
  textoCantidadReservas,
} from '../reservas'
import './FichaLugar.css'

// Pose de reposo de cada ficha sobre la mesa: desplazamiento y rotación leves.
const POSES = [
  [6, -18, -1.2],
  [-14, -30, 1],
  [12, 4, 0.7],
  [-10, -8, -0.8],
]

// Botón que abre el panel del lugar. En el DOM el nombre va primero para que
// el nombre accesible empiece por el lugar; la grilla reordena lo visual.
function FichaLugar({ lugar, categoria, posicion, cargando, onAbrir }) {
  const [dx, dy, giro] = POSES[posicion % POSES.length]
  const cantidad = lugar.reservas.length

  let estado = 'Sin reservas'
  if (cargando) {
    estado = '—'
  } else if (cantidad > 0) {
    estado = 'Activa'
  }

  return (
    <li className="ficha-lugar__item">
      <button
        type="button"
        className="ficha-lugar"
        style={{ '--dx': `${dx}px`, '--dy': `${dy}px`, '--giro': `${giro}deg` }}
        onClick={(evento) => onAbrir(lugar, categoria, evento.currentTarget)}
      >
        <span className="ficha-lugar__nombre">{lugar.nombre}</span>

        <span className="ficha-lugar__numero" aria-hidden="true">
          {dosDigitos(posicion + 1)}
        </span>

        <span className="ficha-lugar__codigo mono">
          <span>{codigoLugar(categoria.codigo, posicion)}</span>
          <span>{estado}</span>
        </span>

        <span className="ficha-lugar__pie mono">
          <span>{categoria.nombre}</span>
          <span>
            {cargando ? 'Abriendo…' : textoCantidadReservas(cantidad)}
          </span>
        </span>
      </button>
    </li>
  )
}

export default FichaLugar
