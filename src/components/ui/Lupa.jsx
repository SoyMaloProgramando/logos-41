/*
  Cuentahílos: la lupa de los impresores para revisar la trama de una prueba.
  Al pasar el cursor (o arrastrar el dedo) aparece un círculo que amplía el
  contenido y deja ver un patrón de semitono.
*/
import { useRef, useState } from 'react'
import s from './Lupa.module.css'

export default function Lupa({ children, zoom = 2.6, tamano = 200, className = '', etiqueta = 'Ampliar' }) {
  const caja = useRef(null)
  const [pos, setPos] = useState(null)

  const mover = (e) => {
    const r = caja.current.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    if (x < 0 || y < 0 || x > r.width || y > r.height) {
      setPos(null)
      return
    }
    setPos({ x, y, w: r.width, h: r.height })
  }

  return (
    <div
      ref={caja}
      className={`${s.lupa} ${className}`}
      onPointerMove={mover}
      onPointerDown={mover}
      onPointerLeave={() => setPos(null)}
      onPointerCancel={() => setPos(null)}
      data-cursor={etiqueta}
    >
      {children}
      {pos && (
        <div
          className={s.lente}
          aria-hidden="true"
          style={{ width: tamano, height: tamano, left: pos.x - tamano / 2, top: pos.y - tamano / 2 }}
        >
          <div
            className={s.ampliado}
            style={{
              width: pos.w,
              height: pos.h,
              transform: `translate(${tamano / 2 - pos.x * zoom}px, ${tamano / 2 - pos.y * zoom}px) scale(${zoom})`,
            }}
          >
            {children}
          </div>
          <span className={s.trama} />
        </div>
      )}
    </div>
  )
}
