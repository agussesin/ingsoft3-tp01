import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import NotaDemo, { TEXTO_NOTA_DEMO } from './NotaDemo'
import Portada from './Portada'

const nada = () => {}

describe('NotaDemo', () => {
  it('muestra el aviso aprobado y el botón «Restablecer demo»', () => {
    const html = renderToStaticMarkup(<NotaDemo restablecida={false} onRestablecer={nada} />)

    expect(TEXTO_NOTA_DEMO).toBe(
      'Lugares, nombres y reservas ficticios. Los cambios se guardan solo en este navegador.',
    )
    expect(html).toContain('>Demostración</span>')
    expect(html).toContain(TEXTO_NOTA_DEMO)
    expect(html).toMatch(/<button type="button" class="enlace nota-demo__restablecer">Restablecer demo<\/button>/)
  })

  it('no usa role="alert" (es el único de los errores) y anuncia el restablecimiento con role="status"', () => {
    const antes = renderToStaticMarkup(<NotaDemo restablecida={false} onRestablecer={nada} />)
    const despues = renderToStaticMarkup(<NotaDemo restablecida onRestablecer={nada} />)

    expect(antes).not.toContain('role="alert"')
    expect(despues).not.toContain('role="alert"')
    expect(antes).toMatch(/<p class="nota-demo__estado mono" role="status"><\/p>/)
    expect(despues).toContain('role="status">Datos de ejemplo restablecidos</p>')
  })
})

describe('Portada: línea de registro', () => {
  function registro(props) {
    const html = renderToString(
      <Portada nivel="fichero" totalReservas={8} sinDatos={false} onNuevaReserva={nada} onVerReservas={nada} {...props} />,
    )
    return html.match(/<p class="portada__registro mono">(.*?)<\/p>/)[1]
  }

  it('en modo real conserva exactamente los mismos nodos de texto que antes de la demo', () => {
    // <!-- --> separa nodos de texto: partirlos cambia el render en Chromium móvil.
    expect(registro({})).toBe('Archivo ·<!-- --> <!-- -->08 reservas')
    expect(registro({ demo: false })).toBe('Archivo ·<!-- --> <!-- -->08 reservas')
  })

  it('en modo demo lo dice antes de cualquier scroll', () => {
    expect(registro({ demo: true })).toBe('Archivo de demostración ·<!-- --> <!-- -->08 reservas')
  })
})
