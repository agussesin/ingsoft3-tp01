# Kit de marca · SITIO

Fuente común de los materiales de presentación: favicon, portada Open Graph, README y video.
Todo deriva de la dirección aprobada ([`design-direction.md`](../design-direction.md)) y de su
motivo de movimiento ([`motion-library.md`](../motion-library.md)). Este kit no agrega colores,
fuentes ni gestos nuevos: los ordena para usarlos fuera de la interfaz.

## Símbolo: el fichero

El cajón verde con su portaetiqueta y dos fichas asomando. Es el objeto protagonista de la
interfaz, así que el símbolo, la portada y el video cuentan lo mismo.

| Archivo | Uso |
|---|---|
| [`simbolo.svg`](simbolo.svg) | Favicon SVG y versión maestra (32 × 32, esquinas redondeadas) |
| [`simbolo-16.svg`](simbolo-16.svg) | Variante dibujada sobre la grilla de 16 px, para `favicon.ico` |
| [`simbolo-ios.svg`](simbolo-ios.svg) | `apple-touch-icon` (180 px): fondo a sangre y margen extra, iOS aplica su máscara |

- Formas geométricas sin texto: no depende de fuentes y se lee a 16 px.
- Fondo siempre marfil: funciona en pestañas claras y oscuras sin variantes.
- No se rota, no se le agregan sombras ni degradados y no se recolorea fuera de la paleta.

## Paleta

Los mismos tokens de `tokens.css`, con los mismos roles:

| Token | Color | Uso fuera de la interfaz |
|---|---|---|
| `--marfil` | `#f2ece1` | Fondo de toda pieza |
| `--papel` | `#fbf8f1` | Fichas, hojas |
| `--tinta` | `#171613` | Marca, títulos, filetes |
| `--secundario` | `#5f5a51` | Registro, pies, metadatos |
| `--canto` | `#d9d0bf` | Filetes finos de separación |
| `--verde` | `#1f5a40` | Único acento: el fichero y la acción principal |
| `--verde-osc` | `#174532` | Base y lateral del fichero |
| `--etiqueta` | `#dce8e0` | Portaetiqueta sobre verde |

El verde aparece una sola vez por pieza (el fichero o la acción). El carmín de error no se usa en
materiales de presentación.

## Tipografía

| Rol | Fuente | En las piezas |
|---|---|---|
| Marca | Newsreader | «SITIO», interlineado 0.82 |
| Lema | Newsreader itálica | «Cada lugar, en su sitio.» |
| Registro y pies | IBM Plex Mono 500, mayúsculas, tracking 0.1–0.16em | «Archivo de reservas», categorías |
| Texto | Inter | Párrafos del README, subtítulos del video |

Las tres familias son OFL 1.1 y viven en `frontend/src/assets/fuentes/` con su licencia.

## Portada (Open Graph)

[`og.html`](og.html) → `frontend/public/og.png` (1200 × 630). Composición editorial de producto:
registro arriba, «SITIO» a escala de titular, descriptor con su filete, lema en itálica y, a la
derecha, el fichero 3D capturado de la interfaz. El pie, bajo un filete `--canto`, nombra las
cuatro categorías y «Demo pública». **Sin referencias técnicas**: el stack va en el README.

Para regenerar el favicon, el `.ico`, el ícono de iOS y la portada (con el stack de Docker
Compose levantado en `:3000`, o la URL que se indique):

```bash
node docs/design/marca/generar.cjs [http://localhost:3000]
```

## Video de presentación (~30 s)

Reglas para mantener la misma identidad; el guion se define aparte.

- **Formatos:** 16:9 (1920 × 1080) como pieza principal; 1:1 y 9:16 como recortes. Margen
  seguro: 8 % en cada borde, y en 9:16 el texto fuera del 15 % inferior (interfaz de las redes).
- **Material:** grabaciones de la demo de producción (datos ficticios) a 2× y la portada como
  placa final. El fichero es el protagonista; la marca y el lema, el cierre.
- **Movimiento:** el mismo gesto de la interfaz, sacar del fichero y devolver. Entradas con
  `cubic-bezier(0.2, 0, 0, 1)`, salidas con `cubic-bezier(0.3, 0, 0.8, 0.15)`, sin rebotes. Un
  solo foco de movimiento por plano; nada en loop.
- **Ritmo:** planos de 2 a 4 s, cortes secos o fundidos breves sobre marfil. Sin efectos de
  partículas, brillos ni transiciones de plantilla.
- **Texto en pantalla:** registro en Plex Mono y titulares en Newsreader, siempre sobre marfil.
- **Accesibilidad:** subtítulos quemados o archivo `.srt`, y que se entienda sin sonido.
