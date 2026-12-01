/*
  Posición global del puntero, compartida por todos los elementos que reaccionan
  al cursor (ojos, letras que se derriten, shader). No provoca renders de React:
  cada componente se suscribe y actualiza su propio DOM.
*/

const estado = {
  x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
  y: typeof window !== 'undefined' ? window.innerHeight / 3 : 0,
  vx: 0,
  vy: 0,
  tipo: 'mouse',
  activo: false,
  ultimo: 0,
}

const suscriptores = new Set()
let iniciado = false

function emitir() {
  suscriptores.forEach((fn) => fn(estado))
}

function iniciar() {
  if (iniciado || typeof window === 'undefined') return
  iniciado = true
  window.addEventListener(
    'pointermove',
    (e) => {
      estado.vx = e.clientX - estado.x
      estado.vy = e.clientY - estado.y
      estado.x = e.clientX
      estado.y = e.clientY
      estado.tipo = e.pointerType || 'mouse'
      estado.activo = true
      estado.ultimo = performance.now()
      emitir()
    },
    { passive: true },
  )
  window.addEventListener(
    'pointerdown',
    (e) => {
      estado.x = e.clientX
      estado.y = e.clientY
      estado.tipo = e.pointerType || 'mouse'
      estado.activo = true
      estado.ultimo = performance.now()
      emitir()
    },
    { passive: true },
  )
  document.documentElement.addEventListener('pointerleave', () => {
    estado.activo = false
    emitir()
  })
}

export const puntero = {
  get: () => estado,
  suscribir(fn) {
    iniciar()
    suscriptores.add(fn)
    return () => suscriptores.delete(fn)
  },
}

export const esTactil = () =>
  typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches
