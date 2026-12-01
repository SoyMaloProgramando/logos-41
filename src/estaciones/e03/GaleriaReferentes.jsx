/*
  Galería de referentes (como la página original): cinco tarjetas en mosaico.
  Cada una se abre en un visor con su historia; el contador lleva la cuenta
  de las exploradas. "Tipografía distorsionada" se dibuja con letra viva
  mientras no haya imagen real.
*/
import { useId, useState } from 'react'
import { motion } from 'motion/react'
import { resolverMedio } from '../../lib/medios.js'
import { arteURI } from '../../lib/arte.js'
import { TituloSube } from '../../components/ui/IntroEstacion.jsx'
import Lightbox from '../../components/ui/Lightbox.jsx'
import OjoOculto from '../../components/graficos/OjoOculto.jsx'
import s from './GaleriaReferentes.module.css'

const AREAS = ['cromo', 'espiral', 'formas', 'tipo', 'ojo']

/* Letras derretidas y onduladas: arte provisional para la tarjeta de tipografía */
export function ArteTipo({ className = '' }) {
  const id = `onda${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <div className={`${s.arteTipo} ${className}`} aria-hidden="true">
      <svg width="0" height="0" className={s.filtroSvg}>
        <filter id={id}>
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="7">
            <animate attributeName="baseFrequency" dur="9s" values="0.012 0.03;0.018 0.045;0.012 0.03" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" scale="34" />
        </filter>
      </svg>
      <div className={s.tipoLetras} style={{ filter: `url(#${id})` }}>
        <span>ACID</span>
        <span>LOGOS</span>
        <span>41</span>
        <span>ACID</span>
      </div>
    </div>
  )
}

function Visual({ r, i }) {
  const real = resolverMedio(r.imagen)
  if (real) return <img src={real} alt="" className={s.img} loading="lazy" decoding="async" draggable={false} />
  if (r.arte === 'tipo') return <ArteTipo />
  return (
    <img
      src={arteURI(`logos41-ref-${i}-${r.titulo}`, r.arte, { w: 900, h: 900 })}
      alt=""
      className={s.img}
      draggable={false}
    />
  )
}

export default function GaleriaReferentes({ etiqueta, titulo, nota, referentes }) {
  const [vistos, setVistos] = useState(() => new Set())
  const [abierto, setAbierto] = useState(null)

  const abrir = (i) => {
    setAbierto(i)
    setVistos((v) => new Set(v).add(i))
  }

  const items = referentes.map((r, i) => ({
    src: r.imagen,
    arte: r.arte === 'tipo' ? 'ondas' : r.arte,
    semilla: `logos41-ref-${i}-${r.titulo}`,
    categoria: `Referente · ${r.categoria}`,
    titulo: r.titulo,
    texto: r.texto,
    etiquetaFpo: nota,
    proporcion: '4 / 3',
    extra: <p className={s.notaVisor}>{nota}</p>,
  }))

  return (
    <section className={`wrap ${s.galeria}`} aria-labelledby="galeria-titulo">
      <div className={s.cabeza}>
        <div>
          <p className={`etiqueta ${s.etiqueta}`}>{etiqueta}</p>
          <TituloSube
            id="galeria-titulo"
            texto={titulo.map((t) => t.toUpperCase())}
            className={`titular ${s.titulo}`}
            paso={0.06}
          />
        </div>
        <div className={s.contador} aria-live="polite">
          <span className={s.puntos} aria-hidden="true">
            {referentes.map((_, i) => (
              <i key={i} className={vistos.has(i) ? s.puntoVisto : ''} />
            ))}
          </span>
          <span>
            {vistos.size}/{referentes.length}
            <br />
            explorados
          </span>
        </div>
      </div>

      <ul className={s.mosaico}>
        {referentes.map((r, i) => (
          <motion.li
            key={r.titulo}
            className={s.celda}
            style={{ gridArea: AREAS[i] || 'auto' }}
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <button
              type="button"
              className={`${s.tarjeta} ${vistos.has(i) ? s.vista : ''}`}
              onClick={() => abrir(i)}
              aria-label={`${r.titulo}: abrir su historia`}
              data-cursor="Abrir"
            >
              <Visual r={r} i={i} />
              <span className={s.sombra} aria-hidden="true" />
              <span className={s.textos}>
                <span className={s.categoria}>{r.categoria}</span>
                <span className={`titular ${s.nombre}`}>{r.titulo}</span>
              </span>
              <span className={s.mas} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18">
                  <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      <div className={s.pie}>
        <p className="etiqueta">{nota}</p>
        <OjoOculto id="e03" tamano={28} iris="var(--acido)" />
      </div>

      <Lightbox
        items={items}
        indice={abierto}
        alCerrar={() => setAbierto(null)}
        alCambiar={(i) => abrir(i)}
        etiqueta="Referente visual"
      />
    </section>
  )
}
