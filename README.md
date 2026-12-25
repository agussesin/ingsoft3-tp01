[![SITIO · Archivo de reservas](frontend/public/og.png)](https://reservas-front-prod.onrender.com/)

# SITIO · Archivo de reservas

[![CI](https://github.com/agussesin/ingsoft3-tp01/actions/workflows/ci.yml/badge.svg)](https://github.com/agussesin/ingsoft3-tp01/actions/workflows/ci.yml)

**Cada lugar, en su sitio.** SITIO es una aplicación full stack de reservas con dirección
editorial: en lugar de una tabla, las reservas se guardan como fichas dentro de un fichero, cada
una en la categoría y el lugar al que pertenece.

**[Abrir la demo pública →](https://reservas-front-prod.onrender.com/)**
Lugares, nombres y reservas ficticios. Podés crear, editar y eliminar: los cambios se guardan
solo en tu navegador. El servidor gratuito puede tardar hasta un minuto en despertar.

## Capturas

![Portada: la marca SITIO, el lema y el fichero verde con sus cuatro categorías](docs/capturas/escritorio-portada.png)

| Archivo completo | Una categoría abierta |
|---|---|
| ![Lista de próximas reservas como fichas numeradas](docs/capturas/escritorio-archivo.png) | ![Las fichas de los restaurantes fuera del cajón](docs/capturas/escritorio-categoria.png) |
| **Hoja de un lugar** | **Ficha nueva, con sugerencias del catálogo** |
| ![Hoja de Cursiva con su reserva](docs/capturas/escritorio-lugar.png) | ![Formulario de reserva con sugerencias de lugares](docs/capturas/escritorio-formulario.png) |

![En el teléfono: portada, lugares de una categoría y hoja de un lugar](docs/capturas/movil.png)

## Una demo pública segura

Producción es una demo abierta, pero ningún visitante puede escribir en la base. QA conserva el
CRUD real, y los dos entornos usan **la misma imagen**, promovida de QA a producción.

| | QA | Producción |
|---|---|---|
| Modo de la interfaz (`SITIO_MODO`) | `real`: lee y escribe en la API | `demo`: almacén local por visitante |
| API (`API_SOLO_LECTURA`) | lectura y escritura | solo lectura: `405` a POST, PUT, PATCH y DELETE |

- **El modo lo decide el servidor, no el navegador.** Nginx genera `/config.js` desde una variable
  de entorno con un `map` que solo puede emitir `real` o `demo`. Ni parámetros de URL ni
  `localStorage` lo cambian.
- **La API se protege sola.** Un middleware de .NET rechaza toda escritura antes del ruteo y de la
  base, también en llamadas directas. Un valor inválido de la variable detiene el arranque.
- **La demo se comporta como la API.** El almacén por visitante tiene la misma interfaz que el
  cliente HTTP y replica las reglas del backend, con los mismos mensajes de error. «Restablecer
  demo» vuelve a las 8 reservas iniciales, con fechas siempre futuras.

## Arquitectura

```mermaid
flowchart LR
    N[Navegador<br/>React 19 + Vite] -->|"/config.js"| X
    N -->|"/api/reservas"| X[Nginx<br/>estáticos + proxy]
    X -->|proxy| A[API .NET 8<br/>middleware de solo lectura]
    A --> D[(PostgreSQL<br/>Neon)]
    N -.->|modo demo| L[(localStorage<br/>por visitante)]
```

- **Frontend:** React 19 con Vite. La lógica pura (derivación del archivo, navegación, cliente
  HTTP, almacén de la demo) vive fuera de los componentes y tiene sus propios tests.
- **Backend:** ASP.NET Core Web API (.NET 8) con Entity Framework Core. Contrato estable:
  `GET/POST /api/reservas`, `GET/PUT/DELETE /api/reservas/{id}` y `GET /health`.
- **Proxy:** el frontend siempre llama a rutas relativas (`/api/...`). Vite las redirige en
  desarrollo y Nginx en Docker y en Render.
- **Observabilidad:** Sentry en el frontend y en el backend.
- **Infraestructura:** Render (servicios web desde imágenes de GHCR) y Neon (una base por entorno),
  con un entorno de preproducción declarado en Terraform.

## Stack

| Capa | Tecnologías |
|---|---|
| Interfaz | React 19, Vite 8, CSS propio con tokens (sin frameworks de UI) |
| API | ASP.NET Core 8, Entity Framework Core, Npgsql |
| Datos | PostgreSQL 16 (Docker en local, Neon en la nube) |
| Pruebas | Vitest, xUnit + Moq, Playwright, coverlet |
| Entrega | Docker, Nginx, GitHub Actions, GHCR, Render, Terraform |
| Observabilidad | Sentry |

## Testing

| Nivel | Herramienta | Qué cubre | Umbral |
|---|---|---|---|
| Unitarios del frontend | Vitest | Archivo y categorías, navegación, cliente HTTP, modo, almacén de la demo, metadatos | ≥ 80 % en la lógica de reservas y la API |
| Unitarios del backend | xUnit + Moq | Validación, controlador, middleware de solo lectura | ≥ 70 % de líneas y ramas |
| Integración | Playwright (`api.spec.js`) | La API real de QA: crear, consultar, editar y borrar | — |
| E2E | Playwright (`reservas.spec.js`) | Los flujos completos en el frontend de QA | — |
| E2E de la demo | Playwright (`demo.spec.js`) | Aviso, CRUD local, validación, restablecer, aislamiento entre visitantes, sin pedidos a la API | — |
| Smoke | `curl` en el pipeline | QA en modo real y con escrituras; producción en modo demo y con `405` directo y por el proxy | — |

Los E2E respetan un contrato explícito (nombres accesibles, `<article>` por reserva, un único
`role="alert"`, inputs nativos), documentado en [`CLAUDE.md`](CLAUDE.md).

## CI/CD

```mermaid
flowchart LR
    B[Build y tests<br/>backend + frontend] --> Q[Deploy QA<br/>+ smoke]
    Q --> I[Integración<br/>contra la API]
    I --> E[E2E<br/>interfaz + demo]
    E --> P{Aprobación<br/>manual}
    P --> R[Deploy producción<br/>+ smoke]
```

Cada pull request construye y prueba las dos imágenes. Al mergear a `main` se publican en GHCR
con la etiqueta `sha-<commit>`, se despliegan en QA, se verifican de punta a punta y esperan una
aprobación manual para llegar a producción. Los smoke tests esperan a que Render sirva la
versión nueva antes de darla por buena.

## Decisiones de diseño

- **Minimalismo editorial con personalidad:** composición limpia, mucho espacio negativo y la
  tipografía como principal recurso de identidad (Newsreader, Inter e IBM Plex Mono, todas OFL).
- **Un solo acento:** el verde marca la acción principal y el fichero; nada más compite.
- **Una interacción distintiva:** sacar fichas del fichero y devolverlas. Todo el movimiento es
  ese gesto, con dos curvas de roles fijos, y respeta `prefers-reduced-motion`.
- **Accesible y responsive desde 320 px:** HTML semántico, foco visible, objetivos táctiles de
  44 px y un nivel por pantalla en el teléfono.

El detalle (tokens, componentes, navegación, catálogo y descartes) está en
[`docs/design/design-direction.md`](docs/design/design-direction.md); el movimiento, en
[`docs/design/motion-library.md`](docs/design/motion-library.md), y el kit de marca, en
[`docs/design/marca/marca.md`](docs/design/marca/marca.md).

## Ejecución local

Requiere Docker. Crear el archivo de variables y levantar los tres servicios:

```bash
cp .env.example .env
docker compose up -d --build
```

La aplicación queda en `http://localhost:3000` (API en `http://localhost:8080`). Para detenerla
sin borrar los datos, `docker compose down`; con `-v` se elimina también la base.

Para desarrollar el frontend con recarga en caliente (con la API levantada en `:8080`):

```bash
cd frontend
npm ci
npm run dev
```

Validaciones:

```bash
# Frontend (desde frontend/)
npm test -- --coverage
npm run lint
npm run build

# Backend (desde la raíz)
dotnet test backend/backend.sln
```

## Estructura

```text
backend/            API .NET 8 (ReservasApi) y sus tests (ReservasApi.Tests)
frontend/           Interfaz React + Vite, Nginx, tests unitarios y E2E (e2e/)
docs/design/        Dirección visual, movimiento y kit de marca
docs/capturas/      Capturas del README (demo de producción)
infra/              Terraform del entorno de preproducción (Render + Neon)
.github/workflows/  Pipeline de CI/CD
```

## Contexto

Proyecto desarrollado en Ingeniería de Software III. Las decisiones de cada etapa (ramas,
contenedores, pipeline, entornos) están en [`decisiones.md`](decisiones.md) y las evidencias, en
[`evidencias.md`](evidencias.md).
