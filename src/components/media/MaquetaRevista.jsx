/*
  Espacio para una fotografía de la revista.
  - Con `src`: muestra la fotografía real (p. ej. 'estacion-02/revista-abierta.jpg').
  - Sin `src`: arma una maqueta ilustrativa de la revista abierta (páginas generadas)
    y la marca "Imagen ilustrativa · Reemplazar por material real".
*/
import { arteURI } from '../../lib/arte.js'
import { resolverMedio } from '../../lib/medios.js'
import s from './MaquetaRevista.module.css'

export default function MaquetaRevista({
  src = null,
  semilla = 'revista',
  texto = 'Fotografía de la revista abierta',
  alt,
  proporcion = '4 / 3',
  inclinacion = -7,
  escala = 0.82,
  className = '',
  etiqueta = true,
  como: Caja = 'figure',
  children,
}) {
  const real = resolverMedio(src)
  const Pie = Caja === 'figure' ? 'figcaption' : 'span'
  return (
    <Caja className={`${s.caja} ${className}`} style={{ aspectRatio: proporcion }}>
      {real ? (
        <img src={real} alt={alt || texto} loading="lazy" decoding="async" className={s.foto} draggable={false} />
      ) : (
        <span className={s.escena} role="img" aria-label={`Imagen ilustrativa: ${texto}`}>
          <span className={s.mesa} />
          <span className={s.revista} style={{ '--incl': `${inclinacion}deg`, width: `${escala * 100}%` }}>
            <span className={s.pagina} data-lado="izq">
              <img src={arteURI(`${semilla}-i`, 'pagina', { w: 600, h: 800 })} alt="" draggable={false} />
            </span>
            <span className={s.pagina} data-lado="der">
              <img src={arteURI(`${semilla}-d`, 'pagina', { w: 600, h: 800 })} alt="" draggable={false} />
            </span>
            <span className={s.lomo} />
          </span>
        </span>
      )}
      {!real && etiqueta && (
        <Pie className={s.etiqueta}>
          Imagen ilustrativa · {typeof etiqueta === 'string' ? etiqueta : 'Reemplazar por material real'}
        </Pie>
      )}
      {children}
    </Caja>
  )
}
