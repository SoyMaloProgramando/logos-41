/*
  Pie de cada estación (como en la página original): barra de estaciones,
  "Regresar" / "Siguiente" con su círculo y la línea final del sitio.
*/
import { estaciones } from '../../content/estaciones.js'
import { revista } from '../../content/revista.js'
import { useNavegacion, origenDe } from '../../context/Navegacion.jsx'
import s from './SiguienteEstacion.module.css'

function Flecha({ izquierda = false }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
      <path
        d={izquierda ? 'M19 12H5m6-6-6 6 6 6' : 'M5 12h14m-6-6 6 6-6 6'}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function SiguienteEstacion() {
  const { indice, ir } = useNavegacion()
  const sig = estaciones[indice + 1]
  const ant = estaciones[indice - 1]

  return (
    <>
      <nav className={s.pie} aria-label="Navegación entre estaciones">
        <div className={s.pastillas}>
          {estaciones.map((e, i) => (
            <button
              key={e.numero}
              type="button"
              className={`${s.pastilla} ${i <= indice ? s.hecha : ''}`}
              aria-label={`Ir a la estación ${e.numero}: ${e.titulo}`}
              aria-current={i === indice ? 'step' : undefined}
              onClick={(ev) => ir(i, origenDe(ev))}
            />
          ))}
        </div>

        <div className={s.fila}>
          {ant ? (
            <button type="button" className={s.enlace} onClick={(e) => ir(indice - 1, origenDe(e))}>
              <span className={s.circulo}>
                <Flecha izquierda />
              </span>
              <span className={s.textos}>
                <span className={s.etiqueta}>Regresar · {ant.numero}</span>
                <span className={s.titulo}>
                  <span className={s.largo}>{ant.titulo}</span>
                  <span className={s.corto} aria-hidden="true">
                    {ant.corto}
                  </span>
                </span>
              </span>
            </button>
          ) : (
            <span />
          )}

          {sig ? (
            <button
              type="button"
              className={`${s.enlace} ${s.siguiente}`}
              onClick={(e) => ir(indice + 1, origenDe(e))}
              data-cursor="Entrar"
            >
              <span className={s.textos}>
                <span className={s.etiqueta}>Siguiente · {sig.numero}</span>
                <span className={s.titulo}>
                  <span className={s.largo}>{sig.titulo}</span>
                  <span className={s.corto} aria-hidden="true">
                    {sig.corto}
                  </span>
                </span>
              </span>
              <span className={`${s.circulo} ${s.circuloLleno}`}>
                <Flecha />
              </span>
            </button>
          ) : (
            <button type="button" className={`${s.enlace} ${s.siguiente}`} onClick={(e) => ir(0, origenDe(e))}>
              <span className={s.textos}>
                <span className={s.etiqueta}>Fin del recorrido</span>
                <span className={s.titulo}>Volver al inicio</span>
              </span>
              <span className={`${s.circulo} ${s.circuloFucsia}`}>
                <Flecha />
              </span>
            </button>
          )}
        </div>
      </nav>
      <footer className={s.firma}>
        <p>
          {revista.nombre} · Programa de {revista.programa} · {revista.universidad} · Usa ← → para navegar
        </p>
      </footer>
    </>
  )
}
