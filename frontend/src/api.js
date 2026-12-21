export const API_URL = '/api/reservas'

const pedirConFetch = (url, opciones) => fetch(url, opciones)

export async function traerJson(url) {
  const respuesta = await fetch(url)

  if (!respuesta.ok) {
    throw new Error('No se pudieron cargar las reservas.')
  }

  return respuesta.json()
}

export async function cargarReservasDesdeApi(traer = traerJson) {
  return traer(API_URL)
}

// `id` null crea (POST); un id edita (PUT). Los errores de red se propagan tal cual.
export async function guardarReservaEnApi(
  datos,
  id = null,
  pedir = pedirConFetch,
) {
  const estaEditando = id !== null

  const respuesta = await pedir(
    estaEditando ? `${API_URL}/${id}` : API_URL,
    {
      method: estaEditando ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(datos),
    },
  )

  if (!respuesta.ok) {
    throw new Error('No se pudo guardar la reserva.')
  }
}

export async function eliminarReservaEnApi(id, pedir = pedirConFetch) {
  const respuesta = await pedir(`${API_URL}/${id}`, {
    method: 'DELETE',
  })

  if (!respuesta.ok) {
    throw new Error('No se pudo eliminar la reserva.')
  }
}
