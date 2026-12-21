import { ordenarPorFecha } from '../reservas'
import FichaReserva from './FichaReserva'
import './ListaReservas.css'

function ListaReservas({ reservas, lugarOculto, onEditar, onEliminar }) {
  return (
    <div className="lista-reservas">
      {ordenarPorFecha(reservas).map((reserva, indice) => (
        <FichaReserva
          key={reserva.id}
          reserva={reserva}
          numero={indice + 1}
          lugarOculto={lugarOculto}
          onEditar={onEditar}
          onEliminar={onEliminar}
        />
      ))}
    </div>
  )
}

export default ListaReservas
