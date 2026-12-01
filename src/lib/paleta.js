/* Misma paleta que src/styles/tokens.css, para el arte provisional (SVG) y el ojo WebGL */

export const P = {
  tinta: '#050b06', // fondo profundo
  tarjeta: '#0d170f',
  apagado: '#131e15',
  crema: '#f6f7e4',
  gris: '#aeb49f',
  acido: '#b9ff15', // lima ácido
  fucsia: '#ff00ab', // magenta
  cian: '#00e0ff', // cian eléctrico
  naranja: '#ff8000', // naranja llama
  papel: '#f5f2e3',
  // alias de la versión anterior
  violeta: '#16301f',
  lavanda: '#f6f7e4',
}

export const fluorescentes = [P.acido, P.fucsia, P.cian, P.naranja]

/** '#ff00ab' → [1, 0, 0.67] */
export function hexARgb(hex) {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.replace(/./g, (c) => c + c) : h, 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}
