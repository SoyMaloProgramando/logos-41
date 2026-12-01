/*
  ARTE GENERATIVO PROVISIONAL (FPO — "for position only")
  ——————————————————————————————————————————————————————————————
  Mientras no existan las imágenes reales, cada espacio muestra un dibujo
  psicodélico generado con código. La misma semilla produce siempre el
  mismo dibujo. Estos dibujos no son material de la revista: se reemplazan
  escribiendo la ruta de la imagen real en los archivos de src/content.
*/

import { crearAzar, hashTexto } from './azar.js'
import { P } from './paleta.js'

const ESQUEMAS = [
  [P.tinta, P.acido, P.fucsia, P.cian],
  [P.violeta, P.acido, P.naranja, P.lavanda],
  [P.fucsia, P.tinta, P.acido, P.cian],
  [P.cian, P.tinta, P.fucsia, P.acido],
  [P.naranja, P.tinta, P.cian, P.lavanda],
  [P.acido, P.violeta, P.fucsia, P.tinta],
  [P.tinta, P.naranja, P.cian, P.acido],
  [P.lavanda, P.violeta, P.fucsia, P.acido],
]

const r0 = (n) => Math.round(n)
const r1 = (n) => Math.round(n * 10) / 10
const TAU = Math.PI * 2

// ———————————————————————————————— utilidades de forma

function curvaCerrada(pts) {
  const n = pts.length
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n]
    const p1 = pts[i]
    const p2 = pts[(i + 1) % n]
    const p3 = pts[(i + 2) % n]
    d += `C${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(
      p2[1] - (p3[1] - p1[1]) / 6,
    )} ${r1(p2[0])} ${r1(p2[1])}`
  }
  return d + 'Z'
}

function puntosGota(az, cx, cy, rad, k = 8, irregular = 0.3) {
  const giro = az.rango(0, TAU)
  const pts = []
  for (let i = 0; i < k; i++) {
    const a = giro + (i / k) * TAU
    const rr = rad * az.rango(1 - irregular, 1 + irregular)
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr])
  }
  return pts
}

function escalar(pts, cx, cy, s) {
  return pts.map(([x, y]) => [cx + (x - cx) * s, cy + (y - cy) * s])
}

function lineasTexto(az, x, y, ancho, alto, color, inter = 13, grosor = 5) {
  let s = ''
  const n = Math.floor(alto / inter)
  for (let i = 0; i < n; i++) {
    const ultima = i === n - 1 || az.n() < 0.08
    const w = ultima ? ancho * az.rango(0.3, 0.7) : ancho * az.rango(0.88, 1)
    s += `<rect x="${r0(x)}" y="${r0(y + i * inter)}" width="${r0(w)}" height="${grosor}" rx="1" fill="${color}"/>`
  }
  return s
}

// ———————————————————————————————— variantes

function anillos(az, w, h) {
  const [bg, c1, c2, c3] = az.elegir(ESQUEMAS)
  const cx = r0(w * az.rango(0.25, 0.75))
  const cy = r0(h * az.rango(0.25, 0.75))
  const max = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy))
  const paso = az.rango(16, 28)
  let b = `<rect width="${w}" height="${h}" fill="${bg}"/>`
  const n = Math.ceil(max / paso)
  for (let i = n; i > 0; i--) b += `<circle cx="${cx}" cy="${cy}" r="${r0(i * paso)}" fill="${i % 2 ? c1 : bg}"/>`
  const cx2 = r0(cx + az.rango(-0.2, 0.2) * w)
  const cy2 = r0(cy + az.rango(-0.2, 0.2) * h)
  const paso2 = paso * az.rango(0.82, 0.95)
  const n2 = Math.ceil(Math.hypot(w, h) / paso2)
  b += `<g fill="none" stroke="${c2}" stroke-width="${r1(paso2 * 0.3)}">`
  for (let i = 1; i <= n2; i++) b += `<circle cx="${cx2}" cy="${cy2}" r="${r0(i * paso2)}"/>`
  b += `</g><circle cx="${cx}" cy="${cy}" r="${r0(paso * 2.3)}" fill="${c3}"/><circle cx="${cx}" cy="${cy}" r="${r0(
    paso * 0.9,
  )}" fill="${P.tinta}"/>`
  return { body: b }
}

function espiral(az, w, h) {
  const [bg, c1, c2] = az.elegir(ESQUEMAS)
  const cx = w * az.rango(0.38, 0.62)
  const cy = h * az.rango(0.38, 0.62)
  const d = az.rango(20, 32)
  const n = Math.ceil(Math.hypot(w, h) / d) + 2
  let path = `M${r1(cx + d)} ${r1(cy)}`
  for (let k = 1; k <= n; k++) {
    const r = k * d
    const centro = k % 2 ? cx : cx + d
    const x = k % 2 ? centro - r : centro + r
    path += `A${r1(r)} ${r1(r)} 0 0 0 ${r1(x)} ${r1(cy)}`
  }
  const sw = r1(d * 0.9)
  const oc = `${r1(cx + d / 2)} ${r1(cy)}`
  const body = `<rect width="${w}" height="${h}" fill="${bg}"/><g transform="rotate(${r0(
    az.rango(0, 360),
  )} ${oc})" fill="none"><path d="${path}" stroke="${c1}" stroke-width="${sw}"/><path d="${path}" stroke="${c2}" stroke-width="${sw}" transform="rotate(180 ${oc})"/></g>`
  return { body }
}

function ondas(az, w, h) {
  const [bg, c1, c2] = az.elegir(ESQUEMAS)
  const n = az.entero(11, 17)
  const frec = (az.rango(1.1, 2.4) * TAU) / w
  const amp = az.rango(0.05, 0.1) * h
  const giro = az.rango(0.25, 0.55)
  const muestras = 44
  const colores = [c1, bg, c2, bg]
  const lineas = []
  for (let i = 0; i <= n; i++) {
    const y0 = -h * 0.1 + (i / n) * h * 1.2
    const a = amp * (0.55 + 0.75 * Math.abs(Math.sin(i * 0.42 + 0.7)))
    const pts = []
    for (let s = 0; s <= muestras; s++) {
      const x = (s / muestras) * w
      const bulto = 0.6 + 0.4 * Math.sin((x / w) * Math.PI)
      pts.push([x, y0 + a * bulto * Math.sin(x * frec + i * giro)])
    }
    lineas.push(pts)
  }
  let b = `<rect width="${w}" height="${h}" fill="${bg}"/>`
  for (let i = 0; i < n; i++) {
    const arriba = lineas[i].map((p) => `${r0(p[0])} ${r1(p[1])}`).join('L')
    const abajo = [...lineas[i + 1]]
      .reverse()
      .map((p) => `${r0(p[0])} ${r1(p[1])}`)
      .join('L')
    b += `<path d="M${arriba}L${abajo}Z" fill="${colores[i % 4]}"/>`
  }
  return { body: b }
}

function gotas(az, w, h) {
  const [bg, c1, c2, c3] = az.elegir(ESQUEMAS)
  let b = `<rect width="${w}" height="${h}" fill="${bg}"/>`
  const fondo = Math.min(w, h)
  for (let k = 0; k < 6; k++) {
    b += `<circle cx="${r0(az.rango(0, w))}" cy="${r0(az.rango(0, h))}" r="${r0(
      az.rango(0.2, 0.5) * fondo,
    )}" fill="none" stroke="${c3}" stroke-width="3" opacity=".55"/>`
  }
  const n = az.entero(4, 6)
  const colores = [c1, c2, c3, P.lavanda, c1, c2]
  for (let i = 0; i < n; i++) {
    const cx = az.rango(0.12, 0.88) * w
    const cy = az.rango(0.12, 0.88) * h
    const rad = az.rango(0.16, 0.32) * fondo
    const pts = puntosGota(az, cx, cy, rad)
    b += `<path d="${curvaCerrada(pts)}" fill="${colores[i]}" stroke="${P.tinta}" stroke-width="7"/>`
    b += `<path d="${curvaCerrada(escalar(pts, cx, cy, 0.64))}" fill="none" stroke="${P.tinta}" stroke-width="4" opacity=".45"/>`
    b += `<path d="${curvaCerrada(escalar(pts, cx, cy, 0.32))}" fill="none" stroke="${P.tinta}" stroke-width="3" opacity=".35"/>`
    b += `<path d="M${r1(cx - rad * 0.5)} ${r1(cy - rad * 0.12)}Q${r1(cx - rad * 0.38)} ${r1(cy - rad * 0.58)} ${r1(
      cx + rad * 0.08,
    )} ${r1(cy - rad * 0.6)}" fill="none" stroke="#fff" stroke-width="${r1(
      rad * 0.08,
    )}" stroke-linecap="round" opacity=".85"/>`
  }
  for (let i = 0; i < 12; i++) {
    b += `<circle cx="${r0(az.rango(0, w))}" cy="${r0(az.rango(0, h))}" r="${r0(az.rango(4, 16))}" fill="${
      az.n() < 0.5 ? P.lavanda : 'none'
    }" stroke="${P.tinta}" stroke-width="3"/>`
  }
  return { body: b }
}

function ojo(az, w, h, id) {
  const [bg, c1, c2, c3] = az.elegir(ESQUEMAS)
  const cx = w / 2 + az.rango(-0.06, 0.06) * w
  const cy = h / 2 + az.rango(-0.05, 0.05) * h
  const ew = Math.min(w * 0.42, h * 0.62) * az.rango(0.9, 1.05)
  const eh = ew * 0.56
  const R = Math.hypot(w, h)
  let b = `<rect width="${w}" height="${h}" fill="${bg}"/>`
  const nr = az.entero(12, 18) * 2
  let rayos = ''
  for (let i = 0; i < nr; i += 2) {
    const a0 = (i / nr) * TAU
    const a1 = ((i + 1) / nr) * TAU
    rayos += `M${r0(cx)} ${r0(cy)}L${r0(cx + Math.cos(a0) * R)} ${r0(cy + Math.sin(a0) * R)}L${r0(
      cx + Math.cos(a1) * R,
    )} ${r0(cy + Math.sin(a1) * R)}Z`
  }
  b += `<path d="${rayos}" fill="${c1}"/>`
  for (let k = 4; k >= 1; k--) {
    b += `<ellipse cx="${r0(cx)}" cy="${r0(cy)}" rx="${r0(ew * (1 + k * 0.13))}" ry="${r0(eh * (1 + k * 0.32))}" fill="${
      k % 2 ? c2 : bg
    }"/>`
  }
  const almendra = `M${r0(cx - ew)} ${r0(cy)}Q${r0(cx)} ${r0(cy - eh * 2)} ${r0(cx + ew)} ${r0(cy)}Q${r0(cx)} ${r0(
    cy + eh * 2,
  )} ${r0(cx - ew)} ${r0(cy)}Z`
  const ir = eh * 0.98
  const ix = cx + az.rango(-0.28, 0.28) * ew
  const iy = cy + az.rango(-0.1, 0.1) * eh
  const anillosIris = [c3, c1, c2, c3, c1, c2]
  let iris = ''
  for (let k = 6; k >= 1; k--) iris += `<circle cx="${r0(ix)}" cy="${r0(iy)}" r="${r0((ir * k) / 6)}" fill="${anillosIris[k - 1]}"/>`
  iris += `<circle cx="${r0(ix)}" cy="${r0(iy)}" r="${r0(ir * 0.34)}" fill="${P.tinta}"/>`
  iris += `<circle cx="${r0(ix - ir * 0.22)}" cy="${r0(iy - ir * 0.24)}" r="${r0(ir * 0.12)}" fill="#fff"/>`
  const defs = `<clipPath id="${id}a"><path d="${almendra}"/></clipPath>`
  b += `<path d="${almendra}" fill="${P.lavanda}"/><g clip-path="url(#${id}a)">${iris}</g><path d="${almendra}" fill="none" stroke="${P.tinta}" stroke-width="${r0(
    ew * 0.045,
  )}" stroke-linejoin="round"/>`
  return { defs, body: b }
}

function sol(az, w, h) {
  const [bg, c1, c2, c3] = az.elegir(ESQUEMAS)
  const cx = w * az.rango(0.3, 0.7)
  const cy = h * az.rango(0.4, 0.75)
  const R = Math.hypot(w, h)
  const n = az.entero(14, 22) * 2
  const giro = az.rango(0, Math.PI)
  let d = ''
  for (let i = 0; i < n; i += 2) {
    const a0 = giro + (i / n) * TAU
    const a1 = giro + ((i + 1) / n) * TAU
    d += `M${r0(cx)} ${r0(cy)}L${r0(cx + Math.cos(a0) * R)} ${r0(cy + Math.sin(a0) * R)}L${r0(cx + Math.cos(a1) * R)} ${r0(
      cy + Math.sin(a1) * R,
    )}Z`
  }
  const rs = Math.min(w, h) * az.rango(0.18, 0.26)
  const body = `<rect width="${w}" height="${h}" fill="${bg}"/><path d="${d}" fill="${c1}"/><circle cx="${r0(cx)}" cy="${r0(
    cy,
  )}" r="${r0(rs * 1.4)}" fill="${bg}"/><circle cx="${r0(cx)}" cy="${r0(cy)}" r="${r0(rs)}" fill="${c2}"/><circle cx="${r0(
    cx,
  )}" cy="${r0(cy)}" r="${r0(rs * 0.68)}" fill="${c3}"/><circle cx="${r0(cx)}" cy="${r0(cy)}" r="${r0(
    rs * 0.38,
  )}" fill="${c2}"/>`
  return { body }
}

function trama(az, w, h) {
  const [bg, c1, c2] = az.elegir(ESQUEMAS)
  const cols = az.entero(24, 28)
  const paso = w / cols
  const fx = az.rango(0.2, 0.8) * w
  const fy = az.rango(0.2, 0.8) * h
  const frec = az.rango(1.6, 3.2)
  const diag = Math.hypot(w, h)
  let puntos = ''
  let fila = 0
  for (let y = paso / 2; y < h + paso / 2; y += paso, fila++) {
    for (let x = paso / 2 + (fila % 2 ? paso / 2 : 0); x < w + paso / 2; x += paso) {
      const d = Math.hypot(x - fx, y - fy) / diag
      const v = 0.5 + 0.5 * Math.cos(d * frec * TAU)
      const rr = paso * 0.52 * (0.1 + 0.9 * v)
      puntos += `<circle cx="${r0(x)}" cy="${r0(y)}" r="${r1(rr)}"/>`
    }
  }
  const body = `<rect width="${w}" height="${h}" fill="${bg}"/><circle cx="${r0(w * az.rango(0.2, 0.8))}" cy="${r0(
    h * az.rango(0.2, 0.8),
  )}" r="${r0(Math.min(w, h) * az.rango(0.25, 0.4))}" fill="${c2}"/><g fill="${c1}">${puntos}</g>`
  return { body }
}

function cromo(az, w, h, id) {
  const fondo = az.elegir([P.tinta, P.violeta, P.fucsia])
  const toque = az.elegir([P.acido, P.cian, P.fucsia, P.naranja])
  const defs = `<linearGradient id="${id}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".16" stop-color="${P.lavanda}"/><stop offset=".34" stop-color="#8fa186"/><stop offset=".48" stop-color="${P.tinta}"/><stop offset=".58" stop-color="${toque}"/><stop offset=".72" stop-color="${P.lavanda}"/><stop offset=".88" stop-color="#4f6248"/><stop offset="1" stop-color="#fff"/></linearGradient>`
  let b = `<rect width="${w}" height="${h}" fill="${fondo}"/>`
  for (let i = 0; i < 9; i++) {
    b += `<line x1="0" y1="${r0((i / 8) * h)}" x2="${w}" y2="${r0((i / 8) * h)}" stroke="${toque}" stroke-width="1.5" opacity=".35"/>`
  }
  const n = az.entero(3, 5)
  const fondoMin = Math.min(w, h)
  for (let i = 0; i < n; i++) {
    const cx = az.rango(0.15, 0.85) * w
    const cy = az.rango(0.15, 0.8) * h
    const rad = az.rango(0.14, 0.3) * fondoMin
    const pts = puntosGota(az, cx, cy, rad, 9, 0.38)
    b += `<g transform="rotate(${r0(az.rango(-40, 40))} ${r0(cx)} ${r0(cy)})"><path d="${curvaCerrada(
      pts,
    )}" fill="url(#${id}m)"/></g>`
    const gx = cx + az.rango(-0.3, 0.3) * rad
    const largo = az.rango(0.5, 1.2) * rad
    b += `<rect x="${r0(gx - rad * 0.07)}" y="${r0(cy + rad * 0.5)}" width="${r0(rad * 0.14)}" height="${r0(
      largo,
    )}" rx="${r0(rad * 0.07)}" fill="url(#${id}m)"/>`
    b += `<path d="M${r1(cx - rad * 0.55)} ${r1(cy - rad * 0.05)}Q${r1(cx - rad * 0.4)} ${r1(cy - rad * 0.6)} ${r1(
      cx + rad * 0.1,
    )} ${r1(cy - rad * 0.62)}" fill="none" stroke="#fff" stroke-width="${r1(rad * 0.06)}" stroke-linecap="round"/>`
  }
  return { defs, body: b }
}

const PIEZAS = { anillos, espiral, ondas, gotas, ojo, sol }

function pieza(az, x, y, w, h, id, nombre) {
  const gen = PIEZAS[nombre || az.elegir(Object.keys(PIEZAS))]
  const { defs = '', body } = gen(az, 800, 600, id)
  return `<svg x="${r0(x)}" y="${r0(y)}" width="${r0(w)}" height="${r0(h)}" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">${
    defs ? `<defs>${defs}</defs>` : ''
  }${body}</svg>`
}

function unaPagina(az, x, y, w, h, id) {
  const papel = az.n() < 0.78 ? az.elegir([P.lavanda, '#ffffff']) : az.elegir([P.acido, P.cian, P.fucsia])
  const tintaTexto = '#1d2a20'
  const m = w * 0.09
  const acento = az.elegir([P.fucsia, P.violeta, P.naranja, P.tinta])
  const iw = w - m * 2
  let b = `<rect x="${r0(x)}" y="${r0(y)}" width="${r0(w)}" height="${r0(h)}" fill="${papel}"/>`
  const tipo = az.entero(0, 4)
  if (tipo === 0) {
    b += pieza(az, x, y, w, h, `${id}p0`)
    b += `<rect x="${r0(x + m)}" y="${r0(y + h * 0.7)}" width="${r0(iw * 0.78)}" height="${r0(h * 0.2)}" fill="${P.tinta}"/>`
    for (let i = 0; i < 3; i++) {
      b += `<rect x="${r0(x + m * 1.4)}" y="${r0(y + h * 0.74 + i * h * 0.045)}" width="${r0(
        iw * az.rango(0.4, 0.66),
      )}" height="${r0(h * 0.026)}" fill="${P.acido}"/>`
    }
  } else if (tipo === 1) {
    for (let i = 0; i < 3; i++) {
      b += `<rect x="${r0(x + m)}" y="${r0(y + m + i * h * 0.06)}" width="${r0(iw * az.rango(0.55, 0.95))}" height="${r0(
        h * 0.042,
      )}" fill="${acento}"/>`
    }
    b += pieza(az, x + m, y + h * 0.27, iw, h * 0.34, `${id}p1`)
    b += lineasTexto(az, x + m, y + h * 0.66, iw * 0.47, h * 0.25, tintaTexto)
    b += lineasTexto(az, x + m + iw * 0.53, y + h * 0.66, iw * 0.47, h * 0.25, tintaTexto)
  } else if (tipo === 2) {
    b += pieza(az, x, y, w, h * 0.52, `${id}p2`)
    b += `<rect x="${r0(x + m)}" y="${r0(y + h * 0.56)}" width="${r0(iw * 0.7)}" height="${r0(h * 0.035)}" fill="${acento}"/>`
    const col = (iw - m * 0.6) / 3
    for (let c = 0; c < 3; c++) b += lineasTexto(az, x + m + c * (col + m * 0.3), y + h * 0.63, col, h * 0.3, tintaTexto)
  } else if (tipo === 3) {
    b += `<rect x="${r0(x + m)}" y="${r0(y + m)}" width="${r0(iw * 0.14)}" height="${r0(h * 0.08)}" fill="${acento}"/>`
    for (let i = 0; i < 4; i++) {
      b += `<rect x="${r0(x + m)}" y="${r0(y + h * 0.2 + i * h * 0.075)}" width="${r0(
        iw * az.rango(0.6, 1),
      )}" height="${r0(h * 0.05)}" fill="${P.tinta}"/>`
    }
    b += `<circle cx="${r0(x + w - m * 1.8)}" cy="${r0(y + h * 0.58)}" r="${r0(w * 0.12)}" fill="${acento}"/>`
    b += lineasTexto(az, x + m, y + h * 0.56, iw * 0.62, h * 0.34, tintaTexto)
  } else {
    const gw = (iw - m * 0.3) / 2
    const gh = h * 0.3
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        b += pieza(az, x + m + c * (gw + m * 0.3), y + m + r * (gh + m * 0.3), gw, gh, `${id}g${r}${c}`)
      }
    }
    b += lineasTexto(az, x + m, y + m + gh * 2 + m * 0.9, iw, h * 0.22, tintaTexto)
  }
  b += `<circle cx="${r0(x + w - m)}" cy="${r0(y + h - m * 0.55)}" r="${r0(w * 0.018)}" fill="${tintaTexto}"/>`
  return b
}

function pagina(az, w, h, id) {
  if (w > h * 1.1) {
    const pw = w / 2
    let b = `<rect width="${w}" height="${h}" fill="${P.lavanda}"/>`
    b += unaPagina(az, 0, 0, pw, h, `${id}i`)
    b += unaPagina(az, pw, 0, pw, h, `${id}d`)
    b += `<rect x="${r0(pw - 10)}" y="0" width="20" height="${h}" fill="${P.tinta}" opacity=".12"/>`
    return { body: b }
  }
  return { body: unaPagina(az, 0, 0, w, h, id) }
}

function retrato(az, w, h) {
  const [bg, c1, c2, c3] = az.elegir(ESQUEMAS)
  const cx = w / 2
  const cy = h * 0.42
  let b = `<rect width="${w}" height="${h}" fill="${bg}"/>`
  const R = Math.hypot(w, h) * 0.75
  const paso = az.rango(26, 40)
  for (let r = R; r > 0; r -= paso) b += `<circle cx="${r0(cx)}" cy="${r0(cy)}" r="${r0(r)}" fill="${Math.round(r / paso) % 2 ? c1 : bg}"/>`
  const cabezaRx = w * az.rango(0.17, 0.21)
  const cabezaRy = h * az.rango(0.17, 0.2)
  const pelo = az.entero(0, 3)
  const tonoPelo = az.elegir([P.tinta, P.violeta, P.naranja, P.fucsia])
  if (pelo === 3) b += `<circle cx="${r0(cx)}" cy="${r0(cy - cabezaRy * 0.25)}" r="${r0(cabezaRx * 1.55)}" fill="${tonoPelo}" stroke="${P.tinta}" stroke-width="8"/>`
  b += `<ellipse cx="${r0(cx)}" cy="${r0(h * 1.03)}" rx="${r0(w * 0.4)}" ry="${r0(h * 0.3)}" fill="${c2}" stroke="${P.tinta}" stroke-width="8"/>`
  b += `<rect x="${r0(cx - cabezaRx * 0.32)}" y="${r0(cy + cabezaRy * 0.7)}" width="${r0(cabezaRx * 0.64)}" height="${r0(
    h * 0.12,
  )}" fill="${c3}" stroke="${P.tinta}" stroke-width="8"/>`
  b += `<ellipse cx="${r0(cx)}" cy="${r0(cy)}" rx="${r0(cabezaRx)}" ry="${r0(cabezaRy)}" fill="${c3}" stroke="${P.tinta}" stroke-width="8"/>`
  if (pelo === 1) {
    b += `<path d="M${r0(cx - cabezaRx * 1.08)} ${r0(cy + cabezaRy * 0.25)}C${r0(cx - cabezaRx * 1.2)} ${r0(
      cy - cabezaRy * 1.5,
    )} ${r0(cx + cabezaRx * 1.2)} ${r0(cy - cabezaRy * 1.5)} ${r0(cx + cabezaRx * 1.08)} ${r0(cy + cabezaRy * 0.25)}C${r0(
      cx + cabezaRx * 0.6,
    )} ${r0(cy - cabezaRy * 0.55)} ${r0(cx - cabezaRx * 0.6)} ${r0(cy - cabezaRy * 0.55)} ${r0(cx - cabezaRx * 1.08)} ${r0(
      cy + cabezaRy * 0.25,
    )}Z" fill="${tonoPelo}" stroke="${P.tinta}" stroke-width="8" stroke-linejoin="round"/>`
  } else if (pelo === 2) {
    let d = ''
    const puntas = 7
    for (let i = 0; i < puntas; i++) {
      const a0 = Math.PI + (i / puntas) * Math.PI
      const a1 = Math.PI + ((i + 0.5) / puntas) * Math.PI
      const a2 = Math.PI + ((i + 1) / puntas) * Math.PI
      d += `M${r0(cx + Math.cos(a0) * cabezaRx * 0.95)} ${r0(cy + Math.sin(a0) * cabezaRy * 0.95)}L${r0(
        cx + Math.cos(a1) * cabezaRx * 1.45,
      )} ${r0(cy + Math.sin(a1) * cabezaRy * 1.45)}L${r0(cx + Math.cos(a2) * cabezaRx * 0.95)} ${r0(
        cy + Math.sin(a2) * cabezaRy * 0.95,
      )}Z`
    }
    b += `<path d="${d}" fill="${tonoPelo}" stroke="${P.tinta}" stroke-width="6" stroke-linejoin="round"/>`
  }
  const mira = az.rango(-1, 1)
  const ojoW = cabezaRx * 0.3
  for (const lado of [-1, 1]) {
    const ex = cx + lado * cabezaRx * 0.42
    const ey = cy - cabezaRy * 0.02
    b += `<path d="M${r0(ex - ojoW)} ${r0(ey)}Q${r0(ex)} ${r0(ey - ojoW * 1.25)} ${r0(ex + ojoW)} ${r0(ey)}Q${r0(ex)} ${r0(
      ey + ojoW * 1.25,
    )} ${r0(ex - ojoW)} ${r0(ey)}Z" fill="#fff" stroke="${P.tinta}" stroke-width="5"/>`
    b += `<circle cx="${r0(ex + mira * ojoW * 0.35)}" cy="${r0(ey)}" r="${r0(ojoW * 0.42)}" fill="${P.tinta}"/>`
  }
  if (az.n() < 0.3) {
    for (const lado of [-1, 1]) {
      b += `<circle cx="${r0(cx + lado * cabezaRx * 0.42)}" cy="${r0(cy - cabezaRy * 0.02)}" r="${r0(
        cabezaRx * 0.38,
      )}" fill="none" stroke="${P.tinta}" stroke-width="6"/>`
    }
    b += `<line x1="${r0(cx - cabezaRx * 0.06)}" y1="${r0(cy)}" x2="${r0(cx + cabezaRx * 0.06)}" y2="${r0(
      cy,
    )}" stroke="${P.tinta}" stroke-width="6"/>`
  }
  b += `<path d="M${r0(cx - cabezaRx * 0.22)} ${r0(cy + cabezaRy * 0.45)}Q${r0(cx)} ${r0(cy + cabezaRy * 0.62)} ${r0(
    cx + cabezaRx * 0.22,
  )} ${r0(cy + cabezaRy * 0.45)}" fill="none" stroke="${P.tinta}" stroke-width="6" stroke-linecap="round"/>`
  return { body: b }
}

const GENERADORES = { anillos, espiral, ondas, gotas, ojo, sol, trama, cromo, pagina, retrato }
export const variantesArte = Object.keys(GENERADORES)

export function arteSVG(semilla, variante = 'anillos', { w = 800, h = 600 } = {}) {
  const gen = GENERADORES[variante] || anillos
  const az = crearAzar(`${variante}:${semilla}`)
  const id = `a${hashTexto(String(semilla) + variante).toString(36)}`
  const { defs = '', body } = gen(az, w, h, id)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">${
    defs ? `<defs>${defs}</defs>` : ''
  }${body}</svg>`
}

const cache = new Map()

export function arteURI(semilla, variante, opciones = {}) {
  const clave = `${variante}|${semilla}|${opciones.w || ''}|${opciones.h || ''}`
  let uri = cache.get(clave)
  if (!uri) {
    uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(arteSVG(semilla, variante, opciones))}`
    cache.set(clave, uri)
  }
  return uri
}
