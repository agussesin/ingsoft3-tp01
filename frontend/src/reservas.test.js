import { describe, expect, it } from 'vitest'
import { SIN_CLASIFICAR } from './catalogo'
import {
  LIMITE_SUGERENCIAS,
  archivoDelLugar,
  buscarLugar,
  categoriaDeLugar,
  claveLugar,
  codigoLugar,
  construirArchivo,
  dosDigitos,
  esFechaFutura,
  fechaCorta,
  fechaParaInput,
  horaCorta,
  normalizarLugar,
  normalizarReserva,
  ordenarPorFecha,
  sugerirLugares,
  textoCantidadReservas,
  textoPersonas,
} from './reservas'

describe('lógica de reservas', () => {
  it('convierte una fecha al formato del input', () => {
    const fecha = new Date(2026, 8, 5, 20, 30)

    expect(fechaParaInput(fecha)).toBe('2026-09-05T20:30')
  })

  it('distingue una fecha futura de una pasada', () => {
    const ahora = new Date('2026-09-01T12:00:00Z')

    expect(
      esFechaFutura('2026-09-02T12:00:00Z', ahora),
    ).toBe(true)

    expect(
      esFechaFutura('2026-08-31T12:00:00Z', ahora),
    ).toBe(false)
  })

  it('normaliza los datos antes de enviarlos a la API', () => {
    const formulario = {
      nombreCliente: 'Agus',
      lugar: 'Restaurante Centro',
      fechaHora: '2026-09-05T23:00:00Z',
      cantidadPersonas: '3',
    }

    const resultado = normalizarReserva(formulario)

    expect(resultado.fechaHora).toBe('2026-09-05T23:00:00.000Z')
    expect(resultado.cantidadPersonas).toBe(3)
    expect(resultado.nombreCliente).toBe('Agus')
  })

  it.each([
    [1, '1 persona'],
    [2, '2 personas'],
    [5, '5 personas'],
  ])('formatea %i personas correctamente', (cantidad, esperado) => {
    expect(textoPersonas(cantidad)).toBe(esperado)
  })

  it('rechaza una fecha inválida', () => {
    const ahora = new Date('2026-09-01T12:00:00Z')

    const resultado = esFechaFutura('fecha-invalida', ahora)

    expect(resultado).toBe(false)
  })
})
describe('lugares y categorías', () => {
  const catalogo = [
    { id: 'restaurantes', nombre: 'Restaurantes', codigo: 'RST', lugares: ['Almacén Rivera', 'Bar Las Tipas'] },
    { id: 'bienestar', nombre: 'Bienestar', codigo: 'BIE', lugares: ['Sauna Pinar'] },
  ]

  function reserva(id, lugar, fechaHora = '2027-01-08T21:00:00Z') {
    return { id, nombreCliente: `Cliente ${id}`, lugar, fechaHora, cantidadPersonas: 2 }
  }

  it('normaliza mayúsculas, tildes y espacios', () => {
    expect(normalizarLugar('  Almacén   RIVERA ')).toBe('almacen rivera')
    expect(normalizarLugar('Güemes')).toBe('guemes')
    expect(normalizarLugar(null)).toBe('')
  })

  it('genera una clave estable e idempotente', () => {
    expect(claveLugar('Almacén Rivera')).toBe('almacen-rivera')
    expect(claveLugar('  bar / las tipas! ')).toBe('bar-las-tipas')
    expect(claveLugar(claveLugar('Almacén Rivera'))).toBe('almacen-rivera')
  })

  it('usa el texto normalizado como clave si no quedan letras latinas', () => {
    expect(claveLugar('  東京  ')).toBe('東京')
    expect(claveLugar(claveLugar('東京'))).toBe('東京')
  })

  it('deriva la categoría desde el catálogo', () => {
    expect(categoriaDeLugar('almacen rivera', catalogo)).toBe('restaurantes')
    expect(categoriaDeLugar('SAUNA PINAR', catalogo)).toBe('bienestar')
    expect(categoriaDeLugar('sauna-pinar', catalogo)).toBe('bienestar')
  })

  it('manda los lugares desconocidos a Sin clasificar, sin palabras clave', () => {
    expect(categoriaDeLugar('Lugar E2E', catalogo)).toBe('sin-clasificar')
    expect(categoriaDeLugar('Bar Nuevo', catalogo)).toBe('sin-clasificar')
  })

  it('usa el catálogo real por defecto', () => {
    expect(categoriaDeLugar('Teatro del Pasaje')).toBe('cultura')
    expect(categoriaDeLugar('Lugar E2E')).toBe('sin-clasificar')
  })

  it('ordena por fecha sin modificar el original y deja fechas inválidas al final', () => {
    const original = [
      reserva(1, 'x', '2027-01-10T10:00:00Z'),
      reserva(2, 'x', 'no-es-fecha'),
      reserva(3, 'x', '2027-01-05T10:00:00Z'),
    ]

    expect(ordenarPorFecha(original).map((r) => r.id)).toEqual([3, 1, 2])
    expect(original.map((r) => r.id)).toEqual([1, 2, 3])
  })

  it('arma el archivo con los lugares del catálogo aunque no tengan reservas', () => {
    const archivo = construirArchivo([], catalogo)

    expect(archivo.map((c) => c.id)).toEqual(['restaurantes', 'bienestar'])
    expect(archivo[0].lugares.map((l) => l.nombre)).toEqual(['Almacén Rivera', 'Bar Las Tipas'])
    expect(archivo[0].lugares[0]).toMatchObject({ clave: 'almacen-rivera', categoria: 'restaurantes', reservas: [] })
  })

  it('agrupa variantes de escritura en el lugar canónico y ordena sus reservas', () => {
    const archivo = construirArchivo([
      reserva(1, 'almacen rivera', '2027-01-15T20:00:00Z'),
      reserva(2, 'Almacén Rivera', '2027-01-08T20:00:00Z'),
    ], catalogo)

    const almacen = archivo[0].lugares[0]

    expect(almacen.nombre).toBe('Almacén Rivera')
    expect(almacen.reservas.map((r) => r.id)).toEqual([2, 1])
    expect(almacen.reservas[1].lugar).toBe('almacen rivera')
  })

  it('agrega Sin clasificar solo si hay lugares desconocidos, en orden alfabético', () => {
    const archivo = construirArchivo([
      reserva(1, 'Lugar E2E'),
      reserva(2, '  Zapatería del Puerto '),
      reserva(3, 'lugar e2e'),
      reserva(4, 'Bar Las Tipas'),
    ], catalogo)

    const sinClasificar = archivo.at(-1)

    expect(archivo).toHaveLength(3)
    expect(sinClasificar).toMatchObject({ id: 'sin-clasificar', nombre: 'Sin clasificar', codigo: 'SCL' })
    expect(sinClasificar.lugares.map((l) => l.nombre)).toEqual(['Lugar E2E', 'Zapatería del Puerto'])
    expect(sinClasificar.lugares[0].reservas.map((r) => r.id)).toEqual([1, 3])
    expect(archivo[0].lugares[1].reservas.map((r) => r.id)).toEqual([4])
  })

  it('usa el catálogo real por defecto al armar el archivo', () => {
    const archivo = construirArchivo([])

    expect(archivo.map((c) => c.id)).toEqual(['restaurantes', 'coworking', 'cultura', 'bienestar'])
  })

  it('busca un lugar por clave en el archivo', () => {
    const archivo = construirArchivo([reserva(1, 'Lugar E2E')], catalogo)

    expect(buscarLugar(archivo, 'sauna-pinar').categoria.id).toBe('bienestar')
    expect(buscarLugar(archivo, 'lugar-e2e').lugar.nombre).toBe('Lugar E2E')
    expect(buscarLugar(archivo, 'no-existe')).toBeNull()
  })
})

describe('formatos de la ficha', () => {
  it('completa con dos dígitos', () => {
    expect(dosDigitos(3)).toBe('03')
    expect(dosDigitos(12)).toBe('12')
  })

  it('arma el código de un lugar por posición', () => {
    expect(codigoLugar('RST', 0)).toBe('RST—01')
    expect(codigoLugar('SCL', 9)).toBe('SCL—10')
  })

  it.each([
    [0, '00 reservas'],
    [1, '01 reserva'],
    [12, '12 reservas'],
  ])('cuenta %i reservas', (cantidad, esperado) => {
    expect(textoCantidadReservas(cantidad)).toBe(esperado)
  })

  it('formatea hora y fecha cortas en horario local', () => {
    const fecha = new Date(2027, 0, 8, 9, 5)

    expect(horaCorta(fecha)).toBe('09:05')
    expect(fechaCorta(fecha, new Date(2027, 5, 1))).toBe('vie 08.01')
  })

  it('agrega el año solo si no es el actual', () => {
    const fecha = new Date(2027, 0, 8, 9, 5)

    expect(fechaCorta(fecha, new Date(2026, 11, 20))).toBe('vie 08.01.2027')
  })

  it('usa la fecha actual por defecto', () => {
    const hoy = new Date()

    expect(fechaCorta(hoy)).not.toMatch(/\.\d{4}$/)
  })
})

describe('catálogo guiado', () => {
  const reservas = [
    { id: 1, nombreCliente: 'Ana', lugar: 'buono', fechaHora: '2027-01-01T21:05:00Z', cantidadPersonas: 1 },
    { id: 2, nombreCliente: 'Leo', lugar: 'almacen rivera', fechaHora: '2027-01-02T21:05:00Z', cantidadPersonas: 2 },
  ]
  const archivo = construirArchivo(reservas)

  describe('dónde se archiva', () => {
    it('un lugar del catálogo va a su categoría, aunque esté escrito distinto', () => {
      expect(archivoDelLugar('  ALMACÉN   rivera ', archivo)).toMatchObject({
        categoria: { id: 'restaurantes' },
        codigo: 'RST—01',
        estado: 'catalogo',
      })
    })

    it('un lugar existente fuera del catálogo va a Sin clasificar', () => {
      expect(archivoDelLugar('Buono', archivo)).toMatchObject({
        categoria: { id: 'sin-clasificar' },
        codigo: 'SCL—01',
        estado: 'existente',
      })
    })

    it('un lugar nuevo va a Sin clasificar, sin código', () => {
      expect(archivoDelLugar('Bodegón Nuevo', archivo)).toEqual({
        categoria: SIN_CLASIFICAR,
        codigo: null,
        estado: 'nuevo',
      })
    })

    it('sin lugar no hay archivo', () => {
      expect(archivoDelLugar('   ', archivo)).toBeNull()
      expect(archivoDelLugar(undefined, archivo)).toBeNull()
    })
  })

  describe('sugerencias', () => {
    const nombres = (resultado) => resultado.lugares.map((lugar) => lugar.nombre)

    it('sin categoría ni texto no sugiere nada', () => {
      expect(sugerirLugares(archivo)).toEqual({ lugares: [], restantes: 0 })
    })

    it('con una categoría muestra todos sus lugares, con código', () => {
      const { lugares } = sugerirLugares(archivo, { categoria: 'coworking' })

      expect(lugares.map((lugar) => lugar.codigo)).toEqual(['CWK—01', 'CWK—02', 'CWK—03'])
      expect(lugares[0]).toMatchObject({
        nombre: 'Mesa Común Güemes',
        categoria: { id: 'coworking', nombre: 'Coworking' },
        elegido: false,
      })
    })

    it('incluye los lugares existentes fuera del catálogo en Sin clasificar', () => {
      expect(nombres(sugerirLugares(archivo, { categoria: 'sin-clasificar' }))).toEqual(['buono'])
    })

    it('filtra por texto sin tildes ni mayúsculas', () => {
      expect(nombres(sugerirLugares(archivo, { categoria: 'restaurantes', texto: 'CAFE' })))
        .toEqual(['Café de la Estación'])
    })

    it('sin categoría, busca en todo el fichero', () => {
      const { lugares } = sugerirLugares(archivo, { texto: 'estudio' })

      expect(lugares.map((lugar) => lugar.categoria.id)).toEqual(['coworking', 'bienestar'])
    })

    it('si el texto ya es un lugar, muestra el conjunto con ese lugar elegido', () => {
      const { lugares } = sugerirLugares(archivo, { categoria: 'restaurantes', texto: 'bar las tipas' })

      expect(lugares).toHaveLength(4)
      expect(lugares.filter((lugar) => lugar.elegido).map((lugar) => lugar.nombre))
        .toEqual(['Bar Las Tipas'])
    })

    it('un lugar ya elegido de otra categoría no vacía la lista al cambiar de filtro', () => {
      const { lugares } = sugerirLugares(archivo, { categoria: 'coworking', texto: 'Almacén Rivera' })

      expect(lugares).toHaveLength(3)
      expect(lugares.some((lugar) => lugar.elegido)).toBe(false)
    })

    it('sin categoría, un lugar ya elegido se busca y aparece marcado', () => {
      const { lugares } = sugerirLugares(archivo, { texto: 'buono' })

      expect(lugares.map((lugar) => [lugar.nombre, lugar.elegido])).toEqual([['buono', true]])
    })

    it('un texto que no coincide con la categoría no sugiere nada', () => {
      expect(sugerirLugares(archivo, { categoria: 'bienestar', texto: 'tipas' }).lugares).toEqual([])
    })

    it('sin categoría, limita la búsqueda e informa cuántos quedan', () => {
      const { lugares, restantes } = sugerirLugares(archivo, { texto: 'a' })
      const todos = archivo.flatMap((grupo) => grupo.lugares)
        .filter((lugar) => normalizarLugar(lugar.nombre).includes('a'))

      expect(lugares).toHaveLength(LIMITE_SUGERENCIAS)
      expect(restantes).toBe(todos.length - LIMITE_SUGERENCIAS)
    })
  })
})
