import { expect, test } from '@playwright/test'

// Demo pública: en CI corre contra el frontend de QA (modo real) y simula el modo demo
// respondiendo /config.js en el navegador de la prueba. Así se prueba la interfaz de la demo
// sin escribir en ninguna base: en modo demo la página no hace ningún pedido a /api.
// Cada test usa un contexto nuevo, con su propio localStorage (un visitante distinto).

const CONFIG_DEMO = "window.__SITIO__ = Object.freeze({ modo: 'demo' })\n"
const CONFIG_REAL = "window.__SITIO__ = Object.freeze({ modo: 'real' })\n"
const AVISO = 'Lugares, nombres y reservas ficticios. Los cambios se guardan solo en este navegador.'
const CONFIRMACION = '¿Volver a los datos de ejemplo? Se perderán los cambios hechos en este navegador.'

async function servirConfig(page, contenido) {
    await page.route('**/config.js', route => route.fulfill({
        contentType: 'application/javascript',
        body: contenido,
    }))
}

// Registra todo pedido a /api; en modo demo debe quedar vacío.
function vigilarApi(page) {
    const pedidos = []
    page.on('request', pedido => {
        if (new URL(pedido.url()).pathname.startsWith('/api')) {
            pedidos.push(`${pedido.method()} ${new URL(pedido.url()).pathname}`)
        }
    })
    return pedidos
}

async function abrirDemo(page) {
    await servirConfig(page, CONFIG_DEMO)
    const pedidos = vigilarApi(page)
    await page.goto('/')
    await expect(page.getByText('Archivo de demostración · 08 reservas')).toBeVisible()
    return pedidos
}

function tarjeta(page, nombre) {
    return page.getByRole('article').filter({
        has: page.getByText(nombre, { exact: true }),
    })
}

function fechaFutura() {
    const fecha = new Date(Date.now() + 5 * 86400000)
    fecha.setMinutes(fecha.getMinutes() - fecha.getTimezoneOffset())
    return fecha.toISOString().slice(0, 16)
}

async function crear(page, nombre) {
    await page.getByRole('button', { name: 'Nueva reserva', exact: true }).click()
    await page.getByLabel('Reserva a nombre de').fill(nombre)
    await page.getByLabel('Lugar', { exact: true }).fill('Folio')
    await page.getByLabel('Fecha y hora').fill(fechaFutura())
    await page.getByLabel('Cantidad de personas').fill('2')
    await page.getByRole('button', { name: 'Guardar reserva', exact: true }).click()
    await expect(tarjeta(page, nombre)).toBeVisible()
}

async function verTodas(page) {
    await page.getByRole('button', { name: 'Ver reservas', exact: true }).click()
    await expect(page.getByRole('heading', { name: 'Próximas reservas' })).toBeVisible()
}

test('la demo muestra el aviso y las 8 reservas ficticias sin pedir nada a la API', async ({ page }) => {
    const pedidos = await abrirDemo(page)

    const aviso = page.getByRole('complementary', { name: 'Demostración' })
    await expect(aviso).toContainText(AVISO)
    await expect(aviso.getByRole('button', { name: 'Restablecer demo', exact: true })).toBeVisible()

    await verTodas(page)
    await expect(page.getByRole('article')).toHaveCount(8)
    await expect(tarjeta(page, 'Lucía Altamirano')).toContainText('Cursiva')
    await expect(page.getByRole('heading', { name: 'Terraza Norte', exact: true })).toBeVisible()

    expect(pedidos).toEqual([])
})

test('crear, editar y eliminar en la demo queda solo en el navegador', async ({ page }) => {
    const pedidos = await abrirDemo(page)
    const nombre = `e2e demo ${Date.now()}`

    await crear(page, nombre)
    await expect(tarjeta(page, nombre)).toContainText('Folio')

    await page.reload()
    await expect(tarjeta(page, nombre)).toBeVisible()

    await tarjeta(page, nombre).getByRole('button', { name: 'Editar', exact: true }).click()
    await page.getByLabel('Cantidad de personas').fill('4')
    await page.getByRole('button', { name: 'Guardar reserva', exact: true }).click()
    await expect(tarjeta(page, nombre)).toContainText('4 personas')

    page.once('dialog', dialogo => dialogo.accept())
    await tarjeta(page, nombre).getByRole('button', { name: 'Eliminar', exact: true }).click()
    await expect(tarjeta(page, nombre)).toHaveCount(0)

    expect(pedidos).toEqual([])
})

test('la demo valida como el backend y muestra el mismo error', async ({ page }) => {
    const pedidos = await abrirDemo(page)

    await page.getByRole('button', { name: 'Nueva reserva', exact: true }).click()
    await page.getByLabel('Reserva a nombre de').fill('   ')
    await page.getByLabel('Lugar', { exact: true }).fill('Folio')
    await page.getByLabel('Fecha y hora').fill(fechaFutura())
    await page.getByLabel('Cantidad de personas').fill('2')
    await page.getByRole('button', { name: 'Guardar reserva', exact: true }).click()

    await expect(page.getByRole('alert')).toHaveText('No se pudo guardar la reserva.')
    await expect(page.getByRole('alert')).toHaveCount(1)
    expect(pedidos).toEqual([])
})

test('restablecer pide confirmación y vuelve a las 8 reservas iniciales', async ({ page }) => {
    const pedidos = await abrirDemo(page)
    const nombre = `e2e demo ${Date.now()}`
    const restablecer = page.getByRole('button', { name: 'Restablecer demo', exact: true })

    await crear(page, nombre)
    await verTodas(page)
    page.once('dialog', dialogo => dialogo.accept())
    await tarjeta(page, 'Lucía Altamirano').getByRole('button', { name: 'Eliminar', exact: true }).click()
    await expect(tarjeta(page, 'Lucía Altamirano')).toHaveCount(0)

    // Cancelar no cambia nada
    let mensaje = ''
    page.once('dialog', dialogo => {
        mensaje = dialogo.message()
        return dialogo.dismiss()
    })
    await restablecer.click()
    expect(mensaje).toBe(CONFIRMACION)
    await expect(tarjeta(page, nombre)).toBeVisible()

    // Aceptar vuelve a la portada con las reservas iniciales
    page.once('dialog', dialogo => dialogo.accept())
    await restablecer.click()
    await expect(page.getByRole('status')).toHaveText('Datos de ejemplo restablecidos')
    await expect(restablecer).toBeFocused()
    await expect(page.getByRole('alert')).toHaveCount(0)

    await verTodas(page)
    await expect(page.getByRole('article')).toHaveCount(8)
    await expect(tarjeta(page, 'Lucía Altamirano')).toBeVisible()
    await expect(tarjeta(page, nombre)).toHaveCount(0)

    expect(pedidos).toEqual([])
})

test('cada visitante tiene sus propios datos', async ({ page, browser }) => {
    await abrirDemo(page)
    const nombre = `e2e demo ${Date.now()}`
    await crear(page, nombre)

    const otroContexto = await browser.newContext()
    try {
        const otra = await otroContexto.newPage()
        await abrirDemo(otra)
        await verTodas(otra)
        await expect(otra.getByRole('article')).toHaveCount(8)
        await expect(tarjeta(otra, nombre)).toHaveCount(0)
    } finally {
        await otroContexto.close()
    }
})

test('el modo no se puede cambiar desde la URL ni desde localStorage', async ({ page }) => {
    // Servidor en modo real: ni parámetros, ni hash, ni localStorage activan la demo.
    await servirConfig(page, CONFIG_REAL)
    await page.addInitScript(() => {
        localStorage.setItem('modo', 'demo')
        localStorage.setItem('sitio-modo', 'demo')
    })
    await page.goto('/?modo=demo&demo=1#modo=demo')
    await expect(page.getByText(/^Archivo · /)).toBeVisible()
    await expect(page.getByRole('button', { name: 'Restablecer demo' })).toHaveCount(0)

    // Servidor en modo demo: ?modo=real no la desactiva.
    const demo = await page.context().newPage()
    await servirConfig(demo, CONFIG_DEMO)
    await demo.goto('/?modo=real&demo=0#modo=real')
    await expect(demo.getByText('Archivo de demostración · 08 reservas')).toBeVisible()
    await expect(demo.getByRole('button', { name: 'Restablecer demo', exact: true })).toBeVisible()
})

test('sin intervenir /config.js, el frontend de este entorno está en modo real', async ({ page }) => {
    // En CI es QA: debe conservar el CRUD real, sin aviso de demo.
    await page.goto('/')
    await expect(page.getByRole('button', { name: 'Nueva reserva', exact: true })).toBeVisible()
    await expect(page.getByText(/^Archivo · /)).toBeVisible()
    await expect(page.getByRole('button', { name: 'Restablecer demo' })).toHaveCount(0)
})
