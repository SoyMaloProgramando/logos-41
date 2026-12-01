/*
  ESTACIÓN 03 — EL NACIMIENTO DE UNA IDEA (textos de la página original)
  ——————————————————————————————————————————————————————————————
  `imagen`: ruta de la imagen real dentro de src/assets/media,
            p. ej. 'estacion-03/referente-cromo.jpg'.
  `arte`:   dibujo provisional mientras `imagen` sea null
            (anillos, espiral, ondas, gotas, ojo, sol, trama, cromo, tipo).
*/

export const idea = {
  entrada:
    'ACID GRAPHICS y la psicodelia no llegaron por azar: fueron el resultado de mirar, investigar, probar y descartar hasta encontrar un universo gráfico propio.',

  proceso: {
    etiqueta: 'Proceso de conceptualización',
    titulo: 'Antes de la primera página, hubo una visión.',
    pasos: [
      {
        titulo: 'Exploración de referentes visuales',
        texto: 'Carteles, portadas, flyers y piezas digitales que abrieron el camino estético.',
      },
      {
        titulo: 'Investigación estética y conceptual',
        texto: 'Entender de dónde vienen la psicodelia y el acid graphics, y qué significan hoy.',
      },
      {
        titulo: 'Construcción del universo gráfico',
        texto: 'Definir las reglas: qué formas, qué ritmos y qué atmósfera tendría la edición.',
      },
      {
        titulo: 'Selección de paleta cromática',
        texto: 'Colores fluorescentes y contrastantes que vibran sobre fondos profundos.',
      },
      {
        titulo: 'Experimentación con formas, texturas y tipografías',
        texto: 'Distorsionar, derretir y superponer hasta que la página cobra vida.',
      },
    ],
  },

  galeria: {
    etiqueta: 'Galería de referentes',
    titulo: ['Toca cada imagen.', 'Descubre su historia.'],
    nota: 'Imagen ilustrativa · Reemplazar por material real',
    referentes: [
      {
        categoria: 'Material',
        titulo: 'Cromo líquido',
        texto:
          'Superficies reflejantes y formas que se derriten: un rasgo central del acid graphics, heredero de la estética digital de finales de los 90 y los 2000.',
        imagen: null,
        arte: 'cromo',
      },
      {
        categoria: 'Op-art',
        titulo: 'Espirales hipnóticas',
        texto:
          'El op-art y los carteles psicodélicos de los años 60 usaban patrones repetidos para generar movimiento y vibración óptica.',
        imagen: null,
        arte: 'espiral',
      },
      {
        categoria: 'Ilustración',
        titulo: 'Formas orgánicas y ojos',
        texto: 'Hongos, ondas y ojos flotantes: símbolos recurrentes de la psicodelia que invitan a mirar distinto.',
        imagen: null,
        arte: 'ojo',
      },
      {
        categoria: 'Tipografía',
        titulo: 'Tipografía distorsionada',
        texto: 'Letras estiradas, derretidas o deformadas que se leen primero como imagen y después como palabra.',
        imagen: null,
        arte: 'tipo',
      },
      {
        categoria: 'Concepto',
        titulo: 'El ojo como símbolo',
        texto: 'Mirar es el primer acto del diseño. El ojo atraviesa la edición como metáfora de percepción alterada.',
        imagen: 'ojo-neon.webp',
        arte: 'ojo',
      },
    ],
  },

  paleta: {
    etiqueta: 'Selección de paleta cromática',
    titulo: 'Colores que',
    destacado: 'vibran',
    nota: 'Paleta ilustrativa · Reemplazar por los valores oficiales de la edición',
    colores: [
      { nombre: 'Lima ácido', uso: 'Energía · Titulares', hex: '#B9FF15' },
      { nombre: 'Magenta', uso: 'Contraste · Acentos', hex: '#FF00AB' },
      { nombre: 'Cian eléctrico', uso: 'Profundidad · Fondos', hex: '#00E0FF' },
      { nombre: 'Naranja llama', uso: 'Calidez · Detalles', hex: '#FF8000' },
      { nombre: 'Negro profundo', uso: 'Base · Silencio', hex: '#050B06' },
    ],
  },

  // Laboratorio interactivo: experimentación con formas, texturas y tipografías
  laboratorio: {
    etiqueta: 'Experimentación',
    titulo: 'Distorsionar, derretir y superponer',
    palabra: 'LOGOS',
  },
}
