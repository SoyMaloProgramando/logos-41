/*
  Tarjeta de cada persona (estilo de la página original): foto, grupo,
  nombre y rol. Se inclina con el cursor, brilla como un sticker tornasolado
  y se voltea para mostrar su rol y su aporte.
*/
import { useRef, useState } from 'react'
import { resolverMedio } from '../../lib/medios.js'
import { arteURI } from '../../lib/arte.js'
import Ojo from '../../components/graficos/Ojo.jsx'
import { useExperiencia } from '../../context/Experiencia.jsx'
import s from './Credencial.module.css'

const IRIS = ['var(--acido)', 'var(--cian)', 'var(--naranja)', 'var(--fucsia)']

export default function Credencial({ persona, numero, descripcion, resaltada = false, id }) {
  const [volteada, setVolteada] = useState(false)
  const tarjeta = useRef(null)
  const { calma } = useExperiencia()
  const n = String(numero).padStart(2, '0')
  const foto = resolverMedio(persona.foto)
  const nombre = persona.nombre || '[Nombre por confirmar]'
  const rol = persona.rol || '[Rol en el proyecto]'

  const mover = (e) => {
    if (calma || e.pointerType !== 'mouse') return
    const el = tarjeta.current
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.setProperty('--rx', `${((0.5 - py) * 12).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${((px - 0.5) * 16).toFixed(2)}deg`)
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
  }

  const salir = () => {
    const el = tarjeta.current
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <div
      ref={tarjeta}
      id={id}
      className={`${s.credencial} ${resaltada ? s.resaltada : ''}`}
      style={{ '--giro': `${((numero * 37) % 5) - 2}deg` }}
      onPointerMove={mover}
      onPointerLeave={salir}
    >
      <button
        type="button"
        className={`${s.interior} ${volteada ? s.volteada : ''}`}
        onClick={() => setVolteada((v) => !v)}
        aria-pressed={volteada}
        aria-label={`${persona.nombre || 'Nombre por confirmar'}, ${persona.rol || persona.grupo}. ${
          volteada ? 'Mostrar la foto' : 'Ver su aporte'
        }`}
        data-cursor={volteada ? 'Volver' : 'Voltear'}
      >
        <span className={s.cara}>
          <span className={`${s.foto} ${foto ? '' : s.fotoPendiente}`}>
            <img
              src={foto || arteURI(`persona-${numero}`, 'retrato', { w: 600, h: 750 })}
              alt={persona.nombre && foto ? `Fotografía de ${persona.nombre}` : ''}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
            {!foto && <span className={s.chip}>Foto pendiente</span>}
            <span className={s.brillo} aria-hidden="true" />
          </span>
          <span className={s.textos}>
            <span className={s.grupo}>{persona.grupo}</span>
            <span className={`titular ${s.nombre} ${persona.nombre ? '' : s.pendiente}`}>{nombre}</span>
            <span className={`${s.rol} ${persona.rol ? '' : s.pendiente}`}>{rol}</span>
          </span>
        </span>

        <span className={`${s.cara} ${s.dorso}`} aria-hidden={!volteada}>
          <span className={s.dorsoOjo}>
            <Ojo tamano={64} iris={IRIS[numero % IRIS.length]} esclera="var(--crema)" contorno="var(--crema)" pupila="var(--tinta)" />
          </span>
          <span className={s.dorsoEtiqueta}>Aporte · {persona.grupo}</span>
          <span className={`titular ${s.dorsoRol}`}>{rol}</span>
          <span className={s.dorsoTexto}>{descripcion}</span>
          <span className={`${s.dorsoAporte} ${persona.aporte ? '' : s.pendiente}`}>
            {persona.aporte || 'Aporte por confirmar'}
          </span>
          <span className={s.dorsoPie}>
            {persona.nombre || 'Por confirmar'} · N.º {n}
          </span>
        </span>
      </button>
    </div>
  )
}
