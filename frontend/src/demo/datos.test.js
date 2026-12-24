import { describe, expect, it } from 'vitest'
import { CATEGORIAS_REALES, SIN_CLASIFICAR } from '../catalogo'
import { categoriaDeLugar, construirArchivo, normalizarLugar } from '../reservas'
import {
  CATEGORIAS_DEMO,
  LUGAR_FUERA_DEL_CATALOGO,
  reservasIniciales,
} from './datos'

const AHORA = new Date(2026, 11, 22, 15, 0)
const UN_ANIO_MS = 366 * 86_400_000

describe('catálogo de la demo', () => {
  it('conserva las categorías del catálogo real (id, nombre y código)', () => {
    const forma = (categorias) =>
      categorias.map(({ id, nombre, codigo }) => ({ id, nombre, codigo }))

    expect(forma(CATEGORIAS_DEMO)).toEqual(forma(CATEGORIAS_REALES))
  })

  it('no repite lugares ni comparte nombres con el catálogo real', () => {
    const demo = CATEGORIAS_DEMO.flatMap((c) => c.lugares).map(normalizarLugar)
    const reales = new Set(CATEGORIAS_REALES.flatMap((c) => c.lugares).map(normalizarLugar))

    expect(new Set(demo).size).toBe(demo.length)
    expect(demo.filter((lugar) => reales.has(lugar))).toEqual([])
  })

  it('deja el lugar de ejemplo fuera del catálogo', () => {
    expect(categoriaDeLugar(LUGAR_FUERA_DEL_CATALOGO, CATEGORIAS_DEMO)).toBe(SIN_CLASIFICAR.id)
  })
})

describe('reservasIniciales', () => {
  const reservas = reservasIniciales(AHORA)

  it('tiene la misma forma que una reserva de la API', () => {
    expect(reservas).toHaveLength(8)
    for (const reserva of reservas) {
      expect(Object.keys(reserva).sort()).toEqual(
        ['cantidadPersonas', 'fechaHora', 'id', 'lugar', 'nombreCliente'],
      )
      expect(new Date(reserva.fechaHora).toISOString()).toBe(reserva.fechaHora)
    }
    expect(reservas.map((r) => r.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
  })

  it('cumple las reglas que valida el backend', () => {
    for (const r of reservas) {
      const fecha = new Date(r.fechaHora).getTime()

      expect(r.nombreCliente.trim()).not.toBe('')
      expect(r.nombreCliente.length).toBeLessThanOrEqual(100)
      expect(r.lugar.trim()).not.toBe('')
      expect(r.lugar.length).toBeLessThanOrEqual(100)
      expect(Number.isInteger(r.cantidadPersonas)).toBe(true)
      expect(r.cantidadPersonas).toBeGreaterThanOrEqual(1)
      expect(r.cantidadPersonas).toBeLessThanOrEqual(20)
      expect(fecha).toBeGreaterThan(AHORA.getTime())
      expect(fecha).toBeLessThanOrEqual(AHORA.getTime() + UN_ANIO_MS)
    }
  })

  it('siempre queda en el futuro, aunque sea casi medianoche del 31 de diciembre', () => {
    const tarde = new Date(2026, 11, 31, 23, 59, 59)

    for (const r of reservasIniciales(tarde)) {
      expect(new Date(r.fechaHora).getTime()).toBeGreaterThan(tarde.getTime())
    }
  })

  it('es determinista para un mismo momento', () => {
    expect(reservasIniciales(new Date(AHORA))).toEqual(reservas)
  })

  it('cubre las cuatro categorías, deja una ficha vacía y una reserva sin clasificar', () => {
    const archivo = construirArchivo(reservas, CATEGORIAS_DEMO)
    const reservasDe = (categoria) =>
      categoria.lugares.reduce((total, lugar) => total + lugar.reservas.length, 0)
    const vacios = archivo
      .flatMap((categoria) => categoria.lugares)
      .filter((lugar) => lugar.reservas.length === 0)
      .map((lugar) => lugar.nombre)
    const sinClasificar = archivo.find((c) => c.id === SIN_CLASIFICAR.id)

    expect(archivo.map((c) => c.id)).toEqual([
      ...CATEGORIAS_DEMO.map((c) => c.id),
      SIN_CLASIFICAR.id,
    ])
    expect(archivo.slice(0, 4).every((categoria) => reservasDe(categoria) > 0)).toBe(true)
    expect(vacios).toContain('Baños Marfil')
    expect(sinClasificar.lugares.map((l) => l.nombre)).toEqual([LUGAR_FUERA_DEL_CATALOGO])
    expect(archivo.reduce((total, c) => total + reservasDe(c), 0)).toBe(reservas.length)
  })
})
