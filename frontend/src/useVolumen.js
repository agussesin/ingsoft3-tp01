// Volumen físico del fichero: con el puntero encima, el objeto se inclina y
// se desplaza apenas, suavizado (no sigue al cursor de forma rígida). Al salir
// vuelve despacio a su posición.
//
// - Se aplica en un envoltorio propio (.fichero__volumen): no pisa los
//   transforms del objeto, del cajón ni de los separadores.
// - Solo con hover real y puntero fino, fichero 3D y movimiento permitido.
// - Se congela mientras la mesa se mueve (data-movimiento: fichas que salen o
//   vuelven, mesa ↔ hoja) y vuelve a cero, sin verse, cuando la mesa queda
//   oculta detrás de un panel.
// - Un solo requestAnimationFrame, que se detiene al llegar al objetivo.

import { useEffect } from 'react'

export const GIRO_MAXIMO = 1.5 // grados
export const DESPLAZAMIENTO_X = 5 // px
export const DESPLAZAMIENTO_Y = 4 // px
const SEGUIR = 0.08 // fracción de la distancia por cuadro al seguir el puntero
const VOLVER = 0.035 // más lento al soltar
const QUIETO = 0.002

const PERMITIDO = '(hover: hover) and (pointer: fine) and (min-width: 761px) and (prefers-reduced-motion: no-preference)'

const acotar = (valor) => Math.max(-1, Math.min(1, valor))

export function useVolumen(zonaRef, volumenRef) {
  useEffect(() => {
    const zona = zonaRef.current
    const volumen = volumenRef.current
    const mesa = zona?.closest('.mesa')

    if (!zona || !volumen || typeof window.matchMedia !== 'function') {
      return undefined
    }

    const actual = { x: 0, y: 0 }
    let objetivo = { x: 0, y: 0 }
    let suavizado = SEGUIR
    let cuadro = 0

    const permitido = () => window.matchMedia(PERMITIDO).matches
    const enMovimiento = () => mesa?.hasAttribute('data-movimiento') ?? false
    const oculta = () => mesa?.inert ?? false

    function aplicar() {
      volumen.style.transform = actual.x === 0 && actual.y === 0
        ? ''
        : `translate3d(${(actual.x * DESPLAZAMIENTO_X).toFixed(2)}px, ${(actual.y * DESPLAZAMIENTO_Y).toFixed(2)}px, 0) `
          + `rotateX(${(-actual.y * GIRO_MAXIMO).toFixed(3)}deg) rotateY(${(actual.x * GIRO_MAXIMO).toFixed(3)}deg)`
    }

    function paso() {
      cuadro = 0

      // Mientras la mesa se mueve, el volumen queda quieto donde está. El
      // observador de atributos lo reanuda al terminar.
      if (enMovimiento()) {
        return
      }

      // Mesa oculta detrás de un panel: vuelve a cero sin que se vea.
      if (oculta() || !permitido()) {
        actual.x = 0
        actual.y = 0
        objetivo = { x: 0, y: 0 }
        aplicar()
        return
      }

      actual.x += (objetivo.x - actual.x) * suavizado
      actual.y += (objetivo.y - actual.y) * suavizado

      if (Math.abs(objetivo.x - actual.x) < QUIETO && Math.abs(objetivo.y - actual.y) < QUIETO) {
        actual.x = objetivo.x
        actual.y = objetivo.y
        aplicar()
        return
      }

      aplicar()
      cuadro = requestAnimationFrame(paso)
    }

    function arrancar() {
      if (!cuadro) {
        cuadro = requestAnimationFrame(paso)
      }
    }

    function mover(evento) {
      if (evento.pointerType !== 'mouse' || !permitido()) {
        return
      }

      const caja = zona.getBoundingClientRect()
      objetivo = {
        x: acotar((evento.clientX - (caja.left + caja.width / 2)) / (caja.width / 2)),
        y: acotar((evento.clientY - (caja.top + caja.height / 2)) / (caja.height / 2)),
      }
      suavizado = SEGUIR
      arrancar()
    }

    function salir() {
      objetivo = { x: 0, y: 0 }
      suavizado = VOLVER
      arrancar()
    }

    const observador = new MutationObserver(arrancar)
    if (mesa) {
      observador.observe(mesa, { attributes: true, attributeFilter: ['data-movimiento', 'inert'] })
    }

    zona.addEventListener('pointermove', mover, { passive: true })
    zona.addEventListener('pointerleave', salir, { passive: true })

    return () => {
      cancelAnimationFrame(cuadro)
      observador.disconnect()
      zona.removeEventListener('pointermove', mover)
      zona.removeEventListener('pointerleave', salir)
      volumen.style.transform = ''
    }
  }, [zonaRef, volumenRef])
}
