// Datos de la demo pública: lugares, nombres y reservas ficticios (propuesta «Página»).
// Solo datos y una función pura; el almacén por visitante y su conexión llegan en etapas
// posteriores. Las categorías conservan los mismos `id` y `codigo` que el catálogo real,
// para que la navegación y los hashes (`#/categoria/<id>`) funcionen igual en los dos modos.

export const CATEGORIAS_DEMO = [
  {
    id: 'restaurantes',
    nombre: 'Restaurantes',
    codigo: 'RST',
    lugares: ['Cursiva', 'Comedor Versalita', 'Bistró Interlínea', 'Bar Cícero'],
  },
  {
    id: 'coworking',
    nombre: 'Coworking',
    codigo: 'CWK',
    lugares: ['Folio', 'Estudio Pliego', 'Retícula'],
  },
  {
    id: 'cultura',
    nombre: 'Cultura y eventos',
    codigo: 'CUL',
    lugares: ['Galería Colofón', 'Sala Prólogo', 'Archivo Índice'],
  },
  {
    id: 'bienestar',
    nombre: 'Bienestar',
    codigo: 'BIE',
    lugares: ['Casa Respiro', 'Estudio Tilde', 'Baños Marfil'],
  },
]

// Fuera del catálogo a propósito: muestra cómo se archiva un lugar en «Sin clasificar».
export const LUGAR_FUERA_DEL_CATALOGO = 'Terraza Norte'

// Plantilla de las reservas iniciales: día relativo a hoy, hora local y cantidad.
// Cada categoría tiene al menos una reserva; varias fichas (por ejemplo «Baños Marfil»)
// quedan vacías a propósito, para que el visitante vea ese estado y pueda completarlas.
const PLANTILLA = [
  { nombreCliente: 'Lucía Altamirano', lugar: 'Cursiva', dias: 1, hora: [21, 30], cantidadPersonas: 2 },
  { nombreCliente: 'Martín Ceballos', lugar: 'Comedor Versalita', dias: 2, hora: [13, 0], cantidadPersonas: 4 },
  { nombreCliente: 'Valentina Moyano', lugar: 'Bar Cícero', dias: 4, hora: [19, 30], cantidadPersonas: 6 },
  { nombreCliente: 'Joaquín Bustos', lugar: 'Estudio Pliego', dias: 3, hora: [9, 30], cantidadPersonas: 1 },
  { nombreCliente: 'Paula Ferreyra', lugar: 'Sala Prólogo', dias: 7, hora: [20, 0], cantidadPersonas: 3 },
  { nombreCliente: 'Tomás Agüero', lugar: 'Galería Colofón', dias: 12, hora: [18, 0], cantidadPersonas: 2 },
  { nombreCliente: 'Carolina Peralta', lugar: 'Casa Respiro', dias: 5, hora: [8, 0], cantidadPersonas: 1 },
  { nombreCliente: 'Nicolás Oliva', lugar: LUGAR_FUERA_DEL_CATALOGO, dias: 21, hora: [21, 0], cantidadPersonas: 8 },
]

// Devuelve reservas con la misma forma que la API. Las fechas se calculan desde `ahora`
// (en la hora local del visitante), así que nunca vencen: siempre son de 1 a 21 días después.
export function reservasIniciales(ahora = new Date()) {
  return PLANTILLA.map(({ dias, hora, ...reserva }, indice) => {
    const fecha = new Date(ahora)
    fecha.setDate(fecha.getDate() + dias)
    fecha.setHours(hora[0], hora[1], 0, 0)

    return { id: indice + 1, ...reserva, fechaHora: fecha.toISOString() }
  })
}
