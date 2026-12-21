// Navegación del fichero sin router: un reducer puro y su reflejo en el hash.
//
// estado = {
//   categoria: id | null,
//   panel: null
//        | { modo: 'lugar', lugar: clave }
//        | { modo: 'todas' }
//        | { modo: 'form', reservaId: id | null, previo: panel | null },
// }

import { CATEGORIAS, SIN_CLASIFICAR } from './catalogo'
import { buscarLugar, categoriaDeLugar } from './reservas'

export const ESTADO_INICIAL = { categoria: null, panel: null }

const IDS_DE_CATEGORIA = new Set([
  ...CATEGORIAS.map((categoria) => categoria.id),
  SIN_CLASIFICAR.id,
])

// El formulario recuerda la vista desde la que se abrió, nunca otro formulario.
function previoDe(panel) {
  if (panel?.modo === 'form') {
    return panel.previo
  }

  return panel
}

// Con qué abre "Nueva reserva", según desde dónde se la pide:
//   - desde la hoja de un lugar: ese lugar y su categoría;
//   - dentro de una categoría: esa categoría (solo como filtro);
//   - desde el fichero cerrado: nada.
// Desde un formulario se toma la vista desde la que se abrió ese formulario.
export function contextoNuevaReserva(estado, archivo) {
  const panel = previoDe(estado.panel)

  if (panel?.modo === 'lugar') {
    const encontrado = buscarLugar(archivo, panel.lugar)

    if (encontrado) {
      return { lugar: encontrado.lugar.nombre, categoria: encontrado.categoria.id }
    }
  }

  return { lugar: '', categoria: estado.categoria ?? null }
}

export function navegar(estado, accion) {
  switch (accion.tipo) {
    case 'abrirCategoria':
      if (estado.categoria === accion.categoria) {
        return ESTADO_INICIAL
      }

      return { categoria: accion.categoria, panel: null }

    case 'cerrarCategoria':
      return ESTADO_INICIAL

    case 'abrirLugar':
    case 'guardado':
      return {
        categoria: accion.categoria,
        panel: { modo: 'lugar', lugar: accion.lugar },
      }

    case 'verTodas':
      return { ...estado, panel: { modo: 'todas' } }

    case 'nuevaReserva':
      return {
        ...estado,
        panel: {
          modo: 'form',
          reservaId: null,
          previo: previoDe(estado.panel),
        },
      }

    case 'editar':
      return {
        ...estado,
        panel: {
          modo: 'form',
          reservaId: accion.reservaId,
          previo: previoDe(estado.panel),
        },
      }

    case 'cancelar':
      return { ...estado, panel: previoDe(estado.panel) }

    case 'cerrarPanel':
      return { ...estado, panel: null }

    // Esc: formulario → vista previa → categoría → fichero cerrado.
    case 'volverUnNivel':
      if (estado.panel?.modo === 'form') {
        return { ...estado, panel: estado.panel.previo }
      }

      if (estado.panel) {
        return { ...estado, panel: null }
      }

      return ESTADO_INICIAL

    case 'restaurar':
      return accion.estado

    default:
      return estado
  }
}

// ── Hash ──
// #/lugar/<clave> · #/todas · #/categoria/<id>. El formulario no se guarda:
// una recarga vuelve a la vista desde la que se abrió.

export function estadoAHash(estado) {
  const panel = previoDe(estado.panel)

  if (panel?.modo === 'lugar') {
    return `#/lugar/${encodeURIComponent(panel.lugar)}`
  }

  if (panel?.modo === 'todas') {
    return '#/todas'
  }

  if (estado.categoria) {
    return `#/categoria/${encodeURIComponent(estado.categoria)}`
  }

  return ''
}

export function hashAEstado(hash) {
  const [, tipo, valor, ...resto] = String(hash ?? '').split('/')

  if (!String(hash ?? '').startsWith('#/') || resto.length > 0) {
    return ESTADO_INICIAL
  }

  let decodificado

  try {
    decodificado = decodeURIComponent(valor ?? '')
  } catch {
    return ESTADO_INICIAL
  }

  if (tipo === 'todas' && valor === undefined) {
    return { categoria: null, panel: { modo: 'todas' } }
  }

  if (tipo === 'lugar' && decodificado !== '') {
    return {
      categoria: categoriaDeLugar(decodificado),
      panel: { modo: 'lugar', lugar: decodificado },
    }
  }

  if (tipo === 'categoria' && IDS_DE_CATEGORIA.has(decodificado)) {
    return { categoria: decodificado, panel: null }
  }

  return ESTADO_INICIAL
}

// Reemplaza la entrada actual del historial: no agrega niveles al botón Atrás.
export function reemplazarHash(
  hash,
  historia = window.history,
  ubicacion = window.location,
) {
  if (hash === ubicacion.hash) {
    return
  }

  historia.replaceState(
    historia.state,
    '',
    hash || `${ubicacion.pathname}${ubicacion.search}`,
  )
}

export function escribirHash(
  estado,
  historia = window.history,
  ubicacion = window.location,
) {
  reemplazarHash(estadoAHash(estado), historia, ubicacion)
}

// ── Estado contra los datos reales ──
// Con los datos cargados, una vista que ya no existe (por ejemplo, un lugar
// sin clasificar cuya última reserva se borró) vuelve al nivel que sí existe.

function resolverPanel(panel, archivo) {
  if (panel?.modo === 'lugar' && !buscarLugar(archivo, panel.lugar)) {
    return null
  }

  if (panel?.modo === 'form') {
    const previo = resolverPanel(panel.previo, archivo)

    return previo === panel.previo ? panel : { ...panel, previo }
  }

  return panel
}

export function resolverNavegacion(estado, archivo, cargando) {
  if (cargando) {
    return estado
  }

  const categoria = archivo.some((c) => c.id === estado.categoria)
    ? estado.categoria
    : null
  const panel = resolverPanel(estado.panel, archivo)

  if (categoria === estado.categoria && panel === estado.panel) {
    return estado
  }

  return { categoria, panel }
}
