import './Aviso.css'

// Único role="alert" de la interfaz: App decide dónde se monta, nunca en dos lugares.
function Aviso({ mensaje }) {
  if (!mensaje) {
    return null
  }

  return (
    <p className="aviso" role="alert">
      {mensaje}
    </p>
  )
}

export default Aviso
