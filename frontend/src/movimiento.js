// Movimiento de SITIO: qué transición corresponde y con qué tiempos.
// Lógica pura (sin DOM). La ejecución está en useCoreografia.js.
//
// Motivo: retirar y devolver una ficha. Todo sale del fichero y vuelve a él
// por el mismo camino. Entradas con CURVA; salidas con CURVA_SALIDA.

// Mismos valores que --curva y --curva-salida (tokens.css).
export const CURVA = 'cubic-bezier(0.2, 0, 0, 1)'
export const CURVA_SALIDA = 'cubic-bezier(0.3, 0, 0.8, 0.15)'

// A partir de la cuarta ficha, las demás salen junto con ella: el ciclo no
// crece con categorías largas (por ejemplo, "Sin clasificar").
export const TOPE_ESCALONADO = 3

// Tiempos en ms. Ver docs/design/motion-library.md.
export const TIEMPOS = {
  // Fichas que vuelven al cajón (orden inverso).
  guardar: { duracion: 180, escalonado: 25 },
  // Fichas que salen con la categoría recién abierta (el cajón arranca antes).
  sacar: { espera: 60, escalonado: 50, duracion: 340 },
  // Fichas que salen al cambiar de categoría: empiezan cuando las anteriores
  // ya están casi dentro del cajón (solape controlado, sin mezclarse).
  cruce: { solape: 40, escalonado: 40, duracion: 300 },
  // Pila plana (mobile): bajan desde el fichero; guardar es inmediato.
  plano: { escalonado: 40, duracion: 240 },
  // Pista "Elegí una categoría…": aparece cuando las fichas ya entraron.
  pista: { adelanto: 60, duracion: 200 },
}

// Mesa ↔ hoja y hoja ↔ hoja. Cada pieza: { retardo, duracion } en ms.
// Desktop: el fichero baja mientras la hoja sube desde su frente (y al revés).
// Una columna (≤1024 px): el panel reemplaza a la mesa en el flujo; solo entra
// lo nuevo, con un recorrido corto.
export const ESCENA = {
  escritorio: {
    abrir: {
      mesa: { retardo: 0, duracion: 300 }, // baja y se apaga (salida)
      origen: { retardo: 0, duracion: 120 }, // la ficha de lugar cede su sitio
      hoja: { retardo: 100, duracion: 440 }, // sube desde el frente
      contenido: { retardo: 340, duracion: 200 },
    },
    cerrar: {
      contenido: { retardo: 0, duracion: 90 },
      hoja: { retardo: 60, duracion: 280 }, // baja hasta el frente (salida)
      mesa: { retardo: 140, duracion: 380 }, // sube a su sitio
    },
    cambiarHoja: {
      hoja: { retardo: 0, duracion: 160 }, // la anterior baja un poco (salida)
      nueva: { retardo: 120, duracion: 320 },
    },
  },
  columna: {
    abrir: { hoja: { retardo: 0, duracion: 280 } },
    cerrar: { mesa: { retardo: 0, duracion: 240 } },
    cambiarHoja: { nueva: { retardo: 0, duracion: 240 } },
  },
}

// Recorridos (px). La caída de la mesa se limita al 20 % del alto visible.
export const RECORRIDO = {
  caidaMesa: 160,
  escalaMesa: 0.96,
  escalaHoja: 0.92,
  bajaHojaAnterior: 24,
  subeHojaNueva: 32,
  columna: 24,
  columnaMesa: 16,
}

// Móvil (≤767 px): un nivel por pantalla. Fichero → categoría ('abrir'): el
// separador tocado se levanta, la portada y el fichero salen (el fichero
// baja y se apaga) y entran la cabecera compacta, la ruta y las fichas
// escalonadas. Categoría → fichero ('cerrar'): la secuencia inversa.
export const NIVEL_MOVIL = {
  abrir: {
    separador: { retardo: 0, duracion: 140 }, // se levanta
    pista: { retardo: 0, duracion: 120 }, // la instrucción se apaga primero
    portada: { retardo: 0, duracion: 180 }, // la portada grande sale
    fichero: { retardo: 100, duracion: 260 }, // baja y se apaga (salida)
    cabecera: { retardo: 140, duracion: 220 }, // entra la cabecera compacta
    ruta: { retardo: 160, duracion: 220 },
    fichas: { retardo: 200, escalonado: 40, duracion: 260 },
  },
  cerrar: {
    fichas: { retardo: 0, escalonado: 25, duracion: 160 }, // orden inverso (salida)
    cabecera: { retardo: 0, duracion: 140 }, // salen la cabecera y la ruta
    portada: { retardo: 240, duracion: 240 }, // cuando las fichas ya salieron
    fichero: { retardo: 160, duracion: 320 }, // sube a su sitio
    pista: { retardo: 320, duracion: 200 },
    separador: { retardo: 400, duracion: 200 }, // el separador baja
  },
}

// Recorridos (px) del móvil.
export const RECORRIDO_MOVIL = {
  separador: 10,
  portada: 12,
  fichero: 48,
  escalaFichero: 0.94,
  fichas: 20,
  fichasSalida: 12,
  ruta: 6,
}

// Tiempos de cada pieza y de cada ficha (cantidad: fichas que entran o salen).
export function planNivelMovil(tipo, cantidad = 0) {
  const plan = NIVEL_MOVIL[tipo]

  if (!plan) {
    return null
  }

  const { fichas, ...piezas } = plan
  const orden = (i) => (tipo === 'cerrar' ? cantidad - 1 - i : i)
  const listaFichas = Array.from({ length: cantidad }, (_, i) => ({
    retardo: fichas.retardo + retardoEscalonado(orden(i), fichas.escalonado),
    duracion: fichas.duracion,
  }))
  const total = Math.max(
    ...[...Object.values(piezas), ...listaFichas].map((p) => p.retardo + p.duracion),
  )

  return { piezas, fichas: listaFichas, total }
}

export function planEscena(tipo, escritorio = true) {
  const plan = ESCENA[escritorio ? 'escritorio' : 'columna'][tipo] ?? null

  if (!plan) {
    return { piezas: {}, total: 0 }
  }

  const total = Math.max(...Object.values(plan).map((p) => p.retardo + p.duracion))
  return { piezas: plan, total }
}

// Identidad visual de un panel: la vista previa del formulario no cuenta.
export function clavePanel(panel) {
  if (!panel) {
    return ''
  }

  return `${panel.modo}:${panel.lugar ?? ''}:${panel.reservaId ?? ''}`
}

export function tipoDeTransicion(antes, despues) {
  if (!antes.panel && despues.panel) {
    return 'abrir'
  }

  if (antes.panel && !despues.panel) {
    return 'cerrar'
  }

  if (antes.panel && despues.panel) {
    return clavePanel(antes.panel) === clavePanel(despues.panel)
      ? 'ninguna'
      : 'cambiarHoja'
  }

  if (antes.categoria === despues.categoria) {
    return 'ninguna'
  }

  if (!antes.categoria) {
    return 'sacarFichas'
  }

  if (!despues.categoria) {
    return 'guardarFichas'
  }

  return 'cambiarCategoria'
}

export function retardoEscalonado(indice, paso, tope = TOPE_ESCALONADO) {
  return Math.min(indice, tope) * paso
}

function finDeGuardar(cantidad) {
  if (cantidad === 0) {
    return 0
  }

  return retardoEscalonado(cantidad - 1, TIEMPOS.guardar.escalonado)
    + TIEMPOS.guardar.duracion
}

// Tiempos de cada ficha para una transición de categoría.
// antes / despues: cantidad de fichas que se guardan / que salen.
// plano: pila plana de mobile (guardar es inmediato).
export function planFichas(tipo, { antes = 0, despues = 0, plano = false } = {}) {
  const plan = { guardar: [], sacar: [], pista: null, total: 0 }

  if (!['sacarFichas', 'guardarFichas', 'cambiarCategoria'].includes(tipo)) {
    return plan
  }

  const guarda = tipo !== 'sacarFichas' && !plano
  const saca = tipo !== 'guardarFichas'

  if (guarda) {
    // Orden inverso: la última ficha vuelve primero.
    plan.guardar = Array.from({ length: antes }, (_, i) => ({
      retardo: retardoEscalonado(antes - 1 - i, TIEMPOS.guardar.escalonado),
      duracion: TIEMPOS.guardar.duracion,
    }))
  }

  if (saca) {
    let espera = 0
    let { escalonado, duracion } = TIEMPOS.plano

    if (!plano && tipo === 'sacarFichas') {
      ({ espera, escalonado, duracion } = TIEMPOS.sacar)
    } else if (!plano) {
      espera = Math.max(finDeGuardar(antes) - TIEMPOS.cruce.solape, 0)
      ;({ escalonado, duracion } = TIEMPOS.cruce)
    }

    plan.sacar = Array.from({ length: despues }, (_, i) => ({
      retardo: espera + retardoEscalonado(i, escalonado),
      duracion,
    }))
  }

  if (tipo === 'guardarFichas') {
    const fin = guarda ? finDeGuardar(antes) : 0
    plan.pista = {
      retardo: Math.max(fin - TIEMPOS.pista.adelanto, 0),
      duracion: TIEMPOS.pista.duracion,
    }
  }

  const fines = [...plan.guardar, ...plan.sacar, ...(plan.pista ? [plan.pista] : [])]
    .map(({ retardo, duracion }) => retardo + duracion)
  plan.total = fines.length > 0 ? Math.max(...fines) : 0

  return plan
}
