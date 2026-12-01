/*
  ESTACIÓN 04 — DETRÁS DEL DISEÑO (textos de la página original)
  ——————————————————————————————————————————————————————————————
  imagen: ruta dentro de src/assets/media, p. ej. 'estacion-04/investigacion.jpg'.
  Mientras una etapa no tenga imagen, se muestra el pliego ilustrativo de esa etapa.
  En el archivo, `arte` es el dibujo provisional de cada pieza.
*/

export const proceso = {
  entrada: 'De una idea a una revista impresa. Recorre la línea de tiempo para explorar cada etapa.',

  etapas: [
    {
      titulo: 'Investigación y recopilación',
      texto: 'Se reúnen textos, fuentes y material visual. Cada artículo empieza con preguntas y lecturas.',
      imagen: null,
    },
    {
      titulo: 'Selección y organización de contenidos',
      texto: 'Se decide qué entra, en qué orden y con qué ritmo. Se arma la escaleta de la revista.',
      imagen: null,
    },
    {
      titulo: 'Diseño y diagramación editorial',
      texto: 'Retículas, márgenes y jerarquías: el contenido encuentra su lugar en cada página.',
      imagen: null,
    },
    {
      titulo: 'Elementos gráficos e ilustraciones',
      texto: 'Se producen ilustraciones, texturas y recursos gráficos alineados con el universo acid.',
      imagen: null,
    },
    {
      titulo: 'Correcciones y ajustes',
      texto: 'Pruebas impresas, revisión de color, ortografía y detalles. Se corrige una y otra vez.',
      imagen: null,
    },
    {
      titulo: 'Preparación del producto final',
      texto: 'Artes finales, revisión de preprensa y entrega para impresión. La revista toma forma física.',
      imagen: null,
    },
  ],

  archivo: {
    titulo: 'Archivo del proceso',
    texto: 'Bocetos, pruebas, fotografías y composiciones. Espacio listo para el material real del taller.',
    piezas: [
      { nombre: 'Bocetos', imagen: null, arte: 'gotas' },
      { nombre: 'Diagramación', imagen: null, arte: 'pagina' },
      { nombre: 'Pruebas gráficas', imagen: null, arte: 'anillos' },
      { nombre: 'Ilustraciones', imagen: null, arte: 'ojo' },
      { nombre: 'Exploraciones', imagen: null, arte: 'espiral' },
      { nombre: 'Arte final', imagen: null, arte: 'pagina' },
    ],
  },
}
