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
| **SITIO · Retirar el fichero y subir la hoja** | Explicar un cambio de estado y construir identidad (motivo principal) | [`f-ficha.html`](../../design-explorations/f-ficha.html) (propia) | Click en una ficha de lugar, `Nueva reserva` o `Ver reservas` | Web Animations API (`transform`, `opacity`) | Una columna: no hay mesa que bajar; lengüeta y hoja suben 24 px en 280 ms | Corte directo; el foco se mueve igual | Sin costo (código propio) | **Implementado (5b.3)** |
| **SITIO · Devolver la hoja al fichero** | Explicar un cambio de estado (volver un nivel) | [`f-ficha.html`](../../design-explorations/f-ficha.html) (propia) | `← Fichero`, Esc (fuera de campos) o `Cancelar` sin vista previa | Web Animations API + copia inerte de la hoja que baja | Una columna: la mesa sube 16 px en 240 ms | Corte directo; el foco vuelve al origen | Sin costo (código propio) | **Implementado (5b.3)** |
| **SITIO · Cambiar de hoja** | Explicar un cambio de estado (otra hoja sobre la mesa) | [`f-ficha.html`](../../design-explorations/f-ficha.html) (propia) | Editar, `Cancelar` con vista previa, `Ver reservas` desde el formulario, guardar | Web Animations API + copia inerte de la hoja anterior | Una columna: solo entra la nueva (24 px, 240 ms) | Corte directo | Sin costo (código propio) | **Implementado (5b.3)** |
| **SITIO · Volumen del fichero** | Construir identidad (el fichero es un objeto físico) | [`f-ficha.html`](../../design-explorations/f-ficha.html) (propia) | `pointermove` sobre el fichero (solo puntero fino con hover) | `requestAnimationFrame` + interpolación, en un envoltorio propio | Sin efecto (táctil, ≤760 px) | Sin efecto | Sin costo (código propio) | **Implementado (5b.3)**, a pedido; antes descartado |

Las filas de Louver, Scroll Shaders, Umbra Studio y Scrolltide quedan **fuera de Reservas**:
la dirección aprobada (SITIO, ver [`design-direction.md`](design-direction.md)) no usa WebGL,
shaders, partículas ni scroll cinematográfico. Siguen pendientes como candidatas para el portfolio.

## Motivo de movimiento de SITIO

**Sacar del fichero y devolver.** Todos los efectos de Reservas son variaciones de ese gesto,
con las mismas curvas y la misma dirección: lo que se abre sale del fichero hacia arriba (las
fichas desde la boca del cajón, la hoja desde su frente mientras el fichero baja) y vuelve por el
mismo camino:

- Dos curvas con roles fijos: `--curva: cubic-bezier(0.2, 0, 0, 1)` para entradas y
  `--curva-salida: cubic-bezier(0.3, 0, 0.8, 0.15)` solo para salidas, de modo que volver es el
  mismo gesto en sentido inverso.
- Un solo foco de movimiento por pantalla: mientras la hoja sube o baja, el resto queda quieto
  (el volumen del fichero se congela durante cualquier transición).
- Solo se animan `transform` y `opacity`. Nada en loop ni ligado al scroll.
- La app es completamente funcional sin animaciones: la versión sin movimiento (etapa 4) se
  implementa y prueba antes que el motion.
- Ninguna animación oculta, demora indefinidamente ni duplica botones, campos, `<article>`,
  headings o el `role="alert"`. Nunca hay dos paneles **interactivos** a la vez: lo que sale es
  una copia visual inerte (`inert`, `aria-hidden`, sin ids ni eventos) que se borra al terminar.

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

### SITIO · Retirar el fichero y subir la hoja (motivo principal)

- **Propósito:** explicar que la hoja sale del fichero y ocupa la mesa; es el gesto que
  identifica a SITIO. `Nueva reserva`, `Ver reservas` y las fichas de lugar usan el mismo.
- **Elementos:** `.mesa` (baja), `.panel` (sube) y `.panel__contenido` (aparece al final). Si el
  origen es una ficha de lugar, esa ficha cede su sitio con un fundido de 120 ms.
- **Duración y easing (desktop, 540 ms):**

  | Pieza | Retardo | Duración | Curva | Movimiento |
  |---|---|---|---|---|
  | Mesa | 0 | 300 ms | `--curva-salida` | baja `min(160 px, 20 % del alto)`, escala 0.96; opacidad 1 hasta el 65 %, luego 0 |
  | Ficha de origen | 0 | 120 ms | `--curva-salida` | opacidad 1 → 0 |
  | Hoja | 100 ms | 440 ms | `--curva` | desde el frente del fichero (medido antes del cambio), escala 0.92 → reposo; opaca al 30 % |
  | Contenido | 340 ms | 200 ms | `--curva` | sube 6 px y aparece |

- **Implementación:** `useCoreografia` (Web Animations API). `preparar()` mide el frente del
  fichero antes de despachar; un `useLayoutEffect` anima tras el commit. La mesa queda visible
  (`data-movimiento="saliendo"`) pero inerte mientras baja. El estado, la URL y el foco cambian al
  instante; el foco no desplaza la página (`preventScroll` en desktop con movimiento).
- **Mobile y tablet (≤1024 px):** la mesa sale del flujo (no hay nada que bajar). Lengüeta y hoja
  suben 24 px con fundido en 280 ms; se anima a los hijos del panel, no al panel, para que el
  `scrollIntoView` que lo trae a la vista no cambie.
- **Reduced motion:** corte directo, idéntico a la etapa 4.
- **Rendimiento:** 3–4 elementos, solo `transform` y `opacity`. Con CPU 4× más lenta: 0 tareas
  largas, 0 cuadros de más de 34 ms.
- **Licencia:** código propio.

### SITIO · Devolver la hoja al fichero

- **Propósito:** explicar que se vuelve un nivel: la hoja baja hasta el frente y el fichero vuelve.
- **Disparador:** `← Fichero`, Esc (excepto con el foco dentro de un campo) o `Cancelar` sin
  vista previa.
- **Duración y easing (desktop, 520 ms):**

  | Pieza | Retardo | Duración | Curva | Movimiento |
  |---|---|---|---|---|
  | Contenido de la hoja | 0 | 90 ms | `--curva-salida` | se apaga |
  | Hoja (copia inerte) | 60 ms | 280 ms | `--curva-salida` | baja hasta el frente del fichero, escala 0.92; opaca hasta el 40 % |
  | Mesa | 140 ms | 380 ms | `--curva` | sube desde `min(160 px, 20 %)`, escala 0.96; opaca desde el 35 % |

- **Capas:** copia (0) < mesa (1) < panel (2): la hoja entra detrás del fichero, ya sólido.
- **Implementación:** la hoja real se desmonta al instante; lo que baja es una copia inerte
  (`inert`, `aria-hidden`, sin ids) que conserva el scroll de la hoja y se borra al terminar.
- **Mobile y tablet:** sin copia; la mesa sube 16 px con fundido en 240 ms.
- **Reduced motion:** corte directo; el foco vuelve a la ficha o al botón de origen.
- **Licencia:** código propio.

### SITIO · Cambiar de hoja

- **Propósito:** explicar que otra hoja reemplaza a la actual, sin repetir el gesto completo.
- **Disparador:** `Editar`, `Cancelar` con vista previa, `Ver reservas` desde el formulario y
  guardar (abre la hoja del lugar).
- **Duración y easing (desktop, 440 ms):** la copia de la hoja anterior baja 24 px en 160 ms
  (`--curva-salida`, apagada al 70 %); la nueva sube 32 px en 320 ms desde los 120 ms (`--curva`,
  invisible hasta el 15 %, opaca al 60 %). Los textos de las dos hojas no se superponen.
- **Mobile y tablet:** solo entra la nueva (24 px, 240 ms).
- **Reduced motion:** corte directo.
- **Licencia:** código propio.

### Reglas comunes de mesa ↔ hoja

- **Interacción durante el cruce:** la hoja que entra y la mesa que vuelve no reciben clicks
  (`pointer-events: none`); un `mousedown` dentro del escenario se ignora para que un click de
  más no le quite el foco a la hoja nueva. El teclado no se bloquea.
- **Interrupción:** cualquier navegación nueva cancela las animaciones, borra las copias y las
  marcas, y empieza desde el estado real. Las restauraciones (hash, borrado) son inmediatas.
- **Scroll:** en desktop, si la página no tenía scroll, `html[data-movimiento="escena"]` evita
  que lo que baja haga aparecer una barra durante la transición.

### SITIO · Volumen del fichero

- **Propósito:** que el fichero se lea como un objeto con volumen; responde al puntero sin
  seguirlo de forma rígida.
- **Elemento:** `.fichero__volumen`, un envoltorio propio entre `.fichero` y `.fichero__objeto`:
  no pisa los transforms del objeto ni mueve las fichas por separado.
- **Amplitud:** hasta ±1.5° de giro (`rotateX`/`rotateY`) y 5 px / 4 px de desplazamiento.
- **Suavizado:** interpolación por cuadro (`requestAnimationFrame`): 8 % por cuadro al seguir,
  3.5 % al volver (unos 3 s hasta el reposo). El bucle se detiene en reposo.
- **Cuándo no actúa:** sin `(hover: hover) and (pointer: fine)`, a ≤760 px y con reduced motion.
  Se congela mientras la mesa tiene `data-movimiento` (fichas o mesa ↔ hoja) y vuelve a 0 sin
  animar mientras la mesa está oculta.
- **Hit-testing:** el envoltorio comparte el contexto 3D del objeto, así que lleva
  `pointer-events: none` (el objeto lo recupera): si no, sus partes inclinadas hacia atrás
  quedarían detrás de su plano y las pestañas no recibirían clicks.
- **Relación con el motivo principal:** es quieto por defecto, sutil, y nunca se mueve a la vez
  que una transición, así que no compite con ella.
- **Licencia:** código propio.
