/*
  Línea de tiempo de la producción (como la página original): seis nodos
  numerados y, debajo, la etapa elegida con su número gigante, su texto,
  flechas para avanzar y el conteo de etapas exploradas.
  Mientras no haya fotografía de la etapa, se ve el pliego ilustrativo que
  cambia con cada paso (notas → cajas → retícula → ilustración → correcciones → arte final).
*/
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import PliegoEvolutivo from './PliegoEvolutivo.jsx'
import { resolverMedio } from '../../lib/medios.js'
import { useExperiencia } from '../../context/Experiencia.jsx'
import s from './LineaTiempo.module.css'

function Flecha({ izquierda = false }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        d={izquierda ? 'M19 12H5m6-6-6 6 6 6' : 'M5 12h14m-6-6 6 6-6 6'}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function LineaTiempo({ etapas }) {
  const n = etapas.length
  const [actual, setActual] = useState(0)
  const [vistas, setVistas] = useState(() => new Set([0]))
  const [reproduciendo, setReproduciendo] = useState(false)
  const { calma } = useExperiencia()
  const nodos = useRef([])

  const ir = (i, foco = false) => {
    const j = (i + n) % n
    setActual(j)
    setVistas((v) => (v.has(j) ? v : new Set(v).add(j)))
    if (foco) nodos.current[j]?.focus()
  }

  useEffect(() => {
    if (!reproduciendo) return undefined
    const t = window.setTimeout(
      () => {
        if (actual >= n - 1) setReproduciendo(false)
        else ir(actual + 1)
      },
      calma ? 1600 : 2600,
    )
    return () => window.clearTimeout(t)
  }, [reproduciendo, actual, n, calma]) // eslint-disable-line react-hooks/exhaustive-deps

  const teclas = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      setReproduciendo(false)
      ir(actual + 1, true)
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      setReproduciendo(false)
      ir(actual - 1, true)
    } else if (e.key === 'Home') {
      e.preventDefault()
      ir(0, true)
    } else if (e.key === 'End') {
      e.preventDefault()
      ir(n - 1, true)
    }
  }

  const etapa = etapas[actual]
  const foto = resolverMedio(etapa.imagen)
  const num = String(actual + 1).padStart(2, '0')

  return (
    <section className={`wrap ${s.linea}`} aria-label="Línea de tiempo de la producción">
      <div className={s.rielCaja}>
        <div className={s.riel} role="tablist" aria-label="Etapas de la producción" data-teclas-propias="" onKeyDown={teclas}>
          <span className={s.pista} aria-hidden="true">
            <motion.span
              className={s.pistaRelleno}
              initial={false}
              animate={{ scaleX: actual / (n - 1) }}
              transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            />
          </span>
          {etapas.map((e, i) => (
            <button
              key={e.titulo}
              ref={(el) => (nodos.current[i] = el)}
              type="button"
              role="tab"
              id={`etapa-tab-${i}`}
              aria-selected={actual === i}
              aria-controls="etapa-panel"
              tabIndex={actual === i ? 0 : -1}
              className={`${s.nodo} ${actual === i ? s.nodoActual : ''} ${vistas.has(i) ? s.nodoVisto : ''}`}
              onClick={() => {
                setReproduciendo(false)
                ir(i)
              }}
            >
              <span className={s.circulo}>{String(i + 1).padStart(2, '0')}</span>
              <span className={s.nombre}>{e.titulo}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={s.detalle} role="tabpanel" id="etapa-panel" aria-labelledby={`etapa-tab-${actual}`}>
        <div className={s.visual}>
          <div className={s.marco}>
            {foto ? (
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={actual}
                  src={foto}
                  alt={etapa.titulo}
                  className={s.foto}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                />
              </AnimatePresence>
            ) : (
              <PliegoEvolutivo etapa={actual} />
            )}
          </div>
          {!foto && <p className={`etiqueta ${s.nota}`}>Imagen ilustrativa · Reemplazar por material real</p>}
        </div>

        <div className={s.info}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={actual}
              className={s.infoInterior}
              initial={calma ? { opacity: 0 } : { opacity: 0, y: 18, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={calma ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.32 }}
            >
              <span className={`display ${s.numero}`} aria-hidden="true">
                {num}
              </span>
              <p className={`etiqueta acento ${s.paso}`}>
                Etapa {actual + 1} de {n}
              </p>
              <h3 className={`titular ${s.titulo}`}>{etapa.titulo}</h3>
              <p className={s.texto}>{etapa.texto}</p>
            </motion.div>
          </AnimatePresence>

          <div className={s.controles}>
            <button type="button" className={s.flecha} onClick={() => ir(actual - 1)} aria-label="Etapa anterior">
              <Flecha izquierda />
            </button>
            <button type="button" className={`${s.flecha} ${s.flechaLlena}`} onClick={() => ir(actual + 1)} aria-label="Etapa siguiente">
              <Flecha />
            </button>
            <button
              type="button"
              className={s.reproducir}
              aria-pressed={reproduciendo}
              onClick={() => {
                if (reproduciendo) {
                  setReproduciendo(false)
                } else {
                  if (actual >= n - 1) ir(0)
                  setReproduciendo(true)
                }
              }}
            >
              {reproduciendo ? 'Pausar' : 'Ver todo el proceso'}
            </button>
          </div>
          <p className={`etiqueta ${s.vistas}`}>
            {vistas.size}/{n} etapas exploradas
          </p>
        </div>
      </div>
    </section>
  )
}
