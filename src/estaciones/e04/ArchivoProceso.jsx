/*
  Archivo del proceso sobre papel (como la página original): seis fotografías
  tipo polaroid en blanco y negro que se enderezan y recuperan el color al
  pasar el cursor. Cada una se abre en grande.
*/
import { useState } from 'react'
import { motion } from 'motion/react'
import { resolverMedio } from '../../lib/medios.js'
import { arteURI } from '../../lib/arte.js'
import { TituloSube } from '../../components/ui/IntroEstacion.jsx'
import Lightbox from '../../components/ui/Lightbox.jsx'
import OjoOculto from '../../components/graficos/OjoOculto.jsx'
import s from './ArchivoProceso.module.css'

const GIROS = [-2.2, 1.4, -1, 1.8, -1.6, 2.2]

export default function ArchivoProceso({ titulo, texto, piezas }) {
  const [abierto, setAbierto] = useState(null)
  const nombre = (p, i) => `${String(i + 1).padStart(2, '0')} · ${p.nombre}`

  const items = piezas.map((p, i) => ({
    src: p.imagen,
    arte: p.arte,
    semilla: `logos41-archivo-${i}`,
    categoria: 'Archivo del proceso',
    titulo: nombre(p, i),
    texto,
    proporcion: '4 / 3',
  }))

  return (
    <section className={s.archivo} data-tema="papel" aria-labelledby="archivo-titulo">
      <div className="wrap">
        <div className={s.cabeza}>
          <TituloSube id="archivo-titulo" texto={titulo.toUpperCase()} className={`titular ${s.titulo}`} paso={0.06} />
          <p className={s.texto}>{texto}</p>
        </div>

        <ul className={s.rejilla}>
          {piezas.map((p, i) => {
            const real = resolverMedio(p.imagen)
            const url = real || arteURI(`logos41-archivo-${i}`, p.arte, { w: 800, h: 600 })
            return (
              <motion.li
                key={p.nombre}
                style={{ '--giro': `${GIROS[i % GIROS.length]}deg` }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <button type="button" className={s.polaroid} onClick={() => setAbierto(i)} data-cursor="Ver" aria-label={`Ver ${nombre(p, i)}`}>
                  <span className={s.foto}>
                    <img src={url} alt="" loading="lazy" decoding="async" draggable={false} />
                  </span>
                  <span className={s.pie}>{nombre(p, i)}</span>
                </button>
              </motion.li>
            )
          })}
        </ul>

        <div className={s.final}>
          <p className="etiqueta">Imagen ilustrativa · Reemplazar por material real</p>
          <OjoOculto id="e04" tamano={28} iris="var(--naranja)" contorno="var(--papel-tinta)" />
        </div>
      </div>

      <Lightbox items={items} indice={abierto} alCerrar={() => setAbierto(null)} alCambiar={setAbierto} etiqueta="Archivo del proceso" />
    </section>
  )
}
