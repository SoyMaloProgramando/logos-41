/*
  Paleta cromática "Colores que vibran" (como la página original): columnas de
  color; la elegida se expande y muestra su nombre y su uso. Clic = copiar el código.
*/
import { useState } from 'react'
import { copiar } from '../../lib/portapapeles.js'
import { useAvisos } from '../../context/Avisos.jsx'
import s from './PaletaVibra.module.css'

export default function PaletaVibra({ etiqueta, titulo, destacado, nota, colores }) {
  const [activo, setActivo] = useState(0)
  const avisar = useAvisos()

  const alCopiar = async (c) => {
    const ok = await copiar(c.hex)
    avisar(ok ? `${c.nombre}: ${c.hex} copiado` : `${c.nombre}: ${c.hex}`)
  }

  return (
    <section className={`wrap ${s.paleta}`} aria-labelledby="paleta-titulo">
      <p className={`etiqueta ${s.etiqueta}`}>{etiqueta}</p>
      <h2 id="paleta-titulo" className={`titular ${s.titulo}`}>
        {titulo} <span className="texto-acido">{destacado}</span>.
      </h2>

      <ul className={s.columnas}>
        {colores.map((c, i) => (
          <li key={c.hex} className={`${s.columna} ${i === activo ? s.activa : ''}`} style={{ '--c': c.hex }}>
            <button
              type="button"
              className={s.boton}
              onPointerEnter={() => setActivo(i)}
              onFocus={() => setActivo(i)}
              onClick={() => {
                setActivo(i)
                alCopiar(c)
              }}
              aria-label={`${c.nombre}, ${c.uso}. Copiar el código ${c.hex}`}
              data-cursor="Copiar"
            >
              <span className={s.ficha} aria-hidden={i !== activo}>
                <span className={`titular ${s.nombre}`}>{c.nombre}</span>
                <span className={s.uso}>{c.uso}</span>
                <span className={s.hex}>{c.hex}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <p className={`etiqueta ${s.nota}`}>{nota}</p>
    </section>
  )
}
