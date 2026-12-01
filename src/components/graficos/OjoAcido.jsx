/*
  El ojo psicodélico: lienzo WebGL que anima la imagen del ojo neón.
  Sigue al cursor, parpadea, contrae la pupila cuando el cursor se acerca,
  la dilata cuando se lo piden (apiRef.dilatar), gira sus colores al hacer clic
  y deja una onda líquida donde tocas. Si no hay WebGL se muestra la imagen fija.

  geometria(w, h) → { x, y, r }: centro y radio del ojo en píxeles del lienzo.
*/
import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import { VERTICES, FRAGMENTOS } from './ojoShader.js'
import { P, hexARgb } from '../../lib/paleta.js'
import { puntero } from '../../lib/puntero.js'
import { useExperiencia } from '../../context/Experiencia.jsx'
import ojoNeon from '../../assets/media/ojo-neon.webp'
import s from './OjoAcido.module.css'

function compilar(gl, tipo, fuente) {
  const sh = gl.createShader(tipo)
  gl.shaderSource(sh, fuente)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn('[OjoAcido] shader:', gl.getShaderInfoLog(sh))
    gl.deleteShader(sh)
    return null
  }
  return sh
}

function crearPrograma(gl) {
  const v = compilar(gl, gl.VERTEX_SHADER, VERTICES)
  const f = compilar(gl, gl.FRAGMENT_SHADER, FRAGMENTOS)
  if (!v || !f) return null
  const prog = gl.createProgram()
  gl.attachShader(prog, v)
  gl.attachShader(prog, f)
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn('[OjoAcido] programa:', gl.getProgramInfoLog(prog))
    return null
  }
  return prog
}

const geometriaPorDefecto = (w, h) =>
  w >= 900 ? { x: w * 0.7, y: h * 0.47, r: Math.min(h * 0.42, w * 0.3) } : { x: w * 0.5, y: h * 0.3, r: Math.min(w * 0.46, h * 0.26) }

export const IMAGEN_OJO = ojoNeon

export default function OjoAcido({ className = '', geometria = geometriaPorDefecto, cerrado = false, apiRef }) {
  const lienzo = useRef(null)
  const [falla, setFalla] = useState(false)
  const { calma, acido } = useExperiencia()
  const vivos = useRef({ calma, acido, cerrado })
  vivos.current = { calma, acido, cerrado }
  const geomRef = useRef(geometria)
  geomRef.current = geometria
  const est = useRef({
    abierto: cerrado ? 0 : 1,
    velAbierto: 0,
    pupila: 1,
    objPupila: 1,
    contraccion: 1,
    cambio: 0,
    objCambio: 0,
    parpadeo: -10,
    mira: [0, 0],
    pulso: { x: -9999, y: -9999, t: -100 },
    geom: { x: 0, y: 0, r: 100 },
    pedirCuadro: null,
  })

  useImperativeHandle(
    apiRef,
    () => ({
      parpadear: () => {
        est.current.parpadeo = performance.now()
        est.current.pedirCuadro?.()
      },
      dilatar: (v) => {
        est.current.objPupila = v
        est.current.pedirCuadro?.()
      },
      girarColor: () => {
        est.current.objCambio += 0.27
        est.current.pedirCuadro?.()
      },
    }),
    [],
  )

  useEffect(() => {
    est.current.pedirCuadro?.()
  }, [cerrado, calma, acido])

  useEffect(() => {
    const canvas = lienzo.current
    let gl = null
    try {
      gl = canvas.getContext('webgl', {
        antialias: false,
        alpha: false,
        depth: false,
        stencil: false,
        premultipliedAlpha: false,
        powerPreference: 'high-performance',
      })
    } catch {
      gl = null
    }
    if (!gl) {
      setFalla(true)
      return undefined
    }
    const prog = crearPrograma(gl)
    if (!prog) {
      setFalla(true)
      return undefined
    }
    gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const U = {}
    ;[
      'uEye', 'uR', 'uTime', 'uLook', 'uMouse', 'uOpen', 'uPupil', 'uShift', 'uAcid',
      'uPulse', 'uPulsePos', 'uPulseT', 'uTexOk', 'uTex', 'uBg', 'uRingA', 'uRingB', 'uLime',
    ].forEach((n) => {
      U[n] = gl.getUniformLocation(prog, n)
    })
    gl.uniform3fv(U.uBg, hexARgb(P.tinta))
    gl.uniform3fv(U.uRingA, hexARgb('#0f1a12'))
    gl.uniform3fv(U.uRingB, hexARgb('#17271b'))
    gl.uniform3fv(U.uLime, hexARgb(P.acido))
    gl.uniform1i(U.uTex, 0)
    gl.uniform1f(U.uTexOk, 0)

    // textura: la imagen del ojo neón
    const tex = gl.createTexture()
    let vivo = true
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => {
      if (!vivo) return
      try {
        gl.bindTexture(gl.TEXTURE_2D, tex)
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img)
        gl.generateMipmap(gl.TEXTURE_2D)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
        gl.uniform1f(U.uTexOk, 1)
        pedir()
      } catch (err) {
        // p. ej. al abrir dist/ con file:// el navegador bloquea la imagen para WebGL
        console.warn('[OjoAcido] textura:', err)
        setFalla(true)
      }
    }
    img.onerror = () => vivo && setFalla(true)
    img.src = ojoNeon

    let dpr = 1
    let cssW = 1
    let cssH = 1
    const redimensionar = () => {
      const r = canvas.getBoundingClientRect()
      cssW = Math.max(1, r.width)
      cssH = Math.max(1, r.height)
      dpr = Math.min(window.devicePixelRatio || 1, cssW < 720 ? 1.5 : 1.35)
      // limita el total de píxeles para que el ojo vaya fluido en equipos modestos
      const maxPx = 2_400_000
      if (cssW * cssH * dpr * dpr > maxPx) dpr = Math.sqrt(maxPx / (cssW * cssH))
      canvas.width = Math.round(cssW * dpr)
      canvas.height = Math.round(cssH * dpr)
      gl.viewport(0, 0, canvas.width, canvas.height)
      est.current.geom = geomRef.current(cssW, cssH)
      pedir()
    }

    let raf = 0
    let visible = true
    let ultimo = performance.now()
    let tiempo = 7
    let proximoParpadeo = performance.now() + 3200

    const cuadro = (ahora) => {
      raf = 0
      const e = est.current
      const v = vivos.current
      const dt = Math.min(0.05, (ahora - ultimo) / 1000)
      ultimo = ahora
      if (!v.calma) tiempo = (tiempo + dt * (v.acido ? 1.7 : 1)) % 3600

      // apertura con resorte
      const objetivo = v.cerrado ? 0 : 1
      e.velAbierto += (objetivo - e.abierto) * (v.calma ? 1 : 0.035)
      e.velAbierto *= v.calma ? 0 : 0.8
      e.abierto += e.velAbierto
      if (v.calma) e.abierto = objetivo

      // parpadeo automático
      if (!v.calma && !v.cerrado && ahora > proximoParpadeo) {
        e.parpadeo = ahora
        proximoParpadeo = ahora + 2600 + Math.random() * 4200
      }
      const tb = (ahora - e.parpadeo) / 230
      const factorParpadeo = tb >= 0 && tb < 1 ? 1 - Math.pow(Math.sin(tb * Math.PI), 0.8) : 1

      // mirada
      const p = puntero.get()
      const r = canvas.getBoundingClientRect()
      const g = e.geom
      let lx
      let ly
      const conMouse = p.activo && p.tipo === 'mouse' && ahora - p.ultimo < 4000
      if (!conMouse) {
        lx = Math.sin(tiempo * 0.45) * 0.7
        ly = Math.cos(tiempo * 0.31) * 0.45
      } else {
        lx = (p.x - (r.left + g.x)) / (g.r * 1.6)
        ly = -(p.y - (r.top + g.y)) / (g.r * 1.3)
        const largo = Math.hypot(lx, ly)
        if (largo > 1) {
          lx /= largo
          ly /= largo
        }
      }
      e.mira[0] += (lx - e.mira[0]) * 0.1
      e.mira[1] += (ly - e.mira[1]) * 0.1

      // la pupila se contrae cuando el cursor (la luz) se acerca
      const dCursor = conMouse ? Math.hypot(p.x - (r.left + g.x), p.y - (r.top + g.y)) / g.r : 9
      const objContraccion = dCursor < 0.55 ? 0.72 : 1
      e.contraccion += (objContraccion - e.contraccion) * 0.08
      e.pupila += (e.objPupila - e.pupila) * 0.1
      e.cambio += (e.objCambio - e.cambio) * 0.06

      const tPulso = (ahora - e.pulso.t) / 1000
      const intensidadPulso = v.calma ? 0 : Math.max(0, 1 - tPulso / 1.3)

      gl.uniform2f(U.uEye, g.x * dpr, (cssH - g.y) * dpr)
      gl.uniform1f(U.uR, g.r * dpr)
      gl.uniform1f(U.uTime, tiempo)
      gl.uniform2f(U.uLook, e.mira[0], e.mira[1])
      if (conMouse) gl.uniform2f(U.uMouse, (p.x - r.left) * dpr, (cssH - (p.y - r.top)) * dpr)
      else gl.uniform2f(U.uMouse, -99999, -99999)
      gl.uniform1f(U.uOpen, Math.max(0, Math.min(1, e.abierto)) * factorParpadeo)
      gl.uniform1f(U.uPupil, e.pupila * e.contraccion)
      gl.uniform1f(U.uShift, e.cambio)
      gl.uniform1f(U.uAcid, v.acido ? 1 : 0)
      gl.uniform1f(U.uPulse, intensidadPulso)
      gl.uniform2f(U.uPulsePos, (e.pulso.x - r.left) * dpr, (cssH - (e.pulso.y - r.top)) * dpr)
      gl.uniform1f(U.uPulseT, Math.max(0, tPulso))
      gl.drawArrays(gl.TRIANGLES, 0, 3)

      const asentado =
        Math.abs(objetivo - e.abierto) < 0.001 &&
        Math.abs(e.objPupila - e.pupila) < 0.002 &&
        Math.abs(objContraccion - e.contraccion) < 0.002 &&
        Math.abs(e.objCambio - e.cambio) < 0.002 &&
        intensidadPulso === 0 &&
        !(tb >= 0 && tb < 1)
      const seguir = !v.calma || !asentado || Math.abs(lx - e.mira[0]) > 0.002 || Math.abs(ly - e.mira[1]) > 0.002
      if (visible && !document.hidden && seguir) raf = requestAnimationFrame(cuadro)
    }

    function pedir() {
      if (!raf && visible && !document.hidden) {
        ultimo = performance.now()
        raf = requestAnimationFrame(cuadro)
      }
    }
    est.current.pedirCuadro = pedir

    const ro = new ResizeObserver(redimensionar)
    ro.observe(canvas)
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
      if (visible) pedir()
    })
    io.observe(canvas)
    const quitar = puntero.suscribir(pedir)
    const alVisibilidad = () => pedir()
    document.addEventListener('visibilitychange', alVisibilidad)

    const alPerder = (ev) => {
      ev.preventDefault()
      setFalla(true)
    }
    canvas.addEventListener('webglcontextlost', alPerder)

    // clic en la portada: onda líquida; sobre el ojo, además parpadea y cambia de color
    const zona = canvas.closest('[data-zona-ojo]') || canvas.parentElement || canvas
    const alTocar = (ev) => {
      const rr = canvas.getBoundingClientRect()
      if (ev.clientY < rr.top || ev.clientY > rr.bottom) return
      const g = est.current.geom
      est.current.pulso = { x: ev.clientX, y: ev.clientY, t: performance.now() }
      const d = Math.hypot(ev.clientX - rr.left - g.x, ev.clientY - rr.top - g.y) / g.r
      if (d < 0.9) {
        est.current.parpadeo = performance.now()
        est.current.objCambio += 0.27
      }
      pedir()
    }
    zona.addEventListener('pointerdown', alTocar)

    redimensionar()

    return () => {
      vivo = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      quitar()
      document.removeEventListener('visibilitychange', alVisibilidad)
      canvas.removeEventListener('webglcontextlost', alPerder)
      zona.removeEventListener('pointerdown', alTocar)
      est.current.pedirCuadro = null
      const ext = gl.getExtension('WEBGL_lose_context')
      if (ext) ext.loseContext()
    }
  }, [])

  if (falla) {
    return <Respaldo className={className} geometria={geometria} />
  }

  return <canvas ref={lienzo} className={`${s.lienzo} ${className}`} aria-hidden="true" />
}

/* Sin WebGL: la imagen fija dentro de su marco de anillos */
function Respaldo({ className, geometria }) {
  const caja = useRef(null)
  const [g, setG] = useState(null)
  useEffect(() => {
    const el = caja.current
    if (!el) return undefined
    const medir = () => {
      const r = el.getBoundingClientRect()
      setG(geometria(r.width, r.height))
    }
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    return () => ro.disconnect()
  }, [geometria])
  return (
    <div ref={caja} className={`${s.respaldo} ${className}`} aria-hidden="true">
      {g && (
        <img
          src={ojoNeon}
          alt=""
          className={s.respaldoOjo}
          style={{ left: g.x - g.r, top: g.y - g.r, width: g.r * 2, height: g.r * 2 }}
        />
      )}
    </div>
  )
}
