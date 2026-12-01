/*
  Proceso de conceptualización: titular fijo a la izquierda y cinco pasos
  desplegables a la derecha (el abierto se pinta de magenta), como en la página original.
*/
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { TituloSube } from '../../components/ui/IntroEstacion.jsx'
import s from './ProcesoIdea.module.css'

export default function ProcesoIdea({ etiqueta, titulo, pasos }) {
  const [abierto, setAbierto] = useState(0)

  return (
    <section className={`wrap ${s.proceso}`} aria-labelledby="proceso-titulo">
      <div className={s.izquierda}>
        <p className={`etiqueta acento ${s.etiqueta}`}>{etiqueta}</p>
        <TituloSube id="proceso-titulo" texto={titulo.toUpperCase()} className={`titular ${s.titulo}`} paso={0.05} />
        <div className={s.pastillas} role="group" aria-label="Pasos">
          {pasos.map((p, i) => (
            <button
              key={p.titulo}
              type="button"
              className={`${s.pastilla} ${i === abierto ? s.pastillaActiva : ''}`}
              aria-label={`Paso ${i + 1}: ${p.titulo}`}
              aria-pressed={i === abierto}
              onClick={() => setAbierto(i)}
            />
          ))}
        </div>
      </div>

      <ol className={s.pasos}>
        {pasos.map((p, i) => {
          const activo = i === abierto
          return (
            <motion.li
              key={p.titulo}
              className={`${s.paso} ${activo ? s.activo : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <button
                type="button"
                className={s.cabeza}
                aria-expanded={activo}
                aria-controls={`paso-idea-${i}`}
                onClick={() => setAbierto(activo ? -1 : i)}
              >
                <span className={s.num}>{String(i + 1).padStart(2, '0')}</span>
                <span className={`titular ${s.pasoTitulo}`}>{p.titulo}</span>
                <span className={s.icono} aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18">
                    <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {activo && (
                  <motion.div
                    id={`paso-idea-${i}`}
                    className={s.cuerpo}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                  >
                    <p>{p.texto}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.li>
          )
        })}
      </ol>
    </section>
  )
}
