/*
  Identificador de LOGOS en SVG.
  - color: lo toma de `color` (CSS currentColor), así se pinta lima, crema o negro.
  - animado: cada parte (L, G, O, S) entra con desenfoque y, al pasar el cursor,
    salta y se vuelve lima; la O (la espiral) da una vuelta completa.
  - cromatico: desfase magenta / cian detrás de cada parte, como el titular original.
  El archivo suelto está en src/assets/identificador/identificador-logos.svg.
*/
import { useId } from 'react'
import { ANCHO, ALTO, PARTES } from './identificadorTrazos.js'
import s from './Identificador.module.css'

export default function Identificador({
  className = '',
  animado = false,
  cromatico = false,
  retraso = 0.2,
  titulo = 'LOGOS',
  decorativo = false,
}) {
  const id = `crom${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <svg
      viewBox={`0 0 ${ANCHO} ${ALTO}`}
      className={`${s.identificador} ${animado ? s.animado : ''} ${className}`}
      role={decorativo ? undefined : 'img'}
      aria-label={decorativo ? undefined : titulo}
      aria-hidden={decorativo ? 'true' : undefined}
      focusable="false"
    >
      {cromatico && (
        <defs>
          <filter id={id} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
            <feOffset in="SourceAlpha" dx="-11" result="izq" />
            <feFlood floodColor="#ff00ab" />
            <feComposite in2="izq" operator="in" result="fucsia" />
            <feOffset in="SourceAlpha" dx="11" result="der" />
            <feFlood floodColor="#00e0ff" />
            <feComposite in2="der" operator="in" result="cian" />
            <feMerge>
              <feMergeNode in="fucsia" />
              <feMergeNode in="cian" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      )}
      {PARTES.map((p, i) => (
        <g
          key={p.id}
          className={animado ? s.entra : undefined}
          style={animado ? { '--d': `${(retraso + i * 0.12).toFixed(2)}s` } : undefined}
        >
          <g className={`${s.parte} ${p.id === 'o' ? s.parteO : ''}`} filter={cromatico ? `url(#${id})` : undefined}>
            {animado && (
              <rect x={p.caja[0]} y={p.caja[1]} width={p.caja[2]} height={p.caja[3]} className={s.zona} />
            )}
            <path d={p.d} fillRule="evenodd" />
          </g>
        </g>
      ))}
    </svg>
  )
}
