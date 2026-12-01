/*
  Formas gráficas reutilizables: anillos op-art, espiral, destello,
  texto circular, cinta (marquesina) y marcas de impresión.
*/
import { useId } from 'react'
import s from './Formas.module.css'

/** Anillos concéntricos alternados (op art) */
export function Anillos({ n = 12, colores = ['var(--a1)', 'transparent'], className = '', style, trazo = 0 }) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} style={style} aria-hidden="true" focusable="false">
      {Array.from({ length: n }, (_, i) => {
        const r = (100 * (n - i)) / n
        const color = colores[i % colores.length]
        return trazo ? (
          <circle key={i} r={r - trazo / 2} style={{ fill: 'none', stroke: color }} strokeWidth={trazo} />
        ) : (
          <circle key={i} r={r} style={{ fill: color }} />
        )
      })}
    </svg>
  )
}

/** Espiral de Arquímedes construida con semicírculos */
export function Espiral({ vueltas = 9, grosor = 5, color = 'var(--a1)', className = '', style }) {
  const d = 100 / (vueltas * 2 + 1)
  let path = `M${d} 0`
  for (let k = 1; k <= vueltas * 2; k++) {
    const r = k * d
    const centro = k % 2 ? 0 : d
    const x = k % 2 ? centro - r : centro + r
    path += ` A${r.toFixed(2)} ${r.toFixed(2)} 0 0 0 ${x.toFixed(2)} 0`
  }
  return (
    <svg viewBox="-102 -102 204 204" className={className} style={style} aria-hidden="true" focusable="false">
      <path d={path} fill="none" style={{ stroke: color }} strokeWidth={grosor} strokeLinecap="round" />
    </svg>
  )
}

/** Destello de cuatro puntas (acid graphics) */
export function Destello({ className = '', color = 'currentColor', style }) {
  return (
    <svg viewBox="-10 -10 20 20" className={className} style={style} aria-hidden="true" focusable="false">
      <path
        d="M0-10C.9-3 3-.9 10 0 3 .9.9 3 0 10-.9 3-3 .9-10 0-3-.9-.9-3 0-10Z"
        style={{ fill: color }}
      />
    </svg>
  )
}

/** Insignia con texto que gira en círculo */
export function TextoCircular({ texto, tamano = 160, className = '', children, girar = true, style }) {
  const id = `tc${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <div className={`${s.insignia} ${className}`} style={{ width: tamano, height: tamano, ...style }}>
      <svg viewBox="0 0 200 200" className={`${s.anillo} ${girar ? s.gira : ''}`} aria-hidden="true" focusable="false">
        <defs>
          <path id={id} d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
        </defs>
        <circle cx="100" cy="100" r="98" className={s.fondo} />
        <circle cx="100" cy="100" r="58" className={s.linea} />
        <text className={s.textoCirc}>
          <textPath href={`#${id}`} textLength={Math.floor(2 * Math.PI * 76) - 4} lengthAdjust="spacing">
            {texto}
          </textPath>
        </text>
      </svg>
      <div className={s.centro}>{children}</div>
    </div>
  )
}

/** Cinta con texto en movimiento continuo */
export function Cinta({ items, className = '', duracion = 38, inclinacion = 0, invertir = false }) {
  const bloque = [...items, ...items].map((t, i) => (
    <span className={s.item} key={i}>
      <span>{t}</span>
      <svg viewBox="-10 -10 20 20" className={s.rombo} aria-hidden="true" focusable="false">
        <path d="M0-9 9 0 0 9-9 0Z" />
      </svg>
    </span>
  ))
  return (
    <div
      className={`${s.cinta} ${className}`}
      style={{ '--inclinacion': `${inclinacion}deg`, '--dur': `${duracion}s`, '--dir': invertir ? 'reverse' : 'normal' }}
      aria-hidden="true"
    >
      <div className={s.pista}>
        <div className={s.copia}>{bloque}</div>
        <div className={s.copia}>{bloque}</div>
      </div>
    </div>
  )
}

/** Marcas de corte en las cuatro esquinas del contenedor (posición absoluta) */
export function MarcasCorte({ className = '', separacion = 14, largo = 22 }) {
  return (
    <div
      className={`${s.marcas} ${className}`}
      style={{ '--sep': `${separacion}px`, '--largo': `${largo}px` }}
      aria-hidden="true"
    >
      <span className={s.esq} data-e="si" />
      <span className={s.esq} data-e="sd" />
      <span className={s.esq} data-e="ii" />
      <span className={s.esq} data-e="id" />
    </div>
  )
}

/** Marca de registro (diana de impresión) */
export function Registro({ tamano = 40, className = '', style }) {
  return (
    <svg
      viewBox="-20 -20 40 40"
      width={tamano}
      height={tamano}
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <circle r="11" />
        <circle r="6" />
        <path d="M-19 0H19M0-19V19" />
      </g>
      <circle r="3" fill="currentColor" />
    </svg>
  )
}

/** Barra de control de color, como en el margen de una prueba de impresión */
export function BarraColor({
  colores = ['#00aeef', '#ec008c', '#fff200', '#050b06', '#b9ff15', '#ff00ab', '#00e0ff', '#ff8000'],
  className = '',
  vertical = false,
}) {
  return (
    <div className={`${s.barraColor} ${vertical ? s.vertical : ''} ${className}`} aria-hidden="true">
      {colores.map((c, i) => (
        <span key={i} style={{ background: c }} />
      ))}
      <span className={s.gris} />
      <span className={s.gris2} />
    </div>
  )
}
