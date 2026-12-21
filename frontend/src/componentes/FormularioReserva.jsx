import { archivoDelLugar, fechaParaInput } from '../reservas'
import GuiaLugares from './GuiaLugares'
import './FormularioReserva.css'

// Dónde se archiva: solo desde el texto real del campo Lugar.
function textoDelArchivo(destino) {
  if (!destino) {
    return <>Se archiva según el lugar que escribas</>
  }

  const detalle = {
    catalogo: destino.codigo,
    existente: 'ya está en el fichero',
    nuevo: 'lugar nuevo, fuera del catálogo',
  }[destino.estado]

  return (
    <>
      Se archiva en <strong>{destino.categoria.nombre}</strong> · {detalle}
    </>
  )
}

// Ficha en blanco. Labels e inputs nativos con los textos exactos del contrato E2E.
// El panel pone la hoja, la ruta y la cabecera; acá solo va el formulario.
function FormularioReserva({
  formulario,
  archivo,
  filtro,
  aviso,
  onCambio,
  onFiltro,
  onElegirLugar,
  onGuardar,
  onCancelar,
}) {
  const destino = archivoDelLugar(formulario.lugar, archivo)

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

        {/* La línea "Se archiva en" va fuera del label: el nombre accesible
            del campo sigue siendo exactamente "Lugar". */}
        <div className="formulario__lugar">
          <label className="campo">
            <span>Lugar</span>
            <input
              name="lugar"
              value={formulario.lugar}
              onChange={onCambio}
              maxLength="100"
              autoComplete="off"
              aria-describedby="lugar-archivo"
              required
            />
          </label>
          <p
            id="lugar-archivo"
            className={`formulario__archivo mono${destino?.estado === 'catalogo' ? ' formulario__archivo--catalogo' : ''}`}
            aria-live="polite"
          >
            {textoDelArchivo(destino)}
          </p>
        </div>

        <GuiaLugares
          archivo={archivo}
          lugar={formulario.lugar}
          filtro={filtro}
          onFiltro={onFiltro}
          onElegir={onElegirLugar}
        />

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
