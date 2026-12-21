import { fechaParaInput } from '../reservas'
import './FormularioReserva.css'

// Ficha en blanco. Labels e inputs nativos con los textos exactos del contrato E2E.
// El panel pone la hoja, la ruta y la cabecera; acá solo va el formulario.
function FormularioReserva({
  formulario,
  aviso,
  onCambio,
  onGuardar,
  onCancelar,
}) {
  return (
    <form className="formulario" onSubmit={onGuardar}>
      <div className="formulario__campos">
        <label className="campo">
          <span>Reserva a nombre de</span>
          <input
            name="nombreCliente"
            value={formulario.nombreCliente}
            onChange={onCambio}
            maxLength="100"
            required
          />
        </label>

        <label className="campo">
          <span>Lugar</span>
          <input
            name="lugar"
            value={formulario.lugar}
            onChange={onCambio}
            maxLength="100"
            required
          />
        </label>

        <label className="campo">
          <span>Fecha y hora</span>
          <input
            type="datetime-local"
            name="fechaHora"
            value={formulario.fechaHora}
            onChange={onCambio}
            min={fechaParaInput(new Date())}
            required
          />
        </label>

        <label className="campo">
          <span>Cantidad de personas</span>
          <input
            type="number"
            name="cantidadPersonas"
            value={formulario.cantidadPersonas}
            onChange={onCambio}
            min="1"
            max="20"
            required
          />
        </label>
      </div>

      {aviso}

      <div className="formulario__acciones">
        <button type="submit" className="boton">
          Guardar reserva
        </button>

        <button
          type="button"
          className="enlace"
          onClick={onCancelar}
        >
          Cancelar
        </button>
      </div>
    </form>
  )
}

export default FormularioReserva
