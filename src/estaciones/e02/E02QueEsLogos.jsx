/*
  ESTACIÓN 02 — ¿QUÉ ES LOGOS?
  Como la página original: portada de la estación, la revista abierta junto a la
  cita, la cinta magenta, el índice de tres claves (A, B, C) y una página interior
  con la nota en papel. Los dos espacios de imagen esperan fotografías reales.
*/
import { motion } from 'motion/react'
import { queEs } from '../../content/02-que-es-logos.js'
import { estaciones } from '../../content/estaciones.js'
import IntroEstacion, { TituloSube } from '../../components/ui/IntroEstacion.jsx'
import MaquetaRevista from '../../components/media/MaquetaRevista.jsx'
import OjoOculto from '../../components/graficos/OjoOculto.jsx'
import Ojo from '../../components/graficos/Ojo.jsx'
import { Cinta } from '../../components/graficos/Formas.jsx'
import s from './E02QueEsLogos.module.css'

const aparece = (d = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, delay: d, ease: [0.2, 0.8, 0.2, 1] },
})

export default function E02QueEsLogos() {
  const estacion = estaciones[1]

  return (
    <>
      <IntroEstacion estacion={estacion} titulo="¿QUÉ ES LOGOS?" entrada={queEs.entrada} />

      <section className={`wrap ${s.revista}`} aria-label="La revista">
        <motion.div
          className={s.tarjeta}
          initial={{ opacity: 0, y: 50, rotate: -5 }}
          whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <MaquetaRevista src={queEs.imagenRevista} semilla="logos41-e02-revista" texto="Fotografía de la revista LOGOS abierta" />
        </motion.div>

        <blockquote className={s.cita}>
          <span className={`display ${s.comillas}`} aria-hidden="true">
            “
          </span>
          <TituloSube como="p" texto={queEs.cita.toUpperCase()} className={`titular ${s.citaTexto}`} paso={0.06} />
          <div className={`flota ${s.ojoCita}`} aria-hidden="true">
            <Ojo tamano={84} iris="var(--cian)" esclera="var(--crema)" contorno="var(--crema)" pupila="var(--tinta)" />
          </div>
        </blockquote>
      </section>

      <div className={s.cintaCaja}>
        <Cinta items={queEs.cinta} inclinacion={-2.2} duracion={34} className={s.cinta} />
      </div>

      <section className={`wrap ${s.indice}`} aria-labelledby="indice-titulo">
        <div className={s.indiceCabeza}>
          <h2 id="indice-titulo" className={`etiqueta ${s.indiceTitulo}`}>
            {queEs.indiceTitulo}
          </h2>
          <OjoOculto id="e02" tamano={28} iris="var(--naranja)" />
        </div>
        <ol className={s.claves}>
          {queEs.claves.map((c, i) => (
            <motion.li key={c.letra} className={s.clave} {...aparece(i * 0.08)}>
              <span className={`display ${s.letra}`} aria-hidden="true">
                {c.letra}
              </span>
              <div className={s.claveCabeza}>
                <p className={`etiqueta ${s.claveEtiqueta}`}>{c.etiqueta}</p>
                <h3 className={`titular ${s.claveTitulo}`}>{c.titulo}</h3>
              </div>
              <p className={s.claveTexto}>{c.texto}</p>
            </motion.li>
          ))}
        </ol>
      </section>

      <section className={`wrap ${s.interior}`} aria-label="Una página de la revista">
        <motion.div {...aparece(0)}>
          <MaquetaRevista
            src={queEs.imagenInterior}
            semilla="logos41-e02-interior"
            proporcion="16 / 9"
            inclinacion={-3}
            escala={0.6}
            texto="Página interior de la revista"
            className={s.interiorImagen}
          />
        </motion.div>
        <motion.aside className={s.nota} data-tema="papel" {...aparece(0.2)}>
          <p className="etiqueta">{queEs.nota.etiqueta}</p>
          <p className={s.notaTexto}>{queEs.nota.texto}</p>
        </motion.aside>
      </section>
    </>
  )
}
