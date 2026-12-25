// Regenera los archivos de marca de frontend/public a partir de las fuentes de esta carpeta.
//
//   node docs/design/marca/generar.cjs [URL de la app]
//
// La URL (por defecto http://localhost:3000, el stack de Docker Compose) se usa solo para
// capturar el fichero 3D tal como lo dibuja la interfaz. Usa el Playwright del frontend
// (npm ci en frontend/); el favicon.ico se arma en Node, sin dependencias nuevas.
const fs = require('fs')
const path = require('path')
const { chromium } = require('../../../frontend/node_modules/playwright')

const AQUI = __dirname
const PUBLICO = path.join(AQUI, '../../../frontend/public')
const APP = process.argv[2] || 'http://localhost:3000'

async function rasterizar(navegador, svg, tam) {
  const pagina = await navegador.newPage({ viewport: { width: tam, height: tam } })
  const marcado = fs.readFileSync(path.join(AQUI, svg), 'utf8')
    .replace('<svg ', `<svg width="${tam}" height="${tam}" `)
  await pagina.setContent(`<body style="margin:0;background:transparent">${marcado}</body>`)
  const png = await pagina.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: tam, height: tam } })
  await pagina.close()
  return png
}

// ICO con imágenes PNG embebidas (formato admitido desde Windows Vista y por los navegadores).
function armarIco(imagenes) {
  const cabecera = Buffer.alloc(6 + 16 * imagenes.length)
  cabecera.writeUInt16LE(0, 0)
  cabecera.writeUInt16LE(1, 2)
  cabecera.writeUInt16LE(imagenes.length, 4)
  let desplazamiento = cabecera.length
  imagenes.forEach(({ tam, png }, i) => {
    const entrada = 6 + 16 * i
    cabecera.writeUInt8(tam, entrada)
    cabecera.writeUInt8(tam, entrada + 1)
    cabecera.writeUInt16LE(1, entrada + 4)
    cabecera.writeUInt16LE(32, entrada + 6)
    cabecera.writeUInt32LE(png.length, entrada + 8)
    cabecera.writeUInt32LE(desplazamiento, entrada + 12)
    desplazamiento += png.length
  })
  return Buffer.concat([cabecera, ...imagenes.map(({ png }) => png)])
}

;(async () => {
  const navegador = await chromium.launch()

  fs.copyFileSync(path.join(AQUI, 'simbolo.svg'), path.join(PUBLICO, 'favicon.svg'))
  fs.writeFileSync(path.join(PUBLICO, 'favicon.ico'), armarIco([
    { tam: 16, png: await rasterizar(navegador, 'simbolo-16.svg', 16) },
    { tam: 32, png: await rasterizar(navegador, 'simbolo.svg', 32) },
  ]))
  fs.writeFileSync(path.join(PUBLICO, 'apple-touch-icon.png'), await rasterizar(navegador, 'simbolo-ios.svg', 180))

  // El fichero, con el movimiento completo (no la variante plana de movimiento reducido).
  const app = await navegador.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 })
  await app.goto(APP, { waitUntil: 'networkidle' })
  await app.waitForTimeout(2500)
  await app.screenshot({ path: path.join(AQUI, 'fichero.png'), clip: { x: 705, y: 455, width: 650, height: 410 } })

  const portada = await navegador.newPage({ viewport: { width: 1200, height: 630 } })
  await portada.goto('file://' + path.join(AQUI, 'og.html'))
  await portada.waitForTimeout(500)
  await portada.locator('#portada').screenshot({ path: path.join(PUBLICO, 'og.png') })

  await navegador.close()
  fs.rmSync(path.join(AQUI, 'fichero.png'))
  console.log('Listo: favicon.svg, favicon.ico, apple-touch-icon.png y og.png en frontend/public')
})()
