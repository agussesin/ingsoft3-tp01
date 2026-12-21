import { textoCantidadReservas } from '../reservas'
import './Portada.css'

// totalReservas: null mientras carga; sinDatos: la carga falló (no es un archivo vacío).
function Portada({ totalReservas, sinDatos, onNuevaReserva, onVerReservas }) {
  return (
    <header className="portada">
      <p className="portada__registro mono">
        Archivo ·{' '}
        {sinDatos && 'sin datos'}
        {!sinDatos && totalReservas === null && 'abriendo'}
        {!sinDatos && totalReservas !== null && textoCantidadReservas(totalReservas)}
      </p>

      <h1 className="portada__marca">
        <span className="portada__nombre">SITIO</span>
        <span className="portada__descriptor">Archivo de reservas</span>
      </h1>

      <p className="portada__lema">Cada lugar, en su sitio.</p>

      <div className="portada__acciones">
        <button
          type="button"
          className="boton"
          onClick={onNuevaReserva}
        >
          Nueva reserva
        </button>

        <button
          type="button"
          className="enlace"
          onClick={onVerReservas}
        >
          Ver reservas
        </button>
      </div>
    </header>
  )
}

export default Portada
