export const API_URL = '/api/reservas'

export const ERROR_CARGAR = 'No se pudieron cargar las reservas.'
export const ERROR_GUARDAR = 'No se pudo guardar la reserva.'
export const ERROR_ELIMINAR = 'No se pudo eliminar la reserva.'

const pedirConFetch = (url, opciones) => fetch(url, opciones)

// Un fallo de red («Failed to fetch», «Load failed») o una respuesta que no es JSON
// (p. ej., la página HTML de un proxy caído) se informa con el mensaje de la operación,
// nunca con el texto técnico del navegador. El error original queda en `cause`.
async function intentar(operacion, mensaje) {
  try {
    return await operacion()
  } catch (problema) {
    throw new Error(mensaje, { cause: problema })
  }
}

export async function traerJson(url) {
  const respuesta = await intentar(() => fetch(url), ERROR_CARGAR)

  if (!respuesta.ok) {
    throw new Error(ERROR_CARGAR)
  }

  return intentar(() => respuesta.json(), ERROR_CARGAR)
}

export async function cargarReservasDesdeApi(traer = traerJson) {
  return traer(API_URL)
}

// `id` null crea (POST); un id edita (PUT).
export async function guardarReservaEnApi(
  datos,
  id = null,
  pedir = pedirConFetch,
) {
  const estaEditando = id !== null

  const respuesta = await intentar(() => pedir(
    estaEditando ? `${API_URL}/${id}` : API_URL,
    {
      method: estaEditando ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(datos),
    },
  ), ERROR_GUARDAR)

  if (!respuesta.ok) {
    throw new Error(ERROR_GUARDAR)
  }
}

export async function eliminarReservaEnApi(id, pedir = pedirConFetch) {
  const respuesta = await intentar(() => pedir(`${API_URL}/${id}`, {
    method: 'DELETE',
  }), ERROR_ELIMINAR)

  if (!respuesta.ok) {
    throw new Error(ERROR_ELIMINAR)
  }
}
