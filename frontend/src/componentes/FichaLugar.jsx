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

// Etapa 3: elemento de lista NO interactivo (sin botón, sin foco).
// En la etapa 4 se convierte en <button> que abre el panel del lugar.
function FichaLugar({ lugar, categoria, posicion, cargando }) {
  const [dx, dy, giro] = POSES[posicion % POSES.length]
  const cantidad = lugar.reservas.length

  let estado = 'Sin reservas'
  if (cargando) {
    estado = '—'
  } else if (cantidad > 0) {
    estado = 'Activa'
  }

  return (
    <li
      className="ficha-lugar"
      style={{ '--dx': `${dx}px`, '--dy': `${dy}px`, '--giro': `${giro}deg` }}
    >
      <span className="ficha-lugar__numero" aria-hidden="true">
        {dosDigitos(posicion + 1)}
      </span>

      <p className="ficha-lugar__codigo mono">
        <span>{codigoLugar(categoria.codigo, posicion)}</span>
        <span>{estado}</span>
      </p>

      <p className="ficha-lugar__nombre">{lugar.nombre}</p>

      <p className="ficha-lugar__pie mono">
        <span>{categoria.nombre}</span>
        <span>
          {cargando ? 'Abriendo…' : textoCantidadReservas(cantidad)}
        </span>
      </p>
    </li>
  )
}

export default FichaLugar
