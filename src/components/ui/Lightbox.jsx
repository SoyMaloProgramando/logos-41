/* Visor ampliado para galerías: teclado (← → Esc), foco atrapado y bloqueo del scroll */
import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Medio from '../media/Medio.jsx'
import { useExperiencia } from '../../context/Experiencia.jsx'
import s from './Lightbox.module.css'

export default function Lightbox({ items, indice, alCerrar, alCambiar, etiqueta = 'Visor de imágenes' }) {
  const abierto = indice != null && items[indice]
  const item = abierto ? items[indice] : null
  const panel = useRef(null)
  const cerrarRef = useRef(null)
  const previo = useRef(null)
  const { calma } = useExperiencia()

  useEffect(() => {
    if (!abierto) return undefined
    previo.current = document.activeElement
    const html = document.documentElement
    const antes = html.style.overflow
    html.style.overflow = 'hidden'
    const t = window.setTimeout(() => cerrarRef.current?.focus(), 40)
    return () => {
      html.style.overflow = antes
      window.clearTimeout(t)
      if (previo.current && previo.current.focus) previo.current.focus({ preventScroll: true })
    }
  }, [!!abierto]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!abierto) return undefined
    const alTeclear = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        alCerrar()
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        e.preventDefault()
        alCambiar((indice + 1) % items.length)
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        e.preventDefault()
        alCambiar((indice - 1 + items.length) % items.length)
      } else if (e.key === 'Tab' && panel.current) {
        const focos = panel.current.querySelectorAll('button:not(:disabled), a[href]')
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
    return () => document.removeEventListener('keydown', alTeclear)
  }, [abierto, indice, items.length, alCerrar, alCambiar])

  return (
    <AnimatePresence>
      {abierto && (
        <motion.div
          className={s.fondo}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.target === e.currentTarget && alCerrar()}
        >
          <motion.div
            ref={panel}
            className={s.panel}
            role="dialog"
            aria-modal="true"
            aria-label={etiqueta}
            data-teclas-propias=""
            initial={calma ? false : { y: 40, scale: 0.96, rotate: -1 }}
            animate={{ y: 0, scale: 1, rotate: 0 }}
            exit={calma ? { opacity: 0 } : { y: 30, scale: 0.97, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          >
            <div className={s.media}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={indice}
                  className={s.mediaInterior}
                  initial={calma ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={calma ? { opacity: 0 } : { opacity: 0, x: -24 }}
                  transition={{ duration: 0.22 }}
                >
                  <Medio
                    src={item.src}
                    arte={item.arte}
                    semilla={item.semilla}
                    texto={item.etiquetaFpo || item.titulo}
                    proporcion={item.proporcion || '4 / 3'}
                    w={item.w || 1000}
                    h={item.h || 750}
                    prioridad
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className={s.textos}>
              {item.categoria && <p className={s.categoria}>{item.categoria}</p>}
              <h2 className={s.titulo}>{item.titulo}</h2>
              {item.texto && <p className={s.texto}>{item.texto}</p>}
              {item.extra}
              <div className={s.controles}>
                {items.length > 1 && (
                  <>
                    <button type="button" onClick={() => alCambiar((indice - 1 + items.length) % items.length)} aria-label="Anterior">
                      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                        <path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <span className={s.contador}>
                      {indice + 1} de {items.length}
                    </span>
                    <button type="button" onClick={() => alCambiar((indice + 1) % items.length)} aria-label="Siguiente">
                      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                        <path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </>
                )}
              </div>
            </div>
            <button ref={cerrarRef} type="button" className={s.cerrar} onClick={alCerrar}>
              Cerrar
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
