/*
  Portada de cada estación, como en la página original:
  número gigante en contorno al fondo, etiqueta "Estación 0X / 06 — …",
  titular que entra palabra por palabra y un párrafo de entrada.
*/
import { Fragment } from 'react'
import { etiquetaEstacion } from '../../content/estaciones.js'
import s from './IntroEstacion.module.css'

export function TituloSube({ texto, como: Etiqueta = 'h2', className = '', retraso = 0.15, paso = 0.08, ...resto }) {
  const lineas = Array.isArray(texto) ? texto : [texto]
  let k = 0
  return (
    <Etiqueta className={className} {...resto}>
      <span className="sr-only">{lineas.join(' ')}</span>
      <span aria-hidden="true">
        {lineas.map((linea, li) => (
          <span key={li} className={s.linea}>
            {linea.split(' ').map((palabra, pi) => {
              const d = retraso + k++ * paso
              return (
                <Fragment key={pi}>
                  <span className={s.palabraCaja}>
                    <span className="sube" style={{ '--d': `${d.toFixed(2)}s` }}>
                      {palabra}
                    </span>
                  </span>{' '}
                </Fragment>
              )
            })}
          </span>
        ))}
      </span>
    </Etiqueta>
  )
}

export default function IntroEstacion({
  estacion,
  titulo,
  entrada,
  alinear = 'izquierda',
  className = '',
  decor = null,
  children,
}) {
  const texto = titulo || estacion.titulo.toUpperCase()
  return (
    <header className={`${s.intro} ${className}`} data-alinear={alinear}>
      <span className={`display ${s.numero}`} aria-hidden="true">
        {estacion.numero}
      </span>
      {decor}
      <div className={`wrap ${s.contenido}`}>
        <p className={`etiqueta acento ${s.etiqueta}`}>{etiquetaEstacion(estacion)}</p>
        <TituloSube
          como="h1"
          texto={texto}
          className={`titular ${s.titulo}`}
          tabIndex={-1}
          data-titulo-estacion=""
        />
        {entrada && <p className={s.entrada}>{entrada}</p>}
        {children}
      </div>
    </header>
  )
}

export function Indicacion({ texto = 'Desliza para explorar', className = '' }) {
  return (
    <p className={`${s.indicacion} ${className}`} aria-hidden="true">
      <span className={s.raton}>
        <span />
      </span>
      {texto}
    </p>
  )
}
