# Dirección visual aprobada · SITIO

Estado: **aprobada** (2026-12-20). Fuente visual y de interacción:
[`design-explorations/f-ficha.html`](../../design-explorations/f-ficha.html) (propuesta F).
El prototipo es referencia, no código de producción: se trasladan principios, tokens y
coreografía, no su implementación imperativa.

## 1. Concepto

**Un archivo de reservas como objeto físico.** Cada lugar es una ficha de papel guardada en un
fichero verde, ordenado por separadores de categoría. Consultar una reserva es retirar una ficha
del cajón; volver es devolverla a su sitio. Lema: *Cada lugar, en su sitio.*

- Nombre visible: **SITIO** · descriptor: **Archivo de reservas**.
- El objeto (fichero 3D en CSS) es la única pieza escenográfica; todo lo demás es tipografía,
  papel y espacio negativo.

## 2. Linaje y referencias

- Recorrido de exploración: A (índice) → B (fichero) → C (programa de mano) → D (archivo vivo)
  → E (archivo escenográfico: flujo y breadcrumb aprobados) → **F (SITIO: identidad y motion sobre E)**.
- Referencias analizadas en [`reference-library.md`](reference-library.md):
  - [Heat Bureau](https://heatbureau.com/): numeración 01–05, etiquetas en mono, neutros cálidos.
  - [Click to Keep](https://www.clicktokeep.com/): ficha de metadatos etiqueta → valor
    (se usa en la reserva como `<dl>`); además marca el **límite de carga visual** que no se supera.
  - [Louver](https://www.framer.com/marketplace/templates/louver/): un único motivo reutilizado
    y numeración de secciones (solo el principio, no la animación de prismas).
- No se copia código, branding, textos ni assets de ninguna referencia.

## 3. Tokens

### Color por rol

| Token | Valor | Rol | Uso |
|---|---|---|---|
| `--marfil` | `#F2ECE1` | Fondo (sala) | ~60 % de la superficie |
| `--papel` | `#FBF8F1` | Superficie: fichas y panel | ~25 % |
| `--papel-2` | `#F6F1E7` | Superficie alternada (filas pares, papel grueso) | Ritmo, no jerarquía |
| `--papel-sep` | `#E8DFCD` | Separadores y pestañas | Solo el fichero y la carga |
| `--canto` | `#D9D0BF` | Canto superior del papel, bordes | Líneas de 2–3 px |
| `--tinta` | `#171613` | Texto principal, filetes de sección | — |
| `--secundario` | `#5F5A51` | Metadatos, etiquetas, pistas | — |
| `--verde` | `#1F5A40` | **Único acento**: el objeto, la acción principal y el foco | ~10 % (casi todo en el fichero) |
| `--verde-luz` / `--verde-osc` / `--verde-noche` | `#2B6A4D` / `#174532` / `#0E2219` | Caras iluminadas, en sombra e interior del fichero | Solo el objeto 3D |
| `--etiqueta` | `#DCE8E0` | Texto del portaetiqueta sobre verde | Solo el frente del fichero |
| `--error` | `#A3152F` | **Carmín: solo errores reales** (`role="alert"`, borde de error) | Excepcional |

Los sellos Confirmada/Pendiente del prototipo **se eliminan**: la API no tiene estado de reserva.
El carmín queda reservado para errores.

Contraste (WCAG 2.x, calculado):

| Texto | Sobre marfil | Sobre papel | Sobre papel-2 | Sobre papel-sep |
|---|---|---|---|---|
| Tinta | 15.4:1 | 17.1:1 | 16.1:1 | 13.7:1 |
| Secundario | 5.8:1 | 6.5:1 | 6.1:1 | 5.2:1 |
| Verde | 6.9:1 | 7.6:1 | 7.2:1 | 6.1:1 |
| Error | 6.6:1 | 7.3:1 | 6.9:1 | 5.9:1 |

Papel sobre verde (botón principal): 7.6:1. Etiqueta sobre verde: 6.4:1. Todo supera AA (4.5:1)
para texto normal; el foco verde sobre marfil (6.9:1) supera el 3:1 exigido para indicadores.

### Tipografía

| Rol | Familia | Uso | Escala |
|---|---|---|---|
| Display / marca | Newsreader (serif, eje óptico) | SITIO, lema en itálica, nombres de lugar, `h2`, números grandes | Marca `clamp(4.5rem, 11vw, 9.5rem)`, interlineado 0.82; `h2` `clamp(2rem, 4vw, 3.25rem)`; números 300 |
| Texto | Inter | Cuerpo, labels, botones | 1rem / 1.55; labels 500; botones 600 |
| Datos y etiquetas | IBM Plex Mono | Códigos, contadores, `dt`, pistas | 0.75rem, 500, mayúsculas, tracking 0.08em, cifras tabulares |

Contraste de escala entre marca y texto: ~9:1 en desktop. Es el principal recurso de identidad.

**Fuentes autoalojadas en `woff2`** (sin dependencias npm ni pedidos a Google Fonts). Las tres
se publican bajo **SIL Open Font License 1.1**: Newsreader (Production Type), Inter (Rasmus
Andersson) e IBM Plex Mono (IBM). Al incorporarlas (etapa 2) se verifica la licencia en el
repositorio oficial de cada familia y se conserva su texto (`OFL.txt`) junto a los archivos.
Se cargan solo los pesos y estilos usados, con `font-display: swap`.

### Espaciado, bordes y sombras

- Margen lateral: `clamp(16px, 5vw, 64px)`; ancho máximo 1360 px; grilla 5/7 en desktop.
- Radios: 0 (papel recortado). Única excepción: 2 px en la parte superior de las pestañas.
- Bordes: canto superior de 3 px (`--canto`) en fichas y panel; filete de 2 px en `--tinta`
  para abrir listas y secciones.
- Sombra única de ficha (`--sombra-ficha`) y una variante elevada para hover, foco y panel.

### Motion

- Dos curvas con roles fijos:
  - `--curva: cubic-bezier(0.2, 0, 0, 1)` para **entradas** y cambios hacia un estado activo
    (arranca rápido y frena, sin rebote);
  - `--curva-salida: cubic-bezier(0.3, 0, 0.8, 0.15)` **solo para salidas** (arranca lento y
    acelera, como algo que cae dentro del cajón).
- Duraciones (tokens en `tokens.css`): microinteracción `--rapido` 160 ms · línea de foco de campo
  `--linea` 220 ms (se retira en 140 ms) · ficha en hover/foco `--levantar` 260 ms · separador activo
  `--separador` 240 ms (baja en 200 ms) · cajón `--cajon` 380 ms (se cierra en `--cajon-salida`
  300 ms) · fichas de categoría: abrir 550 ms, cerrar ~400 ms, cambiar 550–650 ms (ver
  `movimiento.js`) · mesa → hoja 540 ms · hoja → mesa 520 ms · hoja → hoja 440 ms (en una
  columna: 240–280 ms) · volumen del fichero: ±1.5°, hasta 5 px, solo con puntero fino.
- Detalle por efecto en [`motion-library.md`](motion-library.md).

## 4. Reglas de componentes

- **Botón principal** (`Nueva reserva`, `Guardar reserva`): fondo verde, texto papel, radio 0,
  mínimo 48 px de alto, sombra sólida inferior de 2 px; hover sube 1 px y active baja 1 px.
  Un solo botón principal visible por contexto.
- **Enlace-botón** (`Ver reservas`, `Editar`, `Eliminar`, `Cancelar`, breadcrumb): texto subrayado
  de 1 px que pasa a 2 px en hover; mínimo 44 px de alto (36 px en el breadcrumb, que es texto
  secundario y no un objetivo táctil principal).
- **Campos:** label visible encima con el texto exacto del contrato, input nativo con borde inferior
  en tinta, valor en serif 1.375rem; con foco, el borde pasa a 2 px verde. Mínimo 48 px de alto.
- **Pestaña de categoría:** `<button aria-expanded aria-controls>`; la activa sube 12 px y pasa
  a color papel; con reduced motion se marca con un borde verde interior.
- **Ficha de lugar:** `<button>` con número serif, código mono, nombre serif y pie con categoría
  y cantidad. No contiene headings.
- **Reserva:** `<article>` con `h3` del lugar (texto tal como se cargó; `sr-only` dentro del
  panel de un lugar y visible en "todas") y un `<dl>` etiqueta → valor. El nombre está en un `<dd>` propio.
- **Alerta:** un único `role="alert"`, con borde izquierdo de 3 px en carmín sobre `papel-2`.
- **Foco:** `outline: 2px solid var(--verde)` con separación de 3 px en todo elemento
  interactivo. Nunca se quita sin reemplazo.
- **Disabled:** opacidad 0.5 sin cambiar el tono; el cursor por defecto.

## 5. Estructura y navegación

- Sin router. Hay un reducer de navegación (`src/navegacion.js`) con tres niveles: fichero
  (categoría) → lugar o "todas" → formulario (que recuerda su vista previa para Cancelar).
  Con los datos cargados, una vista que ya no existe (por ejemplo, un lugar sin clasificar cuya
  última reserva se borró) vuelve al nivel que sí existe.
- **Escenario de una sola celda.** A la derecha de la portada hay una sola celda con dos capas:
  la mesa (fichero + fichas de lugar) y el panel (lugar, archivo completo o formulario).
  **Nunca se muestran juntas:** con un panel abierto, la mesa queda oculta e `inert`.
- **Desktop (>1024 px): el panel ocupa el lugar del fichero dentro del viewport.** `Nueva reserva`,
  `Ver reservas` y la apertura de un lugar muestran el resultado de inmediato, **sin scroll
  manual**: el panel mide el alto útil del viewport y desplaza su propio contenido. SITIO
  permanece fijo a la izquierda (`position: sticky`). La mesa entra entera desde 1280×720; en
  alturas menores (por debajo de unos 700 px), con una categoría abierta, la página puede bajar un
  poco antes que superponer las fichas a las pestañas.
- **Tablet y mobile (≤1024 px):** el panel va **dentro del flujo** y reemplaza a la mesa mientras
  está abierto, nunca como overlay de pantalla completa: `Nueva reserva` y `Ver reservas` siguen
  accesibles arriba. Al abrirse, la página se posiciona en el borde superior del panel.
- **Foco:** al abrir el formulario, el foco va al primer campo (`Reserva a nombre de`); en los
  demás paneles, al título (`h2`). Al volver al fichero, el foco regresa al elemento que abrió el
  panel (la ficha de lugar, `Nueva reserva` o `Ver reservas`) o, si ya no existe, a la pestaña de
  la categoría.
- **Volver:** el breadcrumb `← Fichero / Categoría / Lugar` (con `aria-current`), `Cancelar` en el
  formulario (vuelve a la vista previa) y **Esc**, que vuelve un nivel (formulario → vista previa,
  panel → categoría, categoría → fichero cerrado), **salvo** con el foco en un campo, para no
  perder lo cargado.
- **Próximas reservas** (archivo completo y panel de lugar) se ordena por fecha, de la más
  cercana a la más lejana.
- **Persistencia en el hash** (`#/lugar/<clave>`, `#/todas`, `#/categoria/<id>`) con
  `history.replaceState`: una recarga restaura la vista; un hash inválido abre el fichero cerrado.
  **No** se navega por niveles con el botón Atrás (por ahora).
- **Después de guardar** se recargan los datos y se abre el panel del lugar de la reserva
  guardada.
- **Transición:** el fichero baja mientras la hoja sube desde su frente; al volver, el mismo
  gesto en sentido inverso; entre hojas, un cambio corto (ver `motion-library.md`). El estado,
  la URL y el foco cambian al instante; con `prefers-reduced-motion` el cambio es inmediato.

## 6. Categorías y lugares

Catálogo explícito en el frontend (`src/catalogo.js`): Restaurantes, Coworking, Cultura y eventos,
Bienestar, cada una con sus lugares canónicos. La demo pública usa un catálogo propio con las
mismas categorías (ver §12). La categoría se **deriva** del campo `lugar`
normalizado (minúsculas, sin tildes, espacios recortados y colapsados). Lo que no coincide va a
**"Sin clasificar"**, un separador que solo se muestra si tiene lugares. **No** hay clasificación
por palabras clave. La API sigue recibiendo solo `nombreCliente`, `lugar`, `fechaHora` y
`cantidadPersonas`.

### Catálogo guiado en el formulario

- **`Lugar` sigue siendo un input nativo de texto libre** con su label exacto (contrato E2E).
  Debajo, la línea **«Se archiva en …»** (`#lugar-archivo`, descripción del campo) se calcula
  **solo** desde el texto real del campo: lugar del catálogo → su categoría y código
  (`Restaurantes · RST—01`); lugar que ya está en el fichero fuera del catálogo → `Sin clasificar ·
  ya está en el fichero`; lugar nuevo → `Sin clasificar · lugar nuevo, fuera del catálogo`.
- **Sugerencias del fichero** (`GuiaLugares`): un grupo de radios con forma de separador
  (`Todas` + las categorías del fichero, «Sin clasificar» solo si tiene lugares) filtra una lista
  de lugares (botones con `aria-pressed`) que completa el campo. La interfaz lo dice:
  «Elegí una categoría para encontrar el lugar. La reserva se archiva según el lugar elegido.»
  La categoría no se guarda y nunca decide la línea «Se archiva en».
- Reglas de la lista: con una categoría, todos sus lugares (el texto filtra mientras no sea ya un
  lugar del fichero); con `Todas`, nada hasta escribir y luego hasta 8 coincidencias en todo el
  fichero. Incluye los lugares existentes no catalogados (p. ej. «buono») en «Sin clasificar».
- **`Nueva reserva` es contextual** (el mismo botón): desde la hoja de un lugar precarga ese
  lugar y su categoría; dentro de una categoría la deja como filtro; desde el fichero cerrado
  empieza sin selección. `Editar` deja como filtro la categoría real del lugar.
- Controles de 36 px con puntero fino y 44 px en táctil. En desktop bajo (≤820 px de alto) el
  formulario entra en la hoja sin desplazarla: ajusta espacios, la cabecera baja a 2.25rem, sus
  metadatos (repetidos en la lengüeta, que es `aria-hidden`) quedan solo para lectores de
  pantalla, los separadores pierden el código y, con mouse, los controles bajan a 32 px.

### Limitaciones conocidas

- La categoría no se guarda: se deduce en cada render. Un lugar nuevo o con un error de tipeo
  termina en "Sin clasificar" y el usuario no puede elegir otra (las sugerencias reducen los
  errores, pero el filtro no clasifica). Resolverlo requiere persistir `Lugar` en el backend:
  iniciativa futura en una rama separada.
- Agregar o renombrar lugares del catálogo requiere un deploy. Si se renombra uno, las reservas
  viejas dejan de coincidir.
- Un lugar que no está en el catálogo desaparece del fichero cuando se borra su última reserva.
- Los códigos (`RST—03`) y la numeración dependen de la posición: cambian al agregar lugares y
  no sirven como identificadores.
- Variantes de escritura ("almacen rivera" y "Almacén Rivera") se agrupan, pero el `h3` muestra
  el texto tal como se cargó.
- Se descargan todas las reservas y se agrupan en el cliente; no hay paginación ni filtro en el servidor.
- Las reservas que crean los E2E en QA ("Lugar E2E") aparecen en "Sin clasificar".

## 7. Estados

- **Carga:** tres cantos de ficha estáticos y "Abriendo el fichero · mm:ss" con un contador real
  de segundos, más una nota sobre el arranque en frío del servidor gratuito (hasta un minuto).
- **Vacío:** "El fichero todavía está vacío." en el archivo completo; "Esta ficha todavía no tiene
  reservas." en un lugar. Ambos remiten a `Nueva reserva` en texto, sin duplicar el botón.
- **Error:** el único `role="alert"`; dentro del formulario si está abierto, si no arriba de la
  mesa o del panel. Los textos de la API se muestran sin cambios
  (`No se pudo guardar la reserva.`). La carga fallida ofrece `Reintentar`.

## 8. Responsive

- **Desktop (>1024 px):** portada y escenario en grilla 5/7; fichero en perspectiva
  `rotateX(-13deg) rotateY(-17deg)`, con ancho `clamp(360px, min(36vw, 46svh), 520px)` para que
  la mesa entre en el alto del viewport. Por debajo de 360 px de ancho, el nombre de la primera
  pestaña quedaría tapado por la de adelante. Por debajo de 820 px de alto, las fichas de lugar
  usan una variante compacta.
- **Tablet (761–1024 px):** una columna, con la portada arriba y la mesa centrada.
- **Mobile (≤760 px):** pila plana con `rotateX(8deg)` fija, sin caras laterales ni hojas
  decorativas; pestañas de al menos 44 px; fichas de lugar en una columna.
- **320 px:** la marca usa `clamp(4.25rem, 24vw, 6rem)`; sin desborde horizontal.

## 9. Accesibilidad

HTML semántico (`header`, `main`, `nav` del breadcrumb, `section` con `aria-labelledby`,
`article`, `dl`); foco visible en todo; el foco se mueve al `h2` del panel al abrir y vuelve a su
origen al cerrar; las piezas decorativas del fichero llevan `aria-hidden`; contraste AA o mayor
en todos los pares de texto; la app es completamente funcional sin animaciones y con
`prefers-reduced-motion`.

## 10. Descartes

- Seguimiento del cursor sobre el fichero a ±3°: competía con el motivo principal. Se retomó en
  5b.3, a pedido, como «volumen del fichero»: ±1.5°, suavizado y congelado durante las transiciones.
- Sellos Confirmada/Pendiente: la API no tiene ese estado.
- Clasificación por palabras clave.
- Selector de categoría que **clasifique** la reserva: no se puede guardar sin cambiar la API.
  Se retomó en forma honesta como filtro de sugerencias (ver §6, catálogo guiado).
- Texto "Edición 2027" (dato inventado): el registro superior muestra el total real de fichas.
- Panel como overlay de pantalla completa en mobile.
- Navegación por niveles con el botón Atrás (`pushState`): posible mejora futura.
- Validación en cliente de nombres compuestos solo por espacios (lo exige el contrato E2E).
- WebGL, shaders y bibliotecas de animación: todo se resuelve con CSS y la Web Animations API.

## 11. Contrato que esta dirección respeta

Todo lo definido arriba mantiene intacto el contrato E2E y de API de [`CLAUDE.md`](../../CLAUDE.md):
nombres accesibles exactos de botones y labels, inputs nativos, `<article>` por reserva, lugar
como heading, nombre en un elemento propio, `window.confirm`, un único `role="alert"`, texto de
cantidad de personas mediante `textoPersonas()` y rutas relativas `/api/reservas`.

## 12. Demo pública

Aprobada el 2026-12-22. Producción funciona como demo: cada visitante trabaja sobre su propia
copia de datos ficticios, guardada solo en su navegador. QA conserva el CRUD real contra la API.

### Contenido (propuesta «Página»)

Vocabulario editorial y tipográfico, coherente con el fichero: nombres breves y creíbles, sin
referencias regionales literales. Datos en `frontend/src/demo/datos.js`.

| Categoría | Lugares |
|---|---|
| Restaurantes · RST | Cursiva · Comedor Versalita · Bistró Interlínea · Bar Cícero |
| Coworking · CWK | Folio · Estudio Pliego · Retícula |
| Cultura y eventos · CUL | Galería Colofón · Sala Prólogo · Archivo Índice |
| Bienestar · BIE | Casa Respiro · Estudio Tilde · Baños Marfil |

- Las categorías conservan el `id`, el nombre y el código del catálogo real, así que la
  navegación y los hashes funcionan igual en los dos modos.
- Los nombres se buscaron en la web antes de aprobarlos. Se descartaron los que coincidían con
  establecimientos existentes, como «Margen» (restaurante de Palermo). La búsqueda no reemplaza
  una revisión de marcas.
- **Reservas iniciales:** 8, a nombre de personas ficticias, con fechas de 1 a 21 días después
  del momento en que se generan, así que nunca vencen. Cubren las cuatro categorías, dejan
  varias fichas vacías y una (`Terraza Norte`) fuera del catálogo para mostrar «Sin clasificar».
- **Textos:** aviso «Demostración · Lugares, nombres y reservas ficticios. Los cambios se guardan
  solo en este navegador.»; botón «Restablecer demo», con la confirmación «¿Volver a los datos de
  ejemplo? Se perderán los cambios hechos en este navegador.» La ubicación y el tratamiento
  visual del aviso se aprueban con capturas antes de incorporarlos.
- **Aviso como colofón** (`componentes/NotaDemo`, solo en modo demo): un filete de 1px en
  `--canto`, la etiqueta mono «Demostración» en tinta y el texto en `--secundario`, a 14px. Sin
  caja, sin fondo y sin el acento. «Restablecer demo» es un `.enlace` chico en gris, que toma el
  verde solo con hover y foco. En desktop va al pie de la columna de la portada, alineado con el
  borde inferior del escenario; en tablet y móvil, al final de la página. Además, la línea de
  registro de la portada dice «Archivo de demostración · 08 reservas», para que se vea sin scroll.
- **Restablecer:** pide confirmación con `window.confirm`. Si se acepta, recupera las 8 reservas
  iniciales, cierra cualquier panel, vuelve a la portada con el fichero cerrado y deja el foco en
  el botón. El resultado se anuncia con `role="status"` («Datos de ejemplo restablecidos»), no
  con `role="alert"`, que sigue reservado a los errores. Cancelar no cambia nada.
- **Modo real intacto:** sin la nota, con el mismo DOM, los mismos nodos de texto y los mismos
  píxeles que antes de la demo.

### Funcionamiento

- **Modo por entorno, no por URL:** Nginx sirve `/config.js` (`Cache-Control: no-store`),
  cargado en el `<head>` antes del bundle. Lo genera al arrancar desde `SITIO_MODO` con un `map`
  que solo puede emitir `demo` o `real`: `demo` sin importar mayúsculas activa la demo y
  cualquier otro valor equivale a `real`, así que el texto de la variable nunca llega tal cual al
  JavaScript. Un valor con comillas dobles rompe la configuración y Nginx no arranca (una falla
  visible en el despliegue). El Dockerfile define `SITIO_MODO=real` por defecto. `src/modo.js`
  lee solo `window.__SITIO__`: ningún parámetro de URL, hash ni clave de `localStorage` cambia el
  modo. En `npm run dev` se usa `public/config.js`, en modo real.
- **Almacén por visitante:** en modo demo la interfaz usa un almacén local con la misma interfaz
  que `api.js` y nunca envía escrituras a `/api`. Replica las reglas del backend (nombre y lugar
  no vacíos y de hasta 100 caracteres, de 1 a 20 personas, fecha futura y dentro del próximo año),
  así que un nombre de solo espacios produce «No se pudo guardar la reserva.», como el servidor.
  Editar o eliminar un id inexistente falla como un `404`. Los ids nuevos no se reutilizan.
  Si `localStorage` no está disponible, los datos viven en memoria hasta recargar.
- **Piezas:** `src/demo/almacen.js` (almacén y validación), `src/fuenteDeDatos.js` (elige la
  API o el almacén según `src/modo.js`; `App.jsx` solo conoce la fuente) y `src/catalogo.js`
  (exporta el catálogo ficticio en modo demo y el real en los demás casos). Los datos se
  guardan bajo la clave `sitio-demo-v1` con un número de versión: si faltan, son de otra
  versión o están dañados, el almacén vuelve a las reservas iniciales sin romper la página.
- **Restablecer demo** vuelve a las reservas iniciales, recalculadas desde ese momento.
- **API de producción en solo lectura:** con `API_SOLO_LECTURA=true` el backend responde `405`
  con `Allow: GET` y `{"error":"La API de esta demo es de solo lectura."}` a todo método que no
  sea GET, HEAD u OPTIONS, antes de llegar al controlador y a la base, también en llamadas
  directas. HEAD y OPTIONS pasan para que los resuelva el framework, pero no se anuncian: hoy las
  rutas les responden `405`, como antes de este cambio. Es la protección real: si `/config.js`
  fallara, la interfaz caería en modo real y toda escritura sería rechazada.
- **Valor de `API_SOLO_LECTURA`:** sin valor equivale a `false`; acepta `true` o `false` sin
  importar mayúsculas. **Cualquier otro valor detiene el arranque** con un error que nombra la
  variable, para que un error de tipeo en producción no deje la API abierta en silencio. Es una
  mejora respecto del plan original, que ignoraba los valores inválidos.

| Entorno | `SITIO_MODO` | `API_SOLO_LECTURA` | Comportamiento |
|---|---|---|---|
| Local (Docker Compose) | `real` (por defecto) | `false` (por defecto) | CRUD real |
| QA | `real` | `false` | CRUD real; los E2E del pipeline no cambian |
| Producción | `demo` | `true` | Demo por visitante; la API rechaza escrituras |
| Preprod (Terraform) | sin definir → `real` | sin definir → `false` | CRUD real |

### Verificación en el pipeline

- **Smoke de QA:** además de API, base, frontend y proxy, exige `/config.js` en modo real y que
  `POST {}` llegue a la validación (`400`, no crea nada), directo y por el proxy.
- **E2E de la demo** (`e2e/demo.spec.js`, en el job `e2e`): corre contra QA respondiendo
  `/config.js` con el modo demo en el navegador de la prueba. Comprueba el aviso, las 8
  reservas, crear, editar y eliminar, el error de validación, restablecer (cancelar y aceptar),
  el aislamiento entre visitantes, que la URL y `localStorage` no cambian el modo, y que QA sin
  intervenir está en modo real. En modo demo no se permite ningún pedido a `/api`.
- **Smoke de producción:** exige `/config.js` en modo demo y `405` con `Allow: GET` y el error de
  solo lectura para POST, PUT, PATCH y DELETE, directo a la API y por el proxy. Las pruebas son
  inofensivas aunque fallara el bloqueo: cuerpo `{}` (no pasa la validación) e id inexistente.
- Los dos smoke esperan a que Render sirva la versión nueva: una versión anterior, sin
  `/config.js`, no los hace pasar.

### Limitaciones

- Los datos de cada visitante viven en el `localStorage` de su navegador. Las pestañas del
  mismo navegador, perfil y origen comparten esos datos, pero la interfaz de una pestaña no se
  actualiza sola cuando otra los cambia: muestra los cambios al recargar. No se comparten entre
  navegadores, perfiles ni dispositivos distintos, y se pierden al borrar los datos del sitio.
- El arranque en frío del frontend gratuito de Render sigue existiendo; la demo no espera a la API.
- La API de producción sigue publicando por GET los registros que ya tiene su base.
