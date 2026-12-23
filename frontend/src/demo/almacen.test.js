import { describe, expect, it } from 'vitest'
import {
  CLAVE_ALMACEN,
  ERROR_ELIMINAR,
  ERROR_GUARDAR,
  almacenamientoSeguro,
  crearAlmacenDemo,
  validarReserva,
} from './almacen'
import { reservasIniciales } from './datos'

const AHORA = new Date(2026, 11, 22, 15, 0)
const EN_UNA_SEMANA = new Date(2026, 11, 29, 21, 0).toISOString()

function almacenamientoFalso(inicial = {}) {
  const datos = new Map(Object.entries(inicial))
  return {
    datos,
    leer: (clave) => (datos.has(clave) ? datos.get(clave) : null),
    escribir: (clave, valor) => datos.set(clave, valor),
    borrar: (clave) => datos.delete(clave),
  }
}

function crear(almacenamiento = almacenamientoFalso(), ahora = AHORA) {
  return crearAlmacenDemo({ almacenamiento, ahora: () => new Date(ahora) })
}

const valida = {
  nombreCliente: 'Revisión demo',
  lugar: 'Folio',
  fechaHora: EN_UNA_SEMANA,
  cantidadPersonas: 3,
}

describe('validarReserva (mismas reglas que el backend)', () => {
  it('acepta una reserva válida y normaliza la fecha a ISO', () => {
    expect(validarReserva({ ...valida, fechaHora: '2026-12-29T21:00' }, AHORA)).toEqual({
      ...valida,
      fechaHora: new Date('2026-12-29T21:00').toISOString(),
    })
  })

  it.each([
    ['nombre vacío', { nombreCliente: '' }],
    ['nombre solo con espacios', { nombreCliente: '   ' }],
    ['nombre de 101 caracteres', { nombreCliente: 'a'.repeat(101) }],
    ['nombre que no es texto', { nombreCliente: 42 }],
    ['lugar vacío', { lugar: '' }],
    ['lugar solo con espacios', { lugar: '  ' }],
    ['lugar de 101 caracteres', { lugar: 'b'.repeat(101) }],
    ['0 personas', { cantidadPersonas: 0 }],
    ['21 personas', { cantidadPersonas: 21 }],
    ['personas no enteras', { cantidadPersonas: 2.5 }],
    ['personas como texto', { cantidadPersonas: '2' }],
    ['fecha inválida', { fechaHora: 'mañana' }],
    ['fecha pasada', { fechaHora: new Date(2026, 11, 21).toISOString() }],
    ['fecha igual a ahora', { fechaHora: AHORA.toISOString() }],
    ['más de un año después', { fechaHora: new Date(2027, 11, 22, 15, 1).toISOString() }],
  ])('rechaza %s', (_, cambio) => {
    expect(validarReserva({ ...valida, ...cambio }, AHORA)).toBeNull()
  })

  it('acepta los límites: 100 caracteres, 1 y 20 personas, justo un año después', () => {
    expect(validarReserva({ ...valida, nombreCliente: 'a'.repeat(100), lugar: 'b'.repeat(100) }, AHORA)).not.toBeNull()
    expect(validarReserva({ ...valida, cantidadPersonas: 1 }, AHORA)).not.toBeNull()
    expect(validarReserva({ ...valida, cantidadPersonas: 20 }, AHORA)).not.toBeNull()
    expect(validarReserva({ ...valida, fechaHora: new Date(2027, 11, 22, 15, 0).toISOString() }, AHORA)).not.toBeNull()
  })

  it('no guarda campos extra', () => {
    expect(Object.keys(validarReserva({ ...valida, id: 99, extra: true }, AHORA)).sort()).toEqual(
      ['cantidadPersonas', 'fechaHora', 'lugar', 'nombreCliente'],
    )
  })
})

describe('crearAlmacenDemo', () => {
  it('en la primera visita carga las reservas iniciales, ordenadas por fecha, y las persiste', async () => {
    const almacenamiento = almacenamientoFalso()
    const reservas = await crear(almacenamiento).cargar()
    const iniciales = reservasIniciales(AHORA)

    expect(reservas).toHaveLength(iniciales.length)
    expect(reservas.map((r) => r.fechaHora)).toEqual([...iniciales.map((r) => r.fechaHora)].sort())
    expect(JSON.parse(almacenamiento.datos.get(CLAVE_ALMACEN))).toMatchObject({
      version: 1,
      siguienteId: 9,
    })
  })

  it('crea con un id nuevo y lo conserva entre instancias (recarga u otra pestaña)', async () => {
    const almacenamiento = almacenamientoFalso()
    await crear(almacenamiento).guardar(valida)

    const reservas = await crear(almacenamiento).cargar()
    const creada = reservas.find((r) => r.nombreCliente === 'Revisión demo')

    expect(creada).toEqual({ id: 9, ...valida })
    expect(reservas).toHaveLength(9)
  })

  it('edita una reserva existente sin cambiar su id', async () => {
    const almacen = crear()
    await almacen.guardar({ ...valida, lugar: 'Retícula', cantidadPersonas: 5 }, 2)

    const editada = (await almacen.cargar()).find((r) => r.id === 2)
    expect(editada).toEqual({ id: 2, ...valida, lugar: 'Retícula', cantidadPersonas: 5 })
  })

  it('elimina una reserva y no reutiliza su id', async () => {
    const almacen = crear()
    await almacen.eliminar(8)
    await almacen.guardar(valida)

    const reservas = await almacen.cargar()
    expect(reservas.some((r) => r.id === 8)).toBe(false)
    expect(reservas.find((r) => r.nombreCliente === 'Revisión demo').id).toBe(9)
  })

  it('rechaza una reserva inválida con el mismo texto que la API y no la guarda', async () => {
    const almacen = crear()

    await expect(almacen.guardar({ ...valida, nombreCliente: '   ' })).rejects.toThrow(ERROR_GUARDAR)
    await expect(almacen.guardar({ ...valida, nombreCliente: '   ' }, 1)).rejects.toThrow(ERROR_GUARDAR)
    expect(await almacen.cargar()).toHaveLength(8)
  })

  it('editar un id inexistente falla como un 404 de la API', async () => {
    await expect(crear().guardar(valida, 999)).rejects.toThrow(ERROR_GUARDAR)
  })

  it('eliminar un id inexistente falla como un 404 de la API', async () => {
    const almacen = crear()
    await almacen.eliminar(3)

    await expect(almacen.eliminar(3)).rejects.toThrow(ERROR_ELIMINAR)
    await expect(almacen.eliminar(999)).rejects.toThrow(ERROR_ELIMINAR)
  })

  it('restablecer vuelve a las reservas iniciales, recalculadas desde ese momento', async () => {
    const almacenamiento = almacenamientoFalso()
    await crear(almacenamiento).guardar(valida)
    await crear(almacenamiento).eliminar(1)

    const despues = new Date(2027, 2, 1, 10, 0)
    const almacen = crear(almacenamiento, despues)
    await almacen.restablecer()

    expect(await almacen.cargar()).toEqual(
      [...reservasIniciales(despues)].sort((a, b) => a.fechaHora.localeCompare(b.fechaHora)),
    )
  })

  it('devuelve copias: modificar lo cargado no cambia lo guardado', async () => {
    const almacen = crear()
    const reservas = await almacen.cargar()
    reservas[0].nombreCliente = 'alterado'
    reservas.pop()

    expect(await almacen.cargar()).toHaveLength(8)
    expect((await almacen.cargar())[0].nombreCliente).not.toBe('alterado')
  })

  it.each([
    ['JSON inválido', '{no es json'],
    ['otra versión', JSON.stringify({ version: 2, siguienteId: 3, reservas: [] })],
    ['reservas que no son lista', JSON.stringify({ version: 1, siguienteId: 3, reservas: {} })],
    ['siguienteId inválido', JSON.stringify({ version: 1, siguienteId: 'x', reservas: [] })],
    ['reserva incompleta', JSON.stringify({ version: 1, siguienteId: 3, reservas: [{ id: 1 }] })],
    ['fecha guardada inválida', JSON.stringify({
      version: 1, siguienteId: 3,
      reservas: [{ id: 1, nombreCliente: 'a', lugar: 'b', fechaHora: 'x', cantidadPersonas: 1 }],
    })],
    ['id que choca con siguienteId', JSON.stringify({
      version: 1, siguienteId: 1,
      reservas: [{ id: 1, nombreCliente: 'a', lugar: 'b', fechaHora: EN_UNA_SEMANA, cantidadPersonas: 1 }],
    })],
  ])('con datos dañados (%s) vuelve a los iniciales', async (_, guardado) => {
    const almacenamiento = almacenamientoFalso({ [CLAVE_ALMACEN]: guardado })

    expect(await crear(almacenamiento).cargar()).toHaveLength(8)
    expect(JSON.parse(almacenamiento.datos.get(CLAVE_ALMACEN)).version).toBe(1)
  })

  it('conserva datos guardados válidos aunque estén vacíos', async () => {
    const vacio = JSON.stringify({ version: 1, siguienteId: 20, reservas: [] })
    const almacen = crear(almacenamientoFalso({ [CLAVE_ALMACEN]: vacio }))

    expect(await almacen.cargar()).toEqual([])
    await almacen.guardar(valida)
    expect((await almacen.cargar())[0].id).toBe(20)
  })
})

describe('almacenamientoSeguro', () => {
  function localStorageFalso() {
    const datos = new Map()
    return {
      datos,
      getItem: (c) => (datos.has(c) ? datos.get(c) : null),
      setItem: (c, v) => datos.set(c, String(v)),
      removeItem: (c) => datos.delete(c),
    }
  }

  it('usa localStorage cuando está disponible', () => {
    const local = localStorageFalso()
    const almacenamiento = almacenamientoSeguro({ localStorage: local })

    almacenamiento.escribir('k', 'v')
    expect(local.datos.get('k')).toBe('v')
    expect(almacenamientoSeguro({ localStorage: local }).leer('k')).toBe('v')
    almacenamiento.borrar('k')
    expect(local.datos.has('k')).toBe(false)
  })

  it('sin localStorage, guarda en memoria', () => {
    for (const global of [{}, undefined]) {
      const almacenamiento = almacenamientoSeguro(global)
      expect(almacenamiento.leer('k')).toBeNull()
      almacenamiento.escribir('k', 'v')
      expect(almacenamiento.leer('k')).toBe('v')
      almacenamiento.borrar('k')
      expect(almacenamiento.leer('k')).toBeNull()
    }
  })

  it('si acceder a localStorage lanza (permisos), guarda en memoria', () => {
    const global = {}
    Object.defineProperty(global, 'localStorage', {
      get() {
        throw new Error('SecurityError')
      },
    })
    const almacenamiento = almacenamientoSeguro(global)

    almacenamiento.escribir('k', 'v')
    expect(almacenamiento.leer('k')).toBe('v')
  })

  it('si localStorage falla al escribir (cuota), sigue en memoria', () => {
    const local = { ...localStorageFalso(), setItem: () => { throw new Error('QuotaExceededError') } }
    const almacenamiento = almacenamientoSeguro({ localStorage: local })

    almacenamiento.escribir('k', 'v')
    expect(almacenamiento.leer('k')).toBe('v')
  })

  it('si localStorage falla al leer o borrar, sigue en memoria', () => {
    const lector = { ...localStorageFalso(), getItem: () => { throw new Error('x') } }
    const almacenamiento = almacenamientoSeguro({ localStorage: lector })
    expect(almacenamiento.leer('k')).toBeNull()
    almacenamiento.escribir('k', 'v')
    expect(almacenamiento.leer('k')).toBe('v')

    const borrador = { ...localStorageFalso(), removeItem: () => { throw new Error('x') } }
    const otro = almacenamientoSeguro({ localStorage: borrador })
    otro.escribir('k', 'v')
    otro.borrar('k')
    expect(otro.leer('k')).toBeNull()
  })

  it('la demo completa funciona sin localStorage', async () => {
    const almacen = crearAlmacenDemo({ almacenamiento: almacenamientoSeguro({}), ahora: () => new Date(AHORA) })
    await almacen.guardar(valida)
    expect(await almacen.cargar()).toHaveLength(9)
  })
})
