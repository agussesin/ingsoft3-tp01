import { CATEGORIAS, SIN_CLASIFICAR } from './catalogo'

export function fechaParaInput(fecha) {
  const valor = new Date(fecha)
  const local = new Date(
    valor.getTime() - valor.getTimezoneOffset() * 60_000,
  )

  return local.toISOString().slice(0, 16)
}

export function esFechaFutura(fecha, ahora = new Date()) {
  return new Date(fecha).getTime() > new Date(ahora).getTime()
}

export function normalizarReserva(formulario) {
  return {
    ...formulario,
    fechaHora: new Date(formulario.fechaHora).toISOString(),
    cantidadPersonas: Number(formulario.cantidadPersonas),
  }
}

export function textoPersonas(cantidad) {
  return `${cantidad} ${cantidad === 1 ? 'persona' : 'personas'}`
}

// ── Lugares y categorías (derivados en el frontend; la API no los conoce) ──

export function normalizarLugar(lugar) {
  return String(lugar ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
}

// Clave estable de un lugar: agrupa variantes de escritura y sirve para el hash.
export function claveLugar(lugar) {
  const normalizado = normalizarLugar(lugar)
  const slug = normalizado
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

  return slug || normalizado
}

function indiceDelCatalogo(catalogo) {
  const indice = new Map()

  for (const categoria of catalogo) {
    categoria.lugares.forEach((nombre, posicion) => {
      indice.set(claveLugar(nombre), { categoria, nombre, posicion })
    })
  }

  return indice
}

export function categoriaDeLugar(lugar, catalogo = CATEGORIAS) {
  const encontrado = indiceDelCatalogo(catalogo).get(claveLugar(lugar))

  return encontrado ? encontrado.categoria.id : SIN_CLASIFICAR.id
}

function marcaDeTiempo(fecha) {
  const tiempo = new Date(fecha).getTime()

  return Number.isNaN(tiempo) ? Infinity : tiempo
}

export function ordenarPorFecha(reservas) {
  return [...reservas].sort(
    (a, b) => marcaDeTiempo(a.fechaHora) - marcaDeTiempo(b.fechaHora),
  )
}

// Agrupa las reservas reales en categorías y lugares. Los lugares del catálogo
// aparecen aunque no tengan reservas; los desconocidos van a "Sin clasificar",
// que solo se incluye si tiene lugares.
export function construirArchivo(reservas, catalogo = CATEGORIAS) {
  const indice = indiceDelCatalogo(catalogo)
  const lugares = new Map()

  for (const categoria of catalogo) {
    categoria.lugares.forEach((nombre) => {
      lugares.set(claveLugar(nombre), {
        clave: claveLugar(nombre),
        nombre,
        categoria: categoria.id,
        reservas: [],
      })
    })
  }

  for (const reserva of reservas) {
    const clave = claveLugar(reserva.lugar)

    if (!lugares.has(clave)) {
      lugares.set(clave, {
        clave,
        nombre: String(reserva.lugar ?? '').trim(),
        categoria: SIN_CLASIFICAR.id,
        reservas: [],
      })
    }

    lugares.get(clave).reservas.push(reserva)
  }

  const conReservasOrdenadas = (lugar) => ({
    ...lugar,
    reservas: ordenarPorFecha(lugar.reservas),
  })

  const categorias = catalogo.map((categoria) => ({
    id: categoria.id,
    nombre: categoria.nombre,
    codigo: categoria.codigo,
    lugares: categoria.lugares
      .map((nombre) => lugares.get(claveLugar(nombre)))
      .map(conReservasOrdenadas),
  }))

  const desconocidos = [...lugares.values()]
    .filter((lugar) => !indice.has(lugar.clave))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
    .map(conReservasOrdenadas)

  if (desconocidos.length > 0) {
    categorias.push({ ...SIN_CLASIFICAR, lugares: desconocidos })
  }

  return categorias
}

export function buscarLugar(archivo, clave) {
  for (const categoria of archivo) {
    const lugar = categoria.lugares.find((l) => l.clave === clave)

    if (lugar) {
      return { categoria, lugar }
    }
  }

  return null
}

// ── Formatos de la ficha ──

export function dosDigitos(numero) {
  return String(numero).padStart(2, '0')
}

export function codigoLugar(codigoCategoria, posicion) {
  return `${codigoCategoria}—${dosDigitos(posicion + 1)}`
}

export function textoCantidadReservas(cantidad) {
  return `${dosDigitos(cantidad)} ${cantidad === 1 ? 'reserva' : 'reservas'}`
}

export function horaCorta(fecha) {
  const valor = new Date(fecha)

  return `${dosDigitos(valor.getHours())}:${dosDigitos(valor.getMinutes())}`
}

// El año solo aparece si no es el actual, para no confundir reservas lejanas.
export function fechaCorta(fecha, ahora = new Date()) {
  const valor = new Date(fecha)
  const dia = valor
    .toLocaleDateString('es-AR', { weekday: 'short' })
    .replace('.', '')
  const anio = valor.getFullYear() === new Date(ahora).getFullYear()
    ? ''
    : `.${valor.getFullYear()}`

  return `${dia} ${dosDigitos(valor.getDate())}.${dosDigitos(valor.getMonth() + 1)}${anio}`
}
