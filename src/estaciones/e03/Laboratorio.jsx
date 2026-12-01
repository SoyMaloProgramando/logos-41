/*
  Laboratorio tipográfico: experimentación con formas, texturas y tipografías.
  Derretir usa el eje variable de Climate Crisis; Onda, un filtro SVG de
  desplazamiento; Estirar, una escala horizontal; Textura, tramas de imprenta.
*/
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { useExperiencia } from '../../context/Experiencia.jsx'
import s from './Laboratorio.module.css'

const PARES = [
  { nombre: 'Lima sobre negro', fondo: '#050b06', letra: '#b9ff15', trama: 'rgb(246 247 228 / .5)', mezcla: 'screen' },
  { nombre: 'Magenta sobre cian', fondo: '#00e0ff', letra: '#ff00ab', trama: 'rgb(5 11 6 / .5)', mezcla: 'multiply' },
  { nombre: 'Negro sobre naranja', fondo: '#ff8000', letra: '#050b06', trama: 'rgb(5 11 6 / .45)', mezcla: 'multiply' },
  { nombre: 'Crema sobre magenta', fondo: '#ff00ab', letra: '#f6f7e4', trama: 'rgb(185 255 21 / .55)', mezcla: 'screen' },
]

const TEXTURAS = [
  { id: 'ninguna', nombre: 'Lisa' },
  { id: 'semitono', nombre: 'Semitono' },
  { id: 'grano', nombre: 'Grano' },
  { id: 'rayas', nombre: 'Rayas' },
]

const INICIAL = { derretir: 0, onda: 0, estirar: 100, textura: 'ninguna', par: 0 }

function Control({ etiqueta, valor, min, max, paso = 1, unidad = '', alCambiar }) {
  const id = useId()
  return (
    <div className={s.control}>
      <label htmlFor={id} className={s.controlEtiqueta}>
        <span>{etiqueta}</span>
        <output htmlFor={id}>
          {valor}
          {unidad}
        </output>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={paso}
        value={valor}
        onChange={(e) => alCambiar(Number(e.target.value))}
        className={s.rango}
        style={{ '--p': `${((valor - min) / (max - min)) * 100}%` }}
      />
    </div>
  )
}

export default function Laboratorio({ palabraInicial = 'LOGOS', etiqueta, titulo }) {
  const { calma } = useExperiencia()
  const [palabra, setPalabra] = useState(palabraInicial)
  const [ajustes, setAjustes] = useState(INICIAL)
  const [ajuste, setAjuste] = useState(1)
  const textoRef = useRef(null)
  const turbulencia = useRef(null)
  const filtroId = `lab${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const par = PARES[ajustes.par]
  const anio = Math.round(1979 + (ajustes.derretir / 100) * (2050 - 1979))
  const escalaX = ajustes.estirar / 100
  const visible = palabra.trim() || palabraInicial

  const poner = (clave) => (valor) => setAjustes((a) => ({ ...a, [clave]: valor }))

  // Ajusta el tamaño para que la palabra siempre quepa en el escenario
  useLayoutEffect(() => {
    let vivo = true
    const medir = () => {
      if (!vivo || !textoRef.current) return
      const caja = textoRef.current.getBBox()
      if (!caja.width) return
      setAjuste(Math.min(1.6, 860 / (caja.width * escalaX), 300 / caja.height))
    }
    medir()
    if (document.fonts?.ready) document.fonts.ready.then(medir)
    return () => {
      vivo = false
    }
  }, [visible, escalaX, anio])

  // La onda se mueve lentamente mientras esté activa
  useEffect(() => {
    if (!ajustes.onda || calma) return undefined
    let raf = 0
    const t0 = performance.now()
    const paso = (ahora) => {
      const t = (ahora - t0) / 1000
      turbulencia.current?.setAttribute(
        'baseFrequency',
        `${(0.006 + 0.0025 * Math.sin(t * 0.9)).toFixed(4)} ${(0.018 + 0.006 * Math.cos(t * 0.6)).toFixed(4)}`,
      )
      raf = requestAnimationFrame(paso)
    }
    raf = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(raf)
  }, [ajustes.onda, calma])

  const aleatorio = () => {
    setAjustes({
      derretir: Math.round(Math.random() * 100),
      onda: Math.round(Math.random() * 80),
      estirar: Math.round(70 + Math.random() * 80),
      textura: TEXTURAS[Math.floor(Math.random() * TEXTURAS.length)].id,
      par: Math.floor(Math.random() * PARES.length),
    })
  }

  return (
    <div className={s.lab}>
      <div className={s.mandos}>
        <p className={`etiqueta ${s.instruccionEtiqueta}`}>{etiqueta}</p>
        <h2 className={`titular ${s.instruccion}`}>{titulo}</h2>
        <div className={s.control}>
          <label className={s.controlEtiqueta} htmlFor={`${filtroId}-palabra`}>
            <span>Palabra</span>
            <output>{visible.length}/12</output>
          </label>
          <input
            id={`${filtroId}-palabra`}
            className={s.palabra}
            value={palabra}
            maxLength={12}
            spellCheck={false}
            autoComplete="off"
            onChange={(e) => setPalabra(e.target.value.toUpperCase())}
          />
        </div>
        <Control etiqueta="Derretir" valor={ajustes.derretir} min={0} max={100} unidad=" %" alCambiar={poner('derretir')} />
        <Control etiqueta="Onda" valor={ajustes.onda} min={0} max={100} alCambiar={poner('onda')} />
        <Control etiqueta="Estirar" valor={ajustes.estirar} min={60} max={150} unidad=" %" alCambiar={poner('estirar')} />

        <fieldset className={s.grupo}>
          <legend>Textura</legend>
          <div className={s.opciones}>
            {TEXTURAS.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={ajustes.textura === t.id}
                onClick={() => poner('textura')(t.id)}
              >
                {t.nombre}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className={s.grupo}>
          <legend>Color</legend>
          <div className={s.opciones}>
            {PARES.map((p, i) => (
              <button
                key={p.nombre}
                type="button"
                className={s.par}
                aria-pressed={ajustes.par === i}
                aria-label={p.nombre}
                title={p.nombre}
                onClick={() => poner('par')(i)}
                style={{ '--f': p.fondo, '--l': p.letra }}
              >
                <span />
              </button>
            ))}
          </div>
        </fieldset>

        <div className={s.acciones}>
          <button type="button" className={s.accion} onClick={aleatorio}>
            Mezclar al azar
          </button>
          <button
            type="button"
            className={`${s.accion} ${s.accionSec}`}
            onClick={() => {
              setAjustes(INICIAL)
              setPalabra(palabraInicial)
            }}
          >
            Restablecer
          </button>
        </div>
      </div>

      <figure className={s.escenario} data-textura={ajustes.textura} style={{ '--fondo': par.fondo, '--letra': par.letra, '--trama': par.trama, '--mezcla': par.mezcla }}>
        <svg viewBox="0 0 1000 420" className={s.svg} role="img" aria-label={`La palabra ${visible} deformada en el laboratorio`}>
          <defs>
            <filter id={filtroId} x="-20%" y="-30%" width="140%" height="160%">
              <feTurbulence ref={turbulencia} type="fractalNoise" baseFrequency="0.006 0.018" numOctaves="2" seed="7" result="ruido" />
              <feDisplacementMap in="SourceGraphic" in2="ruido" scale={ajustes.onda * 0.9} xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
          <g filter={ajustes.onda > 0 ? `url(#${filtroId})` : undefined}>
            <g transform={`translate(500 210) scale(${(ajuste * escalaX).toFixed(3)} ${ajuste.toFixed(3)}) translate(-500 -210)`}>
              <text
                ref={textoRef}
                x="500"
                y="210"
                textAnchor="middle"
                dominantBaseline="central"
                className={s.palabraSvg}
                style={{ fontVariationSettings: `'YEAR' ${anio}` }}
              >
                {visible}
              </text>
            </g>
          </g>
        </svg>
        <figcaption className={s.receta}>
          {par.nombre}. Derretido {ajustes.derretir} %, onda {ajustes.onda}, ancho {ajustes.estirar} %, textura{' '}
          {TEXTURAS.find((t) => t.id === ajustes.textura)?.nombre.toLowerCase()}.
        </figcaption>
      </figure>
    </div>
  )
}
