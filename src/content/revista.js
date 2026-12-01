/*
  DATOS GENERALES DE LA REVISTA
  ——————————————————————————————————————————————————————————————
  Todo lo que está en `null` se muestra en la página como un marcador
  editable ("por confirmar"). No se inventan nombres, fechas ni datos
  institucionales: escríbelos aquí cuando los tengas.
*/

export const revista = {
  nombre: 'LOGOS',
  edicion: 41,
  concepto: ['Acid graphics', 'Psicodelia'],
  tipo: 'Revista académica',
  programa: 'Diseño Gráfico',
  universidad: 'Universidad de Boyacá',
  pais: 'Colombia',
  semestre: 'quinto semestre',

  proposito:
    'Fortalecer la cultura del diseño gráfico regional y aportar a la construcción del diseño a nivel nacional.',

  fraseFinal: ['UNA REVISTA', 'NO SOLO SE LEE,', 'TAMBIÉN SE', 'CONSTRUYE'],

  // ——— Por confirmar ———
  anio: null, // Año de publicación de la edición 41, p. ej. 2026
  enlaceRevista: null, // URL donde se puede ver o descargar la revista
}

/** Texto corto reutilizable: "Diseño Gráfico · Universidad de Boyacá" */
export const firma = `Programa de ${revista.programa}, ${revista.universidad}, ${revista.pais}`
