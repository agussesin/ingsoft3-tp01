import { textoCantidadReservas } from '../reservas'
import './Portada.css'

// totalReservas: null mientras carga; sinDatos: la carga falló (no es un archivo vacío).
// nivel: en móvil, la portada se reduce en el fichero y se contrae a una
// cabecera en una categoría o en la hoja de un lugar (Portada.css).
// demo: en la demo pública el registro lo dice antes de cualquier scroll.
function Portada({ nivel, totalReservas, sinDatos, demo = false, onNuevaReserva, onVerReservas }) {
  return (
    <header className={`portada portada--${nivel}`}>
      <p className="portada__registro mono">
        {demo ? 'Archivo de demostración ·' : 'Archivo ·'}{' '}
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
