/*
  HUD del recorrido (como la página original):
  - Línea de progreso con el degradado ácido arriba de todo.
  - Cabecera: logotipo, estación actual al centro, ojos encontrados y mapa.
  - Menú lateral (escritorio): un círculo numerado por estación.
  Atajos: ← → cambian de estación, M abre el mapa.
*/
import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { estaciones } from '../../content/estaciones.js'
import { useNavegacion, origenDe } from '../../context/Navegacion.jsx'
import { useExperiencia, TOTAL_OJOS } from '../../context/Experiencia.jsx'
import { useProgreso } from '../../lib/progreso.js'
import Mapa from './Mapa.jsx'
import Identificador from '../graficos/Identificador.jsx'
import s from './Hud.module.css'

export function IconoOjo({ tamano = 16 }) {
  return (
    <svg viewBox="0 0 24 24" width={tamano} height={tamano} aria-hidden="true" focusable="false">
      <path
        d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function ContadorOjos() {
  const { ojos, acido, acidoDisponible, ponerAcido } = useExperiencia()
  const [abierto, setAbierto] = useState(false)
  const caja = useRef(null)

  useEffect(() => {
    if (!abierto) return undefined
    const fuera = (e) => {
      if (caja.current && !caja.current.contains(e.target)) setAbierto(false)
    }
    const esc = (e) => e.key === 'Escape' && setAbierto(false)
    document.addEventListener('pointerdown', fuera)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', fuera)
      document.removeEventListener('keydown', esc)
    }
  }, [abierto])

  return (
    <div className={s.ojosCaja} ref={caja}>
      <button
        type="button"
        className={`${s.ojos} ${ojos.length ? s.ojosVivos : ''}`}
        aria-expanded={abierto}
        aria-label={`Ojos ocultos encontrados: ${ojos.length} de ${TOTAL_OJOS}`}
        onClick={() => setAbierto((v) => !v)}
      >
        <IconoOjo />
        <span>
          {ojos.length}/{TOTAL_OJOS}
        </span>
      </button>
      <AnimatePresence>
        {abierto && (
          <motion.div
            className={s.globo}
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18 }}
          >
            <p className={s.globoTitulo}>Ojos ocultos</p>
            <p>Hay un ojo escondido en cada estación. Encuéntralos y haz clic para despertarlos.</p>
            <p className={s.globoEstado}>
              {ojos.length >= TOTAL_OJOS
                ? 'Los despertaste todos: tienes el modo ácido.'
                : `Llevas ${ojos.length} de ${TOTAL_OJOS}. Con los seis se activa el modo ácido.`}
            </p>
            {acidoDisponible && (
              <button type="button" className={s.globoBoton} onClick={() => ponerAcido(!acido)} aria-pressed={acido}>
                {acido ? 'Apagar el modo ácido' : 'Encender el modo ácido'}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Hud() {
  const { indice, estacion, ir, total } = useNavegacion()
  const lista = useProgreso()
  const [mapa, setMapa] = useState(false)
  const botonMapa = useRef(null)
  const cerrarMapa = useCallback(() => {
    setMapa(false)
    window.setTimeout(() => botonMapa.current?.focus(), 30)
  }, [])

  useEffect(() => {
    const alTeclear = (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || mapa) return
      const t = e.target
      if (
        t instanceof Element &&
        t.closest('input, textarea, select, [contenteditable="true"], [role="slider"], [role="dialog"], [data-teclas-propias]')
      )
        return
      if (e.key === 'ArrowRight' && indice < total - 1) {
        e.preventDefault()
        ir(indice + 1)
      } else if (e.key === 'ArrowLeft' && indice > 0) {
        e.preventDefault()
        ir(indice - 1)
      } else if (e.key === 'm' || e.key === 'M') {
        setMapa(true)
      }
    }
    window.addEventListener('keydown', alTeclear)
    return () => window.removeEventListener('keydown', alTeclear)
  }, [indice, total, ir, mapa])

  // avance: estaciones completas + lo recorrido de la actual
  const avance = Math.min(1, (indice + Math.max(0.12, lista[indice] || 0)) / total)

  return (
    <>
      <div
        className={s.linea}
        role="progressbar"
        aria-label="Avance del recorrido"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(avance * 100)}
      >
        <span style={{ transform: `scaleX(${avance})` }} />
      </div>

      <header className={s.barra}>
        <button type="button" className={s.logo} onClick={(e) => ir(0, origenDe(e))} aria-label="LOGOS Edición 41, volver a la bienvenida">
          <Identificador decorativo className={s.logoMarca} />
          <span className={s.logoEd}>ED. 41</span>
        </button>

        <p className={s.centro} aria-live="polite">
          <span className={s.centroNum}>{estacion.numero}</span> / 0{total} · {estacion.titulo}
        </p>

        <div className={s.derecha}>
          <ContadorOjos />
          <button
            ref={botonMapa}
            type="button"
            className={s.mapaBoton}
            onClick={() => setMapa(true)}
            aria-haspopup="dialog"
            aria-expanded={mapa}
            aria-label="Abrir el mapa del recorrido"
          >
            <span className={s.mapaIcono} aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <nav className={s.lateral} aria-label="Estaciones del recorrido">
        {estaciones.map((e, i) => (
          <button
            key={e.numero}
            type="button"
            className={`${s.punto} ${i === indice ? s.actual : ''} ${i < indice ? s.visto : ''}`}
            aria-current={i === indice ? 'step' : undefined}
            aria-label={`Estación ${e.numero}: ${e.titulo}`}
            onClick={(ev) => ir(i, origenDe(ev))}
          >
            <span className={s.puntoNombre}>{e.corto}</span>
            <span className={s.puntoNum}>{e.numero}</span>
          </button>
        ))}
      </nav>

      <Mapa abierto={mapa} alCerrar={cerrarMapa} />
    </>
  )
}
