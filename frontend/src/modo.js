// Modo de la interfaz: «real» (API) o «demo» (almacén por visitante).
// La única fuente es la configuración que entrega el servidor en /config.js (window.__SITIO__),
// generada por Nginx desde SITIO_MODO. A propósito, no se leen parámetros de URL, hash,
// localStorage ni cookies: desde el navegador no se puede activar ni desactivar la demo.
// Cualquier valor que no sea exactamente «demo» (o una configuración ausente) es «real».

export const MODO_REAL = 'real'
export const MODO_DEMO = 'demo'

export function leerModo(configuracion) {
  return configuracion?.modo === MODO_DEMO ? MODO_DEMO : MODO_REAL
}

export function modoActual(global = globalThis) {
  return leerModo(global?.__SITIO__)
}

export function esModoDemo(global = globalThis) {
  return modoActual(global) === MODO_DEMO
}
