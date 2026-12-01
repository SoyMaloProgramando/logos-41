/*
  Progreso del recorrido: cuánto ha visto el visitante de cada estación (0 a 1).
  Vive fuera de React para que el scroll no vuelva a dibujar toda la página;
  solo la barra de progreso y el pasaporte se suscriben.
*/
import { useSyncExternalStore } from 'react'
import { leer, guardar } from './almacen.js'
import { totalEstaciones } from '../content/estaciones.js'

const CLAVE = 'logos41-progreso-v1'

function cargar() {
  const g = leer(CLAVE, null)
  return Array.from({ length: totalEstaciones }, (_, i) => {
    const v = Number(Array.isArray(g) ? g[i] : 0)
    return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0
  })
}

let valores = cargar()
const suscriptores = new Set()
let temporizador = null

function avisar() {
  suscriptores.forEach((fn) => fn())
  clearTimeout(temporizador)
  temporizador = setTimeout(() => guardar(CLAVE, valores), 400)
}

export const progreso = {
  get: () => valores,
  suscribir(fn) {
    suscriptores.add(fn)
    return () => suscriptores.delete(fn)
  },
  registrar(i, v) {
    const nuevo = Math.min(1, Math.max(0, v))
    const actual = valores[i] ?? 0
    if (nuevo <= actual + 0.004 && !(nuevo === 1 && actual < 1)) return
    valores = valores.map((x, j) => (j === i ? nuevo : x))
    avisar()
  },
  reiniciar() {
    valores = Array(totalEstaciones).fill(0)
    avisar()
  },
}

export function useProgreso() {
  return useSyncExternalStore(progreso.suscribir, progreso.get, progreso.get)
}

export function porcentajeTotal(lista) {
  return Math.round((lista.reduce((a, b) => a + b, 0) / lista.length) * 100)
}
