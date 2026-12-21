import { useLayoutEffect, useRef } from 'react'
import { clavePanel } from '../movimiento'
import { esMovil, focoSinDesplazar } from '../useCoreografia'
import {
  buscarLugar,
  codigoLugar,
  dosDigitos,
  textoCantidadReservas,
} from '../reservas'
import EstadoCarga from './EstadoCarga'
import EstadoVacio from './EstadoVacio'
import FormularioReserva from './FormularioReserva'
import ListaReservas from './ListaReservas'
import Ruta from './Ruta'
import './Panel.css'

// La ficha extraída: ocupa el lugar del fichero. Hay una sola instancia.
function Panel({
  panel,
  archivo,
  reservas,
  cargando,
  sinDatos,
  enfocar,
  formulario,
  filtroLugares,
  aviso,
  onFichero,
  onCategoria,
  onCambio,
  onFiltroLugares,
  onElegirLugar,
  onGuardar,
  onCancelar,
  onEditar,
  onEliminar,
}) {
  const raiz = useRef(null)
  const clave = clavePanel(panel)
  const modo = panel.modo

  // Al abrir o cambiar de vista: el formulario enfoca su primer campo; el
  // resto, su título. Layout effect: el foco se mueve en el mismo commit que
  // desmonta al elemento enfocado (p. ej. Guardar reserva), antes de pintar.
  useLayoutEffect(() => {
    if (!enfocar) {
      return
    }

    const destino = raiz.current?.querySelector('input[name="nombreCliente"]')
      ?? raiz.current?.querySelector('#panel-titulo')

    // En una columna, el panel arranca desde su borde superior (ruta y título
    // visibles), sin desplazamiento animado. En móvil, la hoja de un lugar es
    // una pantalla: empieza arriba, con la cabecera compacta.
    if (window.matchMedia('(max-width: 1024px)').matches) {
      if (modo === 'lugar' && esMovil()) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      } else {
        raiz.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
      }
      destino?.focus({ preventScroll: true })
      return
    }

    // Desktop: el panel ya ocupa el escenario; con movimiento, la hoja todavía
    // está subiendo y el foco no debe desplazar la página.
    destino?.focus({ preventScroll: focoSinDesplazar() })
  }, [clave, modo, enfocar])

  let lengueta
  let numero
  let meta
  let titulo
  let ruta
  let contenido

  if (panel.modo === 'lugar') {
    const encontrado = buscarLugar(archivo, panel.lugar)

    if (!encontrado) {
      lengueta = 'Ficha'
      numero = '—'
      meta = 'Abriendo la ficha'
      titulo = 'Buscando el lugar'
      ruta = <Ruta actual="Ficha" onFichero={onFichero} />
      contenido = <EstadoCarga />
    } else {
      const { categoria, lugar } = encontrado
      const posicion = categoria.lugares.indexOf(lugar)
      const codigo = codigoLugar(categoria.codigo, posicion)

      lengueta = `${dosDigitos(posicion + 1)} · ${codigo}`
      numero = dosDigitos(posicion + 1)
      meta = `${codigo} · ${categoria.nombre} · ${sinDatos ? 'sin datos' : textoCantidadReservas(lugar.reservas.length)}`
      titulo = lugar.nombre
      ruta = (
        <Ruta
          categoria={categoria}
          actual={lugar.nombre}
          onFichero={onFichero}
          onCategoria={onCategoria}
        />
      )
      // Si la carga falló, el aviso (arriba) lo explica: no se afirma que
      // la ficha esté vacía.
      if (lugar.reservas.length > 0) {
        contenido = (
          <ListaReservas
            reservas={lugar.reservas}
            lugarOculto
            onEditar={onEditar}
            onEliminar={onEliminar}
          />
        )
      } else if (!sinDatos) {
        contenido = <EstadoVacio titulo="Esta ficha todavía no tiene reservas." />
      }
    }
  }

  if (panel.modo === 'todas') {
    lengueta = 'Archivo completo'
    numero = cargando || sinDatos ? '—' : dosDigitos(reservas.length)
    if (cargando) {
      meta = 'Archivo completo · abriendo'
    } else if (sinDatos) {
      meta = 'Archivo completo · sin datos'
    } else {
      meta = `Archivo completo · ${textoCantidadReservas(reservas.length)}`
    }
    titulo = 'Próximas reservas'
    ruta = <Ruta actual="Todas las reservas" onFichero={onFichero} />

    if (cargando) {
      contenido = <EstadoCarga />
    } else if (reservas.length === 0) {
      contenido = sinDatos ? null : <EstadoVacio titulo="El fichero todavía está vacío." />
    } else {
      contenido = (
        <ListaReservas
          reservas={reservas}
          onEditar={onEditar}
          onEliminar={onEliminar}
        />
      )
    }
  }

  if (panel.modo === 'form') {
    const editando = panel.reservaId !== null

    lengueta = editando ? 'En edición' : 'Ficha en blanco'
    numero = '—'
    meta = `${editando ? 'En edición' : 'En blanco'} · Archivo de reservas`
    titulo = editando ? 'Editar reserva' : 'Crear reserva'
    ruta = (
      <Ruta
        actual={editando ? 'Editar ficha' : 'Ficha nueva'}
        onFichero={onFichero}
      />
    )
    contenido = (
      <FormularioReserva
        formulario={formulario}
        archivo={archivo}
        filtro={filtroLugares}
        aviso={aviso}
        onCambio={onCambio}
        onFiltro={onFiltroLugares}
        onElegirLugar={onElegirLugar}
        onGuardar={onGuardar}
        onCancelar={onCancelar}
      />
    )
  }

  return (
    <section
      ref={raiz}
      className="panel"
      aria-labelledby="panel-titulo"
    >
      <span className="panel__lengueta mono" aria-hidden="true">
        {lengueta}
      </span>

      <div className="panel__hoja">
        <div className="panel__contenido">
          {ruta}

          <header className="cabecera">
            <span className="cabecera__numero" aria-hidden="true">
              {numero}
            </span>
            <p className="mono">{meta}</p>
            <h2 id="panel-titulo" tabIndex={-1}>
              {titulo}
            </h2>
          </header>

          {panel.modo !== 'form' && aviso}

          {contenido}
        </div>
      </div>
    </section>
  )
}

export default Panel
