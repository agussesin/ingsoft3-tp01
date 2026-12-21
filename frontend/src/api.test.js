import { describe, expect, it, vi } from 'vitest'
import {
  cargarReservasDesdeApi,
  eliminarReservaEnApi,
  guardarReservaEnApi,
  traerJson,
} from './api'

const datos = {
  nombreCliente: 'Agus',
  lugar: 'Bar Las Tipas',
  fechaHora: '2027-01-08T21:00:00.000Z',
  cantidadPersonas: 2,
}

function respuesta(ok, cuerpo = null) {
  return { ok, json: vi.fn().mockResolvedValue(cuerpo) }
}

describe('API de reservas', () => {
  it('pide las reservas a la ruta correcta', async () => {
    // Arrange
    const traer = vi.fn().mockResolvedValue([])

    // Act
    await cargarReservasDesdeApi(traer)

    // Assert
    expect(traer).toHaveBeenCalledWith('/api/reservas')
  })

  it('devuelve el JSON cuando la respuesta es correcta', async () => {
    const fetchFalso = vi.fn().mockResolvedValue(respuesta(true, [{ id: 1 }]))
    vi.stubGlobal('fetch', fetchFalso)

    await expect(traerJson('/api/reservas')).resolves.toEqual([{ id: 1 }])
    expect(fetchFalso).toHaveBeenCalledWith('/api/reservas')

    vi.unstubAllGlobals()
  })

  it('informa el error de carga con el mensaje exacto', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respuesta(false)))

    await expect(traerJson('/api/reservas'))
      .rejects.toThrow('No se pudieron cargar las reservas.')

    vi.unstubAllGlobals()
  })

  it('crea una reserva con POST a la ruta relativa', async () => {
    const pedir = vi.fn().mockResolvedValue(respuesta(true))

    await guardarReservaEnApi(datos, null, pedir)

    expect(pedir).toHaveBeenCalledWith('/api/reservas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    })
  })

  it('edita una reserva con PUT a su id', async () => {
    const pedir = vi.fn().mockResolvedValue(respuesta(true))

    await guardarReservaEnApi(datos, 7, pedir)

    expect(pedir).toHaveBeenCalledWith('/api/reservas/7', expect.objectContaining({
      method: 'PUT',
      body: JSON.stringify(datos),
    }))
  })

  it('envía el nombre sin recortar', async () => {
    const pedir = vi.fn().mockResolvedValue(respuesta(true))

    await guardarReservaEnApi({ ...datos, nombreCliente: '   ' }, null, pedir)

    expect(JSON.parse(pedir.mock.calls[0][1].body).nombreCliente).toBe('   ')
  })

  it('informa el error de guardado con el mensaje exacto', async () => {
    const pedir = vi.fn().mockResolvedValue(respuesta(false))

    await expect(guardarReservaEnApi(datos, null, pedir))
      .rejects.toThrow('No se pudo guardar la reserva.')
  })

  it('propaga los errores de red sin cambiarlos', async () => {
    const pedir = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'))

    await expect(guardarReservaEnApi(datos, null, pedir))
      .rejects.toThrow('Failed to fetch')
  })

  it('usa fetch global por defecto al guardar y eliminar', async () => {
    const fetchFalso = vi.fn().mockResolvedValue(respuesta(true))
    vi.stubGlobal('fetch', fetchFalso)

    await guardarReservaEnApi(datos)
    await eliminarReservaEnApi(3)

    expect(fetchFalso.mock.calls.map(([url, { method }]) => [url, method]))
      .toEqual([['/api/reservas', 'POST'], ['/api/reservas/3', 'DELETE']])

    vi.unstubAllGlobals()
  })

  it('elimina una reserva con DELETE a su id', async () => {
    const pedir = vi.fn().mockResolvedValue(respuesta(true))

    await eliminarReservaEnApi(5, pedir)

    expect(pedir).toHaveBeenCalledWith('/api/reservas/5', { method: 'DELETE' })
  })

  it('informa el error de borrado con el mensaje exacto', async () => {
    const pedir = vi.fn().mockResolvedValue(respuesta(false))

    await expect(eliminarReservaEnApi(5, pedir))
      .rejects.toThrow('No se pudo eliminar la reserva.')
  })
})
