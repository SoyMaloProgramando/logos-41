/* Azar con semilla: la misma semilla siempre produce el mismo dibujo */

export function hashTexto(texto) {
  let h = 2166136261
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function crearAzar(semilla) {
  let a = typeof semilla === 'number' ? semilla >>> 0 : hashTexto(String(semilla))
  const rnd = () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  return {
    n: rnd,
    rango: (min, max) => min + rnd() * (max - min),
    entero: (min, max) => Math.floor(min + rnd() * (max - min + 1)),
    elegir: (lista) => lista[Math.floor(rnd() * lista.length)],
    mezclar: (lista) => {
      const c = [...lista]
      for (let i = c.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1))
        ;[c[i], c[j]] = [c[j], c[i]]
      }
      return c
    },
  }
}
