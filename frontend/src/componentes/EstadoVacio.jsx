import './Estados.css'

function EstadoVacio({ titulo }) {
  return (
    <div className="estado">
      <p className="estado__titulo">{titulo}</p>
      <p className="estado__nota">Agregá la primera con Nueva reserva.</p>
    </div>
  )
}

export default EstadoVacio
