/*
  «UNA REVISTA NO SOLO SE LEE, TAMBIÉN SE CONSTRUYE»
  Colores de la página original (crema, magenta, crema y degradado ácido).
  Primero aparecen las guías de construcción y después las letras llegan
  desde todas partes y se ensamblan. Al pasar el cursor, cada letra salta.
*/
import { Fragment, useMemo } from 'react'
import { motion } from 'motion/react'
import { crearAzar } from '../../lib/azar.js'
import { useExperiencia } from '../../context/Experiencia.jsx'
import s from './FraseFinal.module.css'

// degradado ácido: lima → cian → magenta → naranja
const PARADAS = [
  [0, [185, 255, 21]],
  [0.35, [0, 224, 255]],
  [0.68, [255, 0, 171]],
  [1, [255, 128, 0]],
]

function colorEn(t) {
  for (let i = 1; i < PARADAS.length; i++) {
    const [t1, c1] = PARADAS[i]
    const [t0, c0] = PARADAS[i - 1]
    if (t <= t1) {
      const f = (t - t0) / (t1 - t0)
      const c = c0.map((v, k) => Math.round(v + (c1[k] - v) * f))
      return `rgb(${c[0]} ${c[1]} ${c[2]})`
    }
  }
  return 'rgb(255 128 0)'
}

const CLASE_LINEA = ['crema', 'fucsia', 'crema', 'acido']

export default function FraseFinal({ lineas }) {
  const { calma } = useExperiencia()
  const plano = lineas.join(' ')
  const letras = useMemo(() => {
    const az = crearAzar('frase-final')
    let k = 0
    return lineas.map((linea, li) => {
      const total = Array.from(linea.replace(/ /g, '')).length
      let j = 0
      return linea.split(' ').map((palabra) =>
        Array.from(palabra).map((c) => {
          const t = total > 1 ? j++ / (total - 1) : 0
          return {
            c,
            k: k++,
            x: az.rango(-320, 320),
            y: az.rango(-240, 240),
            r: az.rango(-160, 160),
            color: CLASE_LINEA[li % 4] === 'acido' ? colorEn(t) : undefined,
          }
        }),
      )
    })
  }, [lineas])

  return (
    <motion.blockquote className={s.frase} initial="fuera" whileInView="dentro" viewport={{ once: true, amount: 0.4 }}>
      <p className="sr-only">{plano}</p>
      {letras.map((palabras, li) => (
        <span className={`${s.linea} ${s[CLASE_LINEA[li % 4]]}`} key={li} aria-hidden="true">
          <motion.span
            className={s.guia}
            variants={{ fuera: { scaleX: 0 }, dentro: { scaleX: 1 } }}
            transition={{ duration: calma ? 0 : 0.7, delay: calma ? 0 : li * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
          />
          {palabras.map((palabra, pi) => (
            <Fragment key={pi}>
              <span className={s.palabra}>
                {palabra.map((l) => (
                  <motion.span
                    key={l.k}
                    className={s.vuelo}
                    variants={
                      calma
                        ? { fuera: { opacity: 0 }, dentro: { opacity: 1 } }
                        : {
                            fuera: { x: l.x, y: l.y, rotate: l.r, opacity: 0, scale: 0.6 },
                            dentro: { x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 },
                          }
                    }
                    transition={
                      calma ? { duration: 0.3 } : { type: 'spring', stiffness: 110, damping: 15, delay: 0.55 + l.k * 0.022 }
                    }
                  >
                    <span className={s.letra} style={l.color ? { color: l.color } : undefined}>
                      {l.c}
                    </span>
                  </motion.span>
                ))}
              </span>
              {pi < palabras.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </span>
      ))}
    </motion.blockquote>
  )
}
