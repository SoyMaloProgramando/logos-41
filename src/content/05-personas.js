/*
  ESTACIÓN 05 — LAS PERSONAS DETRÁS DE LOGOS
  ——————————————————————————————————————————————————————————————
  Nombres, roles y fotografías tomados de los archivos del equipo.
  La fotografía del docente está en blanco y negro (personas/docente-01.webp).
  - foto: ruta dentro de src/assets/media (las fotos están en personas/)
  - aporte: texto opcional sobre lo que hizo cada persona (null = no se muestra)
  - grupo: 'Estudiantes' | 'Docentes' | 'Colaboradores' | 'Artistas'
  Para agregar a alguien copia un bloque { ... }; para quitarlo, bórralo.
*/

// Orden de los equipos en la página y en los créditos.
// Las descripciones son generales: ajústalas a lo que hizo cada equipo en la edición 41.
export const equipos = [
  { rol: 'Dirección de arte', descripcion: 'Define y cuida la línea visual de la edición.' },
  { rol: 'Diseño de portada e índice', descripcion: 'Diseña la portada y el índice de la revista.' },
  { rol: 'Tipográfico', descripcion: 'Trabaja las decisiones tipográficas de la edición.' },
  { rol: 'Recursos gráficos', descripcion: 'Crea los recursos gráficos que acompañan las páginas.' },
  { rol: 'Retoque', descripcion: 'Trata y ajusta las fotografías para su publicación.' },
  { rol: 'Corrección de estilo', descripcion: 'Revisa ortografía, gramática y estilo de los textos.' },
  { rol: 'Logística', descripcion: 'Coordina tiempos, materiales y entregas del proyecto.' },
  { rol: 'Redes', descripcion: 'Comunica la revista y su proceso en redes sociales.' },
]

export const personas = [
  // Docente que acompañó la edición (escribe su nombre aquí)
  { nombre: null, rol: 'Docente', grupo: 'Docentes', foto: 'personas/docente-01.webp', aporte: null },

  { nombre: 'Ángel Chaparro', rol: 'Dirección de arte', grupo: 'Estudiantes', foto: 'personas/angel-chaparro.webp', aporte: null },
  { nombre: 'Karen Córdoba', rol: 'Dirección de arte', grupo: 'Estudiantes', foto: 'personas/karen-cordoba.webp', aporte: null },
  { nombre: 'Natalia Sierra', rol: 'Diseño de portada e índice', grupo: 'Estudiantes', foto: 'personas/natalia-sierra.webp', aporte: null },
  { nombre: 'Valentina Ávila', rol: 'Diseño de portada e índice', grupo: 'Estudiantes', foto: 'personas/valentina-avila.webp', aporte: null },
  { nombre: 'Yeraldine Cely', rol: 'Tipográfico', grupo: 'Estudiantes', foto: 'personas/yeraldine-cely.webp', aporte: null },
  { nombre: 'Cristian Mendoza', rol: 'Recursos gráficos', grupo: 'Estudiantes', foto: 'personas/cristian-mendoza.webp', aporte: null },
  { nombre: 'Laura Salinas', rol: 'Recursos gráficos', grupo: 'Estudiantes', foto: 'personas/laura-salinas.webp', aporte: null },
  { nombre: 'Angely Caro', rol: 'Retoque', grupo: 'Estudiantes', foto: 'personas/angely-caro.webp', aporte: null },
  { nombre: 'Breidy Rincón', rol: 'Retoque', grupo: 'Estudiantes', foto: 'personas/breidy-rincon.webp', aporte: null },
  { nombre: 'Darcy Peñaloza', rol: 'Retoque', grupo: 'Estudiantes', foto: 'personas/darcy-penaloza.webp', aporte: null },
  { nombre: 'Dayanna González', rol: 'Retoque', grupo: 'Estudiantes', foto: 'personas/dayanna-gonzalez.webp', aporte: null },
  { nombre: 'Camila Torres', rol: 'Corrección de estilo', grupo: 'Estudiantes', foto: 'personas/camila-torres.webp', aporte: null },
  { nombre: 'Franssesca Rodríguez', rol: 'Corrección de estilo', grupo: 'Estudiantes', foto: 'personas/franssesca-rodriguez.webp', aporte: null },
  { nombre: 'Karoll Ariza', rol: 'Logística', grupo: 'Estudiantes', foto: 'personas/karoll-ariza.webp', aporte: null },
  { nombre: 'Laura Santana', rol: 'Logística', grupo: 'Estudiantes', foto: 'personas/laura-santana.webp', aporte: null },
  { nombre: 'Sofia Cuellar', rol: 'Logística', grupo: 'Estudiantes', foto: 'personas/sofia-cuellar.webp', aporte: null },
  { nombre: 'Sharon Gil', rol: 'Redes', grupo: 'Estudiantes', foto: 'personas/sharon-gil.webp', aporte: null },
  { nombre: 'Yuli Hernández', rol: 'Redes', grupo: 'Estudiantes', foto: 'personas/yuli-hernandez.webp', aporte: null },

  // Colaboradores y artistas invitados (marcadores de posición: reemplázalos o bórralos)
  { nombre: null, rol: null, grupo: 'Colaboradores', foto: null, aporte: null },
  { nombre: null, rol: null, grupo: 'Colaboradores', foto: null, aporte: null },
  { nombre: null, rol: null, grupo: 'Artistas', foto: null, aporte: null },
  { nombre: null, rol: null, grupo: 'Artistas', foto: null, aporte: null },
]

export const textosPersonas = {
  entrada:
    'Estudiantes, docentes, colaboradores y artistas construyen juntos cada edición. Este espacio está listo para presentar a quienes hicieron posible LOGOS 41.',
  titulo: 'Cada página tiene manos, ojos y nombres.',
  filtros: ['Todos', 'Estudiantes', 'Docentes', 'Colaboradores', 'Artistas'],
  nota: 'Marcadores de posición · Reemplazar con nombres, roles, aportes y fotografías reales',
  pistaTarjeta: 'Toca una tarjeta para darle la vuelta.',
  descripcionDocentes: 'Acompaña el desarrollo de la edición junto a los estudiantes.',
  descripcionPendiente: 'Descripción por confirmar.',
}

// Colaboraciones artísticas y editoriales (invitados, aliados, artistas externos).
// texto: null = se muestra el espacio reservado.
export const colaboraciones = [
  { titulo: 'Colaboraciones artísticas', texto: null },
  { titulo: 'Colaboraciones editoriales', texto: null },
]
export const espacioColaboraciones =
  '[Espacio reservado: describe aquí las colaboraciones, invitados o aliados que participaron en la edición 41.]'

// Otros créditos de la edición. Los equipos de estudiantes se agregan solos desde `personas`.
export const creditosExtra = [
  { campo: 'Docentes', valor: null },
  { campo: 'Programa', valor: 'Diseño Gráfico, Universidad de Boyacá' },
  { campo: 'Formato y papel', valor: null },
  { campo: 'Impresión', valor: null },
  { campo: 'Año', valor: null },
]
