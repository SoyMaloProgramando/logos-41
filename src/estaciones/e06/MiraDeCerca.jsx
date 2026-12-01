/*
  Detalles de ilustraciones, tipografías y composiciones, revisados con un
  cuentahílos (la lupa de los impresores).
*/
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Medio from '../../components/media/Medio.jsx'
import Lupa from '../../components/ui/Lupa.jsx'
import Pendiente from '../../components/ui/Pendiente.jsx'
import { useTactil } from '../../hooks/useMedia.js'
import { useExperiencia } from '../../context/Experiencia.jsx'
import s from './MiraDeCerca.module.css'

function MuestraTipografica({ tipografias }) {
  return (
    <div className={s.muestra}>
      <div className={s.muestraDisplay}>
        <span className={s.muestraGrande}>Aa</span>
        <span className={s.muestraFila}>ÁBCDÉFG ÑOPQRS 41¿?</span>
      </div>
      <div className={s.muestraTexto}>
        <span className={s.muestraTextoGrande}>Aa</span>
        <span>
          Una revista no solo se lee, también se construye: cada letra es una decisión de diseño.
        </span>
      </div>
      <dl className={s.muestraNombres}>
        {tipografias.map((t) => (
          <div key={t.uso}>
            <dt>{t.uso}</dt>
            <dd>
              <Pendiente valor={t.nombre} />
            </dd>
          </div>
        ))}
      </dl>
      <span className={s.muestraNota}>
        <b>Imagen ilustrativa</b> · Muestra provisional
      </span>
    </div>
  )
}

export default function MiraDeCerca({ detalles, pista, pistaTactil }) {
  const [actual, setActual] = useState(0)
  const tactil = useTactil()
  const { calma } = useExperiencia()
  const d = detalles[actual]

  return (
    <div className={s.mira}>
      <div className={s.pestanas} role="tablist" aria-label="Detalles de la revista">
        {detalles.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`detalle-tab-${x.id}`}
            aria-selected={actual === i}
            aria-controls="detalle-panel"
            onClick={() => setActual(i)}
          >
            {x.titulo}
          </button>
        ))}
      </div>

      <div className={s.cuerpo} role="tabpanel" id="detalle-panel" aria-labelledby={`detalle-tab-${d.id}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={d.id}
            className={s.visual}
            initial={calma ? { opacity: 0 } : { opacity: 0, rotate: -1.5, y: 12 }}
            animate={{ opacity: 1, rotate: 0, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Lupa zoom={2.6} tamano={tactil ? 150 : 210} etiqueta="Ampliar">
              {d.id === 'tipografias' && !d.imagen ? (
                <MuestraTipografica tipografias={d.tipografias || []} />
              ) : (
                <Medio
                  src={d.imagen}
                  arte={d.arte}
                  semilla={`detalle-${d.id}`}
                  texto={`Detalle: ${d.titulo.toLowerCase()}`}
                  proporcion={d.arte === 'pagina' ? '1200 / 820' : '4 / 3'}
                  w={d.arte === 'pagina' ? 1200 : 1000}
                  h={d.arte === 'pagina' ? 820 : 750}
                  prioridad
                />
              )}
            </Lupa>
          </motion.div>
        </AnimatePresence>
        <div className={s.textos}>
          <h3 className={s.titulo}>{d.titulo}</h3>
          <p className={s.texto}>{d.texto}</p>
          <p className={s.pista}>{tactil ? pistaTactil : pista}</p>
        </div>
      </div>
    </div>
  )
}
