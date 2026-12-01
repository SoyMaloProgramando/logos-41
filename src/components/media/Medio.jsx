/*
  Medio: muestra la imagen real si existe (src) o un arte provisional.
  Mientras sea provisional lleva la marca "Imagen ilustrativa · Reemplazar por material real".
  `texto` describe qué imagen va en ese espacio (se usa como texto alternativo).
*/
import { arteURI } from '../../lib/arte.js'
import { resolverMedio } from '../../lib/medios.js'
import s from './Medio.module.css'

export function urlMedio({ src, semilla, arte = 'anillos', w = 800, h = 600 }) {
  return resolverMedio(src) || arteURI(semilla ?? 'logos', arte, { w, h })
}

export default function Medio({
  src = null,
  semilla,
  arte = 'anillos',
  texto = 'Imagen',
  alt,
  proporcion = '4 / 3',
  w = 800,
  h = 600,
  etiqueta = true,
  prioridad = false,
  className = '',
  style,
  children,
  como = 'figure',
}) {
  const Caja = como
  const Pie = como === 'figure' ? 'figcaption' : 'span'
  const real = !!src
  const url = urlMedio({ src, semilla: semilla ?? texto, arte, w, h })
  return (
    <Caja className={`${s.medio} ${real ? '' : s.fpo} ${className}`} style={{ aspectRatio: proporcion || undefined, ...style }}>
      <img
        src={url}
        alt={real ? alt || texto : `Imagen provisional: ${texto}`}
        loading={prioridad || !real ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        width={w}
        height={h}
      />
      {!real && etiqueta && (
        <Pie className={s.etiqueta}>
          <b>Imagen ilustrativa</b>
          <span>· {typeof etiqueta === 'string' ? etiqueta : 'Reemplazar por material real'}</span>
        </Pie>
      )}
      {children}
    </Caja>
  )
}
