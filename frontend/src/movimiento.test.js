import { describe, expect, it } from 'vitest'
import {
  TIEMPOS,
  clavePanel,
  planEscena,
  planFichas,
  retardoEscalonado,
  tipoDeTransicion,
} from './movimiento'

const fichero = { categoria: null, panel: null }
const restaurantes = { categoria: 'restaurantes', panel: null }
const cultura = { categoria: 'cultura', panel: null }
const lugar = { categoria: 'restaurantes', panel: { modo: 'lugar', lugar: 'almacen-rivera' } }
const todas = { categoria: null, panel: { modo: 'todas' } }
const nueva = { categoria: null, panel: { modo: 'form', reservaId: null, previo: null } }

describe('tipo de transición', () => {
  it('distingue fichas de categoría', () => {
    expect(tipoDeTransicion(fichero, restaurantes)).toBe('sacarFichas')
    expect(tipoDeTransicion(restaurantes, fichero)).toBe('guardarFichas')
    expect(tipoDeTransicion(restaurantes, cultura)).toBe('cambiarCategoria')
    expect(tipoDeTransicion(restaurantes, restaurantes)).toBe('ninguna')
  })

  it('distingue la mesa y las hojas', () => {
    expect(tipoDeTransicion(restaurantes, lugar)).toBe('abrir')
    expect(tipoDeTransicion(lugar, restaurantes)).toBe('cerrar')
    expect(tipoDeTransicion(lugar, todas)).toBe('cambiarHoja')
    expect(tipoDeTransicion(todas, todas)).toBe('ninguna')
  })

  it('ignora la vista previa del formulario', () => {
    const desdeLugar = { ...nueva, panel: { ...nueva.panel, previo: lugar.panel } }

    expect(tipoDeTransicion(nueva, desdeLugar)).toBe('ninguna')
    expect(clavePanel(nueva.panel)).toBe(clavePanel(desdeLugar.panel))
    expect(clavePanel(null)).toBe('')
  })
})

describe('plan de fichas', () => {
  it('limita el escalonado', () => {
    expect(retardoEscalonado(0, 50)).toBe(0)
    expect(retardoEscalonado(2, 50)).toBe(100)
    expect(retardoEscalonado(9, 50)).toBe(150)
  })

  it('cambiar de categoría dura entre 550 y 650 ms con cuatro fichas', () => {
    const { total } = planFichas('cambiarCategoria', { antes: 4, despues: 4 })

    expect(total).toBeGreaterThanOrEqual(550)
    expect(total).toBeLessThanOrEqual(650)
  })

  it('nunca supera 650 ms, aunque la categoría sea larga', () => {
    for (let antes = 1; antes <= 12; antes++) {
      for (let despues = 1; despues <= 12; despues++) {
        expect(planFichas('cambiarCategoria', { antes, despues }).total).toBeLessThanOrEqual(650)
      }
    }
  })

  it('las fichas nuevas empiezan cuando las anteriores casi entraron', () => {
    const { guardar, sacar } = planFichas('cambiarCategoria', { antes: 4, despues: 3 })
    const finGuardar = Math.max(...guardar.map((f) => f.retardo + f.duracion))
    const inicioSacar = Math.min(...sacar.map((f) => f.retardo))

    expect(inicioSacar).toBe(finGuardar - 40)
  })

  it('guarda en orden inverso', () => {
    const { guardar } = planFichas('guardarFichas', { antes: 3 })

    expect(guardar.map((f) => f.retardo)).toEqual([50, 25, 0])
  })

  it('al abrir una categoría espera al cajón y dura unos 550 ms', () => {
    const { sacar, total } = planFichas('sacarFichas', { despues: 4 })

    expect(sacar[0].retardo).toBe(TIEMPOS.sacar.espera)
    expect(total).toBe(550)
  })

  it('al cerrar, la pista aparece cuando las fichas ya entraron', () => {
    const plan = planFichas('guardarFichas', { antes: 4 })

    expect(plan.sacar).toEqual([])
    expect(plan.pista.retardo).toBe(255 - 60)
    expect(plan.total).toBeLessThanOrEqual(400)
  })

  it('en la pila plana guardar es inmediato', () => {
    const cambio = planFichas('cambiarCategoria', { antes: 4, despues: 4, plano: true })
    const cierre = planFichas('guardarFichas', { antes: 4, plano: true })

    expect(cambio.guardar).toEqual([])
    expect(cambio.sacar[0].retardo).toBe(0)
    expect(cambio.total).toBe(360)
    expect(cierre.pista.retardo).toBe(0)
  })

  it('no planifica nada para la mesa ni para las hojas', () => {
    expect(planFichas('abrir', { antes: 4, despues: 4 }).total).toBe(0)
    expect(planFichas('ninguna').total).toBe(0)
  })
})

describe('plan de la escena', () => {
  it('mesa ↔ hoja dura unos 540 ms en desktop', () => {
    expect(planEscena('abrir').total).toBe(540)
    expect(planEscena('cerrar').total).toBeLessThanOrEqual(540)
    expect(planEscena('cerrar').total).toBeGreaterThanOrEqual(480)
  })

  it('el cambio entre hojas es más corto', () => {
    expect(planEscena('cambiarHoja').total).toBeLessThan(planEscena('abrir').total)
    expect(planEscena('cambiarHoja').total).toBeLessThanOrEqual(450)
  })

  it('al abrir, la hoja sube mientras la mesa baja', () => {
    const { mesa, hoja } = planEscena('abrir').piezas

    expect(hoja.retardo).toBeLessThan(mesa.retardo + mesa.duracion)
  })

  it('al cerrar, la mesa vuelve mientras la hoja baja', () => {
    const { mesa, hoja } = planEscena('cerrar').piezas

    expect(mesa.retardo).toBeLessThan(hoja.retardo + hoja.duracion)
  })

  it('en una columna todo es más corto y solo entra lo nuevo', () => {
    expect(planEscena('abrir', false).total).toBe(280)
    expect(Object.keys(planEscena('cerrar', false).piezas)).toEqual(['mesa'])
    expect(planEscena('cambiarHoja', false).total).toBe(240)
  })

  it('no hay escena para las fichas de categoría', () => {
    expect(planEscena('sacarFichas').total).toBe(0)
  })
})
