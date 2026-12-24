// Catálogo explícito del fichero. Solo datos: la derivación vive en reservas.js.
// La API no conoce categorías; se deducen del campo `lugar` comparando con estos nombres.
// En la demo pública se usa el catálogo ficticio de demo/datos.js (mismas categorías).
import { CATEGORIAS_DEMO } from './demo/datos'
import { esModoDemo } from './modo'

export const SIN_CLASIFICAR = {
  id: 'sin-clasificar',
  nombre: 'Sin clasificar',
  codigo: 'SCL',
}

export const CATEGORIAS_REALES = [
  {
    id: 'restaurantes',
    nombre: 'Restaurantes',
    codigo: 'RST',
    lugares: [
      'Almacén Rivera',
      'Terraza del Parque',
      'Bar Las Tipas',
      'Café de la Estación',
    ],
  },
  {
    id: 'coworking',
    nombre: 'Coworking',
    codigo: 'CWK',
    lugares: [
      'Mesa Común Güemes',
      'Estudio Nueve',
      'La Planta Alta',
    ],
  },
  {
    id: 'cultura',
    nombre: 'Cultura y eventos',
    codigo: 'CUL',
    lugares: [
      'Sala de Lectura del Centro Cultural Norte',
      'Teatro del Pasaje',
      'Galería Vidrio',
    ],
  },
  {
    id: 'bienestar',
    nombre: 'Bienestar',
    codigo: 'BIE',
    lugares: [
      'Casa de Baños del Sur',
      'Estudio de Yoga Ombú',
      'Sauna Pinar',
    ],
  },
]

// El modo se fija al cargar la página (viene de /config.js) y no cambia durante la sesión.
export const CATEGORIAS = esModoDemo() ? CATEGORIAS_DEMO : CATEGORIAS_REALES
