// Presentación pública (LinkedIn, buscadores, pestañas): metadatos de index.html y los
// archivos de public/ que referencian. Un enlace roto aquí no lo detecta ningún otro test.
import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const raiz = new URL('..', import.meta.url)
const html = readFileSync(new URL('index.html', raiz), 'utf8')
const PRODUCCION = 'https://reservas-front-prod.onrender.com'

function meta(atributo, nombre) {
  const etiqueta = html.match(new RegExp(`<meta\\s+${atributo}="${nombre}"\\s+content="([^"]*)"`))
    ?? html.match(new RegExp(`<meta\\s+${atributo}="${nombre}"\\s*\\n\\s*content="([^"]*)"`))
  return etiqueta?.[1]
}

function enPublico(ruta) {
  return new URL(`public${ruta}`, raiz)
}

// Ancho y alto de un PNG: bytes 16 a 23 de la cabecera IHDR.
function medidasPng(ruta) {
  const datos = readFileSync(enPublico(ruta))
  expect(datos.subarray(1, 4).toString()).toBe('PNG')
  return [datos.readUInt32BE(16), datos.readUInt32BE(20)]
}

describe('metadatos de index.html', () => {
  it('tiene título, descripción y URL canónica de producción', () => {
    expect(html).toContain('<title>SITIO · Archivo de reservas</title>')
    expect(meta('name', 'description')).toMatch(/^SITIO es un archivo de reservas/)
    expect(meta('name', 'description').length).toBeLessThanOrEqual(160)
    expect(html).toContain(`<link rel="canonical" href="${PRODUCCION}/" />`)
  })

  it('tiene Open Graph completo, con URL absolutas', () => {
    expect(meta('property', 'og:type')).toBe('website')
    expect(meta('property', 'og:title')).toBe('SITIO · Archivo de reservas')
    expect(meta('property', 'og:description')).toBeTruthy()
    expect(meta('property', 'og:url')).toBe(`${PRODUCCION}/`)
    expect(meta('property', 'og:image')).toBe(`${PRODUCCION}/og.png`)
    expect(meta('property', 'og:image:alt')).toBeTruthy()
    expect(meta('name', 'twitter:card')).toBe('summary_large_image')
  })

  it('la imagen Open Graph existe y mide lo que declara', () => {
    const declarada = [meta('property', 'og:image:width'), meta('property', 'og:image:height')].map(Number)
    expect(medidasPng('/og.png')).toEqual(declarada)
    expect(declarada).toEqual([1200, 630])
  })

  it('cada ícono referenciado existe en public/', () => {
    const rutas = [...html.matchAll(/<link rel="(?:icon|apple-touch-icon)"[^>]*href="([^"]+)"/g)].map((m) => m[1])

    expect(rutas).toEqual(['/favicon.ico', '/favicon.svg', '/apple-touch-icon.png'])
    for (const ruta of rutas) {
      expect(existsSync(enPublico(ruta)), ruta).toBe(true)
    }
    expect(medidasPng('/apple-touch-icon.png')).toEqual([180, 180])
  })

  it('el favicon es el de SITIO, no el de la plantilla de Vite', () => {
    const svg = readFileSync(enPublico('/favicon.svg'), 'utf8')
    expect(svg).toContain('<title>SITIO</title>')
    expect(svg).toContain('#1f5a40')
    expect(svg).not.toContain('#863bff')
  })

  it('config.js se sigue cargando antes del bundle', () => {
    expect(html.indexOf('<script src="/config.js"></script>'))
      .toBeLessThan(html.indexOf('<script type="module"'))
  })
})
