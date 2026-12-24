import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react'
import './App.css'
import { crearFuenteDeDatos } from './fuenteDeDatos'
import NotaDemo from './componentes/NotaDemo'
import {
  contextoNuevaReserva,
  estadoAHash,
  hashAEstado,
  navegar,
  reemplazarHash,
  resolverNavegacion,
} from './navegacion'
import {
  archivoDelLugar,
  categoriaDeLugar,
  claveLugar,
  construirArchivo,
  esFechaFutura,
  fechaParaInput,
  normalizarReserva,
} from './reservas'
import { esMovil, focoSinDesplazar, useCoreografia } from './useCoreografia'
import Aviso from './componentes/Aviso'
import Mesa from './componentes/Mesa'
import Panel from './componentes/Panel'
import Portada from './componentes/Portada'

const FORMULARIO_INICIAL = {
  nombreCliente: '',
  lugar: '',
  fechaHora: '',
  cantidadPersonas: 1,
}

const CAMPOS = 'input, select, textarea'

const CONFIRMAR_RESTABLECER =
  '¿Volver a los datos de ejemplo? Se perderán los cambios hechos en este navegador.'

// API real o almacén por visitante, según el modo de /config.js. Se fija al cargar la página.
const fuente = crearFuenteDeDatos()

function App() {
  const [reservas, setReservas] = useState([])
  const [formulario, setFormulario] = useState(FORMULARIO_INICIAL)
  // Filtro de sugerencias del formulario: no se guarda con la reserva.
  const [filtroLugares, setFiltroLugares] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [errorDeCarga, setErrorDeCarga] = useState(false)
  // Hasta la primera acción del usuario no se mueve el foco (p. ej. al
  // restaurar una vista desde el hash al recargar).
  const [interactuo, setInteractuo] = useState(false)
  // Demo: confirma «Restablecer demo» hasta la siguiente acción.
  const [restablecida, setRestablecida] = useState(false)

  const [navegacion, despachar] = useReducer(
    navegar,
    window.location.hash,
    hashAEstado,
  )

  const archivo = useMemo(() => construirArchivo(reservas), [reservas])
  const vista = resolverNavegacion(navegacion, archivo, cargando)
  const panel = vista.panel
  const reservaEditada = panel?.modo === 'form' ? panel.reservaId : null
  // Nivel visible. En móvil cada uno es una pantalla: fichero, categoría
  // (sus lugares) y lugar (su hoja); 'hoja' son Ver reservas y el formulario.
  let nivel = vista.categoria ? 'categoria' : 'fichero'
  if (panel) {
    nivel = panel.modo === 'lugar' ? 'lugar' : 'hoja'
  }
  const hash = estadoAHash(vista)

  // Elemento que abrió el panel: recibe el foco al volver al fichero.
  const origen = useRef(null)
  // Tras borrar, el foco pasa al título cuando llegan los datos nuevos.
  const enfocarTituloAlRecargar = useRef(false)
  // Tras "Reintentar" (que desaparece), el foco no debe quedar en body.
  const enfocarTrasReintento = useRef(false)
  // Con un backend lento, un segundo envío o borrado no debe repetir la
  // operación (creaba reservas duplicadas o un falso error 404).
  const guardando = useRef(false)
  const borrando = useRef(new Set())
  const principal = useRef(null)
  const coreografia = useCoreografia(principal, vista)

  // Toda navegación iniciada por el usuario pasa por acá: primero se prepara
  // el movimiento (con la vista que se ve ahora) y después cambia el estado.
  function ir(accion, elemento) {
    const siguiente = navegar(vista, accion)

    if (elemento && !panel) {
      origen.current = elemento
    }

    // Si las fichas de lugar se van y una tenía el foco, pasa a su pestaña.
    const despliegue = document.getElementById('despliegue-lugares')
    if (
      !siguiente.panel
      && siguiente.categoria !== vista.categoria
      && despliegue?.contains(document.activeElement)
    ) {
      document.querySelector('.pestana--activa')?.focus({ preventScroll: true })
    }

    coreografia.preparar(vista, siguiente, { origen: elemento })
    setInteractuo(true)
    setRestablecida(false)
    despachar(accion)
  }

  // Esc vive en un listener de document: usa siempre la versión actual de ir.
  const irActual = useRef(ir)
  useLayoutEffect(() => {
    irActual.current = ir
  })

  const cargarReservas = useCallback(async () => {
    try {
      const datos = await fuente.cargar()
      setError('')
      setErrorDeCarga(false)
      setReservas(datos)
      return true
    } catch (problema) {
      setError(problema.message)
      setErrorDeCarga(true)
      return false
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    cargarReservas()
  }, [cargarReservas])

  // La vista se refleja en el hash (sin agregar historial)…
  useEffect(() => {
    reemplazarHash(hash)
  }, [hash])

  // …y una edición manual de la URL se refleja en la vista (sin animación).
  const { interrumpir } = coreografia
  useEffect(() => {
    function alCambiarHash() {
      interrumpir()
      despachar({ tipo: 'restaurar', estado: hashAEstado(window.location.hash) })
    }

    window.addEventListener('hashchange', alCambiarHash)
    return () => window.removeEventListener('hashchange', alCambiarHash)
  }, [interrumpir])

  // Esc vuelve un nivel, salvo con el foco en un campo (no se pierde lo cargado).
  useEffect(() => {
    function alPresionar(evento) {
      if (evento.key !== 'Escape' || evento.defaultPrevented) {
        return
      }

      if (evento.target instanceof Element && evento.target.closest(CAMPOS)) {
        return
      }

      irActual.current({ tipo: 'volverUnNivel' })
    }

    document.addEventListener('keydown', alPresionar)
    return () => document.removeEventListener('keydown', alPresionar)
  }, [])

  // Al cerrar el panel, el foco vuelve a quien lo abrió o a una pestaña.
  // Layout effect: el foco se mueve antes de pintar (nunca queda en body).
  const habiaPanel = useRef(panel !== null)
  useLayoutEffect(() => {
    const hayPanel = panel !== null

    if (habiaPanel.current && !hayPanel) {
      const anterior = origen.current
      const destino = anterior?.isConnected && !anterior.closest('[inert]')
        ? anterior
        : document.querySelector('.pestana--activa') ?? document.querySelector('.pestana')

      destino?.focus({ preventScroll: focoSinDesplazar() })
      origen.current = null
    }

    habiaPanel.current = hayPanel
  }, [panel])

  // Móvil, fichero ↔ categoría: la página vuelve arriba (cada nivel es una
  // pantalla) y, si el foco quedó en algo que ya no se ve (la pestaña tocada,
  // la ruta que se va), pasa al título de la lista o a la pestaña de la
  // categoría cerrada. En desktop el foco ya está en la pestaña: no hace nada.
  const categoriaPrevia = useRef(vista.categoria)
  useLayoutEffect(() => {
    const antes = categoriaPrevia.current
    categoriaPrevia.current = vista.categoria

    if (panel || antes === vista.categoria || !esMovil()) {
      return
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })

    const activo = document.activeElement
    const visible = activo && activo !== document.body && activo.getClientRects().length > 0
    if (!interactuo || visible) {
      return
    }

    const destino = vista.categoria
      ? document.getElementById('titulo-lugares')
      : [...document.querySelectorAll('.pestana')].find((p) => p.dataset.categoria === antes)
        ?? document.querySelector('.pestana')
    destino?.focus({ preventScroll: true })
  }, [vista.categoria, panel, interactuo])

  // El botón Eliminar desaparece con la reserva: en el mismo commit, antes de
  // pintar, el foco pasa al título del panel. Si el panel ya no existe (se
  // borró la última reserva de un lugar fuera del catálogo), el efecto de
  // cierre devuelve el foco a su origen.
  useLayoutEffect(() => {
    if (!enfocarTituloAlRecargar.current) {
      return
    }

    enfocarTituloAlRecargar.current = false
    document.getElementById('panel-titulo')?.focus()
  }, [reservas])

  // "Reintentar" se desmonta en el mismo commit que limpia el error: el foco
  // pasa al título del panel abierto o a la pestaña de la mesa.
  useLayoutEffect(() => {
    if (!enfocarTrasReintento.current || errorDeCarga) {
      return
    }

    enfocarTrasReintento.current = false
    const destino = document.getElementById('panel-titulo')
      ?? document.querySelector('.pestana--activa')
      ?? document.querySelector('.pestana')
    destino?.focus({ preventScroll: focoSinDesplazar() })
  }, [errorDeCarga])

  function actualizarCampo(evento) {
    const { name, value } = evento.target

    setFormulario((actual) => ({
      ...actual,
      [name]: value,
    }))
  }

  // "Nueva reserva" según el contexto: desde la hoja de un lugar trae ese
  // lugar; dentro de una categoría, la deja como filtro; si no, nada.
  function abrirNuevaReserva(evento) {
    const contexto = contextoNuevaReserva(vista, archivo)

    setFormulario({ ...FORMULARIO_INICIAL, lugar: contexto.lugar })
    setFiltroLugares(contexto.categoria)
    setError('')
    ir({ tipo: 'nuevaReserva' }, evento?.currentTarget)
  }

  function verReservas(evento) {
    ir({ tipo: 'verTodas' }, evento?.currentTarget)
  }

  function editarReserva(reserva) {
    setFormulario({
      nombreCliente: reserva.nombreCliente,
      lugar: reserva.lugar,
      fechaHora: fechaParaInput(reserva.fechaHora),
      cantidadPersonas: reserva.cantidadPersonas,
    })
    setFiltroLugares(archivoDelLugar(reserva.lugar, archivo)?.categoria.id ?? null)

    setError('')
    ir({ tipo: 'editar', reservaId: reserva.id })
  }

  // Elegir una sugerencia completa el campo Lugar. Si se buscaba en todo el
  // fichero, el filtro pasa a la categoría del lugar elegido.
  function elegirLugar(sugerido) {
    setFormulario((actual) => ({ ...actual, lugar: sugerido.nombre }))
    setFiltroLugares((actual) => actual ?? sugerido.categoria.id)
  }

  async function guardarReserva(evento) {
    evento.preventDefault()

    if (guardando.current) {
      return
    }

    if (!esFechaFutura(formulario.fechaHora)) {
      setError('La fecha de la reserva debe ser futura.')
      return
    }

    const datos = normalizarReserva(formulario)

    try {
      guardando.current = true
      setError('')

      await fuente.guardar(datos, reservaEditada)

      setFormulario(FORMULARIO_INICIAL)
      // Primero los datos, después la vista: el panel del lugar guardado
      // nunca aparece vacío un instante.
      await cargarReservas()
      ir({
        tipo: 'guardado',
        categoria: categoriaDeLugar(datos.lugar),
        lugar: claveLugar(datos.lugar),
      })
    } catch (problema) {
      setError(problema.message)
    } finally {
      guardando.current = false
    }
  }

  async function eliminarReserva(id) {
    if (borrando.current.has(id)) {
      return
    }

    const confirmar = window.confirm(
      '¿Querés eliminar esta reserva?',
    )

    if (!confirmar) {
      return
    }

    try {
      borrando.current.add(id)
      setError('')

      await fuente.eliminar(id)

      enfocarTituloAlRecargar.current = true
      if (!(await cargarReservas())) {
        enfocarTituloAlRecargar.current = false
      }
    } catch (problema) {
      enfocarTituloAlRecargar.current = false
      setError(problema.message)
    } finally {
      borrando.current.delete(id)
    }
  }

  // Solo en modo demo: vuelve a las reservas iniciales y a la portada con el
  // fichero cerrado. El foco queda en el botón (también si cierra un panel:
  // pasa a ser su origen) y el estado se anuncia con role="status".
  async function restablecerDemo(evento) {
    const boton = evento.currentTarget

    if (!window.confirm(CONFIRMAR_RESTABLECER)) {
      return
    }

    try {
      setError('')
      await fuente.restablecer()
      setFormulario(FORMULARIO_INICIAL)
      setFiltroLugares(null)
      await cargarReservas()
      origen.current = boton
      ir({ tipo: 'cerrarCategoria' })
      setRestablecida(true)
    } catch (problema) {
      setError(problema.message)
    }
  }

  function reintentarCarga() {
    enfocarTrasReintento.current = true
    setCargando(true)
    setError('')
    setErrorDeCarga(false)
    cargarReservas()
  }

  // Un único role="alert": dentro del formulario si está abierto; si no,
  // arriba del panel o de la mesa (nunca en dos lugares).
  const aviso = error ? (
    <>
      <Aviso mensaje={error} />
      {errorDeCarga && (
        <button
          type="button"
          className="enlace reintentar"
          onClick={reintentarCarga}
        >
          Reintentar
        </button>
      )}
    </>
  ) : null

  return (
    <div className={`escena${fuente.demo ? ' escena--demo' : ''}`} data-nivel={nivel}>
      <Portada
        nivel={nivel}
        totalReservas={cargando ? null : reservas.length}
        sinDatos={errorDeCarga}
        demo={fuente.demo}
        onNuevaReserva={abrirNuevaReserva}
        onVerReservas={verReservas}
      />

      <main className="principal" ref={principal}>
        <Mesa
          archivo={archivo}
          categoriaActiva={vista.categoria}
          cargando={cargando}
          sinDatos={errorDeCarga}
          oculta={panel !== null}
          aviso={panel ? null : aviso}
          onAlternarCategoria={(id) => ir({ tipo: 'abrirCategoria', categoria: id })}
          onCerrarCategoria={() => ir({ tipo: 'cerrarCategoria' })}
          onAbrirLugar={(lugar, categoria, elemento) => ir(
            { tipo: 'abrirLugar', categoria: categoria.id, lugar: lugar.clave },
            elemento,
          )}
        />

        {panel && (
          <Panel
            panel={panel}
            archivo={archivo}
            reservas={reservas}
            cargando={cargando}
            sinDatos={errorDeCarga}
            enfocar={interactuo}
            formulario={formulario}
            filtroLugares={filtroLugares}
            aviso={aviso}
            onFichero={() => ir({ tipo: 'cerrarCategoria' })}
            onCategoria={() => ir({ tipo: 'cerrarPanel' })}
            onCambio={actualizarCampo}
            onFiltroLugares={setFiltroLugares}
            onElegirLugar={elegirLugar}
            onGuardar={guardarReserva}
            onCancelar={() => ir({ tipo: 'cancelar' })}
            onEditar={editarReserva}
            onEliminar={eliminarReserva}
          />
        )}
      </main>

      {fuente.demo && (
        <NotaDemo restablecida={restablecida} onRestablecer={restablecerDemo} />
      )}
    </div>
  )
}

export default App
