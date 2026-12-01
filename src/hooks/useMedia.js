import { useEffect, useState } from 'react'

/** Devuelve true mientras la media query se cumpla. */
export function useMedia(consulta) {
  const [coincide, setCoincide] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(consulta).matches : false,
  )
  useEffect(() => {
    if (!window.matchMedia) return
    const mq = window.matchMedia(consulta)
    const alCambiar = () => setCoincide(mq.matches)
    alCambiar()
    mq.addEventListener ? mq.addEventListener('change', alCambiar) : mq.addListener(alCambiar)
    return () => (mq.removeEventListener ? mq.removeEventListener('change', alCambiar) : mq.removeListener(alCambiar))
  }, [consulta])
  return coincide
}

export const useTactil = () => useMedia('(hover: none), (pointer: coarse)')
export const useMovil = () => useMedia('(max-width: 720px)')
