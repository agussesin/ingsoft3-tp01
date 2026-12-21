import {
  dosDigitos,
  fechaCorta,
  horaCorta,
  textoPersonas,
} from '../reservas'
import './FichaReserva.css'

// Dentro del panel de un lugar, el lugar se repite en la cabecera: el h3 queda
// solo para lectores de pantalla (sigue siendo el heading del article).
function FichaReserva({ reserva, numero, lugarOculto, onEditar, onEliminar }) {
  const hora = horaCorta(reserva.fechaHora)

  return (
    <article className="ficha-reserva">
      <div className="ficha-reserva__hora">
        <span className="mono">Ficha {dosDigitos(numero)}</span>
        <strong aria-hidden="true">{hora}</strong>
      </div>

      <h3 className={lugarOculto ? 'sr-only' : 'ficha-reserva__lugar'}>
        {reserva.lugar}
      </h3>

      <dl className="ficha-reserva__datos">
        <div>
          <dt className="mono">Fecha</dt>
          <dd>
            <time dateTime={reserva.fechaHora}>
              {fechaCorta(reserva.fechaHora)}
            </time>
          </dd>
        </div>

        <div>
          <dt className="mono">Hora</dt>
          <dd>{hora}</dd>
        </div>

        <div>
          <dt className="mono">A nombre de</dt>
          <dd>{reserva.nombreCliente}</dd>
        </div>

        <div>
          <dt className="mono">Personas</dt>
          <dd>{textoPersonas(reserva.cantidadPersonas)}</dd>
        </div>
      </dl>

      <div className="ficha-reserva__acciones">
        <button
          type="button"
          className="enlace"
          onClick={() => onEditar(reserva)}
        >
          Editar
        </button>

        <button
          type="button"
          className="enlace"
          onClick={() => onEliminar(reserva.id)}
        >
          Eliminar
        </button>
      </div>
    </article>
  )
}

export default FichaReserva
