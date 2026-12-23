// Configuración por defecto para `npm run dev` y `vite preview`: modo real.
// En Docker, Nginx responde esta misma ruta con el valor de SITIO_MODO (ver default.conf.template).
window.__SITIO__ = Object.freeze({ modo: 'real' })
