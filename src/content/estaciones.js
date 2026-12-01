/*
  LAS SEIS ESTACIONES DEL RECORRIDO
  ——————————————————————————————————————————————————————————————
  - slug: lo que aparece en la dirección (#/que-es-logos)
  - titulo: nombre completo de la estación
  - corto: nombre en el menú lateral
  - seccion: palabra que acompaña la etiqueta "Estación 0X / 06 — …"
  - tema: color de acento de la estación (lima, fucsia, cian, naranja)
*/

export const estaciones = [
  {
    slug: '',
    numero: '01',
    titulo: 'Bienvenido a LOGOS',
    corto: 'Bienvenida',
    seccion: 'Edición 41',
    tema: 'lima',
    color: '#050b06',
  },
  {
    slug: 'que-es-logos',
    numero: '02',
    titulo: '¿Qué es LOGOS?',
    corto: '¿Qué es?',
    seccion: 'Contexto',
    tema: 'lima',
    color: '#050b06',
  },
  {
    slug: 'nacimiento-de-una-idea',
    numero: '03',
    titulo: 'El nacimiento de una idea',
    corto: 'La idea',
    seccion: 'Conceptualización',
    tema: 'fucsia',
    color: '#050b06',
  },
  {
    slug: 'detras-del-diseno',
    numero: '04',
    titulo: 'Detrás del diseño',
    corto: 'El proceso',
    seccion: 'Producción',
    tema: 'cian',
    color: '#050b06',
  },
  {
    slug: 'personas',
    numero: '05',
    titulo: 'Las personas detrás de LOGOS',
    corto: 'Personas',
    seccion: 'Equipo',
    tema: 'naranja',
    color: '#050b06',
  },
  {
    slug: 'resultado',
    numero: '06',
    titulo: 'El resultado: LOGOS Edición 41',
    corto: 'Resultado',
    seccion: 'Resultado',
    tema: 'lima',
    color: '#050b06',
  },
]

export const totalEstaciones = estaciones.length

/** "Estación 03 / 06 — Conceptualización" */
export const etiquetaEstacion = (e) => `Estación ${e.numero} / 0${estaciones.length} — ${e.seccion}`
