/*
  Transición entre estaciones: un iris se abre desde el punto donde hiciste clic,
  muestra el número y el nombre de la siguiente estación, y se cierra hacia el
  centro para revelarla. Al aparecer, la estación entra con un giro de color y
  un desenfoque que se aclara (como en la página original).
*/
import { AnimatePresence, motion } from 'motion/react'
import { estaciones, etiquetaEstacion } from '../../content/estaciones.js'
import { useNavegacion } from '../../context/Navegacion.jsx'
import { useExperiencia } from '../../context/Experiencia.jsx'
import { Anillos } from '../graficos/Formas.jsx'
import s from './Transicion.module.css'

export default function Transicion() {
  const { transicion, alCubrir, alRevelar } = useNavegacion()
  const { calma } = useExperiencia()
  const visible = !!transicion && transicion.fase !== 'revelar'
  const destino = transicion ? estaciones[transicion.destino] : null

  let radio = 0
  let cx = 0
  let cy = 0
  if (transicion) {
    const w = window.innerWidth
    const h = window.innerHeight
    radio = Math.hypot(Math.max(transicion.x, w - transicion.x), Math.max(transicion.y, h - transicion.y)) + 40
    cx = w / 2
    cy = h / 2
  }

  return (
    <AnimatePresence onExitComplete={alRevelar}>
      {visible && destino && (
        <motion.div
          key={transicion.id}
          className={s.iris}
          data-tema={destino.tema}
          aria-hidden="true"
          initial={calma ? { opacity: 0 } : { clipPath: `circle(0px at ${transicion.x}px ${transicion.y}px)` }}
          animate={calma ? { opacity: 1 } : { clipPath: `circle(${radio}px at ${transicion.x}px ${transicion.y}px)` }}
          exit={calma ? { opacity: 0 } : { clipPath: `circle(0px at ${cx}px ${cy}px)` }}
          transition={{ duration: calma ? 0.18 : 0.72, ease: [0.7, 0, 0.2, 1] }}
          onAnimationComplete={() => alCubrir()}
        >
          <div className={s.anillosCaja} style={{ left: transicion.x, top: transicion.y }}>
            <Anillos n={26} colores={['var(--apagado)', 'var(--tinta)']} className={`${s.anillos} decor`} />
          </div>
          <motion.div
            className={s.texto}
            initial={calma ? false : { opacity: 0, y: 30, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: calma ? 0 : 0.3, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <span className={s.numero}>{destino.numero}</span>
            <span className={s.etiqueta}>{etiquetaEstacion(destino)}</span>
            <span className={s.titulo}>{destino.titulo}</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
