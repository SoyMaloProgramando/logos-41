/*
  ESTACIÓN 06 — EL RESULTADO: LOGOS EDICIÓN 41 (textos de la página original)
  ——————————————————————————————————————————————————————————————
  Rutas de imagen dentro de src/assets/media, p. ej. 'resultado/revista.jpg'.
  - foto: fotografía de la revista impresa (si es null se muestra la revista en 3D)
  - portada: portada real; se usa como tapa de la revista en 3D
  - paginas: páginas interiores (fotos de la revista abierta)
*/

export const resultado = {
  entrada: 'Todas las etapas del recorrido se encuentran aquí: en el papel, en el color, en cada decisión.',
  insignia: ['LOGOS', 'ED. 41'],

  foto: null,
  portada: null,

  paginasEtiqueta: 'Galería de páginas interiores',
  paginasTitulo: 'Pasa la página',
  paginas: [
    { imagen: null, texto: 'Página interior · ilustración y texto' },
    { imagen: null, texto: 'Página interior · composición op-art' },
    { imagen: null, texto: 'Página interior · ilustraciones y tipografía' },
  ],

  detallesEtiqueta: 'Detalles',
  detallesTitulo: 'Mira de cerca',
  detallesPista: 'Pasa el cursor sobre la imagen para ampliar',
  detallesPistaTactil: 'Toca y desliza el dedo sobre la imagen para ampliar',
  detalles: [
    {
      id: 'ilustraciones',
      titulo: 'Ilustraciones',
      texto: 'Criaturas, ojos y formas orgánicas dibujadas con la paleta fluorescente de la edición.',
      imagen: null,
      arte: 'gotas',
    },
    {
      id: 'tipografias',
      titulo: 'Tipografías',
      texto: 'Letras que se derriten y vibran como imagen, combinadas con tipos legibles para la lectura.',
      // Escribe aquí las tipografías reales de la edición
      tipografias: [
        { uso: 'Titulares', nombre: null },
        { uso: 'Texto', nombre: null },
      ],
      imagen: null,
    },
    {
      id: 'composiciones',
      titulo: 'Composiciones',
      texto: 'Retículas rotas, superposiciones y asimetrías que guían la mirada por la página.',
      imagen: null,
      arte: 'pagina',
    },
  ],

  reflexionEtiqueta: 'Reflexión final',
  reflexion:
    'Una revista es la suma de muchas decisiones pequeñas: una referencia que inspira, un color que se elige, una línea que se corrige. LOGOS 41 es el registro de ese proceso compartido entre estudiantes y docentes.',

  accionesEtiqueta: 'Conoce · Comparte · Explora',
  compartir: 'Compartir el recorrido',
  verRevista: 'Ver la revista',
  enlacePendiente: 'Enlace por confirmar',
  recorrer: 'Recorrer de nuevo',

  firmaFinal: 'LOGOS · Edición 41',
}
