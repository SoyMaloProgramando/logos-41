/* Mapa del recorrido: lista de estaciones con su avance y ajustes de la experiencia */
import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { estaciones } from '../../content/estaciones.js'
import { useNavegacion, origenDe } from '../../context/Navegacion.jsx'
import { useExperiencia, TOTAL_OJOS } from '../../context/Experiencia.jsx'
import { useProgreso, porcentajeTotal } from '../../lib/progreso.js'
import { useAvisos } from '../../context/Avisos.jsx'
import Interruptor from '../ui/Interruptor.jsx'
import s from './Mapa.module.css'

function estadoTexto(v) {
  if (v >= 0.97) return 'Completa'
  if (v > 0.01) return `${Math.round(v * 100)} % vista`
  return 'Por descubrir'
}

export default function Mapa({ abierto, alCerrar }) {
  const { indice, ir } = useNavegacion()
  const lista = useProgreso()
  const exp = useExperiencia()
  const avisar = useAvisos()
  const panel = useRef(null)

  useEffect(() => {
    if (!abierto) return undefined
    const html = document.documentElement
    const antes = html.style.overflow
    html.style.overflow = 'hidden'
    const t = window.setTimeout(() => panel.current?.querySelector('[aria-current="step"], button')?.focus(), 60)
    const alTeclear = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        alCerrar()
        return
      }
      if (e.key === 'Tab' && panel.current) {
        const focos = panel.current.querySelectorAll('button:not(:disabled), a[href], input')
        if (!focos.length) return
        const primero = focos[0]
        const ultimo = focos[focos.length - 1]
        if (e.shiftKey && document.activeElement === primero) {
          e.preventDefault()
          ultimo.focus()
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault()
          primero.focus()
        }
      }
    }
    document.addEventListener('keydown', alTeclear)
    return () => {
      html.style.overflow = antes
      window.clearTimeout(t)
      document.removeEventListener('keydown', alTeclear)
    }
  }, [abierto, alCerrar])

  return (
    <AnimatePresence>
      {abierto && (
        <motion.div
          ref={panel}
          className={s.mapa}
          data-tema="lima"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mapa-titulo"
          initial={exp.calma ? { opacity: 0 } : { clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={exp.calma ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={exp.calma ? { opacity: 0 } : { clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: exp.calma ? 0.15 : 0.6, ease: [0.7, 0, 0.2, 1] }}
        >
          <div className={`wrap ${s.cabecera}`}>
            <h2 id="mapa-titulo" className={s.titulo}>
              Mapa del recorrido <span>{porcentajeTotal(lista)} % completado</span>
            </h2>
            <button type="button" className={s.cerrar} onClick={alCerrar}>
              Cerrar
            </button>
          </div>

          <ol className={`wrap ${s.lista}`}>
            {estaciones.map((e, i) => (
              <li key={e.numero}>
                <button
                  type="button"
                  className={s.fila}
                  aria-current={i === indice ? 'step' : undefined}
                  onClick={(ev) => {
                    const o = origenDe(ev)
                    alCerrar()
                    window.setTimeout(() => ir(i, o), 120)
                  }}
                >
                  <span className={s.num}>{e.numero}</span>
                  <span className={s.nombre}>{e.titulo}</span>
                  <span className={s.objetivo}>{e.seccion}</span>
                  <span className={s.estado}>
                    {i === indice ? 'Estás aquí' : estadoTexto(lista[i])}
                    <span className={s.barra}>
                      <span style={{ transform: `scaleX(${lista[i]})` }} />
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div className={`wrap ${s.ajustes}`}>
            <Interruptor
              etiqueta="Movimiento reducido"
              descripcion="Detiene animaciones y transiciones."
              activo={exp.calma}
              alCambiar={(v) => exp.ponerCalma(v)}
            />
            <Interruptor
              etiqueta="Modo ácido"
              descripcion={
                exp.acidoDisponible
                  ? 'Colores en rotación y más distorsión.'
                  : `Despierta los ${TOTAL_OJOS} ojos escondidos para activarlo (llevas ${exp.ojos.length}).`
              }
              activo={exp.acido}
              deshabilitado={!exp.acidoDisponible}
              alCambiar={(v) => exp.ponerAcido(v)}
            />
            <button
              type="button"
              className={s.reiniciar}
              onClick={() => {
                exp.reiniciar()
                avisar('Tu progreso y tus ojos encontrados se borraron.')
              }}
            >
              Borrar mi progreso
            </button>
            <p className={s.atajos}>
              Atajos de teclado: flechas izquierda y derecha para cambiar de estación, M para abrir este mapa y Esc para
              cerrarlo.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
