// Elige de dónde salen las reservas: la API real (QA, local) o el almacén por visitante
// (demo pública). Las dos fuentes exponen la misma interfaz, así que App no las distingue.
import { cargarReservasDesdeApi, eliminarReservaEnApi, guardarReservaEnApi } from './api'
import { crearAlmacenDemo } from './demo/almacen'
import { esModoDemo } from './modo'

export const fuenteApi = {
  demo: false,
  cargar: () => cargarReservasDesdeApi(),
  guardar: (datos, id = null) => guardarReservaEnApi(datos, id),
  eliminar: (id) => eliminarReservaEnApi(id),
}

export function crearFuenteDeDatos({ demo = esModoDemo(), crearAlmacen = crearAlmacenDemo } = {}) {
  if (!demo) {
    return fuenteApi
  }

  const almacen = crearAlmacen()

  return {
    demo: true,
    cargar: () => almacen.cargar(),
    guardar: (datos, id = null) => almacen.guardar(datos, id),
    eliminar: (id) => almacen.eliminar(id),
    restablecer: () => almacen.restablecer(),
  }
}
