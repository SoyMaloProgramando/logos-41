/*
  Ojo escondido: hay uno en cada estación. Al despertarlos todos
  se activa el "modo ácido" (recompensa por explorar).
*/
import { useExperiencia, TOTAL_OJOS } from '../../context/Experiencia.jsx'
import { useAvisos } from '../../context/Avisos.jsx'
import Ojo from './Ojo.jsx'
import s from './OjoOculto.module.css'

export default function OjoOculto({
  id,
  className = '',
  tamano = 44,
  iris = 'var(--fucsia)',
  contorno = 'var(--crema)',
  style,
}) {
  const { ojos, encontrarOjo } = useExperiencia()
  const avisar = useAvisos()
  const despierto = ojos.includes(id)

  const despertar = () => {
    if (despierto) return
    encontrarOjo(id)
    const n = ojos.length + 1
    avisar(
      n >= TOTAL_OJOS
        ? 'Despertaste los 6 ojos: modo ácido activado. Puedes apagarlo en el mapa.'
        : `Ojo despierto: ${n} de ${TOTAL_OJOS}. Sigue buscando en las otras estaciones.`,
      { duracion: 3600, icono: <Ojo tamano={26} seguir={false} parpadea={false} /> },
    )
  }

  return (
    <button
      type="button"
      className={`${s.oculto} ${despierto ? s.despierto : ''} ${className}`}
      onClick={despertar}
      aria-pressed={despierto}
      aria-label={despierto ? 'Ojo despierto' : 'Un ojo oculto te observa: haz clic para despertarlo'}
      data-cursor={despierto ? undefined : 'Despertar'}
      style={style}
    >
      <Ojo tamano={tamano} dormido={!despierto} iris={iris} contorno={contorno} pupila="var(--tinta)" />
    </button>
  )
}
