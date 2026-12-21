# Biblioteca de movimiento

Registro de efectos de movimiento para el frontend de Reservas y el portfolio.
Lo mantiene la skill `motion-designer`. Ningún efecto se implementa sin una dirección
visual aprobada y sin aprobación explícita del efecto. Los campos sin verificar se marcan
como "Pendiente de análisis".

## Efectos

| Efecto | Propósito | Referencia | Disparador | Tecnología posible | Mobile | Reduced motion | Licencia/costo | Estado |
|---|---|---|---|---|---|---|---|---|
| Revelado por láminas verticales | Pendiente de análisis | [Louver](https://www.framer.com/marketplace/templates/louver/) | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis |
| Fondo shader o textura animada | Pendiente de análisis | [Scroll Shaders](https://scrollshaders.com/) | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis |
| Nube de partículas interactiva | Pendiente de análisis | [Umbra Studio](https://www.framer.com/marketplace/templates/umbra-studio/) | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis |
| Transiciones cinematográficas de scroll | Pendiente de análisis | Scrolltide (enlace pendiente de confirmar) | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis |
| Microinteracciones de formularios | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis |
| **SITIO · Sacar y guardar fichas de lugar** | Explicar un cambio de estado (categoría abierta o cerrada) | [`f-ficha.html`](../../design-explorations/f-ficha.html) (propia) | Pestaña de categoría (click, teclado) y Esc | Web Animations API (`transform`, `opacity`) + copia inerte de las fichas que vuelven | Pila plana: bajan 12 px desde el fichero; guardar es inmediato | Corte directo (sin animaciones ni copias) | Sin costo (código propio) | **Implementado (5b.2)** |
| **SITIO · Apertura del cajón y separador activo** | Comunicar jerarquía (qué categoría está abierta) | [`f-ficha.html`](../../design-explorations/f-ficha.html) (propia) | Cambio de categoría | Transiciones CSS (`transform`) | Sin cajón; el separador sube 6 px | Sin transición: pila plana, borde verde interior en la pestaña activa | Sin costo (código propio) | **Implementado (5b.1)** |
| **SITIO · Levantar la ficha de lugar** | Feedback (qué ficha se va a abrir) | [`f-ficha.html`](../../design-explorations/f-ficha.html) (propia) | Hover (solo con puntero real) y foco por teclado | Transiciones CSS (`transform`, `opacity` de la sombra) | Pila plana: sin levantar, solo media sombra | Sin transición; pila plana | Sin costo (código propio) | **Implementado (5b.1)** |
| **SITIO · Microinteracciones** | Feedback a la acción | Propia (sistema SITIO) | Hover, presión y foco en botones, enlaces, pestañas y campos | Transiciones CSS | Sin cambios; el hover no aplica en táctil | Sin transición; los estados finales se mantienen | Sin costo (código propio) | **Implementado (5b.1)** |
| **SITIO · Extraer la ficha al panel** | Explicar un cambio de estado y construir identidad (motivo principal) | [`f-ficha.html`](../../design-explorations/f-ficha.html) (propia) | Click en una ficha de lugar, `Nueva reserva` o `Ver reservas` | Web Animations API con FLIP | Panel dentro del flujo; FLIP corto o fundido | Corte directo; el foco se mueve igual | Sin costo (código propio) | Aprobado · pendiente de implementar (etapa 5b) |
| **SITIO · Devolver la ficha a su sitio** | Explicar un cambio de estado (volver un nivel) | [`f-ficha.html`](../../design-explorations/f-ficha.html) (propia) | Breadcrumb, Esc o `Cancelar` | Web Animations API (FLIP inverso) | Igual que la extracción, en sentido inverso | Corte directo; el foco vuelve al origen | Sin costo (código propio) | Aprobado · pendiente de implementar (etapa 5b) |
| SITIO · Seguimiento del cursor sobre el fichero | — | [`f-ficha.html`](../../design-explorations/f-ficha.html) (propia) | `pointermove` | — | — | — | — | **Descartado**: competía con el motivo principal |

Las filas de Louver, Scroll Shaders, Umbra Studio y Scrolltide quedan **fuera de Reservas**:
la dirección aprobada (SITIO, ver [`design-direction.md`](design-direction.md)) no usa WebGL,
shaders, partículas ni scroll cinematográfico. Siguen pendientes como candidatas para el portfolio.

## Motivo de movimiento de SITIO

**Retirar y devolver una ficha.** Todos los efectos de Reservas son variaciones de ese gesto,
con la misma curva y la misma dirección (la ficha sale desde abajo y desde atrás, y vuelve por
el mismo camino):

- Dos curvas con roles fijos: `--curva: cubic-bezier(0.2, 0, 0, 1)` para entradas y
  `--curva-salida: cubic-bezier(0.3, 0, 0.8, 0.15)` solo para salidas, de modo que volver es el
  mismo gesto en sentido inverso.
- Un solo foco de movimiento por pantalla: mientras se extrae una ficha, el resto queda quieto
  (las fichas de lugar se atenúan al 35 % sin moverse).
- Solo se animan `transform` y `opacity`. Nada en loop ni ligado al scroll.
- La app es completamente funcional sin animaciones: la versión sin movimiento (etapa 4) se
  implementa y prueba antes que el motion.
- Ninguna animación oculta, demora indefinidamente ni duplica botones, campos, `<article>`,
  headings o el `role="alert"`. Nunca hay dos paneles montados a la vez.

## Notas por efecto

### SITIO · Sacar y guardar fichas de lugar

- **Propósito:** explicar que las fichas de lugar pertenecen a la categoría que se acaba de abrir:
  salen físicamente del cajón y vuelven a él.
- **Elemento:** el `<li>` de cada ficha de lugar (la ficha `<button>` conserva su pose y su
  hover; así ambos transforms no chocan).
- **Disparador:** pestaña de categoría (click o teclado) y Esc. No se anima al cargar la página
  ni al restaurar una vista desde la URL.
- **Trayectoria (fichero 3D):** cada ficha parte de la boca del cajón (borde superior del frente),
  abierta en abanico desde el centro del fichero: `perspective(900px) translate(dx, dy)
  rotateX(-16deg) scale(0.86)` → reposo. Mientras se mueven, las fichas pasan **por detrás** del
  frente y de los separadores (cambio de capa con `data-movimiento="fichas"` en la mesa), así que
  emergen desde adentro. Para volver, el camino inverso hasta `rotateX(-12deg) scale(0.9)`.
- **Tiempos** (`src/movimiento.js`, con tests):

  | Transición | Fichas | Detalle | Total (4 fichas) |
  |---|---|---|---|
  | Abrir categoría | salen | espera 60 ms (arranca el cajón), 340 ms cada una, escalonado 50 ms, `--curva` | 550 ms |
  | Cerrar categoría | vuelven | 180 ms cada una, escalonado 25 ms en orden inverso, `--curva-salida`; la pista aparece después (200 ms) | 395 ms |
  | Cambiar categoría | vuelven y salen | las nuevas empiezan 40 ms antes de que termine la última vieja; 300 ms cada una, escalonado 40 ms | 595–635 ms |

  A partir de la cuarta ficha, las demás salen junto con ella: el ciclo no crece con categorías
  largas (nunca más de 650 ms).
- **Sin mezclar categorías:** las fichas viejas se apagan entre el 30 % y el 70 % de su recorrido;
  las nuevas son invisibles hasta el 20 % del suyo. Medido cada 10 ms: la última ficha vieja se ve
  hasta los 230 ms y la primera nueva desde los 260 ms.
- **Copia inerte:** las fichas que vuelven son una copia visual de la lista anterior (`inert`,
  `aria-hidden`, sin ids ni eventos), que se borra al terminar. Las fichas reales de la nueva
  categoría existen desde el primer instante.
- **Interacción:** durante el movimiento las fichas no reciben clicks. Un nuevo click en una
  pestaña interrumpe lo que esté en curso (cancela y borra la copia) y arranca la transición
  nueva: nunca se apilan dos coreografías.
- **Foco:** las pestañas conservan el foco. Si una ficha tenía el foco y la categoría se cierra
  (Esc), el foco pasa a su pestaña (también sin movimiento).
- **Mobile (pila plana):** las fichas bajan desde el fichero, que está arriba: `translateY(-12px)`
  → 0 en 240 ms, escalonado 40 ms; guardar es inmediato.
- **Reduced motion:** corte directo, idéntico a la etapa 4: sin animaciones, sin copias.
- **Rendimiento:** solo `transform` y `opacity` sobre 3 a 5 elementos. Con la CPU 4× más lenta:
  0 tareas largas y ningún cuadro de más de 34 ms.
- **Licencia:** código propio.

### SITIO · Apertura del cajón y separador activo

- **Propósito:** jerarquía (qué categoría está abierta). Acompaña a las fichas que salen; no es
  un foco propio.
- **Elemento:** el cajón del fichero y el separador de la categoría activa.
- **Disparador:** abrir, cambiar o cerrar una categoría (click, teclado o Esc).
- **Duración y easing:**
  - abrir: el cajón avanza `translateZ(36px) translateY(-4px)` en 380 ms con `--curva`; el
    separador activo sube 12 px en 240 ms con `--curva`; las pestañas cambian de fondo y color en
    160 ms;
  - cerrar: el cajón vuelve en 300 ms y el separador baja en 200 ms, ambos con `--curva-salida`;
  - cambiar de categoría: el separador anterior baja (200 ms) mientras el nuevo sube (240 ms).
- **Implementación:** transiciones CSS por clase (`.fichero--abierto`, `.fichero__separador--activo`);
  la transición del estado de destino define la curva (entrar o salir).
- **Mobile:** pila plana, el cajón no se mueve; el separador activo sube 6 px.
- **Reduced motion:** pila plana sin transforms; la pestaña activa se marca con un borde verde
  interior de 3 px. `base.css` deja todas las transiciones en 0 s.
- **Rendimiento:** transforms sobre un contexto `preserve-3d` ya compuesto. Con la CPU 4× más
  lenta: 0 tareas largas y ningún cuadro de más de 34 ms. Safari se revisa en la etapa 6.
- **Licencia:** código propio.

### SITIO · Levantar la ficha de lugar

- **Propósito:** feedback: indica qué ficha se va a abrir antes del click.
- **Elemento:** la ficha de lugar (el `<button>`); su sombra elevada es un `::after`.
- **Disparador:** hover, solo con `@media (hover: hover)` para que no quede pegado en pantallas
  táctiles, y foco por teclado (`:focus-visible`), siempre.
- **Duración y easing:** 260 ms con `--curva`: la ficha se endereza (rotación a 0°) y sube 10 px;
  la sombra del `::after` pasa de opacidad 0 a 1. Vuelve a su pose con la misma curva (es un
  asentamiento, no una salida).
- **Implementación:** transición CSS de `transform` y de la `opacity` del pseudo-elemento (no se
  anima `box-shadow`).
- **Mobile:** pila plana: no se levanta; la sombra llega al 50 %.
- **Reduced motion:** sin transición; en la pila plana no hay transform.
- **Rendimiento:** un elemento por vez, `transform` y `opacity`.
- **Licencia:** código propio.

### SITIO · Microinteracciones

- **Propósito:** feedback a la acción, sin competir con el fichero.
- **Duración y easing:** 160 ms con `--curva`, salvo la línea de foco de los campos.
  - **Botón (`.boton`):** sube 1 px en hover y baja 1 px al presionar; la sombra acompaña.
  - **Enlace (`.enlace`):** el subrayado se aleja (`text-underline-offset` de 0,3 a 0,42 em) y el
    texto toma el verde. El grosor ya no cambia.
  - **Pestaña:** se asoma 3 px dentro de su plano 3D (solo hover real, fichero 3D) y pasa a papel.
  - **Campo:** con `:focus-within`, una línea verde de 2 px crece desde la izquierda sobre el
    borde inferior (`scaleX`, 220 ms con `--curva`) y se retira en 140 ms con `--curva-salida`.
    El texto no se mueve.
- **Sin animación, a propósito:** el contorno de foco (debe verse al instante), el aviso
  `role="alert"`, el contador de carga y los textos de cantidad.
- **Mobile:** igual; el hover no aplica en táctil.
- **Reduced motion:** sin transiciones; los estados finales se ven al instante (la línea de foco
  aparece entera).
- **Licencia:** código propio.

### SITIO · Extraer la ficha al panel (motivo principal)

- **Propósito:** explicar que el detalle es la misma ficha, ahora sobre la mesa; es el gesto que
  identifica a SITIO.
- **Elemento:** el panel (lengüeta y hoja), animado desde el rectángulo de la ficha de origen.
  El origen es la ficha de lugar, o el frente del fichero para `Nueva reserva` y `Ver reservas`.
- **Disparador:** click en una ficha de lugar, `Nueva reserva` o `Ver reservas`.
- **Duración y easing:** 560 ms, `cubic-bezier(0.2, 0, 0, 1)`. Fotogramas clave: origen
  (escala igual a la ficha) → 30 %: sube 28 px, `translateZ(70px)`, escala ×1.04 y rotación de −1.6° →
  55 %: avanza el 35 % del recorrido hacia la vista final → estado final sin transform. El
  contenido aparece con un fundido de 200 ms a partir de los 340 ms.
- **Implementación:** FLIP con Web Animations API (`getBoundingClientRect` del origen y del panel,
  en un `useLayoutEffect`). La ficha de origen queda con `visibility: hidden` mientras está extraída.
  El foco pasa al `h2` del panel.
- **Mobile:** el panel va dentro del flujo; FLIP con menos recorrido o un fundido breve si el
  origen queda fuera de pantalla.
- **Reduced motion:** el panel aparece sin transición; el foco se mueve igual.
- **Rendimiento:** un elemento, `transform` y `opacity`. La escala no uniforme deforma el texto,
  por eso el contenido aparece después. Medir en DevTools Performance (sin long tasks).
- **Licencia:** código propio.

### SITIO · Devolver la ficha a su sitio

- **Propósito:** explicar que se vuelve un nivel y a qué lugar pertenecía la ficha.
- **Elemento:** el panel, hacia el rectángulo de su origen.
- **Disparador:** breadcrumb, Esc (excepto con el foco dentro de un campo del formulario) o `Cancelar`
  sin vista previa.
- **Duración y easing:** el contenido se desvanece en 120 ms; después el panel recorre la inversa
  en 420 ms (45 %: 60 % del recorrido, `translateZ(50px)`, −1°). Al terminar se desmonta el panel.
- **Implementación:** Web Animations API; se espera `finished` y recién después se despacha el
  cambio de estado. Si el origen ya no existe (por ejemplo, se borró la última reserva de un lugar
  fuera del catálogo), se cierra sin animación.
- **Mobile:** igual que la extracción, en sentido inverso.
- **Reduced motion:** corte directo; el foco vuelve a la ficha o al botón de origen.
- **Rendimiento:** igual que la extracción.
- **Licencia:** código propio.
