// Almacén de la demo pública: los datos de cada visitante viven en su navegador.
// Tiene la misma interfaz que api.js (cargar, guardar, eliminar) y replica las reglas y los
// errores del backend, así que la interfaz no distingue entre los dos modos. Nunca usa la red.
import { reservasIniciales } from './datos'

export const CLAVE_ALMACEN = 'sitio-demo-v1'
const VERSION = 1

// Mismos límites que backend/ReservasApi/Logic/ReservaValidator.cs.
const LARGO_MAXIMO = 100
const MINIMO_PERSONAS = 1
const MAXIMO_PERSONAS = 20

export const ERROR_GUARDAR = 'No se pudo guardar la reserva.'
export const ERROR_ELIMINAR = 'No se pudo eliminar la reserva.'

// localStorage con respaldo en memoria: si no existe o falla (modo privado, cuota llena,
// permisos), los datos viven en memoria hasta recargar y la demo sigue funcionando.
export function almacenamientoSeguro(global = globalThis) {
  const memoria = new Map()
  let local = null

  try {
    local = global?.localStorage ?? null
  } catch {
    local = null
  }

  return {
    leer(clave) {
      if (local) {
        try {
          return local.getItem(clave)
        } catch {
          local = null
        }
      }
      return memoria.has(clave) ? memoria.get(clave) : null
    },
    escribir(clave, valor) {
      memoria.set(clave, valor)
      if (local) {
        try {
          local.setItem(clave, valor)
        } catch {
          local = null
        }
      }
    },
    borrar(clave) {
      memoria.delete(clave)
      if (local) {
        try {
          local.removeItem(clave)
        } catch {
          local = null
        }
      }
    },
  }
}

function texto(valor) {
  return typeof valor === 'string' ? valor : ''
}

// Devuelve la reserva normalizada o null si el backend la rechazaría con 400.
export function validarReserva(datos, ahora) {
  const nombreCliente = texto(datos?.nombreCliente)
  const lugar = texto(datos?.lugar)
  const cantidadPersonas = datos?.cantidadPersonas
  const fecha = new Date(datos?.fechaHora)
  const limite = new Date(ahora)
  limite.setFullYear(limite.getFullYear() + 1)

  const valida =
    nombreCliente.trim() !== '' &&
    nombreCliente.length <= LARGO_MAXIMO &&
    lugar.trim() !== '' &&
    lugar.length <= LARGO_MAXIMO &&
    Number.isInteger(cantidadPersonas) &&
    cantidadPersonas >= MINIMO_PERSONAS &&
    cantidadPersonas <= MAXIMO_PERSONAS &&
    !Number.isNaN(fecha.getTime()) &&
    fecha.getTime() <= limite.getTime() &&
    fecha.getTime() > new Date(ahora).getTime()

  if (!valida) {
    return null
  }

  return { nombreCliente, lugar, fechaHora: fecha.toISOString(), cantidadPersonas }
}

function esReservaGuardada(reserva) {
  return (
    Number.isInteger(reserva?.id) &&
    typeof reserva.nombreCliente === 'string' &&
    typeof reserva.lugar === 'string' &&
    typeof reserva.fechaHora === 'string' &&
    !Number.isNaN(new Date(reserva.fechaHora).getTime()) &&
    Number.isInteger(reserva.cantidadPersonas)
  )
}

function esEstadoValido(estado) {
  return (
    estado?.version === VERSION &&
    Number.isInteger(estado.siguienteId) &&
    Array.isArray(estado.reservas) &&
    estado.reservas.every(esReservaGuardada) &&
    estado.reservas.every((r) => r.id < estado.siguienteId)
  )
}

function ordenarPorFecha(reservas) {
  return [...reservas].sort(
    (a, b) => new Date(a.fechaHora).getTime() - new Date(b.fechaHora).getTime(),
  )
}

export function crearAlmacenDemo({
  almacenamiento = almacenamientoSeguro(),
  ahora = () => new Date(),
} = {}) {
  function estadoInicial() {
    const reservas = reservasIniciales(ahora())
    return { version: VERSION, siguienteId: reservas.length + 1, reservas }
  }

  function escribir(estado) {
    almacenamiento.escribir(CLAVE_ALMACEN, JSON.stringify(estado))
    return estado
  }

  // Primera visita, datos de otra versión o datos dañados: se vuelve a los iniciales.
  function leer() {
    const guardado = almacenamiento.leer(CLAVE_ALMACEN)

    if (guardado !== null) {
      try {
        const estado = JSON.parse(guardado)
        if (esEstadoValido(estado)) {
          return estado
        }
      } catch {
        // JSON inválido: se reemplaza abajo.
      }
    }

    return escribir(estadoInicial())
  }

  function copiar(reservas) {
    return ordenarPorFecha(reservas).map((reserva) => ({ ...reserva }))
  }

  return {
    async cargar() {
      return copiar(leer().reservas)
    },

    // `id` null crea; un id edita. Como el backend: primero valida, después busca el id.
    async guardar(datos, id = null) {
      const reserva = validarReserva(datos, ahora())

      if (!reserva) {
        throw new Error(ERROR_GUARDAR)
      }

      const estado = leer()

      if (id === null) {
        escribir({
          ...estado,
          siguienteId: estado.siguienteId + 1,
          reservas: [...estado.reservas, { id: estado.siguienteId, ...reserva }],
        })
        return
      }

      if (!estado.reservas.some((r) => r.id === id)) {
        throw new Error(ERROR_GUARDAR)
      }

      escribir({
        ...estado,
        reservas: estado.reservas.map((r) => (r.id === id ? { id, ...reserva } : r)),
      })
    },

    async eliminar(id) {
      const estado = leer()

      if (!estado.reservas.some((r) => r.id === id)) {
        throw new Error(ERROR_ELIMINAR)
      }

      escribir({ ...estado, reservas: estado.reservas.filter((r) => r.id !== id) })
    },

    // Vuelve a las reservas iniciales, recalculadas desde este momento.
    async restablecer() {
      escribir(estadoInicial())
    },
  }
}
