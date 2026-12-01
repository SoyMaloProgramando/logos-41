/*
  Cursor mancha (solo con mouse): una gota lima que sigue al puntero por toda la
  página, cambia de forma todo el tiempo y se estira en la dirección del movimiento.
  Usa mezcla "diferencia", así que invierte lo que tiene debajo (sobre una letra
  lima se ve oscura). Crece sobre lo que se puede tocar y muestra una pista
  ("Abrir", "Arrastrar") cuando el elemento la trae en data-cursor.
  El cursor del sistema sigue visible: la mancha es un acompañante.
*/
import { useEffect, useRef } from 'react'
import { puntero } from '../../lib/puntero.js'
import { useMedia } from '../../hooks/useMedia.js'
import { useExperiencia } from '../../context/Experiencia.jsx'
import s from './Cursor.module.css'

const INTERACTIVOS = '[data-cursor], a, button, label, input, select, textarea, summary, [role="button"], [role="tab"]'

export default function Cursor() {
  const fino = useMedia('(hover: hover) and (pointer: fine)')
  const { calma } = useExperiencia()
  const raiz = useRef(null)
  const estiro = useRef(null)
  const pista = useRef(null)

  useEffect(() => {
    if (!fino) return undefined
    const el = raiz.current
    const est = estiro.current
    const etiqueta = pista.current
    let x = -200
    let y = -200
    let tx = -200
    let ty = -200
    let ang = 0
    let raf = 0
    const suave = calma ? 1 : 0.2

    const paso = () => {
      raf = 0
      const dx = tx - x
      const dy = ty - y
      x += dx * suave
      y += dy * suave
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`
      etiqueta.style.transform = `translate3d(${(x + 22).toFixed(1)}px, ${(y + 18).toFixed(1)}px, 0)`
      // estiramiento según la velocidad
      const vel = calma ? 0 : Math.min(Math.hypot(dx, dy) / 90, 0.55)
      if (vel > 0.02) ang = Math.atan2(dy, dx)
      est.style.transform = `rotate(${ang.toFixed(3)}rad) scale(${(1 + vel).toFixed(3)}, ${(1 - vel * 0.45).toFixed(3)})`
      if (Math.abs(dx) + Math.abs(dy) > 0.3) raf = requestAnimationFrame(paso)
    }

    const quitar = puntero.suscribir((p) => {
      if (p.tipo !== 'mouse') return
      tx = p.x
      ty = p.y
      el.dataset.visible = p.activo ? 'si' : 'no'
      if (!p.activo) etiqueta.dataset.visible = 'no'
      if (!raf) raf = requestAnimationFrame(paso)
    })

    const sobre = (e) => {
      const t = e.target instanceof Element ? e.target.closest(INTERACTIVOS) : null
      const texto = t?.getAttribute?.('data-cursor') || ''
      el.dataset.estado = t ? 'activo' : ''
      etiqueta.textContent = texto
      etiqueta.dataset.visible = texto ? 'si' : 'no'
    }
    const presionar = () => (el.dataset.presion = 'si')
    const soltar = () => (el.dataset.presion = 'no')

    document.addEventListener('pointerover', sobre)
    document.addEventListener('pointerdown', presionar)
    document.addEventListener('pointerup', soltar)
    return () => {
      cancelAnimationFrame(raf)
      quitar()
      document.removeEventListener('pointerover', sobre)
      document.removeEventListener('pointerdown', presionar)
      document.removeEventListener('pointerup', soltar)
    }
  }, [fino, calma])

  if (!fino) return null
  return (
    <>
      <div ref={raiz} className={s.cursor} aria-hidden="true" data-visible="no">
        <span ref={estiro} className={s.estiro}>
          <span className={s.mancha} />
        </span>
      </div>
      <span ref={pista} className={s.pista} aria-hidden="true" data-visible="no" />
    </>
  )
}
