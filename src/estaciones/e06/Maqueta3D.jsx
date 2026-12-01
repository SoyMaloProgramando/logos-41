/*
  Mockup 3D de la revista hecho con CSS: portada, contraportada, lomo y cantos.
  Gira suavemente siguiendo al cursor. La portada es provisional (FPO)
  hasta que se escriba la imagen real en src/content/06-resultado.js.
*/
import { useRef } from 'react'
import { revista } from '../../content/revista.js'
import { resolverMedio } from '../../lib/medios.js'
import { arteURI } from '../../lib/arte.js'
import { useExperiencia } from '../../context/Experiencia.jsx'
import Identificador from '../../components/graficos/Identificador.jsx'
import s from './Maqueta3D.module.css'

export function Portada({ src }) {
  const url = resolverMedio(src)
  if (url) return <img className={s.portadaReal} src={url} alt="Portada de LOGOS Edición 41" draggable={false} />
  return (
    <div className={s.portada}>
      <img className={s.portadaArte} src={arteURI('portada-41', 'ojo', { w: 600, h: 820 })} alt="" draggable={false} />
      <span className={s.portadaMarca}>
        <Identificador decorativo />
      </span>
      <span className={s.portadaNum}>
        N.º <b>41</b>
      </span>
      <span className={s.portadaLineas}>
        {revista.concepto[0]}
        <br />
        {revista.concepto[1]}
      </span>
      <span className={s.portadaPie}>
        {revista.tipo} de {revista.programa.toLowerCase()} · {revista.universidad}
      </span>
      <span className={s.fpo}>Portada ilustrativa</span>
    </div>
  )
}

export default function Maqueta3D({ portada }) {
  const escena = useRef(null)
  const libro = useRef(null)
  const { calma } = useExperiencia()

  const mover = (e) => {
    if (calma) return
    const r = escena.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    libro.current.style.setProperty('--ry', `${(-30 + px * 44).toFixed(1)}deg`)
    libro.current.style.setProperty('--rx', `${(12 - py * 18).toFixed(1)}deg`)
  }

  const salir = () => {
    libro.current.style.setProperty('--ry', '-24deg')
    libro.current.style.setProperty('--rx', '6deg')
  }

  return (
    <div ref={escena} className={s.escena} onPointerMove={mover} onPointerLeave={salir}>
      <div className={s.flota}>
        <div ref={libro} className={s.libro} role="img" aria-label="Mockup de la revista LOGOS Edición 41">
          <div className={`${s.cara} ${s.frente}`}>
            <Portada src={portada} />
            <span className={s.brillo} aria-hidden="true" />
          </div>
          <div className={`${s.cara} ${s.atras}`} aria-hidden="true">
            <span className={s.atrasMarca}>LOGOS 41</span>
            <span className={s.atrasTexto}>Una revista no solo se lee, también se construye.</span>
          </div>
          <div className={`${s.cara} ${s.lomo}`} aria-hidden="true">
            <span>LOGOS · EDICIÓN 41</span>
          </div>
          <div className={`${s.cara} ${s.canto}`} aria-hidden="true" />
          <div className={`${s.cara} ${s.cantoSup}`} aria-hidden="true" />
          <div className={`${s.cara} ${s.cantoInf}`} aria-hidden="true" />
        </div>
      </div>
      <div className={s.sombra} aria-hidden="true" />
    </div>
  )
}
