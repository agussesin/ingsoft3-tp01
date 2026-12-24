import { describe, expect, it } from 'vitest'
import { MODO_DEMO, MODO_REAL, esModoDemo, leerModo, modoActual } from './modo'

describe('leerModo', () => {
  it('solo «demo» activa la demo', () => {
    expect(leerModo({ modo: 'demo' })).toBe(MODO_DEMO)
  })

  it.each([
    ['configuración ausente', undefined],
    ['configuración nula', null],
    ['sin modo', {}],
    ['modo real', { modo: 'real' }],
    ['mayúsculas', { modo: 'DEMO' }],
    ['con espacios', { modo: ' demo ' }],
    ['valor desconocido', { modo: 'prueba' }],
    ['tipo incorrecto', { modo: true }],
  ])('%s equivale a «real»', (_, configuracion) => {
    expect(leerModo(configuracion)).toBe(MODO_REAL)
  })
})

describe('modoActual', () => {
  it('lee la configuración que entrega el servidor', () => {
    expect(modoActual({ __SITIO__: { modo: 'demo' } })).toBe(MODO_DEMO)
    expect(modoActual({ __SITIO__: { modo: 'real' } })).toBe(MODO_REAL)
    expect(modoActual({})).toBe(MODO_REAL)
    expect(modoActual(undefined)).toBe(MODO_REAL)
  })

  it('usa globalThis por defecto (en los tests no hay /config.js: modo real)', () => {
    expect(modoActual()).toBe(MODO_REAL)
    expect(esModoDemo()).toBe(false)
  })

  it('ignora la URL, el hash y localStorage: no se puede cambiar desde el navegador', () => {
    const almacenamiento = { getItem: () => 'real', setItem() {} }
    const enDemo = {
      __SITIO__: { modo: 'demo' },
      location: { search: '?modo=real&demo=0', hash: '#modo=real' },
      localStorage: almacenamiento,
    }
    const enReal = {
      __SITIO__: { modo: 'real' },
      location: { search: '?modo=demo', hash: '#modo=demo' },
      localStorage: { ...almacenamiento, getItem: () => 'demo' },
    }

    expect(esModoDemo(enDemo)).toBe(true)
    expect(esModoDemo(enReal)).toBe(false)
  })
})
