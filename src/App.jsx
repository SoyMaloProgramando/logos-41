import { useEffect, useLayoutEffect } from 'react'
import { MotionConfig } from 'motion/react'
import { ProveedorExperiencia, useExperiencia } from './context/Experiencia.jsx'
import { ProveedorNavegacion, useNavegacion } from './context/Navegacion.jsx'
import { ProveedorAvisos } from './context/Avisos.jsx'
import Hud from './components/hud/Hud.jsx'
import Transicion from './components/hud/Transicion.jsx'
import Cursor from './components/hud/Cursor.jsx'
import PieEstacion from './components/ui/SiguienteEstacion.jsx'
import { progreso } from './lib/progreso.js'
import E01Bienvenida from './estaciones/e01/E01Bienvenida.jsx'
import E02QueEsLogos from './estaciones/e02/E02QueEsLogos.jsx'
import E03Idea from './estaciones/e03/E03Idea.jsx'
import E04Proceso from './estaciones/e04/E04Proceso.jsx'
import E05Personas from './estaciones/e05/E05Personas.jsx'
import E06Resultado from './estaciones/e06/E06Resultado.jsx'

const SALAS = [E01Bienvenida, E02QueEsLogos, E03Idea, E04Proceso, E05Personas, E06Resultado]

function Recorrido() {
  const { calma } = useExperiencia()
  const { indice, estacion, primeraVista } = useNavegacion()
  const Sala = SALAS[indice]

  useLayoutEffect(() => {
    const html = document.documentElement
    html.dataset.tema = estacion.tema
    html.dataset.estacion = estacion.numero
    document.title =
      indice === 0
        ? 'LOGOS Edición 41 — Bienvenido al recorrido'
        : `${estacion.titulo} — Estación ${estacion.numero} · LOGOS 41`
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', estacion.color)
  }, [estacion, indice])

  // Progreso: cuánto se ha recorrido de la estación actual
  useEffect(() => {
    let raf = 0
    const medir = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      // una estación corta cuenta como vista completa; entrar a una ya cuenta un poco
      const v = max <= 400 ? 1 : Math.max(0.2, window.scrollY / max)
      progreso.registrar(indice, v)
    }
    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(medir)
    }
    window.addEventListener('scroll', pedir, { passive: true })
    window.addEventListener('resize', pedir)
    const t = window.setTimeout(pedir, 700)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(t)
      window.removeEventListener('scroll', pedir)
      window.removeEventListener('resize', pedir)
    }
  }, [indice])

  // Al cambiar de estación, el foco va al título (lectores de pantalla y teclado)
  useEffect(() => {
    if (primeraVista) return undefined
    const t = window.setTimeout(() => {
      const titulo = document.querySelector('main [data-titulo-estacion], main h1')
      titulo?.focus({ preventScroll: true })
    }, 60)
    return () => window.clearTimeout(t)
  }, [indice, primeraVista])

  return (
    <MotionConfig reducedMotion={calma ? 'always' : 'never'}>
      <button
        type="button"
        className="saltar"
        onClick={() => document.querySelector('main [data-titulo-estacion], main h1')?.focus()}
      >
        Saltar al contenido
      </button>
      <Hud />
      <main id="contenido" key={indice} className="estacion" data-tema={estacion.tema}>
        <Sala />
        <PieEstacion />
      </main>
      <Transicion />
      <Cursor />
      <div className="grano" aria-hidden="true" />
    </MotionConfig>
  )
}

export default function App() {
  return (
    <ProveedorExperiencia>
      <ProveedorAvisos>
        <ProveedorNavegacion>
          <Recorrido />
        </ProveedorNavegacion>
      </ProveedorAvisos>
    </ProveedorExperiencia>
  )
}
