import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'
import {
  cargarReservasDesdeApi,
  eliminarReservaEnApi,
  guardarReservaEnApi,
} from './api'

import {
  construirArchivo,
  dosDigitos,
  esFechaFutura,
  fechaParaInput,
  normalizarReserva,
  textoCantidadReservas,
} from './reservas'
import Aviso from './componentes/Aviso'
import FichaReserva from './componentes/FichaReserva'
import FormularioReserva from './componentes/FormularioReserva'
import Mesa from './componentes/Mesa'
import Portada from './componentes/Portada'

const FORMULARIO_INICIAL = {
  nombreCliente: '',
  lugar: '',
  fechaHora: '',
  cantidadPersonas: 1,
}

function App() {
  const [reservas, setReservas] = useState([])
  const [formulario, setFormulario] = useState(FORMULARIO_INICIAL)
  const [reservaEditada, setReservaEditada] = useState(null)
  const [vista, setVista] = useState('lista')
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  // Etapa 3: estado local de la categoría abierta. El reducer de
  // navegacion.js se conecta en la etapa 4.
  const [categoriaActiva, setCategoriaActiva] = useState(null)

  const archivo = useMemo(() => construirArchivo(reservas), [reservas])

  function alternarCategoria(id) {
    setCategoriaActiva((actual) => (actual === id ? null : id))
  }

  const cargarReservas = useCallback(async () => {
    try {
      const datos = await cargarReservasDesdeApi()
      setError('')
      setReservas(datos)
    } catch (problema) {
      setError(problema.message)
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    cargarReservas()
  }, [cargarReservas])

  function actualizarCampo(evento) {
    const { name, value } = evento.target

    setFormulario((actual) => ({
      ...actual,
      [name]: value,
    }))
  }

  function abrirNuevaReserva() {
    setFormulario(FORMULARIO_INICIAL)
    setReservaEditada(null)
    setError('')
    setVista('formulario')
  }

  function editarReserva(reserva) {
    setFormulario({
      nombreCliente: reserva.nombreCliente,
      lugar: reserva.lugar,
      fechaHora: fechaParaInput(reserva.fechaHora),
      cantidadPersonas: reserva.cantidadPersonas,
    })

    setReservaEditada(reserva.id)
    setError('')
    setVista('formulario')
  }

  async function guardarReserva(evento) {
    evento.preventDefault()

    if (!esFechaFutura(formulario.fechaHora)) {
      setError('La fecha de la reserva debe ser futura.')
      return
    }

    const datos = normalizarReserva(formulario)

    try {
      setError('')

      await guardarReservaEnApi(datos, reservaEditada)

      setFormulario(FORMULARIO_INICIAL)
      setReservaEditada(null)
      setVista('lista')
      await cargarReservas()
    } catch (problema) {
      setError(problema.message)
    }
  }

  async function eliminarReserva(id) {
    const confirmar = window.confirm(
      '¿Querés eliminar esta reserva?',
    )

    if (!confirmar) {
      return
    }

    try {
      setError('')

      await eliminarReservaEnApi(id)

      await cargarReservas()
    } catch (problema) {
      setError(problema.message)
    }
  }

  const enFormulario = vista === 'formulario'

  return (
    <div className="escena">
      <Portada
        totalReservas={cargando ? null : reservas.length}
        onNuevaReserva={abrirNuevaReserva}
        onVerReservas={() => setVista('lista')}
      />

      <main className="principal">
        <Mesa
          archivo={archivo}
          categoriaActiva={categoriaActiva}
          cargando={cargando}
          onAlternarCategoria={alternarCategoria}
        />

        <div className="principal__hoja">
          {!enFormulario && <Aviso mensaje={error} />}

          {enFormulario ? (
            <FormularioReserva
              formulario={formulario}
              editando={reservaEditada !== null}
              aviso={<Aviso mensaje={error} />}
              onCambio={actualizarCampo}
              onGuardar={guardarReserva}
              onCancelar={() => setVista('lista')}
            />
          ) : (
            <section className="hoja" aria-labelledby="titulo-agenda">
              <span className="hoja__lengueta mono" aria-hidden="true">
                Archivo completo
              </span>

              <div className="hoja__contenido">
                <header className="cabecera">
                  <span className="cabecera__numero" aria-hidden="true">
                    {cargando ? '—' : dosDigitos(reservas.length)}
                  </span>
                  <p className="mono">
                    Agenda ·{' '}
                    {cargando
                      ? 'abriendo el archivo'
                      : textoCantidadReservas(reservas.length)}
                  </p>
                  <h2 id="titulo-agenda">Próximas reservas</h2>
                </header>

                {cargando ? (
                  <div className="estado">
                    <div className="estado__fichas" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <p className="mono">Cargando reservas...</p>
                  </div>
                ) : reservas.length === 0 ? (
                  <div className="estado">
                    <h3 className="estado__titulo">
                      Todavía no hay reservas
                    </h3>
                    <p className="estado__nota">
                      Creá la primera para comenzar.
                    </p>
                  </div>
                ) : (
                  <div className="lista-reservas">
                    {reservas.map((reserva, indice) => (
                      <FichaReserva
                        key={reserva.id}
                        reserva={reserva}
                        numero={indice + 1}
                        onEditar={editarReserva}
                        onEliminar={eliminarReserva}
                      />
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
