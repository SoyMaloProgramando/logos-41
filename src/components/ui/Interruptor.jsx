import { useId } from 'react'
import s from './Interruptor.module.css'

export default function Interruptor({ etiqueta, descripcion, activo, alCambiar, deshabilitado = false }) {
  const id = useId()
  return (
    <div className={`${s.interruptor} ${deshabilitado ? s.apagado : ''}`}>
      <button
        type="button"
        role="switch"
        id={id}
        aria-checked={!!activo}
        disabled={deshabilitado}
        className={s.control}
        onClick={() => alCambiar(!activo)}
      >
        <span className={s.perilla} />
      </button>
      <label htmlFor={id} className={s.textos}>
        <span className={s.etiqueta}>{etiqueta}</span>
        {descripcion && <span className={s.descripcion}>{descripcion}</span>}
      </label>
    </div>
  )
}
