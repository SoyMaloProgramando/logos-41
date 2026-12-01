/* Botón tipo sticker: sombra sólida desplazada que se "presiona" al hacer clic */
import { forwardRef } from 'react'
import s from './Boton.module.css'

const Boton = forwardRef(function Boton(
  { children, variante = 'primario', grande = false, href, className = '', icono = null, ...resto },
  ref,
) {
  const clases = `${s.boton} ${s[variante] || ''} ${grande ? s.grande : ''} ${className}`
  const contenido = (
    <>
      <span className={s.texto}>{children}</span>
      {icono && (
        <span className={s.icono} aria-hidden="true">
          {icono}
        </span>
      )}
    </>
  )
  if (href) {
    return (
      <a ref={ref} href={href} className={clases} {...resto}>
        {contenido}
      </a>
    )
  }
  return (
    <button ref={ref} type="button" className={clases} {...resto}>
      {contenido}
    </button>
  )
})

export default Boton
