/*
  Navegación real entre las seis estaciones.
  La dirección usa "#/slug" (p. ej. #/personas): funciona en cualquier hosting
  estático y también abriendo el archivo directamente, y permite usar los
  botones atrás/adelante del navegador.

  Cada cambio de estación pasa por una transición en tres fases:
  cubrir (el iris se abre) → sostener (se cambia la sala) → revelar.
*/
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { estaciones } from '../content/estaciones.js'
import { useExperiencia } from './Experiencia.jsx'

const slugs = estaciones.map((e) => e.slug)

function leerDireccion() {
  if (typeof window === 'undefined') return 0
  let s = window.location.hash.replace(/^#\/?/, '').replace(/\/$/, '')
  try {
    s = decodeURIComponent(s)
  } catch {
    /* hash mal formado */
  }
  const i = slugs.indexOf(s)
  return i < 0 ? 0 : i
}

const Contexto = createContext(null)

export function ProveedorNavegacion({ children }) {
  const { calma } = useExperiencia()
  const [indice, setIndice] = useState(leerDireccion)
  const [transicion, setTransicion] = useState(null)
  const [visitas, setVisitas] = useState(0)

  const indiceRef = useRef(indice)
  const transRef = useRef(null)
  const ocupado = useRef(false)
  const calmaRef = useRef(calma)
  indiceRef.current = indice
  transRef.current = transicion
  calmaRef.current = calma

  const ir = useCallback((destino, origen, { empujar = true } = {}) => {
    if (destino < 0 || destino >= slugs.length || ocupado.current) return
    if (destino === indiceRef.current) {
      window.scrollTo({ top: 0, behavior: calmaRef.current ? 'auto' : 'smooth' })
      return
    }
    ocupado.current = true
    setTransicion({
      id: Date.now(),
      desde: indiceRef.current,
      destino,
      x: origen?.x ?? window.innerWidth / 2,
      y: origen?.y ?? window.innerHeight / 2,
      fase: 'cubrir',
    })
    if (empujar) {
      const h = slugs[destino] ? `#/${slugs[destino]}` : '#/'
      if (window.location.hash !== h) window.history.pushState(null, '', h)
    }
  }, [])

  const alCubrir = useCallback(() => {
    const t = transRef.current
    if (!t || t.fase !== 'cubrir') return
    setIndice(t.destino)
    setVisitas((v) => v + 1)
    window.scrollTo(0, 0)
    setTransicion({ ...t, fase: 'sostener' })
    window.setTimeout(
      () => setTransicion((actual) => (actual && actual.id === t.id ? { ...actual, fase: 'revelar' } : actual)),
      calmaRef.current ? 40 : 460,
    )
  }, [])

  const alRevelar = useCallback(() => {
    setTransicion(null)
    ocupado.current = false
    const i = leerDireccion()
    if (i !== indiceRef.current) ir(i, null, { empujar: false })
  }, [ir])

  useEffect(() => {
    const alCambiar = () => {
      const i = leerDireccion()
      if (i !== indiceRef.current) ir(i, null, { empujar: false })
    }
    window.addEventListener('hashchange', alCambiar)
    window.addEventListener('popstate', alCambiar)
    return () => {
      window.removeEventListener('hashchange', alCambiar)
      window.removeEventListener('popstate', alCambiar)
    }
  }, [ir])

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
  }, [])

  const valor = useMemo(
    () => ({
      indice,
      estacion: estaciones[indice],
      total: estaciones.length,
      transicion,
      primeraVista: visitas === 0,
      ir,
      siguiente: (origen) => ir(indiceRef.current + 1, origen),
      anterior: (origen) => ir(indiceRef.current - 1, origen),
      alCubrir,
      alRevelar,
    }),
    [indice, transicion, visitas, ir, alCubrir, alRevelar],
  )

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export function useNavegacion() {
  const v = useContext(Contexto)
  if (!v) throw new Error('useNavegacion debe usarse dentro de <ProveedorNavegacion>')
  return v
}

/** Punto de origen para la transición a partir de un evento de clic o teclado */
export function origenDe(evento) {
  if (evento && typeof evento.clientX === 'number' && (evento.clientX || evento.clientY)) {
    return { x: evento.clientX, y: evento.clientY }
  }
  const el = evento?.currentTarget
  if (el && el.getBoundingClientRect) {
    const r = el.getBoundingClientRect()
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
  }
  return null
}
