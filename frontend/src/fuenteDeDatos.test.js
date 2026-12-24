import { afterEach, describe, expect, it, vi } from 'vitest'
import { crearFuenteDeDatos, fuenteApi } from './fuenteDeDatos'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.resetModules()
})

describe('crearFuenteDeDatos', () => {
  it('en modo real usa la API, sin «restablecer»', () => {
    const fuente = crearFuenteDeDatos({ demo: false })

    expect(fuente).toBe(fuenteApi)
    expect(fuente.demo).toBe(false)
    expect(fuente.restablecer).toBeUndefined()
  })

  it('por defecto (sin /config.js en los tests) usa la API', () => {
    expect(crearFuenteDeDatos()).toBe(fuenteApi)
  })

  it('en modo demo delega todo en el almacén y nunca usa la red', async () => {
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    const almacen = {
      cargar: vi.fn().mockResolvedValue(['r']),
      guardar: vi.fn().mockResolvedValue(),
      eliminar: vi.fn().mockResolvedValue(),
      restablecer: vi.fn().mockResolvedValue(),
    }
    const fuente = crearFuenteDeDatos({ demo: true, crearAlmacen: () => almacen })

    expect(fuente.demo).toBe(true)
    expect(await fuente.cargar()).toEqual(['r'])
    await fuente.guardar({ a: 1 })
    await fuente.guardar({ a: 2 }, 5)
    await fuente.eliminar(5)
    await fuente.restablecer()

    expect(almacen.guardar).toHaveBeenNthCalledWith(1, { a: 1 }, null)
    expect(almacen.guardar).toHaveBeenNthCalledWith(2, { a: 2 }, 5)
    expect(almacen.eliminar).toHaveBeenCalledWith(5)
    expect(almacen.restablecer).toHaveBeenCalledOnce()
    expect(fetch).not.toHaveBeenCalled()
  })

  it('la fuente de la API llama a /api/reservas con los mismos métodos de siempre', async () => {
    const fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => [] })
    vi.stubGlobal('fetch', fetch)

    await fuenteApi.cargar()
    await fuenteApi.guardar({ nombreCliente: 'a' })
    await fuenteApi.guardar({ nombreCliente: 'a' }, 7)
    await fuenteApi.eliminar(7)

    expect(fetch.mock.calls.map(([url, opciones]) => [url, opciones?.method ?? 'GET'])).toEqual([
      ['/api/reservas', 'GET'],
      ['/api/reservas', 'POST'],
      ['/api/reservas/7', 'PUT'],
      ['/api/reservas/7', 'DELETE'],
    ])
  })

  it('en modo demo con el almacén real, guardar no hace ningún pedido', async () => {
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    const fuente = crearFuenteDeDatos({ demo: true })

    const antes = (await fuente.cargar()).length
    await fuente.guardar({
      nombreCliente: 'Revisión demo',
      lugar: 'Folio',
      fechaHora: new Date(Date.now() + 86_400_000).toISOString(),
      cantidadPersonas: 2,
    })

    expect((await fuente.cargar()).length).toBe(antes + 1)
    expect(fetch).not.toHaveBeenCalled()
  })
})

describe('catálogo según el modo', () => {
  it('en modo real exporta el catálogo real', async () => {
    const { CATEGORIAS, CATEGORIAS_REALES } = await import('./catalogo')
    expect(CATEGORIAS).toBe(CATEGORIAS_REALES)
  })

  it('en modo demo exporta el catálogo de la demo', async () => {
    vi.stubGlobal('__SITIO__', { modo: 'demo' })
    vi.resetModules()
    const { CATEGORIAS } = await import('./catalogo')
    const { CATEGORIAS_DEMO } = await import('./demo/datos')

    expect(CATEGORIAS).toBe(CATEGORIAS_DEMO)
  })
})
