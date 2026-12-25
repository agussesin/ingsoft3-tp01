# SITIO · Frontend

Interfaz de SITIO (React 19 + Vite). La documentación del proyecto, la demo pública y la
arquitectura están en el [README principal](../README.md).

```bash
npm ci
npm run dev              # desarrollo, con la API en :8080
npm test -- --coverage   # tests unitarios
npm run lint
npm run build
```

Los E2E (`e2e/`) corren con Playwright contra un frontend levantado:
`E2E_BASE_URL=http://localhost:3000 npx playwright test e2e/reservas.spec.js e2e/demo.spec.js`.
