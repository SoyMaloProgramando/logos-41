/*
  Ojo SVG que sigue al cursor y parpadea.
  dormido = párpado cerrado con pestañas (se usa para los ojos escondidos).
*/
import { useEffect, useId, useRef } from 'react'
import { puntero } from '../../lib/puntero.js'
import { useExperiencia } from '../../context/Experiencia.jsx'
import s from './Ojo.module.css'

const ALMENDRA = 'M4 30 Q50 -12 96 30 Q50 72 4 30 Z'

export default function Ojo({
  tamano = 80,
  iris = 'var(--fucsia)',
  esclera = 'var(--lavanda)',
  contorno = 'var(--tinta)',
  pupila: colorPupila,
  dormido = false,
  parpadea = true,
  seguir = true,
  className = '',
  style,
}) {
  const ref = useRef(null)
  const pupila = useRef(null)
  const globo = useRef(null)
  const cid = `ojo${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const { calma } = useExperiencia()

  useEffect(() => {
    if (dormido || !seguir) return undefined
    const el = ref.current
    let raf = 0
    let visible = true
    const mover = () => {
      raf = 0
      const p = puntero.get()
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dx = p.x - cx
      const dy = p.y - cy
      const d = Math.hypot(dx, dy) || 1
      const alcance = Math.min(1, d / 260)
      const x = (dx / d) * 17 * alcance
      const y = (dy / d) * 8 * alcance
      if (pupila.current) pupila.current.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`)
    }
    const pedir = () => {
      if (!raf && visible) raf = requestAnimationFrame(mover)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) pedir()
    })
    io.observe(el)
    const quitar = puntero.suscribir(pedir)
    pedir()
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      quitar()
    }
  }, [dormido, seguir])

  useEffect(() => {
    if (dormido || !parpadea || calma) return undefined
    let t
    const programar = () => {
      t = window.setTimeout(() => {
        const g = globo.current
        if (g) {
          g.classList.remove(s.parpadeo)
          void g.getBoundingClientRect()
          g.classList.add(s.parpadeo)
        }
        programar()
      }, 2200 + Math.random() * 5200)
    }
    programar()
    return () => window.clearTimeout(t)
  }, [dormido, parpadea, calma])

  return (
    <svg
      ref={ref}
      viewBox="0 0 100 60"
      width={tamano}
      height={tamano * 0.6}
      className={`${s.ojo} ${dormido ? s.dormido : s.abierto} ${className}`}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={cid}>
          <path d={ALMENDRA} />
        </clipPath>
      </defs>
      <g ref={globo} className={s.globo}>
        <path d={ALMENDRA} style={{ fill: esclera }} />
        <g clipPath={`url(#${cid})`}>
          <g ref={pupila}>
            <circle cx="50" cy="30" r="18" style={{ fill: iris }} />
            <circle cx="50" cy="30" r="12" fill="none" style={{ stroke: colorPupila || contorno }} strokeWidth="1.5" opacity=".35" />
            <circle cx="50" cy="30" r="8" style={{ fill: colorPupila || contorno }} />
            <circle cx="45" cy="25" r="3.2" fill="#fff" />
          </g>
        </g>
        <path d={ALMENDRA} fill="none" style={{ stroke: contorno }} strokeWidth="4.5" strokeLinejoin="round" />
      </g>
      <g className={s.parpado} style={{ stroke: contorno }} strokeWidth="4.5" strokeLinecap="round" fill="none">
        <path d="M4 30 Q50 58 96 30" />
        <path d="M20 39 L15 49 M35 44 L32 55 M50 45.5 L50 57 M65 44 L68 55 M80 39 L85 49" />
      </g>
    </svg>
  )
}
