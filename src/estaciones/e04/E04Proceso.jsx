/*
  ESTACIÓN 04 — DETRÁS DEL DISEÑO
  Como la página original: portada, línea de tiempo de seis etapas con su
  detalle y el archivo del proceso sobre papel.
*/
import { proceso } from '../../content/04-proceso.js'
import { estaciones } from '../../content/estaciones.js'
import IntroEstacion from '../../components/ui/IntroEstacion.jsx'
import LineaTiempo from './LineaTiempo.jsx'
import ArchivoProceso from './ArchivoProceso.jsx'

export default function E04Proceso() {
  return (
    <>
      <IntroEstacion estacion={estaciones[3]} titulo={['DETRÁS DEL', 'DISEÑO']} entrada={proceso.entrada} />
      <LineaTiempo etapas={proceso.etapas} />
      <ArchivoProceso titulo={proceso.archivo.titulo} texto={proceso.archivo.texto} piezas={proceso.archivo.piezas} />
    </>
  )
}
