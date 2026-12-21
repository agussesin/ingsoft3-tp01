import { useRef } from 'react'
import { useVolumen } from '../useVolumen'
import Pestana from './Pestana'
import './Fichero.css'

const TOTAL_HOJAS = 26
// Los separadores se concentran en un tramo corto de la caja: con la
// rotación en Y, cuanto más se separan en profundidad, más tapa la pestaña de
// adelante el nombre de la de atrás.
const PRIMERA = 7
const ULTIMA = 16

// Móvil: posición de cada hoja en "pasos de separador". Los separadores
// quedan en 0, 1, … n - 1 y las hojas comunes se reparten entre ellos, detrás
// del primero (hasta -1) y delante del último (hasta n).
function pasoMovil(i, indices) {
  const ultimo = indices.length - 1

  if (i <= indices[0]) {
    return -1 + i / Math.max(indices[0], 1)
  }

  if (i >= indices[ultimo]) {
    return ultimo + (i - indices[ultimo]) / Math.max(TOTAL_HOJAS - 1 - indices[ultimo], 1)
  }

  const k = indices.findIndex((indice, j) => i >= indice && i < indices[j + 1])
  return k + (i - indices[k]) / (indices[k + 1] - indices[k])
}

// Reparte los separadores de categoría entre las hojas, de atrás hacia adelante.
function construirHojas(categorias) {
  const separadores = new Map()
  const tramos = Math.max(categorias.length - 1, 1)

  categorias.forEach((categoria, k) => {
    const indice = Math.round(PRIMERA + (k * (ULTIMA - PRIMERA)) / tramos)
    separadores.set(indice, { categoria, k })
  })

  const indices = [...separadores.keys()]

  return Array.from({ length: TOTAL_HOJAS }, (_, i) => ({
    indice: i,
    // profundidad dentro de las paredes: 0 atrás, 1 adelante
    profundidad: (0.05 + (i / (TOTAL_HOJAS - 1)) * 0.88).toFixed(3),
    alto: ((i * 7) % 5) * 2,
    paso: indices.length > 0 ? pasoMovil(i, indices).toFixed(3) : '0',
    separador: separadores.get(i) ?? null,
  }))
}

// Objeto 3D en CSS. Las caras y las hojas son decorativas (aria-hidden);
// solo las pestañas de los separadores son interactivas.
function Fichero({ categorias, activa, controla, onAlternar }) {
  const hojas = construirHojas(categorias)
  const abierto = activa !== null
  const zona = useRef(null)
  const volumen = useRef(null)

  useVolumen(zona, volumen)

  return (
    <div
      ref={zona}
      className={`fichero${abierto ? ' fichero--abierto' : ''}`}
      style={{ '--n': categorias.length }}
    >
      <div className="fichero__sombra" aria-hidden="true" />

      {/* Envoltorio del volumen (useVolumen): la sombra queda quieta en la mesa */}
      <div ref={volumen} className="fichero__volumen">
        <div className="fichero__objeto">
          <div className="fichero__cajon">
            <div className="fichero__cara fichero__trasera" aria-hidden="true" />
            <div className="fichero__cara fichero__piso" aria-hidden="true" />
            <div className="fichero__cara fichero__lado fichero__lado--izq" aria-hidden="true" />
            <div className="fichero__cara fichero__lado fichero__lado--der" aria-hidden="true" />

            <div
              className="fichero__hojas"
              role="group"
              aria-label="Categorías"
              style={{ '--n': categorias.length }}
            >
              {hojas.map(({ indice, profundidad, alto, paso, separador }) => {
                const estilo = {
                  '--z': `calc(var(--d) * ${profundidad} - var(--d) / 2)`,
                  '--dh': `${alto}px`,
                  '--u': paso,
                }

                if (!separador) {
                  return (
                    <div
                      key={indice}
                      className="fichero__hoja"
                      style={estilo}
                      aria-hidden="true"
                    />
                  )
                }

                const esActiva = separador.categoria.id === activa

                return (
                  <div
                    key={indice}
                    className={`fichero__hoja fichero__separador${esActiva ? ' fichero__separador--activo' : ''}`}
                    style={{ ...estilo, '--k': separador.k, '--par': separador.k % 2 }}
                  >
                    <Pestana
                      categoria={separador.categoria}
                      posicion={separador.k}
                      activa={esActiva}
                      controla={controla}
                      onAlternar={onAlternar}
                    />
                  </div>
                )
              })}
            </div>

            <div className="fichero__cara fichero__canto-lado fichero__canto-lado--izq" aria-hidden="true" />
            <div className="fichero__cara fichero__canto-lado fichero__canto-lado--der" aria-hidden="true" />

            <div className="fichero__cara fichero__frente" aria-hidden="true">
              <div className="fichero__portaetiqueta">
                <span className="mono">Sitio</span>
                <span className="mono">Archivo de reservas / A—Z</span>
              </div>
            </div>

            <div className="fichero__cara fichero__canto-frente" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Fichero
