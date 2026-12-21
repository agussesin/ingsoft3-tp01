import { describe, expect, it, vi } from 'vitest'
import {
  ESTADO_INICIAL,
  escribirHash,
  estadoAHash,
  hashAEstado,
  navegar,
  resolverNavegacion,
} from './navegacion'
import { construirArchivo } from './reservas'

const enLugar = {
  categoria: 'restaurantes',
  panel: { modo: 'lugar', lugar: 'bar-las-tipas' },
}

describe('reducer de navegación', () => {
  it('abre una categoría y cierra cualquier panel', () => {
    expect(navegar(enLugar, { tipo: 'abrirCategoria', categoria: 'cultura' }))
      .toEqual({ categoria: 'cultura', panel: null })
  })

  it('cierra la categoría al volver a tocar su pestaña', () => {
    const abierta = { categoria: 'cultura', panel: null }

    expect(navegar(abierta, { tipo: 'abrirCategoria', categoria: 'cultura' }))
      .toEqual(ESTADO_INICIAL)
  })

  it('el breadcrumb "Fichero" vuelve al fichero cerrado', () => {
    expect(navegar(enLugar, { tipo: 'cerrarCategoria' })).toEqual(ESTADO_INICIAL)
  })

  it('el breadcrumb de categoría cierra el panel y conserva la categoría', () => {
    expect(navegar(enLugar, { tipo: 'cerrarPanel' }))
      .toEqual({ categoria: 'restaurantes', panel: null })
  })

  it('abre un lugar con su categoría', () => {
    expect(navegar(ESTADO_INICIAL, { tipo: 'abrirLugar', categoria: 'restaurantes', lugar: 'bar-las-tipas' }))
      .toEqual(enLugar)
  })

  it('después de guardar abre el panel del lugar guardado', () => {
    const enFormulario = navegar(enLugar, { tipo: 'nuevaReserva' })

    expect(navegar(enFormulario, { tipo: 'guardado', categoria: 'sin-clasificar', lugar: 'lugar-e2e' }))
      .toEqual({ categoria: 'sin-clasificar', panel: { modo: 'lugar', lugar: 'lugar-e2e' } })
  })

  it('muestra todas las reservas sin cambiar la categoría', () => {
    expect(navegar(enLugar, { tipo: 'verTodas' }))
      .toEqual({ categoria: 'restaurantes', panel: { modo: 'todas' } })
  })

  it('el formulario recuerda la vista previa y Cancelar vuelve a ella', () => {
    const editando = navegar(enLugar, { tipo: 'editar', reservaId: 4 })

    expect(editando.panel).toEqual({ modo: 'form', reservaId: 4, previo: enLugar.panel })
    expect(navegar(editando, { tipo: 'cancelar' })).toEqual(enLugar)
  })

  it('una nueva reserva sin vista previa cancela al fichero', () => {
    const nueva = navegar(ESTADO_INICIAL, { tipo: 'nuevaReserva' })

    expect(nueva.panel).toEqual({ modo: 'form', reservaId: null, previo: null })
    expect(navegar(nueva, { tipo: 'cancelar' })).toEqual(ESTADO_INICIAL)
  })

  it('un formulario abierto desde otro conserva la vista original', () => {
    const editando = navegar(enLugar, { tipo: 'editar', reservaId: 4 })
    const nueva = navegar(editando, { tipo: 'nuevaReserva' })

    expect(nueva.panel.previo).toEqual(enLugar.panel)
  })

  it('Esc vuelve un nivel: formulario, panel, categoría', () => {
    const editando = navegar(enLugar, { tipo: 'editar', reservaId: 4 })
    const paso1 = navegar(editando, { tipo: 'volverUnNivel' })
    const paso2 = navegar(paso1, { tipo: 'volverUnNivel' })
    const paso3 = navegar(paso2, { tipo: 'volverUnNivel' })

    expect(paso1).toEqual(enLugar)
    expect(paso2).toEqual({ categoria: 'restaurantes', panel: null })
    expect(paso3).toEqual(ESTADO_INICIAL)
  })

  it('restaura un estado completo', () => {
    expect(navegar(ESTADO_INICIAL, { tipo: 'restaurar', estado: enLugar })).toEqual(enLugar)
  })

  it('ignora acciones desconocidas', () => {
    expect(navegar(enLugar, { tipo: 'otra' })).toBe(enLugar)
  })
})

describe('estado en el hash', () => {
  it('serializa cada vista', () => {
    expect(estadoAHash(ESTADO_INICIAL)).toBe('')
    expect(estadoAHash({ categoria: 'cultura', panel: null })).toBe('#/categoria/cultura')
    expect(estadoAHash(enLugar)).toBe('#/lugar/bar-las-tipas')
    expect(estadoAHash({ categoria: null, panel: { modo: 'todas' } })).toBe('#/todas')
  })

  it('el formulario se guarda como su vista previa', () => {
    const editando = navegar(enLugar, { tipo: 'editar', reservaId: 4 })
    const nueva = navegar({ categoria: 'cultura', panel: null }, { tipo: 'nuevaReserva' })

    expect(estadoAHash(editando)).toBe('#/lugar/bar-las-tipas')
    expect(estadoAHash(nueva)).toBe('#/categoria/cultura')
  })

  it('codifica claves con caracteres especiales', () => {
    const estado = { categoria: 'sin-clasificar', panel: { modo: 'lugar', lugar: '東京' } }

    expect(hashAEstado(estadoAHash(estado))).toEqual(estado)
  })

  it('lee un lugar y deriva su categoría', () => {
    expect(hashAEstado('#/lugar/bar-las-tipas')).toEqual(enLugar)
    expect(hashAEstado('#/lugar/lugar-editado-e2e')).toEqual({
      categoria: 'sin-clasificar',
      panel: { modo: 'lugar', lugar: 'lugar-editado-e2e' },
    })
  })

  it('lee todas y las categorías conocidas', () => {
    expect(hashAEstado('#/todas')).toEqual({ categoria: null, panel: { modo: 'todas' } })
    expect(hashAEstado('#/categoria/bienestar')).toEqual({ categoria: 'bienestar', panel: null })
    expect(hashAEstado('#/categoria/sin-clasificar')).toEqual({ categoria: 'sin-clasificar', panel: null })
  })

  it.each([
    [''],
    [null],
    ['#'],
    ['#todas'],
    ['#/todas/extra'],
    ['#/lugar/'],
    ['#/lugar/a/b'],
    ['#/categoria/inventada'],
    ['#/lugar/%E0%A4%A'],
    ['#/otra/cosa'],
  ])('vuelve al inicio con un hash inválido: %s', (hash) => {
    expect(hashAEstado(hash)).toEqual(ESTADO_INICIAL)
  })

  it('escribe el hash con replaceState, sin agregar historial', () => {
    const historia = { state: { previo: true }, replaceState: vi.fn() }
    const ubicacion = { hash: '', pathname: '/', search: '' }

    escribirHash(enLugar, historia, ubicacion)

    expect(historia.replaceState)
      .toHaveBeenCalledWith({ previo: true }, '', '#/lugar/bar-las-tipas')
  })

  it('limpia el hash al volver al inicio conservando ruta y query', () => {
    const historia = { state: null, replaceState: vi.fn() }
    const ubicacion = { hash: '#/todas', pathname: '/', search: '?x=1' }

    escribirHash(ESTADO_INICIAL, historia, ubicacion)

    expect(historia.replaceState).toHaveBeenCalledWith(null, '', '/?x=1')
  })

  it('no reescribe si el hash no cambió', () => {
    const historia = { state: null, replaceState: vi.fn() }

    escribirHash(enLugar, historia, { hash: '#/lugar/bar-las-tipas', pathname: '/', search: '' })

    expect(historia.replaceState).not.toHaveBeenCalled()
  })
})

describe('navegación contra los datos', () => {
  const reserva = (lugar) => ({ id: 1, nombreCliente: 'A', lugar, fechaHora: '2027-01-08T21:00:00Z', cantidadPersonas: 2 })
  const conDesconocido = construirArchivo([reserva('Lugar E2E')])
  const sinDesconocido = construirArchivo([])
  const enDesconocido = { categoria: 'sin-clasificar', panel: { modo: 'lugar', lugar: 'lugar-e2e' } }

  it('no cambia nada mientras se cargan los datos', () => {
    expect(resolverNavegacion(enDesconocido, sinDesconocido, true)).toBe(enDesconocido)
  })

  it('conserva un estado que existe', () => {
    expect(resolverNavegacion(enDesconocido, conDesconocido, false)).toBe(enDesconocido)
    expect(resolverNavegacion(enLugar, sinDesconocido, false)).toBe(enLugar)
  })

  it('cierra un lugar y una categoría que ya no existen', () => {
    expect(resolverNavegacion(enDesconocido, sinDesconocido, false)).toEqual(ESTADO_INICIAL)
  })

  it('cierra un lugar desconocido pero conserva su categoría si sigue existiendo', () => {
    const otro = { categoria: 'sin-clasificar', panel: { modo: 'lugar', lugar: 'no-existe' } }

    expect(resolverNavegacion(otro, conDesconocido, false))
      .toEqual({ categoria: 'sin-clasificar', panel: null })
  })

  it('resuelve la vista previa de un formulario', () => {
    const editando = navegar(enDesconocido, { tipo: 'editar', reservaId: 1 })

    expect(resolverNavegacion(editando, sinDesconocido, false)).toEqual({
      categoria: null,
      panel: { modo: 'form', reservaId: 1, previo: null },
    })
  })

  it('conserva el mismo formulario si su vista previa existe', () => {
    const editando = navegar(enDesconocido, { tipo: 'editar', reservaId: 1 })

    expect(resolverNavegacion(editando, conDesconocido, false)).toBe(editando)
  })

  it('conserva todas las reservas', () => {
    const todas = { categoria: null, panel: { modo: 'todas' } }

    expect(resolverNavegacion(todas, sinDesconocido, false)).toBe(todas)
  })
})
