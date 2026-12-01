/*
  ESTACIÓN 01 — BIENVENIDO A LOGOS
  Portada como la página original: el ojo psicodélico a la derecha dentro de sus
  anillos, el logotipo LOGOS enorme con desfase cromático (cada letra salta y se
  vuelve lima al pasar el cursor), la insignia naranja, ACID GRAPHICS / PSICODELIA,
  la invitación con su botón y la cinta lima.
  En la primera visita el ojo empieza cerrado y se abre.
*/
import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { bienvenida } from '../../content/01-bienvenida.js'
import { estaciones, etiquetaEstacion } from '../../content/estaciones.js'
import { useNavegacion, origenDe } from '../../context/Navegacion.jsx'
import { useExperiencia } from '../../context/Experiencia.jsx'
import { leerSesion, guardarSesion } from '../../lib/almacen.js'
import OjoAcido from '../../components/graficos/OjoAcido.jsx'
import OjoOculto from '../../components/graficos/OjoOculto.jsx'
import Ojo from '../../components/graficos/Ojo.jsx'
import LetrasVivas from '../../components/ui/LetrasVivas.jsx'
import Boton from '../../components/ui/Boton.jsx'
import { Cinta, TextoCircular } from '../../components/graficos/Formas.jsx'
import s from './E01Bienvenida.module.css'

// Dónde se dibuja el ojo (en px del lienzo). Debe coincidir con la composición del CSS.
const geometria = (w, h) => {
  if (w >= 900) {
    const r = Math.min(h * 0.43, w * 0.29, 520)
    return { x: w * 0.71, y: Math.max(72 + r * 0.92, h * 0.45), r }
  }
  const vh = typeof window !== 'undefined' ? window.innerHeight : h
  const r = Math.min(w * 0.47, vh * 0.3)
  return { x: w * 0.5, y: 72 + r * 0.98, r }
}

const Flecha = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function E01Bienvenida() {
  const { primeraVista, ir } = useNavegacion()
  const { calma } = useExperiencia()
  const ojo = useRef(null)
  const [intro] = useState(() => primeraVista && !calma && !leerSesion('logos41-intro'))
  const [abierto, setAbierto] = useState(!intro)

  useEffect(() => {
    if (!intro) return undefined
    guardarSesion('logos41-intro', '1')
    const t = window.setTimeout(() => setAbierto(true), 900)
    return () => window.clearTimeout(t)
  }, [intro])

  const base = intro ? 1.1 : 0.15
  const aparecer = (d = 0) => ({
    initial: { opacity: 0, y: 22, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.9, delay: base + d, ease: [0.2, 0.8, 0.2, 1] },
  })

  return (
    <section className={s.portada} aria-labelledby="titulo-logos" data-zona-ojo="">
      <div className={s.lienzoCaja}>
        <OjoAcido className={s.lienzo} geometria={geometria} cerrado={!abierto} apiRef={ojo} />
        <div className={s.velo} aria-hidden="true" />
      </div>

      <p className={`etiqueta ${s.nota}`}>{bienvenida.nota}</p>

      <motion.div className={s.ojito} aria-hidden="true" {...aparecer(0.5)}>
        <div className="flota">
          <Ojo tamano={92} iris="var(--fucsia)" esclera="var(--crema)" contorno="var(--crema)" pupila="var(--tinta)" />
        </div>
      </motion.div>

      <div className={`wrap ${s.contenido}`}>
        <motion.p className={`etiqueta acento ${s.etiqueta}`} {...aparecer(0)}>
          {etiquetaEstacion(estaciones[0])}
        </motion.p>

        <h1 id="titulo-logos" className={s.marcaCaja} tabIndex={-1} data-titulo-estacion="">
          <span className="sr-only">LOGOS Edición 41</span>
          <LetrasVivas
            texto={bienvenida.marca}
            className={`display cromatico ${s.marca}`}
            retraso={base + 0.15}
            aria-hidden="true"
          />
        </h1>

        <div className={s.fila}>
          <div className={s.izquierda}>
            <motion.div className={s.insignia} {...aparecer(0.45)}>
              <TextoCircular texto={bienvenida.insignia} tamano={150}>
                <span className={s.insigniaNum}>41</span>
              </TextoCircular>
            </motion.div>
            <motion.p className={s.concepto} {...aparecer(0.6)}>
              <span className="texto-acido">{bienvenida.concepto[0]}</span>{' '}
              <span className={s.barra}>/</span>{' '}
              <span className={s.psicodelia}>{bienvenida.concepto[1]}</span>
            </motion.p>
          </div>

          <div className={s.derecha}>
            <OjoOculto id="e01" className={s.oculto} tamano={30} iris="var(--cian)" contorno="var(--crema)" />
            <motion.h2 className={s.invitacion} {...aparecer(0.4)}>
              {bienvenida.invitacion}
            </motion.h2>
            <motion.p className={s.texto} {...aparecer(0.5)}>
              {bienvenida.texto}
            </motion.p>
            <motion.div className={s.accion} {...aparecer(0.6)}>
              <Boton
                grande
                icono={Flecha}
                onClick={(e) => ir(1, origenDe(e))}
                onPointerEnter={() => ojo.current?.dilatar(1.55)}
                onPointerLeave={() => ojo.current?.dilatar(1)}
                onFocus={() => ojo.current?.dilatar(1.55)}
                onBlur={() => ojo.current?.dilatar(1)}
              >
                {bienvenida.boton}
              </Boton>
            </motion.div>
          </div>
        </div>
      </div>

      <Cinta items={bienvenida.cinta} className={s.cinta} duracion={30} />
    </section>
  )
}
