/*
  Letras vivas: cada letra entra con desenfoque y, al pasar el cursor,
  salta, se vuelve lima y se derrite un poco (eje "YEAR" de Climate Crisis).
  Se usa en el logotipo de la portada y en la frase final.
*/
import { Fragment } from 'react'
import s from './LetrasVivas.module.css'

export default function LetrasVivas({
  texto,
  como: Etiqueta = 'span',
  className = '',
  claseLinea = () => '',
  retraso = 0.2,
  paso = 0.09,
  derretir = true,
  animar = true,
  ...resto
}) {
  const lineas = Array.isArray(texto) ? texto : [texto]
  let k = 0
  return (
    <Etiqueta className={`${s.letras} ${className}`} {...resto}>
      <span className="sr-only">{lineas.join(' ')}</span>
      <span aria-hidden="true">
        {lineas.map((linea, li) => (
          <span className={`${s.linea} ${claseLinea(li)}`} key={li}>
            {linea.split(' ').map((palabra, pi, arr) => (
              <Fragment key={pi}>
                <span className={s.palabra}>
                  {Array.from(palabra).map((c, ci) => {
                    const d = retraso + k++ * paso
                    return (
                      <span key={ci} className={animar ? 'sube' : s.quieta} style={{ '--d': `${d.toFixed(2)}s` }}>
                        <span className={`${s.l} ${derretir ? s.derrite : ''}`}>{c}</span>
                      </span>
                    )
                  })}
                </span>
                {pi < arr.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </span>
        ))}
      </span>
    </Etiqueta>
  )
}
