/*
  ESTACIÓN 02 — ¿QUÉ ES LOGOS? (textos de la página original)
  ——————————————————————————————————————————————————————————————
  Espacios para fotografías de la revista (null = maqueta ilustrativa):
  escribe la ruta dentro de src/assets/media, p. ej. 'estacion-02/revista-abierta.jpg'.
*/

export const queEs = {
  entrada:
    'LOGOS es una revista académica del programa de Diseño Gráfico de la Universidad de Boyacá, Colombia. Cada edición es un laboratorio editorial donde la teoría se convierte en páginas.',

  // Espacio 1: la revista abierta, junto a la cita
  imagenRevista: null,

  cita: 'Una revista que se piensa, se diseña y se imprime desde las aulas.',

  cinta: ['Estudiantes', 'Docentes', 'Diseño Gráfico', 'Universidad de Boyacá', 'Cultura regional', 'Diseño nacional'],

  indiceTitulo: 'Índice · tres claves',
  claves: [
    {
      letra: 'A',
      etiqueta: 'Quiénes',
      titulo: 'Estudiantes y docentes',
      texto:
        'La desarrollan estudiantes de quinto semestre junto a sus docentes, que acompañan cada decisión editorial y gráfica.',
    },
    {
      letra: 'B',
      etiqueta: 'Dónde',
      titulo: 'Desde las aulas',
      texto: 'Es un proyecto realizado desde las aulas del programa de Diseño Gráfico de la Universidad de Boyacá.',
    },
    {
      letra: 'C',
      etiqueta: 'Para qué',
      titulo: 'Cultura del diseño',
      texto:
        'Su propósito es fortalecer la cultura del diseño gráfico regional y aportar a la construcción del diseño a nivel nacional.',
    },
  ],

  // Espacio 2: una página interior de la revista, con la nota en papel
  imagenInterior: null,
  nota: {
    etiqueta: 'Edición 41',
    texto: 'Cada edición es un laboratorio: la teoría del aula se convierte en páginas reales.',
  },
}
