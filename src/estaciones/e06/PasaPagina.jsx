/*
  "Pasa la página" (como la página original): carrusel horizontal de páginas
  interiores con flechas. Cada página se abre en grande.
  Sin fotografía, cada tarjeta muestra una maqueta ilustrativa de la revista abierta.
*/
import { useRef, useState } from 'react'
import { TituloSube } from '../../components/ui/IntroEstacion.jsx'
import MaquetaRevista from '../../components/media/MaquetaRevista.jsx'
import Lightbox from '../../components/ui/Lightbox.jsx'
import s from './PasaPagina.module.css'

function Flecha({ izquierda = false }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        d={izquierda ? 'M19 12H5m6-6-6 6 6 6' : 'M5 12h14m-6-6 6 6-6 6'}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function PasaPagina({ etiqueta, titulo, paginas }) {
  const pista = useRef(null)
  const [visor, setVisor] = useState(null)

  const mover = (dir) => {
    const el = pista.current
    if (!el) return
    const tarjeta = el.querySelector('li')
    const paso = tarjeta ? tarjeta.getBoundingClientRect().width + 24 : el.clientWidth * 0.8
    el.scrollBy({ left: dir * paso, behavior: 'smooth' })
  }

  const items = paginas.map((p, i) => ({
    src: p.imagen,
    arte: 'pagina',
    semilla: `logos41-pagina-${i}`,
    categoria: `Página ${String(i + 1).padStart(2, '0')}`,
    titulo: p.texto,
    texto: p.imagen ? null : 'Imagen ilustrativa · Reemplazar por material real',
    proporcion: '3 / 2',
    w: 1200,
    h: 800,
  }))

  return (
    <section className={s.seccion} aria-labelledby="paginas-titulo">
      <div className={`wrap ${s.cabeza}`}>
        <div>
          <p className={`etiqueta ${s.etiqueta}`}>{etiqueta}</p>
          <TituloSube id="paginas-titulo" texto={titulo.toUpperCase()} className={`titular ${s.titulo}`} />
        </div>
        <div className={s.flechas}>
          <button type="button" className={s.flecha} onClick={() => mover(-1)} aria-label="Página anterior">
            <Flecha izquierda />
          </button>
          <button type="button" className={`${s.flecha} ${s.flechaLlena}`} onClick={() => mover(1)} aria-label="Página siguiente">
            <Flecha />
          </button>
        </div>
      </div>

      <ul ref={pista} className={s.pista} tabIndex={0} aria-label="Páginas interiores" data-teclas-propias="">
        {paginas.map((p, i) => (
          <li key={i} className={s.item}>
            <button type="button" className={s.tarjeta} onClick={() => setVisor(i)} data-cursor="Abrir" aria-label={`Abrir ${p.texto}`}>
              <MaquetaRevista
                src={p.imagen}
                semilla={`logos41-pagina-${i}`}
                texto={p.texto}
                proporcion="4 / 3"
                inclinacion={[-6, 4, -3][i % 3]}
                escala={0.84}
                etiqueta={false}
                como="span"
              />
            </button>
            <p className={s.pie}>
              <span>{String(i + 1).padStart(2, '0')}</span> {p.texto}
            </p>
          </li>
        ))}
      </ul>

      <Lightbox items={items} indice={visor} alCerrar={() => setVisor(null)} alCambiar={setVisor} etiqueta="Página interior" />
    </section>
  )
}
