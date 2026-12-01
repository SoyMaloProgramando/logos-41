/*
  Preferencias y logros del visitante: ojos encontrados, modo ácido y modo calma.
  Se guardan en el navegador para que el recorrido continúe donde quedó.
*/
import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { leer, guardar } from '../lib/almacen.js'
import { progreso } from '../lib/progreso.js'
import { useMedia } from '../hooks/useMedia.js'

const CLAVE = 'logos41-experiencia-v1'
export const TOTAL_OJOS = 6

const inicial = { ojos: [], acido: false, calma: null }

function cargar() {
  const g = leer(CLAVE, null)
  if (!g || typeof g !== 'object') return inicial
  return {
    ojos: Array.isArray(g.ojos) ? g.ojos.filter((o) => typeof o === 'string').slice(0, TOTAL_OJOS) : [],
    acido: !!g.acido,
    calma: typeof g.calma === 'boolean' ? g.calma : null,
  }
}

function reductor(estado, accion) {
  switch (accion.tipo) {
    case 'ojo': {
      if (estado.ojos.includes(accion.id)) return estado
      const ojos = [...estado.ojos, accion.id]
      return { ...estado, ojos, acido: ojos.length >= TOTAL_OJOS ? true : estado.acido }
    }
    case 'acido':
      return { ...estado, acido: accion.valor && estado.ojos.length >= TOTAL_OJOS }
    case 'calma':
      return { ...estado, calma: accion.valor }
    case 'reiniciar':
      return { ...inicial, calma: estado.calma }
    default:
      return estado
  }
}

const Contexto = createContext(null)

export function ProveedorExperiencia({ children }) {
  const [estado, despachar] = useReducer(reductor, undefined, cargar)
  const calmaSistema = useMedia('(prefers-reduced-motion: reduce)')
  const calma = estado.calma ?? calmaSistema

  useEffect(() => {
    guardar(CLAVE, estado)
  }, [estado])

  useEffect(() => {
    document.documentElement.classList.toggle('calma', calma)
  }, [calma])

  useEffect(() => {
    document.documentElement.classList.toggle('modo-acido', estado.acido)
  }, [estado.acido])

  const valor = useMemo(
    () => ({
      ojos: estado.ojos,
      acido: estado.acido,
      acidoDisponible: estado.ojos.length >= TOTAL_OJOS,
      calma,
      calmaElegida: estado.calma,
      encontrarOjo: (id) => despachar({ tipo: 'ojo', id }),
      ponerAcido: (valor) => despachar({ tipo: 'acido', valor }),
      ponerCalma: (valor) => despachar({ tipo: 'calma', valor }),
      reiniciar: () => {
        progreso.reiniciar()
        despachar({ tipo: 'reiniciar' })
      },
    }),
    [estado, calma],
  )

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export function useExperiencia() {
  const v = useContext(Contexto)
  if (!v) throw new Error('useExperiencia debe usarse dentro de <ProveedorExperiencia>')
  return v
}
