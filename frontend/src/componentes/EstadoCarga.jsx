import { useEffect, useState } from 'react'
import { dosDigitos } from '../reservas'
import './Estados.css'

// Carga con contador real: el servidor gratuito puede tardar en despertar.
function EstadoCarga() {
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    const inicio = Date.now()
    const intervalo = setInterval(() => {
      setSegundos(Math.floor((Date.now() - inicio) / 1000))
    }, 1000)

    return () => clearInterval(intervalo)
  }, [])

  return (
    <div className="estado estado--carga" role="status">
      <div className="estado__fichas" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p className="mono">
        Abriendo el fichero ·{' '}
        <span aria-hidden="true">
          {dosDigitos(Math.floor(segundos / 60))}:{dosDigitos(segundos % 60)}
        </span>
      </p>
      <p className="estado__nota">
        El servidor gratuito se está despertando. Puede tardar hasta un minuto.
      </p>
    </div>
  )
}

export default EstadoCarga
