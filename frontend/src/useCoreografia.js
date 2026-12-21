// Ejecuta el movimiento de SITIO en el DOM (Web Animations API).
//
// La lógica no espera a la animación: el estado, la URL y el foco cambian en
// el mismo instante que sin movimiento. Esto solo anima lo visual:
//   1. preparar(antes, despues) se llama ANTES de despachar la navegación.
//      Interrumpe lo que esté en curso, mide y, si hace falta, copia lo que
//      sale (una copia inerte: sin ids, sin eventos, oculta a lectores de
//      pantalla). Nunca hay dos paneles interactivos.
//   2. Tras el commit, un useLayoutEffect anima lo que entra antes de pintar.
// Con prefers-reduced-motion no se hace nada: queda el corte directo.

import { useCallback, useLayoutEffect, useRef } from 'react'
import {
  CURVA,
  CURVA_SALIDA,
  RECORRIDO,
  RECORRIDO_MOVIL,
  clavePanel,
  planEscena,
  planFichas,
  planNivelMovil,
  tipoDeTransicion,
} from './movimiento'

const SIN_MOVIMIENTO = '(prefers-reduced-motion: reduce)'
// Móvil: un nivel por pantalla (fichero, categoría, lugar).
const MOVIL = '(max-width: 767px)'
const ESCRITORIO = '(min-width: 1025px)'

const FICHAS = ['sacarFichas', 'guardarFichas', 'cambiarCategoria']
const ESCENA = ['abrir', 'cerrar', 'cambiarHoja']

function coincide(consulta) {
  return typeof window.matchMedia === 'function' && window.matchMedia(consulta).matches
}

export function esMovil() {
  return coincide(MOVIL)
}

// En desktop con movimiento, mover el foco no debe desplazar la página: el
// destino ya está en el viewport, aunque durante la animación esté corrido.
export function focoSinDesplazar() {
  return !coincide(SIN_MOVIMIENTO) && coincide(ESCRITORIO)
}

// Copia visual e inerte de un elemento, en la misma posición, dentro de `capa`.
function copiaInerte(original, capa, { alto = false } = {}) {
  const copia = original.cloneNode(true)
  const caja = original.getBoundingClientRect()
  const base = capa.getBoundingClientRect()

  copia.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'))
  copia.removeAttribute('id')
  copia.setAttribute('aria-hidden', 'true')
  copia.inert = true
  copia.classList.add('copia-movimiento')
  Object.assign(copia.style, {
    position: 'absolute',
    left: `${caja.left - base.left}px`,
    top: `${caja.top - base.top}px`,
    width: `${caja.width}px`,
    margin: '0',
    pointerEvents: 'none',
  })

  if (alto) {
    copia.style.height = `${caja.height}px`
  }

  capa.appendChild(copia)

  // La hoja puede tener su lista desplazada: la copia muestra lo mismo.
  const hoja = original.querySelector('.panel__hoja')
  const hojaCopia = copia.querySelector('.panel__hoja')
  if (hoja && hojaCopia) {
    hojaCopia.scrollTop = hoja.scrollTop
  }

  return copia
}

// Copia inerte fija en el viewport, donde estaba el original. En móvil la
// pantalla anterior sale mientras la nueva ya ocupa su lugar: la copia no
// depende del layout nuevo ni del scroll (la página vuelve arriba).
function copiaFija(original, capa) {
  const copia = original.cloneNode(true)
  const caja = original.getBoundingClientRect()

  copia.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'))
  copia.removeAttribute('id')
  copia.setAttribute('aria-hidden', 'true')
  copia.inert = true
  copia.classList.add('copia-movimiento')
  Object.assign(copia.style, {
    position: 'fixed',
    left: `${caja.left}px`,
    top: `${caja.top}px`,
    width: `${caja.width}px`,
    height: `${caja.height}px`,
    margin: '0',
    // por debajo de la pantalla nueva (App.css): lo que entra se pinta encima
    zIndex: '1',
    pointerEvents: 'none',
  })

  capa.appendChild(copia)
  return copia
}

// Separador (hoja y pestaña) de una categoría dentro de un fichero.
function separadorDe(raiz, categoria) {
  if (!raiz || !categoria) {
    return null
  }

  return [...raiz.querySelectorAll('.pestana')]
    .find((pestana) => pestana.dataset.categoria === categoria)
    ?.closest('.fichero__separador') ?? null
}

// Desde dónde salen las fichas: la boca del cajón (borde superior del frente)
// y el centro del fichero. Las fichas también se abren en abanico desde ahí.
function bocaDelCajon(mesa) {
  const frente = mesa.querySelector('.fichero__frente')?.getBoundingClientRect()
  const objeto = mesa.querySelector('.fichero__objeto')?.getBoundingClientRect()

  if (!frente || !objeto) {
    return null
  }

  return { y: frente.top, x: objeto.left + objeto.width / 2 }
}

function trayecto(item, boca) {
  const caja = item.getBoundingClientRect()

  return {
    dx: (boca.x - (caja.left + caja.width / 2)) * 0.6,
    dy: Math.max(boca.y - caja.top, 0),
  }
}

const REPOSO_3D = 'perspective(900px) translate(0px, 0px) rotateX(0deg) scale(1)'

function dentroDelCajon({ dx, dy }, giro, escala) {
  return `perspective(900px) translate(${dx}px, ${dy}px) rotateX(${giro}deg) scale(${escala})`
}

function caidaDeMesa() {
  return Math.min(RECORRIDO.caidaMesa, window.innerHeight * 0.2)
}

// Panel real (la copia también lleva la clase .panel).
function panelReal(raiz) {
  return raiz.querySelector(':scope > .panel:not(.copia-movimiento)')
}

export function useCoreografia(raiz, vista) {
  const pendiente = useRef(null)
  const enCurso = useRef({ animaciones: [], copias: [], marcas: [], limpiezas: [], turno: 0 })

  const interrumpir = useCallback(() => {
    const actual = enCurso.current

    actual.turno += 1
    actual.animaciones.forEach((animacion) => animacion.cancel())
    actual.copias.forEach((copia) => copia.remove())
    actual.marcas.forEach((el) => el.removeAttribute('data-movimiento'))
    actual.limpiezas.forEach((limpiar) => limpiar())
    actual.animaciones = []
    actual.copias = []
    actual.marcas = []
    actual.limpiezas = []
    pendiente.current = null
  }, [])

  const preparar = useCallback((antes, despues, { origen = null } = {}) => {
    interrumpir()

    if (coincide(SIN_MOVIMIENTO) || !raiz.current) {
      return
    }

    const tipo = tipoDeTransicion(antes, despues)
    const mesa = raiz.current.querySelector('.mesa')

    if (!mesa) {
      return
    }

    // Móvil, fichero ↔ categoría: la pantalla anterior (portada y mesa) sale
    // como copia fija; la nueva entra en su lugar.
    if (coincide(MOVIL) && (tipo === 'sacarFichas' || tipo === 'guardarFichas')) {
      const escena = raiz.current.parentElement
      const portada = escena?.querySelector(':scope > .portada')

      if (!escena || !portada) {
        return
      }

      const copias = {
        portada: copiaFija(portada, escena),
        mesa: copiaFija(mesa, escena),
      }
      enCurso.current.copias.push(copias.portada, copias.mesa)

      pendiente.current = {
        familia: 'nivel',
        tipo: tipo === 'sacarFichas' ? 'abrir' : 'cerrar',
        copias,
        categoria: tipo === 'sacarFichas' ? despues.categoria : antes.categoria,
      }
      return
    }

    if (FICHAS.includes(tipo)) {
      const lista = mesa.querySelector('.despliegue > .despliegue__lista')
      const plano = coincide(MOVIL)
      const sale = tipo !== 'sacarFichas' && lista && !plano
      const copia = sale ? copiaInerte(lista, mesa) : null

      if (copia) {
        enCurso.current.copias.push(copia)
      }

      pendiente.current = {
        familia: 'fichas',
        tipo,
        plano,
        copia,
        antes: lista ? lista.children.length : 0,
      }
      return
    }

    if (ESCENA.includes(tipo)) {
      const escritorio = coincide(ESCRITORIO)
      const panel = panelReal(raiz.current)
      // En desktop, la hoja que se va queda como copia hasta terminar de bajar.
      const copia = escritorio && tipo !== 'abrir' && panel
        ? copiaInerte(panel, raiz.current, { alto: true })
        : null

      if (copia) {
        enCurso.current.copias.push(copia)
      }

      pendiente.current = {
        familia: 'escena',
        tipo,
        escritorio,
        copia,
        // Medido con la mesa todavía visible y quieta.
        frente: tipo === 'abrir'
          ? mesa.querySelector('.fichero__frente')?.getBoundingClientRect().top ?? null
          : null,
        origen: origen && mesa.contains(origen) ? origen : null,
      }
    }
  }, [interrumpir, raiz])

  const claveVista = `${vista.categoria ?? ''}|${clavePanel(vista.panel)}`

  // Tras el commit y antes de pintar: anima lo que entra (y la copia que sale).
  useLayoutEffect(() => {
    const trabajo = pendiente.current
    pendiente.current = null

    if (!trabajo || !raiz.current) {
      return
    }

    const actual = enCurso.current
    const turno = actual.turno
    const animar = {
      fichas: animarFichas,
      nivel: animarNivelMovil,
      escena: animarEscena,
    }[trabajo.familia]
    const animaciones = animar(raiz.current, trabajo, actual)

    if (!animaciones) {
      interrumpir()
      return
    }

    actual.animaciones.push(...animaciones)

    Promise.allSettled(animaciones.map((animacion) => animacion.finished))
      .then(() => {
        // Si otra transición empezó mientras tanto, ya limpió esta.
        if (enCurso.current.turno === turno) {
          interrumpir()
        }
      })
  }, [claveVista, interrumpir, raiz])

  // Al desmontar no quedan copias ni marcas.
  useLayoutEffect(() => interrumpir, [interrumpir])

  return { preparar, interrumpir }
}

function marcar(el, valor, actual) {
  el.setAttribute('data-movimiento', valor)
  actual.marcas.push(el)
}

// ── Fichas de categoría (5b.2) ──
function animarFichas(raiz, trabajo, actual) {
  const mesa = raiz.querySelector('.mesa')
  // Solo las fichas reales (la copia que sale también es una .despliegue__lista).
  const nuevas = [...(mesa?.querySelectorAll('.despliegue > .despliegue__lista > li') ?? [])]
  const pista = mesa?.querySelector('.despliegue__pista')
  const boca = mesa ? bocaDelCajon(mesa) : null
  const plan = planFichas(trabajo.tipo, {
    antes: trabajo.antes,
    despues: nuevas.length,
    plano: trabajo.plano,
  })
  const animaciones = []

  if (!mesa || (!trabajo.plano && !boca)) {
    return null
  }

  // Mientras se mueven: detrás del frente del fichero y sin recibir clicks.
  marcar(mesa, 'fichas', actual)

  if (trabajo.copia) {
    ;[...trabajo.copia.children].forEach((item, i) => {
      const tiempos = plan.guardar[i]
      if (!tiempos) return
      // Se apaga antes de terminar el recorrido: cuando sale la primera
      // ficha nueva, ninguna vieja sigue visible (sin mezclar categorías).
      animaciones.push(item.animate([
        { transform: REPOSO_3D, opacity: 1 },
        { opacity: 1, offset: 0.3 },
        { opacity: 0, offset: 0.7 },
        { transform: dentroDelCajon(trayecto(item, boca), -12, 0.9), opacity: 0 },
      ], {
        duration: tiempos.duracion,
        delay: tiempos.retardo,
        easing: CURVA_SALIDA,
        fill: 'both',
      }))
    })
  }

  nuevas.forEach((item, i) => {
    const tiempos = plan.sacar[i]
    if (!tiempos) return
    const desde = trabajo.plano
      ? { transform: 'translateY(-12px)', opacity: 0 }
      : { transform: dentroDelCajon(trayecto(item, boca), -16, 0.86), opacity: 0 }
    const hasta = trabajo.plano
      ? { transform: 'translateY(0px)', opacity: 1 }
      : { transform: REPOSO_3D, opacity: 1 }

    // Invisible al principio (todavía dentro del cajón), visible a mitad.
    animaciones.push(item.animate([
      desde,
      { opacity: 0, offset: 0.2 },
      { opacity: 1, offset: 0.5 },
      hasta,
    ], {
      duration: tiempos.duracion,
      delay: tiempos.retardo,
      easing: CURVA,
      fill: 'backwards',
    }))
  })

  if (pista && plan.pista) {
    animaciones.push(pista.animate([
      { transform: 'translateY(4px)', opacity: 0 },
      { transform: 'translateY(0px)', opacity: 1 },
    ], {
      duration: plan.pista.duracion,
      delay: plan.pista.retardo,
      easing: CURVA,
      fill: 'backwards',
    }))
  }

  return animaciones
}

// ── Móvil: fichero ↔ categoría, un nivel por pantalla ──
function animarNivelMovil(raiz, trabajo, actual) {
  const mesa = raiz.querySelector('.mesa')
  const portada = raiz.parentElement?.querySelector(':scope > .portada')
  const { copias, categoria } = trabajo

  if (!mesa || !portada) {
    return null
  }

  const R = RECORRIDO_MOVIL
  const animaciones = []
  const animar = (el, fotogramas, tiempos, easing, fill) => {
    if (el && tiempos) {
      animaciones.push(el.animate(fotogramas, {
        duration: tiempos.duracion,
        delay: tiempos.retardo,
        easing,
        fill,
      }))
    }
  }
  const quieto = { transform: 'translateY(0px)' }
  const arriba = (px) => ({ transform: `translateY(${-px}px)` })
  const ficheroAbajo = {
    transform: `translateY(${R.fichero}px) scale(${R.escalaFichero})`,
    opacity: 0,
    transformOrigin: '50% 100%',
  }
  const ficheroEnSuSitio = { transform: 'translateY(0px) scale(1)', opacity: 1, transformOrigin: '50% 100%' }

  if (trabajo.tipo === 'abrir') {
    const nuevas = [...mesa.querySelectorAll('.despliegue > .despliegue__lista > li')]
    const { piezas, fichas } = planNivelMovil('abrir', nuevas.length)

    // Mientras entran, las fichas no reciben toques.
    marcar(mesa, 'fichas', actual)

    // Lo que sale (copias): el separador tocado se levanta, la portada se
    // va y el fichero baja y se apaga.
    animar(separadorDe(copias.mesa, categoria), [quieto, arriba(R.separador)], piezas.separador, CURVA, 'forwards')
    animar(copias.mesa.querySelector('.despliegue__pista'), [{ opacity: 1 }, { opacity: 0 }], piezas.pista, CURVA_SALIDA, 'forwards')
    animar(copias.portada, [
      { ...quieto, opacity: 1 },
      { ...arriba(R.portada), opacity: 0 },
    ], piezas.portada, CURVA_SALIDA, 'forwards')
    animar(copias.mesa, [ficheroEnSuSitio, { opacity: 1, offset: 0.3 }, ficheroAbajo], piezas.fichero, CURVA_SALIDA, 'forwards')

    // Lo que entra: cabecera compacta, ruta y fichas escalonadas.
    animar(portada, [{ opacity: 0 }, { opacity: 1 }], piezas.cabecera, CURVA, 'backwards')
    animar(mesa.querySelector('.despliegue__ruta'), [
      { ...arriba(R.ruta), opacity: 0 },
      { ...quieto, opacity: 1 },
    ], piezas.ruta, CURVA, 'backwards')
    nuevas.forEach((item, i) => animar(item, [
      { transform: `translateY(${R.fichas}px)`, opacity: 0 },
      { ...quieto, opacity: 1 },
    ], fichas[i], CURVA, 'backwards'))

    return animaciones
  }

  const viejas = [...copias.mesa.querySelectorAll('.despliegue__lista > li')]
  const { piezas, fichas } = planNivelMovil('cerrar', viejas.length)

  marcar(mesa, 'entrando', actual)

  // Lo que sale: las fichas vuelven (la última primero), la cabecera y la ruta se apagan.
  viejas.forEach((item, i) => animar(item, [
    { ...quieto, opacity: 1 },
    { transform: `translateY(${R.fichasSalida}px)`, opacity: 0 },
  ], fichas[i], CURVA_SALIDA, 'forwards'))
  animar(copias.mesa.querySelector('.despliegue__ruta'), [{ opacity: 1 }, { opacity: 0 }], piezas.cabecera, CURVA_SALIDA, 'forwards')
  animar(copias.portada, [{ opacity: 1 }, { opacity: 0 }], piezas.cabecera, CURVA_SALIDA, 'forwards')

  // Lo que entra: la portada, el fichero que sube a su sitio, la pista y,
  // al final, el separador de la categoría cerrada que baja.
  animar(portada, [
    { ...arriba(R.portada), opacity: 0 },
    { ...quieto, opacity: 1 },
  ], piezas.portada, CURVA, 'backwards')
  animar(mesa.querySelector('.fichero'), [ficheroAbajo, { opacity: 1, offset: 0.4 }, ficheroEnSuSitio], piezas.fichero, CURVA, 'backwards')
  animar(mesa.querySelector('.despliegue__pista'), [{ opacity: 0 }, { opacity: 1 }], piezas.pista, CURVA, 'backwards')
  animar(separadorDe(mesa, categoria), [arriba(R.separador), quieto], piezas.separador, CURVA, 'backwards')

  return animaciones
}

// ── Mesa ↔ hoja y hoja ↔ hoja (5b.3) ──
function animarEscena(raiz, trabajo, actual) {
  const mesa = raiz.querySelector('.mesa')
  const panel = panelReal(raiz)
  const { piezas } = planEscena(trabajo.tipo, trabajo.escritorio)
  const animaciones = []
  const animar = (el, fotogramas, { retardo, duracion }, easing, fill) => {
    animaciones.push(el.animate(fotogramas, { duration: duracion, delay: retardo, easing, fill }))
  }

  if (!mesa) {
    return null
  }

  // Mientras la hoja sube o baja nada del escenario recibe clicks; un click
  // de más (doble click en una ficha) no debe sacarle el foco a la hoja nueva.
  const retenerFoco = (evento) => {
    if (raiz.contains(evento.target) || evento.target === document.body || evento.target === document.documentElement) {
      evento.preventDefault()
    }
  }
  document.addEventListener('mousedown', retenerFoco, true)
  actual.limpiezas.push(() => document.removeEventListener('mousedown', retenerFoco, true))

  // En desktop, lo que baja no debe hacer aparecer una barra de scroll.
  const html = document.documentElement
  if (trabajo.escritorio && html.scrollHeight <= window.innerHeight + 1) {
    marcar(html, 'escena', actual)
  }

  const caida = `translateY(${caidaDeMesa()}px) scale(${RECORRIDO.escalaMesa})`
  const mesaAbajo = { transform: caida, opacity: 0, transformOrigin: '50% 100%' }
  const mesaEnSuSitio = { transform: 'translateY(0px) scale(1)', opacity: 1, transformOrigin: '50% 100%' }

  if (trabajo.tipo === 'abrir' && trabajo.escritorio && panel) {
    // El fichero baja y se apaga; sigue visible (aunque inerte) hasta el final.
    marcar(mesa, 'saliendo', actual)
    animar(mesa, [mesaEnSuSitio, { opacity: 1, offset: 0.65 }, mesaAbajo], piezas.mesa, CURVA_SALIDA, 'forwards')

    if (trabajo.origen) {
      animar(trabajo.origen, [{ opacity: 1 }, { opacity: 0 }], piezas.origen, CURVA_SALIDA, 'forwards')
    }

    // La hoja sube desde el frente del fichero y ocupa el escenario.
    marcar(panel, 'entrando', actual)
    const desde = (trabajo.frente ?? panel.getBoundingClientRect().bottom) - panel.getBoundingClientRect().top
    animar(panel, [
      { transform: `translateY(${desde}px) scale(${RECORRIDO.escalaHoja})`, opacity: 0, transformOrigin: '50% 0%' },
      { opacity: 1, offset: 0.3 },
      { transform: 'translateY(0px) scale(1)', opacity: 1, transformOrigin: '50% 0%' },
    ], piezas.hoja, CURVA, 'backwards')

    const contenido = panel.querySelector('.panel__contenido')
    if (contenido) {
      animar(contenido, [
        { transform: 'translateY(6px)', opacity: 0 },
        { transform: 'translateY(0px)', opacity: 1 },
      ], piezas.contenido, CURVA, 'backwards')
    }

    return animaciones
  }

  if (trabajo.tipo === 'cerrar' && trabajo.escritorio) {
    const frente = mesa.querySelector('.fichero__frente')?.getBoundingClientRect().top

    if (trabajo.copia) {
      // La hoja se vacía y baja hasta el frente del fichero, que la recibe.
      const contenido = trabajo.copia.querySelector('.panel__contenido')
      if (contenido) {
        animar(contenido, [{ opacity: 1 }, { opacity: 0 }], piezas.contenido, CURVA_SALIDA, 'forwards')
      }

      const hasta = (frente ?? window.innerHeight) - trabajo.copia.getBoundingClientRect().top
      animar(trabajo.copia, [
        { transform: 'translateY(0px) scale(1)', opacity: 1, transformOrigin: '50% 0%' },
        { opacity: 1, offset: 0.4 },
        { transform: `translateY(${hasta}px) scale(${RECORRIDO.escalaHoja})`, opacity: 0, transformOrigin: '50% 0%' },
      ], piezas.hoja, CURVA_SALIDA, 'both')
    }

    // El fichero se vuelve sólido temprano: la hoja entra detrás de él,
    // no a través de un fichero semitransparente.
    marcar(mesa, 'entrando', actual)
    animar(mesa, [mesaAbajo, { opacity: 1, offset: 0.35 }, mesaEnSuSitio], piezas.mesa, CURVA, 'backwards')
    return animaciones
  }

  if (trabajo.tipo === 'cambiarHoja' && trabajo.escritorio && panel) {
    if (trabajo.copia) {
      // Se apaga antes de terminar de bajar: los textos de las dos hojas
      // nunca se superponen.
      animar(trabajo.copia, [
        { transform: 'translateY(0px)', opacity: 1 },
        { opacity: 0, offset: 0.7 },
        { transform: `translateY(${RECORRIDO.bajaHojaAnterior}px)`, opacity: 0 },
      ], piezas.hoja, CURVA_SALIDA, 'both')
    }

    marcar(panel, 'entrando', actual)
    animar(panel, [
      { transform: `translateY(${RECORRIDO.subeHojaNueva}px)`, opacity: 0 },
      { opacity: 0, offset: 0.15 },
      { opacity: 1, offset: 0.6 },
      { transform: 'translateY(0px)', opacity: 1 },
    ], piezas.nueva, CURVA, 'backwards')
    return animaciones
  }

  // Una columna: solo entra lo nuevo, con un recorrido corto. Se animan los
  // hijos del panel (no el panel) para que su posición en la página, que usa
  // el scroll al abrirlo, no cambie.
  const entra = (elementos, recorrido, tiempos) => elementos.forEach((el) => {
    animar(el, [
      { transform: `translateY(${recorrido}px)`, opacity: 0 },
      { transform: 'translateY(0px)', opacity: 1 },
    ], tiempos, CURVA, 'backwards')
  })

  if ((trabajo.tipo === 'abrir' || trabajo.tipo === 'cambiarHoja') && panel) {
    marcar(panel, 'entrando', actual)
    entra([...panel.children], RECORRIDO.columna, piezas.hoja ?? piezas.nueva)
    return animaciones
  }

  if (trabajo.tipo === 'cerrar') {
    marcar(mesa, 'entrando', actual)
    entra([mesa], RECORRIDO.columnaMesa, piezas.mesa)
    return animaciones
  }

  return null
}
