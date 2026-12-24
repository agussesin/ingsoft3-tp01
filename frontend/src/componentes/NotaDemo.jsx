import './NotaDemo.css'

export const TEXTO_NOTA_DEMO =
  'Lugares, nombres y reservas ficticios. Los cambios se guardan solo en este navegador.'

// Colofón de la demo pública: solo se monta en modo demo (App).
// No es un role="alert" (ese es el único de los errores); la confirmación de
// «Restablecer demo» se anuncia con un role="status".
function NotaDemo({ restablecida, onRestablecer }) {
  return (
    <aside className="nota-demo" aria-labelledby="nota-demo-titulo">
      <p className="nota-demo__texto">
        <span id="nota-demo-titulo" className="nota-demo__marca mono">
          Demostración
        </span>{' '}
        {TEXTO_NOTA_DEMO}
      </p>

      <div className="nota-demo__acciones">
        <button
          type="button"
          className="enlace nota-demo__restablecer"
          onClick={onRestablecer}
        >
          Restablecer demo
        </button>

        <p className="nota-demo__estado mono" role="status">
          {restablecida ? 'Datos de ejemplo restablecidos' : ''}
        </p>
      </div>
    </aside>
  )
}

export default NotaDemo
