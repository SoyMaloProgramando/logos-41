/*
  ESTACIÓN 06 — EL RESULTADO: LOGOS EDICIÓN 41
  Como la página original: portada con la revista (en 3D mientras no haya
  fotografía) y la insignia magenta, "Pasa la página", "Mira de cerca",
  la reflexión final con sus botones y la frase que se construye.
*/
import { motion } from 'motion/react'
import { resultado } from '../../content/06-resultado.js'
import { revista } from '../../content/revista.js'
import { estaciones } from '../../content/estaciones.js'
import { useNavegacion, origenDe } from '../../context/Navegacion.jsx'
import { useAvisos } from '../../context/Avisos.jsx'
import { resolverMedio } from '../../lib/medios.js'
import { copiar } from '../../lib/portapapeles.js'
import IntroEstacion, { TituloSube } from '../../components/ui/IntroEstacion.jsx'
import Boton from '../../components/ui/Boton.jsx'
import OjoOculto from '../../components/graficos/OjoOculto.jsx'
import { Anillos } from '../../components/graficos/Formas.jsx'
import Identificador from '../../components/graficos/Identificador.jsx'
import Maqueta3D from './Maqueta3D.jsx'
import PasaPagina from './PasaPagina.jsx'
import MiraDeCerca from './MiraDeCerca.jsx'
import FraseFinal from './FraseFinal.jsx'
import s from './E06Resultado.module.css'

const IconoLibro = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 5.5C5.5 4 8.5 4 12 6c3.5-2 6.5-2 9-.5V19c-2.5-1.5-5.5-1.5-9 .5-3.5-2-6.5-2-9-.5Z M12 6v13.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
)

const IconoCompartir = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function E06Resultado() {
  const { ir } = useNavegacion()
  const avisar = useAvisos()
  const foto = resolverMedio(resultado.foto)

  const compartir = async () => {
    const url = window.location.href.split('#')[0]
    const datos = {
      title: 'LOGOS · Edición 41',
      text: 'Recorre el proceso creativo, editorial y gráfico de LOGOS 41.',
      url,
    }
    try {
      if (navigator.share) {
        await navigator.share(datos)
        return
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return
    }
    const ok = await copiar(url)
    avisar(ok ? 'Enlace del recorrido copiado.' : `Copia este enlace: ${url}`)
  }

  return (
    <>
      <IntroEstacion estacion={estaciones[5]} titulo={['EL RESULTADO:', 'LOGOS EDICIÓN 41']} entrada={resultado.entrada} />

      <section className={`wrap ${s.escenario}`} aria-label="La revista">
        <motion.div
          className={s.marco}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className={`${s.anillos} decor`} aria-hidden="true">
            <Anillos n={22} colores={['#12241a', 'var(--tinta)']} />
          </div>
          {foto ? (
            <img src={foto} alt="LOGOS Edición 41 impresa" className={s.foto} />
          ) : (
            <Maqueta3D portada={resultado.portada} />
          )}
          <div className={`flota ${s.insignia}`} aria-hidden="true">
            <span>{resultado.insignia[0]}</span>
            <span>{resultado.insignia[1]}</span>
          </div>
        </motion.div>
        {!foto && <p className={`etiqueta ${s.nota}`}>Imagen ilustrativa · Reemplazar por material real</p>}
      </section>

      <PasaPagina etiqueta={resultado.paginasEtiqueta} titulo={resultado.paginasTitulo} paginas={resultado.paginas} />

      <section className={`wrap ${s.detalles}`} aria-labelledby="detalles-titulo">
        <p className={`etiqueta ${s.etiquetaFucsia}`}>{resultado.detallesEtiqueta}</p>
        <TituloSube id="detalles-titulo" texto={resultado.detallesTitulo.toUpperCase()} className={`titular ${s.tituloSeccion}`} />
        <MiraDeCerca detalles={resultado.detalles} pista={resultado.detallesPista} pistaTactil={resultado.detallesPistaTactil} />
      </section>

      <section className={s.reflexionSeccion} aria-labelledby="reflexion-titulo">
        <div className={`wrap ${s.reflexionRejilla}`}>
          <div className={s.reflexion}>
            <h2 id="reflexion-titulo" className={`etiqueta ${s.etiquetaCian}`}>
              {resultado.reflexionEtiqueta}
            </h2>
            <p className={s.reflexionTexto}>
              <span className={s.capitular} aria-hidden="true">
                {resultado.reflexion.charAt(0)}
              </span>
              <span className="sr-only">{resultado.reflexion.charAt(0)}</span>
              {resultado.reflexion.slice(1)}
            </p>
          </div>

          <div className={s.acciones}>
            <p className="etiqueta">{resultado.accionesEtiqueta}</p>
            <Boton grande onClick={compartir} icono={IconoCompartir}>
              {resultado.compartir}
            </Boton>
            {revista.enlaceRevista ? (
              <Boton grande variante="secundario" href={revista.enlaceRevista} target="_blank" rel="noopener noreferrer" icono={IconoLibro}>
                {resultado.verRevista}
              </Boton>
            ) : (
              <>
                <Boton grande variante="secundario" disabled aria-describedby="enlace-pendiente" icono={IconoLibro}>
                  {resultado.verRevista}
                </Boton>
                <p id="enlace-pendiente" className={`etiqueta ${s.pendiente}`}>
                  {resultado.enlacePendiente}
                </p>
              </>
            )}
            <button type="button" className={s.recorrer} onClick={(e) => ir(0, origenDe(e))}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {resultado.recorrer}
            </button>
          </div>
        </div>
      </section>

      <section className={s.final} aria-label="Frase final">
        <div className="wrap">
          <Identificador animado titulo="LOGOS" className={s.finalIdentificador} />
          <div className={s.finalCabeza}>
            <p className="etiqueta">{resultado.firmaFinal}</p>
            <OjoOculto id="e06" tamano={28} iris="var(--naranja)" />
          </div>
          <FraseFinal lineas={revista.fraseFinal} />
        </div>
      </section>
    </>
  )
}
