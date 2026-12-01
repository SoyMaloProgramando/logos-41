/* Avisos breves (toasts): "Copiado", "Ojo despierto 3 de 6", etc. */
import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import s from './Avisos.module.css'

const Contexto = createContext(() => {})

export function ProveedorAvisos({ children }) {
  const [avisos, setAvisos] = useState([])
  const contador = useRef(0)

  const avisar = useCallback((texto, { duracion = 2800, icono = null } = {}) => {
    const id = ++contador.current
    setAvisos((lista) => [...lista.slice(-2), { id, texto, icono }])
    window.setTimeout(() => setAvisos((lista) => lista.filter((a) => a.id !== id)), duracion)
  }, [])

  return (
    <Contexto.Provider value={avisar}>
      {children}
      <div className={s.pila} role="status" aria-live="polite">
        <AnimatePresence initial={false}>
          {avisos.map((a) => (
            <motion.div
              key={a.id}
              className={s.aviso}
              initial={{ opacity: 0, y: 24, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            >
              {a.icono && <span className={s.icono} aria-hidden="true">{a.icono}</span>}
              {a.texto}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Contexto.Provider>
  )
}

export const useAvisos = () => useContext(Contexto)
