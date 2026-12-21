# Biblioteca de referencias visuales

Registro de referencias para el rediseño del frontend de Reservas y el portfolio.
Lo mantiene la skill `reference-librarian`. Los campos sin verificar se marcan como
"Pendiente de análisis". La dirección visual aprobada para Reservas es SITIO
(ver `design-direction.md`). Esta biblioteca conserva las referencias analizadas y también
puede utilizarse para explorar la futura identidad del portfolio.

## Criterio de análisis

Dirección buscada: **minimalismo editorial con personalidad** (ver "Principios visuales" en `CLAUDE.md`).
Al analizar cada referencia:

- Extraer el recurso aislado, no el conjunto: composición limpia, espacio negativo,
  tipografía expresiva, un único acento, una interacción distintiva, movimiento selectivo.
- Si dos efectos de una referencia compiten por la atención, quedarse con uno solo.
- Separar lo que sirve para Reservas (más calmo y usable) de lo que sirve para el portfolio
  (más experimental, con los proyectos como protagonistas).
- Señalar cuándo una referencia supera el límite de carga visual. Click to Keep funciona como
  referencia parcialmente negativa para marcar ese límite.

## Referencias

| Referencia | Tipo | Qué queremos estudiar | Posible uso en Reservas | Posible uso en portfolio | Licencia/costo | Estado del análisis |
|---|---|---|---|---|---|---|
| Scrolltide (enlace pendiente de confirmar) | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis |
| [Refero](https://refero.design/) | Herramienta de investigación | Patrones de UX reales: flujos de reserva y agenda, formularios, estados vacíos y de error | Investigar cómo productos reales resuelven listados de turnos, formularios cortos, confirmaciones y estados | Buscar estilos y patrones para cada sección del portfolio | Free: ~3% de la biblioteca y 3 búsquedas/día. Pro USD 10/mes (Figma + MCP). Términos sobre capturas: pendiente de verificar | Analizado (sin acceso a la biblioteca completa) |
| [Scroll Shaders](https://scrollshaders.com/) | Biblioteca de animaciones (shaders WebGL2 comerciales) | Catálogo de texturas (grano, halftone, dither) para elegir una con intención | Solo inspiración: textura estática propia (CSS o SVG), sutil y en una sola superficie | Un shader en un único hero o caso, con aprobación, pausado fuera de pantalla y cuadro fijo con reduced motion | Previews gratis. Mensual USD 29, anual USD 129, lifetime USD 239; ventas finales. Uso comercial y para clientes; prohibido redistribuir los shaders | Analizado (sin plan; sin observar en vivo) |
| [Umbra Studio](https://www.framer.com/marketplace/templates/umbra-studio/) | Plantilla (Framer, agencia) | Par serif display + grotesca, filas con inversión de color a ancho completo, transiciones por barrido | Filas de reservas con inversión en hover y foco; transición lista ↔ formulario | Hero de partículas, transiciones entre páginas, grilla de equipo B/N → color | Gratuita (remix). Términos de Framer Community para contenido gratuito: uso propio y comercial, sin redistribuir ni crear plantillas competidoras | Analizado (animaciones no observadas en vivo) |
| [JuicyLads](https://www.framer.com/marketplace/templates/juicylads/) | Plantilla (Framer, portfolio) | Arquitectura Index + Archive; condensada como voz | Poco: índice compacto como vista secundaria | Separar trabajos terminados (Index) de material menor (Archive); firma manuscrita puntual | Gratuita (remix). Términos de Framer Community para contenido gratuito | Analizado (animaciones no observadas en vivo) |
| [Louver](https://www.framer.com/marketplace/templates/louver/) | Plantilla (Framer, portfolio) | Motivo único repetido (láminas), vista índice textual, numeración de secciones, display condensada gigante, un solo acento | Agenda como índice tipográfico con metadatos alineados; contadores; un motivo reutilizado en hover, CTA y estados | Hero de prismas guiado por scroll y cursor, alternancia grilla/índice, 404 interactiva | Gratuita (remix). Términos de Framer Community para contenido gratuito: uso propio y comercial, sin redistribuir ni crear plantillas competidoras | Analizado (animaciones no observadas en vivo) |
| [AIXOR](https://www.framer.com/marketplace/templates/aixor/) | Plantilla (Framer, agencia/"AI agency") | Referencia negativa de estética genérica de agencia o IA; contadores en la navegación y ficha de proyecto | Contador junto a la sección (ya cubierto por Louver y Click to Keep) | Nada que no aporten mejor otras referencias | Gratuita (remix). Términos de Framer Community para contenido gratuito | Analizado (animaciones no observadas en vivo) |
| [Heat Bureau](https://heatbureau.com/) | Inspiración visual (sitio real de un estudio, hecho en Framer) | Reducción extrema, numeración 01–05, etiquetas mono, tracking negativo en display, neutros cálidos | Encabezado con una sola declaración; listas numeradas; metadatos en mono | Home mínima con una frase y la navegación; tono tipográfico | No aplica (no se reutiliza). Usa fuentes comerciales: no copiarlas | Analizado (animaciones no observadas en vivo) |
| [Click to Keep](https://clicktokeep.com/) | Inspiración visual (experimento narrativo en Wix Studio) | Referencia parcialmente negativa: recursos originales aislados y el límite de carga visual que no queremos superar | Ficha de metadatos etiqueta → valor; contador ligado a una acción real; rótulos entre corchetes | Narrativa con scroll que alterna datos y piezas (con mucha menos carga) | No aplica (no se reutiliza) | Analizado (marcado; sin observar en vivo) |
| [Kargo Studio](https://kargo-studio.com/) | Inspiración visual (portfolio de director de arte, hecho en Framer) | Escala tipográfica corta con contraste por peso, mayúsculas, hora actual en la navegación | Jerarquía por peso; hora actual como contexto de la agenda; índice lugar + fecha | Lista de trabajos como loop tipográfico; navegación como identidad | No aplica (no se reutiliza). Licencia de Mozaic GEO: pendiente de análisis | Analizado (marcado; sin observar en vivo) |
| [WAIRK](https://wairk.fr/) | Inspiración visual (estudio creativo de París, hecho en Readymag) | Serif clásico + grotesca en contexto de lujo; titular único en mayúsculas | Pendiente de análisis | Pendiente de análisis | No aplica (no se reutiliza) | Parcial: contenido mínimo extraíble; requiere revisión en navegador |
| [Barbiana Liu](https://barbianaliu.com/) | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Pendiente de análisis | Bloqueado: el sitio responde 404 (Readymag no publicado); falta confirmar otra fuente |

## Notas por referencia

Análisis del 2026-12-20. Fuentes: página oficial de cada referencia, HTML y CSS publicados
(fuentes, colores y tamaños declarados) y términos publicados. Las animaciones se describen
según la ficha oficial o el marcado; **no se observaron en vivo** (sin navegador). Antes de
adoptar un efecto conviene verlo en vivo.

### Louver — [ficha](https://www.framer.com/marketplace/templates/louver/) · [demo](https://louver.framer.website/)

- **Tipo:** plantilla de Framer para portfolio de fotografía y dirección. Gratuita (remix).
  La ficha no nombra autor ni licencia propia; rigen los
  [términos de Framer Community](https://www.framer.com/legal/community-terms) para contenido gratuito.
- **Tipografía (CSS):** Big Shoulders (condensada, display a tamaños de 220 a 470 px),
  Instrument Serif (titulares de acento), Geist y Geist Mono (texto y metadatos, ~15 px).
  Contraste de escala extremo entre display y metadatos. Tracking levemente negativo (-0.01 a -0.03em).
- **Color (CSS):** casi negro cálido, hueso cálido y un único acento bermellón. La ficha habla de
  una estética fotográfica "desteñida por el sol". El acento aparece en pocos lugares.
- **Composición y grilla:** secciones numeradas entre paréntesis, `(01) — Intro`, que marcan el
  ritmo. Listado de trabajos en dos vistas: grilla de imágenes e **índice textual**
  (título · cliente · año). Contadores visibles ("00 / 05", total de proyectos).
- **Navegación:** tres ítems (Work, About, Contact) más un indicador de disponibilidad.
  Repetida en el footer con índice, redes y contacto.
- **Animación (según ficha):** hero de 20 prismas verticales que giran con el scroll y el cursor,
  en onda. Leyenda, contador y progreso siguen el movimiento. El mismo motivo de láminas se repite
  en el hover de proyectos, el CTA, el wordmark del footer, el menú mobile y una 404 interactiva.
- **Interacción:** consignas "Drag or swipe to turn" y "Hover to straighten". No se ve alternativa por teclado.
- **Información:** metadatos en línea; año siempre presente; categoría solo a veces.

**Principios trasladables a Reservas**
1. **Un motivo, muchos usos:** el mismo recurso (láminas) resuelve hover, CTA, menú y error.
   Aplicado a Reservas: un único gesto visual para foco de tarjeta, botón principal y cambio de vista.
2. **Vista índice:** la agenda como lista tipográfica alineada (fecha · lugar · nombre · personas)
   en lugar de una grilla de cards iguales. Cada fila sigue siendo un `<article>` con el lugar como heading.
3. **Contadores y numeración** como información real ("12 reservas", posición de la próxima).
4. **Metadatos en mono** con escala chica y fija, separados del texto de lectura.
5. **Un solo acento** reservado para la acción principal o la próxima reserva.

**Solo para portfolio:** hero de prismas guiado por scroll y cursor, 404 jugable, alternancia
grilla/índice con imágenes y fotografía con dirección de arte.

**Riesgos**
- Accesibilidad: interacciones que solo funcionan con drag o hover; texto display repetido
  (el nombre aparece muchas veces en el marcado y un lector de pantalla puede leerlo repetido).
- Rendimiento: animación continua ligada al scroll y al cursor sobre 20 elementos con imágenes.
- Usabilidad: display de 400 px o más no entra en 320 px sin otra escala; secciones numeradas
  con saltos (falta la 03) confunden si se usa la numeración como navegación.

### Umbra Studio — [ficha](https://www.framer.com/marketplace/templates/umbra-studio/) · [demo](https://umbra.framer.wiki/)

- **Tipo:** plantilla de Framer para estudio o agencia. Gratuita (remix). Sin licencia propia
  en la ficha; rigen los [términos de Framer Community](https://www.framer.com/legal/community-terms).
- **Tipografía (ficha + CSS):** Gambarino (serif display) e Inter (texto). Display entre 112 y 364 px;
  etiquetas con tracking positivo (+0.04em) frente a texto con tracking casi neutro.
- **Color:** estética oscura y tipográfica (casi negro, blanco, grises). La paleta completa solo está en su styleguide.
- **Composición:** home de una sola pantalla con una declaración (H1) y cuatro proyectos
  (título · año), filas de servicios en acordeón, grilla suiza de equipo y foto con parallax en Studio.
- **Navegación:** cinco ítems (Work, Services, Studio, Journal, Contact).
- **Animación e interacción (según ficha):** hero de partículas que convierte imágenes en nube
  de puntos interactiva, hover de links con letras que se "mezclan" (scramble), transiciones de
  página por barrido (wipe), revelado de texto, acordeones con **hover invertido a ancho completo**
  y equipo en blanco y negro que pasa a color.
- **Información:** cuatro colecciones (proyectos, servicios, journal, equipo); listados
  mínimos con año. Incluye un styleguide como página.

**Principios trasladables a Reservas**
1. **Par serif display + grotesca neutra:** el serif para el lugar o el titular, la grotesca para datos y formulario.
2. **Fila con inversión a ancho completo** en hover y foco: señal clara de selección sin sombras.
   También sirve como estado de foco por teclado.
3. **Transición por barrido** entre lista y formulario para explicar el cambio de vista.
4. **Styleguide como entregable:** documentar tokens y componentes en una vista propia.

**Solo para portfolio:** hero de partículas, transiciones entre páginas, equipo B/N → color, journal.

**Riesgos**
- Accesibilidad: el scramble altera temporalmente el texto; en botones cambiaría el nombre
  accesible y podría romper los E2E. Contraste de grises sobre negro a verificar.
- Rendimiento: la nube de partículas implica canvas o WebGL y procesar imágenes en tiempo real.
- Usabilidad: una home de una sola pantalla oculta contenido; los acordeones esconden información
  que en Reservas tiene que estar visible.

### Heat Bureau — [sitio](https://heatbureau.com/)

- **Tipo:** inspiración visual. Es el sitio real de un estudio boutique de branding con base en
  Tbilisi, hecho en Framer (según su CSS). No se reutiliza: solo se estudian principios.
- **Tipografía (CSS):** Inter Display e Inter como base, Suisse Int'l Mono para etiquetas y
  Neue Montreal puntual. Tracking negativo en display (-0.02 a -0.03em). Suisse y Neue Montreal
  son tipografías comerciales (licencia no verificada en esta sesión): no usarlas.
- **Color (CSS):** negro, blanco, un hueso cálido y grises medios. Sin acento cromático evidente.
- **Composición:** la home se reduce a una declaración (H1) con mayúsculas selectivas en algunas
  palabras y la navegación. Las páginas internas son listas con numeración de dos dígitos (01–05)
  en secciones de problemas, audiencia y servicios.
- **Navegación:** en minúscula (projects, services, studio), con links externos y "book a call"
  (Calendly) como acción principal.
- **Animación:** no se pudo verificar sin navegador; en el marcado no hay librerías evidentes.
- **Información:** proyectos como lista de títulos sin metadatos y "100+" proyectos declarados.

**Principios trasladables a Reservas**
1. **Reducción:** un encabezado con una sola frase fuerte en lugar de un hero con varios elementos.
2. **Numeración 01, 02…** como estructura visible (pasos del formulario, orden de la agenda).
3. **Etiquetas mono** chicas para metadatos y estados.
4. **Mayúsculas selectivas** para jerarquía dentro de una misma línea, usadas con moderación.

**Solo para portfolio:** home mínima con una frase y la navegación, tono de voz directo, CTA a una reunión.

**Riesgos**
- Accesibilidad: hay un fragmento de texto decorativo que se lee entrecortado con lector de
  pantalla; las mayúsculas selectivas pueden leerse letra por letra si se escriben en mayúscula
  real en vez de con CSS.
- Usabilidad: la lista de proyectos sin metadatos no sirve como modelo para la agenda, donde fecha,
  lugar y personas son obligatorios.

### Refero — [sitio](https://refero.design/)

- **Tipo:** herramienta de investigación. Biblioteca curada de pantallas web e iOS, flujos completos
  (onboarding, checkout, settings, etc.), patrones y estilos (tipografía, color, layout) con DESIGN.md
  descargable. Tiene plugin de Figma y servidor MCP para agentes. Fuente: [llms.txt](https://refero.design/llms.txt).
- **Costo** ([pricing](https://refero.design/pricing), [planes](https://doc.refero.design/help/plans)):
  Free con ~3% de la biblioteca, búsqueda básica y 3 búsquedas por día en modo research. Pro USD 10/mes
  o USD 120/año (biblioteca completa, Figma y MCP). Team USD 12 por asiento/mes. No ofrece trial.
  El MCP requiere plan pago.
- **Términos sobre capturas:** [Terms of Use](https://refero.design/terms-of-use) no se pudieron
  leer (la página se renderiza con JavaScript). Pendiente de verificar. Igual, las capturas son de
  productos de terceros: sirven como referencia, no como asset.
- **Tipografía, color y composición:** no se analizaron; es una herramienta y no una referencia
  estética. Su interfaz carga por JavaScript y no se pudo inspeccionar.

**Uso en Reservas (UX)**
1. Estudiar cómo productos reales resuelven **flujos de reserva** (elegir fecha y hora, cantidad de
   personas, confirmación), **estados vacíos**, **errores de formulario** y **confirmaciones de borrado**.
2. Comparar listados de agenda o turnos para decidir densidad y orden de la información.

**Uso en portfolio:** investigar estilos y patrones por sección (casos, about, contacto).

**Riesgos:** con el plan Free el alcance es limitado; si se paga, mejor hacerlo por un período
corto de investigación concentrada. Trasladar un patrón de un producto conocido "tal cual" puede
acercarse a copiar su composición.

### Comparación del primer grupo

**Cinco recursos visuales para explorar**
1. **Agenda como índice tipográfico:** filas alineadas con fecha, lugar, nombre y personas en vez
   de cards iguales (Louver; Heat Bureau en su forma más austera).
2. **Sistema de metadatos en mono:** etiquetas chicas, numeración de dos dígitos y contadores reales
   (Louver, Heat Bureau).
3. **Par tipográfico de contraste:** display expresivo (condensada o serif) más grotesca neutra para
   datos y formulario (Louver, Umbra).
4. **Neutros cálidos y un único acento** reservado para la acción principal o la próxima reserva
   (Louver; Heat Bureau sin acento).
5. **Un motivo único reutilizado** en hover, foco y cambio de vista, por ejemplo inversión a ancho
   completo o láminas (Umbra, Louver).

**Tres cosas a evitar**
1. **Interacciones solo con hover o drag**, y texto que se transforma (scramble) en elementos con
   nombre accesible: rompen el teclado, los lectores de pantalla y el contrato E2E.
2. **Heroes con canvas o WebGL** (partículas, prismas con imágenes) dentro de la app: costo de
   rendimiento sin función en una herramienta CRUD. Quedan para el portfolio.
3. **Reducción que esconda información o acciones:** home de una pantalla, acordeones o listas sin
   metadatos. En Reservas, fecha, lugar, nombre, personas y acciones tienen que estar visibles.

**UX frente a impacto visual**
- **UX:** Refero (patrones y flujos reales). Louver aporta UX secundaria con la vista índice y los contadores.
- **Impacto visual:** Umbra Studio y el hero de Louver. Heat Bureau aporta tono y disciplina
  tipográfica más que impacto.

## Segundo grupo (análisis del 2026-12-20)

Se aplicó el "Criterio de análisis" de este archivo. Fuentes: HTML publicado (textos, fuentes,
colores, cantidad de medios y atributos de accesibilidad). Ninguno de estos sitios se observó
en vivo, y los cuatro dependen mucho de JavaScript y medios. El análisis visual es parcial,
sobre todo en WAIRK.

### Click to Keep — [sitio](https://www.clicktokeep.com/)

- **Tipo:** inspiración visual. Es un sitio-experimento narrativo hecho en Wix Studio (el título
  de la página lo firma "Web.Lab | Wix Studio") sobre la acumulación digital ("guardar para después").
  No se pudo confirmar quién es Web.Lab. No se reutiliza.
- **Referencia parcialmente negativa:** marca nuestro límite de carga visual.
- **Carga medida en el HTML:** ~3,8 MB solo de HTML, ~170 videos en loop y silenciados, ~290
  imágenes (casi todas con `alt` vacío o con el nombre del archivo), smooth scroll con Lenis y
  rastros de WebGL. Es lo opuesto a "movimiento selectivo".
- **Tipografía:** fuentes subidas a Wix sin nombre legible, Helvetica e Inter. El texto narrativo
  está partido en fragmentos de 2 a 4 palabras, cada uno en su propio elemento (tipografía cinética).
- **Color:** blanco y negro dominantes, un índigo profundo como acento y un beige puntual.
- **Navegación:** etiquetas entre corchetes (`[ Our Mission ]`, `[ Why It Matters ]`, `[ Who We Are ]`).
- **Interacción:** la acción central es guardar: un contador ("You've saved 00 items") que sube
  con cada click. La consigna se adapta al dispositivo (click, tecla T o tap). Los archivos se
  muestran con una ficha de metadatos tipo "Obtener información" (tipo, ubicación, fecha de
  creación, cantidad de guardados).
- **Información:** datos y porcentajes como golpes narrativos entre bloques de medios.

**Recursos originales aislados (útiles para Reservas)**
1. **Ficha de metadatos:** los datos de una reserva como lista de definición etiqueta → valor
   (Lugar, Fecha, Personas), con tipografía mono para las etiquetas.
2. **Contador ligado a una acción real:** el total de reservas cambia al crear o eliminar,
   como feedback. Se puede hacer con un solo dígito que cambia, sin animación constante.
3. **Etiquetas entre corchetes** para rótulos de sección: un recurso de tipografía barato y distintivo.

**Solo para portfolio:** narrativa con scroll que alterna datos y piezas; una consigna que se
adapta al dispositivo.

**Riesgos y límite**
- Rendimiento: cientos de medios en autoplay, scroll suavizado y WebGL. Es inviable en Reservas
  y también excesivo para el portfolio.
- Accesibilidad: `alt` vacío o con nombres de archivo; texto fragmentado en muchos nodos que un
  lector de pantalla lee entrecortado; scroll alterado.
- Contrato E2E: una consigna adaptativa ("Click/Tap to…") en un botón cambiaría su nombre
  accesible. Solo se puede usar como texto de ayuda, nunca en `Nueva reserva`, `Guardar reserva`, etc.
- **Límite derivado:** nada de video en loop ni smooth scroll en Reservas, como máximo un
  elemento en movimiento por pantalla y nunca fragmentar el texto que se lee.

### Kargo Studio — [sitio](https://kargo-studio.com/)

- **Tipo:** inspiración visual. Es el portfolio de un director de arte multidisciplinario con
  base en Francia (diseño gráfico, CGI, 3D), hecho en Framer. No se reutiliza.
- **Tipografía (CSS):** Mozaic GEO (geométrica variable, con pesos de 210 a 900) e Inter.
  **Escala mínima:** solo tamaños de 7 a 16 px. La expresividad sale del **peso** y de las
  mayúsculas, no del tamaño. Tracking positivo leve (+0.05em) en etiquetas. Licencia de Mozaic GEO: pendiente de análisis.
- **Color:** texto blanco y gris claro sobre fondo oscuro (inferido de los colores de texto;
  el fondo no se pudo confirmar). Sin acento cromático.
- **Navegación:** cuatro ítems en mayúsculas (ARCHIVES, WORKS, INFOS, CONTACTS). La propia
  navegación muestra **la hora actual** y el año como dato.
- **Información:** trabajos como lista en mayúsculas con el año pegado al título, sin cliente
  ni categoría. La lista se repite en bloques (probablemente un loop o marquee).
- **Medios:** pocos en el HTML inicial (4 imágenes, sin video ni canvas); el peso visual está en la tipografía.

**Recursos útiles para Reservas**
1. **Contraste por peso en vez de por tamaño:** jerarquía con dos pesos muy separados dentro de
   una escala corta. Es calmo y deja mucho espacio negativo.
2. **La hora actual como dato:** en Reservas tiene función real, porque las reservas son
   futuras y se ordenan respecto de "ahora". Un reloj en el encabezado da contexto para leer la agenda.
3. **Índice en mayúsculas con dato temporal pegado:** lugar + fecha en una línea, como índice.

**Solo para portfolio:** lista de trabajos como loop tipográfico; la navegación como pieza de identidad.

**Riesgos**
- Accesibilidad: texto de 7 a 12 px es ilegible para muchas personas (en Reservas, mínimo 16 px
  para leer y 12–13 px solo para etiquetas); gris sobre negro a verificar; sin H1 en la home;
  imágenes sin `alt`; la lista repetida se lee varias veces con lector de pantalla.
- Usabilidad: una hora que cambia dentro de un link altera su nombre accesible. Si se usa, va
  fuera de botones y links, actualizada a lo sumo por minuto y sin `aria-live`.

### WAIRK — [sitio](https://wairk.fr/)

- **Tipo:** inspiración visual. Según su descripción, es un estudio creativo de París para lujo,
  moda y belleza (marca, editorial e IA). Hecho en **Readymag**. No se reutiliza.
- **Estado del sitio:** el contenido extraíble es mínimo, con un titular en mayúsculas y textos
  de relleno visibles en el marcado (mensajes genéricos y "tu texto aquí" en francés). Puede
  estar en construcción. **Análisis visual incompleto:** hace falta verlo en navegador.
- **Tipografía (estilos de Readymag):** EB Garamond (serif), Inter en varios estilos, Roboto
  Condensed y Cousine (mono). Son cuatro familias: más de lo que conviene a nuestro criterio.
- **Color:** solo se detectaron grises oscuros y medios en el marcado; la paleta real depende de imágenes.
- **Animación:** usa widgets de scroll de Readymag; no se pudo ver qué animan.

**Recursos a confirmar en vivo:** el par serif clásico + grotesca en un contexto de lujo y moda,
y el titular en mayúsculas como única declaración.

**Riesgos:** cuatro familias tipográficas compiten entre sí; sin verificación visual no conviene
derivar ningún principio. Pendiente revisarlo en navegador.

### Barbiana Liu — [sitio](https://barbianaliu.com/) (no accesible)

- **Estado:** el sitio responde **404**. El HTML corresponde a un proyecto de **Readymag no
  publicado** (marcado como "no publicado" en sus datos). No se pudo analizar.
- **Contexto verificable:** diseñadora de marca y web con base en Nueva York. Readymag presentó
  su portfolio como ejemplo, con video de fondo y piezas
  ([publicación de Readymag en Threads](https://www.threads.com/@readymag/post/DNa1edps0qk/video-portfolio-by-barbiana-liu-a-brand-and-web-designer-based-in-nyc-featuring-a-back)).
  También tiene perfiles en [Behance](https://www.behance.net/barbianaliu) y otros sitios.
- **Pendiente:** confirmar qué fuente analizar (otra URL del portfolio, la publicación de
  Readymag o Behance) antes de extraer principios.

### Comparación del segundo grupo

- **Más alineado al criterio:** Kargo Studio. Tiene una escala tipográfica corta, contraste por
  peso, sin acento y con pocos medios. Su riesgo es la legibilidad, no la carga visual.
- **Límite de carga:** Click to Keep. Aporta tres recursos aislados (ficha de metadatos, contador
  ligado a una acción real y corchetes) y deja claro todo lo que no queremos (video en loop,
  scroll alterado, texto fragmentado, cientos de medios).
- **Sin conclusiones todavía:** WAIRK (análisis visual incompleto) y Barbiana Liu (sitio no accesible).
- **Recurso con función real para Reservas:** la hora actual como contexto (Kargo) combinada con
  la ficha de metadatos (Click to Keep). Las dos refuerzan el carácter de agenda sin sumar movimiento.

## Tercer grupo (análisis del 2026-12-20)

Se aplicó el "Criterio de análisis". Fuentes: ficha oficial, HTML y CSS de las demos, y la página
de precios, licencia y FAQ de Scroll Shaders. Nada se observó en vivo.

### JuicyLads — [ficha](https://www.framer.com/marketplace/templates/juicylads/) · [demo](https://super-takeaways-242161.framer.app/)

- **Tipo:** plantilla de Framer para portfolio ("character-driven"). Gratuita (remix). Sin
  licencia propia en la ficha; rigen los [términos de Framer Community](https://www.framer.com/legal/community-terms).
- **Páginas (ficha):** Home con reels destacados, índice de trabajos con casos (CMS), Studio,
  Archive (galería compacta tipo índice para bocetos) y 404.
- **Tipografía (CSS):** Barlow Semi Condensed (display), Inter (texto) y una manuscrita
  (Delicious Handrawn) como acento de personalidad. Tamaños del HTML inicial entre 15 y 20 px;
  el display se genera por JavaScript y no se pudo medir.
- **Color (CSS):** rojo puro como color dominante, con blanco, negro, un rosa pálido y un rojo
  oscuro. Hay varios filtros `blur`.
- **Navegación:** marca con © y año, más tres ítems (Studio, Index, Ideas).
- **Animación e interacción:** la ficha no las detalla y la demo no las expone en el marcado.

**Qué aporta realmente:** la separación entre **Index** (trabajos terminados) y **Archive/Ideas**
(material menor y compacto) como arquitectura de portfolio, y una tipografía condensada como voz.

**Para Reservas:** poco. Como mucho, la idea de un índice compacto como vista secundaria.

**Solo para portfolio:** Index + Archive; una nota manuscrita puntual como firma personal (una sola vez).

**Demasiado cargado o genérico:** el rojo puro dominante choca con "un único acento usado con
moderación"; mezclar condensada, manuscrita y blur suma tres voces que compiten.

### AIXOR — [ficha](https://www.framer.com/marketplace/templates/aixor/) · [demo](https://aixor.framer.website/)

- **Tipo:** plantilla de Framer para agencia creativa o "AI agency". Gratuita (remix). La ficha
  no trae licencia propia (ofrece updates y soporte por mail); rigen los
  [términos de Framer Community](https://www.framer.com/legal/community-terms).
- **Tipografía (CSS):** Urbanist (dominante), Inter, Inter Display, Arapey (serif) y Raleway.
  **Cinco familias.** Display de 64 a 96 px.
- **Color:** blanco y grises sobre negro, con gradientes (~40 declaraciones en el CSS inicial).
- **Composición e información:** cita del CEO, cifras grandes de "logros" (años, proyectos,
  premios, clientes) numeradas con romanos (I., II., III.), servicios en listas romanas, proyectos
  con ficha (nombre, industria, fecha de lanzamiento), premios y testimonios. La navegación
  muestra contadores entre paréntesis junto a cada sección.
- **Accesibilidad (marcado):** 12 `<h1>` en una sola página y headings usados por tamaño, no por estructura.

**Qué aporta realmente:** dos recursos menores: **contadores entre paréntesis en la navegación**
(cantidad de elementos por sección) y **ficha de proyecto con etiquetas** (nombre, industria, fecha).

**Para Reservas:** un contador junto a la sección (por ejemplo "Agenda (12)") y etiquetas de ficha,
aunque los dos ya salen de Louver y Click to Keep con mejor ejecución.

**Solo para portfolio:** nada que no aporten mejor otras referencias.

**Demasiado cargado, genérico o con estética de sitio generado por IA:** es la referencia más
cercana a eso. Copy de relleno de agencia, cifras infladas como prueba social, signos de
exclamación en titulares, cinco familias tipográficas, gradientes sobre negro y jerarquía de
headings rota. **Funciona como referencia negativa** de "sitio de agencia de plantilla".

### Scroll Shaders — [sitio](https://scrollshaders.com/)

- **Tipo:** biblioteca de animaciones (comercial). 117 fondos de shader WebGL2 en loop,
  agrupados en 11 categorías (mesh y grain gradients, dither, liquid metal, luz, vidrio acanalado,
  halftone, ondas, 3D, ASCII y patrones). También ofrece componentes con shader (botones, cards,
  bordes, titulares) y 77 imágenes fijas de 6K con grano. Pese al nombre, la página no dice que los
  shaders respondan al scroll: son **loops cerrados**.
- **Costo:** mensual USD 29 (hasta 10 ítems nuevos por semana, sin algunas colecciones ni
  exportación del customizador), anual USD 129 y lifetime USD 239. **Todas las ventas son finales**
  (sin reembolso, salvo error del vendedor). Las previews, las demos en vivo y los filtros de color son gratuitos.
- **Licencia (FAQ):** permite proyectos personales y comerciales, incluidos sitios y apps para
  clientes. **Prohíbe revender o redistribuir los shaders** como biblioteca, pack o bundle. No
  menciona atribución.
- **Rendimiento declarado:** los componentes se pausan fuera de pantalla o en pestañas en segundo
  plano, limitan la densidad de píxeles (`maxDpr`) y muestran un cuadro fijo con `prefers-reduced-motion`.
  El código pesa "unos pocos kilobytes" y no usa three.js.

**Tres formas de usarlo**

| Uso | Costo | Qué implica | Veredicto |
|---|---|---|---|
| **Inspiración** (mirar previews y demos) | Gratis | Estudiar texturas (grano, halftone, dither, vidrio acanalado) y recrear el principio con CSS o SVG propio, estático o casi | Recomendado. Es la única vía compatible con Reservas sin aprobación de dependencias |
| **Video exportado** (MP4 1080/720/480 o PNG) | Plan pago | Video de fondo en loop: peso de descarga, autoplay y un elemento en movimiento constante | Descartado para Reservas. En el portfolio, como mucho un video puntual en un caso de estudio, con un póster fijo para reduced motion |
| **Código WebGL** (.tsx o HTML+JS) | Plan pago | Componente WebGL2 en el bundle; necesita aprobación explícita de dependencia y efecto | Descartado para Reservas. Para el portfolio, solo con aprobación y **sin publicar el código fuente en un repositorio público**, porque podría contar como redistribución |

**Qué aporta realmente:** un catálogo para elegir **una textura** con intención. El grano o el
halftone pueden darle materialidad editorial a una superficie sin moverse.

**Para Reservas:** a lo sumo, una textura estática de grano o trama hecha por nosotros (CSS o SVG),
de muy baja intensidad, en una sola superficie.

**Solo para portfolio:** un shader en un único hero o caso, pausado fuera de pantalla y con un
cuadro fijo con reduced motion.

**Demasiado cargado o con estética IA:** los mesh gradients, auroras, metal líquido y halos
espectrales son el fondo típico de los sitios de "AI startup" de 2024 a 2026. Además, un fondo
que se mueve siempre contradice "movimiento selectivo" y compite con la tipografía.

### Comparación del tercer grupo

- **JuicyLads:** útil solo como arquitectura de portfolio (Index + Archive). Su paleta y su mezcla
  tipográfica superan nuestro límite.
- **AIXOR:** referencia negativa de estética genérica de agencia o IA. Recursos menores ya cubiertos por otras referencias.
- **Scroll Shaders:** útil como catálogo de texturas para inspirarse. Su uso en código o video queda
  fuera de Reservas y, en el portfolio, condicionado a aprobación y licencia.

## Cierre de la etapa de investigación

### 1. Cuatro referencias principales para Reservas

1. [Kargo Studio](https://kargo-studio.com/)
2. [Louver](https://www.framer.com/marketplace/templates/louver/)
3. [Heat Bureau](https://heatbureau.com/)
4. [Umbra Studio](https://www.framer.com/marketplace/templates/umbra-studio/)

Como apoyo: [Click to Keep](https://clicktokeep.com/) (un recurso aislado y el límite de carga),
[Refero](https://refero.design/) (investigación de patrones de UX) y
[Scroll Shaders](https://scrollshaders.com/) (solo inspiración de textura).

### 2. Recursos concretos que tomaríamos

| Referencia | Recursos |
|---|---|
| Kargo Studio | Jerarquía por **peso** dentro de una escala corta; **hora actual** como contexto de la agenda (fuera de botones y links, sin `aria-live`); lugar + fecha en una línea en mayúsculas |
| Louver | Agenda como **índice tipográfico** (filas `<article>` con metadatos alineados); **contadores reales**; numeración de secciones; **un solo acento** para la acción principal o la próxima reserva; principio de **un motivo reutilizado** |
| Heat Bureau | **Reducción:** encabezado con una sola declaración; numeración de dos dígitos; **etiquetas mono** chicas para metadatos y estados; neutros cálidos |
| Umbra Studio | **Par serif display + grotesca neutra**; candidata a interacción distintiva: **fila que invierte su color a ancho completo** en hover y foco |
| Click to Keep (aislado) | **Ficha de metadatos** etiqueta → valor; contador que cambia solo cuando hay una acción real |
| Scroll Shaders (inspiración) | Posible **textura estática** de grano o trama, propia y muy sutil, en una sola superficie |
| Refero (investigación) | Patrones de formularios cortos, estados vacíos, errores y confirmaciones |

**Pendiente de decisión (para creative-director):** la interacción distintiva se elige entre la
**inversión de fila** (Umbra) y las **láminas** (Louver). Una sola.

### 3. Recursos descartados

- Heroes con canvas o WebGL: prismas (Louver), partículas (Umbra), shaders animados (Scroll Shaders).
- Video de fondo o en loop (Click to Keep, MP4 de Scroll Shaders).
- Smooth scroll o scroll secuestrado (Click to Keep).
- Texto que se transforma (scramble, Umbra) o texto fragmentado en muchos nodos (Click to Keep).
- Interacciones solo con hover o drag (Louver).
- Display gigante sin escala para mobile (Louver) y texto de 7 a 12 px para leer (Kargo).
- Mesh gradients, auroras, metal líquido y gradientes sobre negro (Scroll Shaders, AIXOR).
- Más de dos familias tipográficas (AIXOR, WAIRK, JuicyLads).
- Rojo puro dominante, manuscrita y blur combinados (JuicyLads).
- Cifras infladas, copy de relleno y jerarquía de headings rota (AIXOR).
- Acordeones o vistas que oculten datos de la reserva (Umbra).
- Plantillas de Framer como base de código: no se duplican ni se copian, solo se toman principios.

### 4. Restricciones para creative-director

1. **Minimalismo editorial** según `CLAUDE.md`: composición limpia, mucho espacio negativo,
   tipografía expresiva, un único acento y una sola interacción distintiva.
2. **Regla de competencia:** si dos efectos compiten por la atención, se elige uno. Como máximo
   un elemento en movimiento por pantalla.
3. **Reservas más calmo que el portfolio.** Nada de WebGL, canvas, video, smooth scroll ni
   animación en loop en Reservas.
4. **Dos familias tipográficas como máximo** (más una mono opcional solo para metadatos), con
   licencia libre verificada. No usar fuentes comerciales vistas en las referencias (Suisse, Neue
   Montreal; Mozaic GEO, Gambarino y similares hasta verificar su licencia).
5. **Legibilidad:** texto de lectura de 16 px o más; etiquetas de 12 px o más; contraste AA (4.5:1
   para texto, 3:1 para texto grande y para el foco); el display tiene que entrar en 320 px.
6. **Un solo acento**, reservado para la acción principal y, como mucho, para la próxima reserva.
   Sin gradientes decorativos.
7. **La información siempre visible:** fecha, lugar, nombre, personas y acciones de cada reserva,
   sin acordeones ni ocultarlos tras hover.
8. **Contrato E2E intacto:** nombres accesibles exactos, `<article>` por reserva, lugar como
   heading, nombre como texto exacto, `window.confirm`, un único `role="alert"`, texto de personas,
   inputs nativos. Ningún texto dinámico (hora, scramble, consignas) dentro de botones o labels.
9. **Movimiento:** solo `transform` y `opacity`; todo funciona sin animaciones; `prefers-reduced-motion`
   reemplaza el movimiento por un corte o un fundido breve.
10. **Interacción idéntica para teclado y mouse:** lo que hace el hover lo hace también `:focus-visible`.
11. **Sin dependencias nuevas** sin aprobación explícita; no copiar código, assets, textos ni
    composiciones de ninguna referencia; no publicar código licenciado de terceros en el repo público.
12. **No elegir** nombre, paleta, tipografías ni identidad final sin aprobación. Presentar de 2 a 3
    direcciones construidas con los recursos de la tabla anterior.
