# CLAUDE.md

## Objetivo actual

Transformar el frontend de Reservas en una pieza visual fuerte para portfolio,
sin romper funcionalidad, API ni tests. Rama de trabajo: `feat/cinematic-reservas-redesign`.

## Stack y arquitectura

- **Frontend:** React 19 + Vite (`frontend/`). Lógica pura en `src/reservas.js` y `src/api.js`
  (con tests Vitest, coverage mínimo 80% sobre esos dos archivos). UI en `src/App.jsx`.
- **Backend:** .NET 8 Web API (`backend/`), CRUD en `/api/reservas` + `/health`.
- **Base de datos:** PostgreSQL con Entity Framework Core.
- **Proxy:** el front siempre llama a `/api/...` con rutas relativas; Vite (dev) y Nginx (Docker/Render) redirigen al backend.
- **Entrega:** Docker, GitHub Actions (tests → QA → integración → E2E → Prod), Render + Neon vía Terraform.
- **Observabilidad:** Sentry en backend y frontend (`src/main.jsx`).

## No modificar

- `backend/**`
- Contrato de la API: rutas, métodos, campos (`nombreCliente`, `lugar`, `fechaHora`, `cantidadPersonas`) y formato ISO de fechas.
- Rutas relativas `/api/reservas` en el frontend.
- Docker (`Dockerfile`, `docker-compose*.yml`), Nginx (`default.conf.template`), `vite.config.js`.
- CI (`.github/**`) e infraestructura (`infra/**`).

### Excepción autorizada: demo pública (rama `feat/demo-publica`)

Autorizada el 2026-12-22 para convertir producción en una demo segura, con la misma imagen
promovida de QA a producción. Solo estos cambios en zonas protegidas:

- `backend/ReservasApi/Middleware/SoloLecturaMiddleware.cs` (nuevo), su registro en
  `Program.cs` y sus tests: con `API_SOLO_LECTURA=true` la API responde `405` (`Allow: GET`)
  a todo método que no sea GET, HEAD u OPTIONS; un valor que no sea `true` o `false` detiene el
  arranque. Rutas, campos y formatos no cambian.
- `frontend/default.conf.template`: `location = /config.js` generado desde `SITIO_MODO`.
- `frontend/Dockerfile`: valor por defecto `SITIO_MODO=real` en el `ENV` existente.
- `.github/workflows/ci.yml`: smoke de QA (`config.js` en modo real y `POST {}` → `400`) y de
  producción (`config.js` en modo demo y `405` con `Allow: GET` a POST, PUT, PATCH y DELETE,
  directo y por el proxy), y `e2e/demo.spec.js` en el job `e2e`, contra QA.

Variables por entorno (se cargan en Render): QA `SITIO_MODO=real` y `API_SOLO_LECTURA=false`;
producción `SITIO_MODO=demo` y `API_SOLO_LECTURA=true`. El modo no se puede cambiar desde el
navegador (ni parámetros de URL ni `localStorage`). El detalle está en
`docs/design/design-direction.md` §12. Cualquier otro cambio en zonas protegidas sigue
requiriendo aprobación.

## Contrato de los tests E2E (`frontend/e2e/reservas.spec.js`)

Los E2E solo corren tras mergear a `main`, contra QA. Romperlos no se detecta en el PR.

`frontend/e2e/demo.spec.js` prueba la demo contra el mismo QA, simulando `/config.js` en el
navegador: depende del aviso, del botón `Restablecer demo`, de su confirmación, del
`role="status"` «Datos de ejemplo restablecidos» y de «Archivo de demostración» en la portada.

- **Botones** (nombre accesible exacto, uno solo visible por nombre en la página, salvo los de cada tarjeta):
  `Nueva reserva`, `Ver reservas`, `Guardar reserva`, `Editar`, `Eliminar`.
- **Campos** (`<label>` con texto exacto): `Reserva a nombre de`, `Lugar`, `Fecha y hora`, `Cantidad de personas`.
  Mantener inputs nativos `datetime-local` y `number` (el test usa `.fill()`).
- **Cada reserva** se renderiza como `<article>`.
- **El lugar** es un heading dentro del article.
- **El nombre del cliente** está en un elemento propio cuyo texto es exactamente el nombre.
- **Borrado** confirmado con `window.confirm` (el test acepta un dialog nativo).
- **Errores** con `role="alert"`, un solo alert a la vez. Al fallar el guardado, el texto debe ser
  exactamente `No se pudo guardar la reserva.` No validar en cliente nombres compuestos solo por espacios.
- **Cantidad de personas** visible en la tarjeta como texto (`1 persona`, `4 personas`), vía `textoPersonas()`.

## Forma de trabajo

- Avanzar en cambios pequeños y verificables.
- Explicar cada decisión.
- Mostrar el plan antes de editar y esperar aprobación.
- No hacer commit ni push sin autorización explícita.
- No agregar dependencias sin consultarlo (si se agregan, actualizar `package-lock.json`: CI y Docker usan `npm ci`).

## Validación del frontend

Desde `frontend/`:

```bash
npm test -- --coverage
npm run lint
npm run build
```

## Principios visuales

**Minimalismo editorial con personalidad.** No maximalismo ni acumulación de efectos.

- Composición limpia y mucho espacio negativo.
- Tipografía expresiva como principal recurso de identidad.
- Un único color de acento.
- **Una** interacción distintiva y memorable, no varias.
- Movimiento selectivo, nunca constante.
- **Regla de competencia:** si dos efectos compiten por la atención, se elige uno.
- **Reservas** debe sentirse más calmo y usable que el portfolio. El **portfolio** admite más
  experimentación, pero el contenido y los proyectos siempre son protagonistas.
- Límite de carga visual: [Click to Keep](https://clicktokeep.com/) es una referencia
  parcialmente negativa. Sirve para detectar recursos originales y también marca hasta dónde
  no queremos llegar en densidad de efectos.
- Evitar el aspecto genérico de SaaS (dashboards de plantilla, gradientes azules por defecto, cards idénticas).
- Priorizar una dirección editorial: jerarquía tipográfica, composición y ritmo.
- Accesibilidad: contraste suficiente, foco visible, HTML semántico.
- Responsive desde 320px.
- Respetar `prefers-reduced-motion`.

## Dirección aprobada: SITIO

- Reservas tiene una identidad aprobada: **SITIO · Archivo de reservas**, basada en
  `design-explorations/f-ficha.html` (referencia visual y de interacción, no código para copiar).
- La fuente de verdad es `docs/design/design-direction.md` (tokens, reglas de componentes,
  navegación, catálogo de categorías y sus limitaciones). El movimiento está en
  `docs/design/motion-library.md`.
- Cambiar el nombre, la paleta, la tipografía o el motivo de movimiento sigue requiriendo aprobación.
- La identidad del **portfolio** todavía no está definida: no fijarla sin aprobación.
