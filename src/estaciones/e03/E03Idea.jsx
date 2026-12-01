/*
  ESTACIÓN 03 — EL NACIMIENTO DE UNA IDEA
  Como la página original: portada con anillos punteados, el proceso de
  conceptualización desplegable, la galería de referentes, la paleta
  "Colores que vibran" y, al final, el laboratorio para deformar letras.
*/
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { idea } from '../../content/03-idea.js'
import { estaciones } from '../../content/estaciones.js'
import { useExperiencia } from '../../context/Experiencia.jsx'
import IntroEstacion from '../../components/ui/IntroEstacion.jsx'
import ProcesoIdea from './ProcesoIdea.jsx'
import GaleriaReferentes from './GaleriaReferentes.jsx'
import PaletaVibra from './PaletaVibra.jsx'
import Laboratorio from './Laboratorio.jsx'
import s from './E03Idea.module.css'

function AnillosPunteados() {
  return (
    <svg viewBox="-100 -100 200 200" className={s.anillosSvg} aria-hidden="true" focusable="false">
      {Array.from({ length: 9 }, (_, i) => {
        const r = 18 + i * 9.5
        const trazo = i % 3 === 0 ? '1 3.2' : i % 3 === 1 ? '7 4' : '2.4 2.4'
        return (
          <circle
            key={i}
            r={r}
            fill="none"
            strokeWidth={i % 2 ? 3.2 : 1.8}
            strokeDasharray={trazo}
            className={i % 2 ? s.anilloA : s.anilloB}
          />
        )
      })}
    </svg>
  )
}

export default function E03Idea() {
  const estacion = estaciones[2]
  const { calma } = useExperiencia()
  const intro = useRef(null)
  const { scrollYProgress } = useScroll({ target: intro, offset: ['start start', 'end start'] })
  const escala = useTransform(scrollYProgress, [0, 1], [1, 1.45])
  const giro = useTransform(scrollYProgress, [0, 1], [0, 40])

  return (
    <>
      <div ref={intro}>
        <IntroEstacion
          estacion={estacion}
          titulo={['EL NACIMIENTO', 'DE UNA IDEA']}
          entrada={idea.entrada}
          alinear="derecha"
          decor={
            <motion.div className={s.anillos} style={calma ? undefined : { scale: escala, rotate: giro }}>
              <div className={s.anillosGiro}>
                <AnillosPunteados />
              </div>
            </motion.div>
          }
        />
      </div>

      <ProcesoIdea etiqueta={idea.proceso.etiqueta} titulo={idea.proceso.titulo} pasos={idea.proceso.pasos} />

      <GaleriaReferentes
        etiqueta={idea.galeria.etiqueta}
        titulo={idea.galeria.titulo}
        nota={idea.galeria.nota}
        referentes={idea.galeria.referentes}
      />

      <PaletaVibra
        etiqueta={idea.paleta.etiqueta}
        titulo={idea.paleta.titulo.toUpperCase()}
        destacado={idea.paleta.destacado.toUpperCase()}
        nota={idea.paleta.nota}
        colores={idea.paleta.colores}
      />

      <section className={`wrap ${s.laboratorio}`} aria-label="Laboratorio de letras">
        <Laboratorio
          palabraInicial={idea.laboratorio.palabra}
          etiqueta={idea.laboratorio.etiqueta}
          titulo={idea.laboratorio.titulo}
        />
      </section>
    </>
  )
}
