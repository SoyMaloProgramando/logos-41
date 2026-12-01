/*
  ESTACIÓN 05 — LAS PERSONAS DETRÁS DE LOGOS
  Como la página original: portada, "Cada página tiene manos, ojos y nombres"
  con filtros por grupo, las tarjetas del equipo (fotos reales; el docente en
  blanco y negro) y las colaboraciones artísticas y editoriales.
*/
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { personas, equipos, textosPersonas, colaboraciones, espacioColaboraciones } from '../../content/05-personas.js'
import { estaciones } from '../../content/estaciones.js'
import IntroEstacion, { TituloSube } from '../../components/ui/IntroEstacion.jsx'
import OjoOculto from '../../components/graficos/OjoOculto.jsx'
import Credencial from './Credencial.jsx'
import s from './E05Personas.module.css'

const descripcionDe = (p) =>
  p.grupo === 'Docentes'
    ? textosPersonas.descripcionDocentes
    : equipos.find((e) => e.rol === p.rol)?.descripcion || textosPersonas.descripcionPendiente

export default function E05Personas() {
  const [filtro, setFiltro] = useState('Todos')
  const [equipo, setEquipo] = useState(null)

  const rolesEstudiantes = equipos.map((e) => e.rol).filter((r) => personas.some((p) => p.rol === r))
  const visibles = personas
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => filtro === 'Todos' || p.grupo === filtro)
    .filter(({ p }) => filtro !== 'Estudiantes' || !equipo || p.rol === equipo)

  const hayPendientes = visibles.some(({ p }) => !p.nombre || !p.foto)

  return (
    <>
      <IntroEstacion
        estacion={estaciones[4]}
        titulo={['LAS PERSONAS', 'DETRÁS DE LOGOS']}
        entrada={textosPersonas.entrada}
        alinear="derecha"
      />

      <section className={`wrap ${s.equipo}`} aria-labelledby="equipo-titulo">
        <div className={s.cabeza}>
          <div className={s.cabezaTitulo}>
            <OjoOculto id="e05" tamano={28} iris="var(--fucsia)" className={s.oculto} />
            <TituloSube
              id="equipo-titulo"
              texto={textosPersonas.titulo.toUpperCase()}
              className={`titular ${s.titulo}`}
              paso={0.05}
            />
          </div>
          <div className={s.filtros} role="group" aria-label="Filtrar por grupo">
            {textosPersonas.filtros.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filtro === f}
                onClick={() => {
                  setFiltro(f)
                  setEquipo(null)
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence initial={false}>
          {filtro === 'Estudiantes' && (
            <motion.div
              className={s.equipos}
              role="group"
              aria-label="Filtrar estudiantes por equipo"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className={s.equiposInterior}>
                <button type="button" aria-pressed={!equipo} onClick={() => setEquipo(null)}>
                  Todos los equipos
                </button>
                {rolesEstudiantes.map((r) => (
                  <button key={r} type="button" aria-pressed={equipo === r} onClick={() => setEquipo(r)}>
                    {r}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.ul layout className={s.rejilla}>
          <AnimatePresence initial={false}>
            {visibles.map(({ p, i }) => (
              <motion.li
                layout
                key={i}
                className={s.celda}
                initial={{ opacity: 0, scale: 0.9, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <div className={s.desfase}>
                  <Credencial id={`credencial-${i}`} persona={p} numero={i + 1} descripcion={descripcionDe(p)} />
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <p className={`etiqueta ${s.nota}`}>
          {hayPendientes ? textosPersonas.nota : textosPersonas.pistaTarjeta}
        </p>
      </section>

      <section className={s.colaboraciones} aria-label="Colaboraciones">
        {colaboraciones.map((c, i) => (
          <motion.article
            key={c.titulo}
            className={s.colab}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <p className={s.colabNum}>{String(i + 1).padStart(2, '0')}</p>
            <h2 className={`titular ${s.colabTitulo}`}>{c.titulo}</h2>
            <p className={`${s.colabTexto} ${c.texto ? '' : s.reservado}`}>{c.texto || espacioColaboraciones}</p>
          </motion.article>
        ))}
      </section>
    </>
  )
}
