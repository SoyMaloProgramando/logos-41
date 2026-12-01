/*
  Pliego evolutivo: un mismo par de páginas que cambia con cada etapa del proceso.
  0 Investigación  → notas, fragmentos y preguntas
  1 Selección      → cajas de contenido; lo descartado se apila al margen
  2 Diagramación   → retícula, columnas y cajas de imagen
  3 Ilustración    → ilustraciones, color y titulares
  4 Correcciones   → marcas de corrección
  5 Arte final     → página limpia con marcas de corte, registro y barra de color
  Es un esquema ilustrativo del proceso, no una página real de la revista.
*/
import { motion } from 'motion/react'
import s from './PliegoEvolutivo.module.css'

const T = { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
const GRIS = '#5d6b55'

function lineas(x, y0, y1, ancho, paso = 14, alto = 5, semilla = 1) {
  const out = []
  let i = 0
  for (let y = y0; y <= y1; y += paso, i++) {
    const corta = (i * 7 + semilla * 3) % 9 === 0
    out.push(<rect key={y} x={x} y={y} width={corta ? ancho * 0.55 : ancho * (0.9 + ((i * 13 + semilla) % 10) / 100)} height={alto} rx="1" />)
  }
  return out
}

const NOTAS = [
  { x: 175, y: 120, r: -8, c: '#b9ff15' },
  { x: 410, y: 205, r: 6, c: '#ff00ab' },
  { x: 235, y: 430, r: -4, c: '#00e0ff' },
  { x: 680, y: 140, r: 7, c: '#ff8000' },
  { x: 890, y: 300, r: -6, c: '#b9ff15' },
  { x: 760, y: 520, r: 4, c: '#ff00ab' },
]

function Nota({ n, i, etapa }) {
  const enPila = etapa === 1
  const visible = etapa <= 1
  const descartada = i === 1 || i === 4
  return (
    <motion.g
      initial={false}
      animate={{
        x: enPila ? 1092 - n.x : 0,
        y: enPila ? 110 + i * 16 - n.y : 0,
        rotate: enPila ? (i % 2 ? 3 : -3) : n.r,
        opacity: visible ? 1 : 0,
      }}
      transition={{ ...T, delay: visible ? i * 0.04 : 0 }}
      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
    >
      <rect x={n.x} y={n.y} width="104" height="104" fill={n.c} stroke="#050b06" strokeWidth="2" />
      <path
        d={`M${n.x + 14} ${n.y + 30} q12 -8 24 0 t24 0 t24 0 M${n.x + 14} ${n.y + 52} q12 -8 24 0 t24 0 M${n.x + 14} ${n.y + 74} q12 -8 24 0 t24 0 t20 0`}
        fill="none"
        stroke="#050b06"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {descartada && (
        <motion.path
          d={`M${n.x + 6} ${n.y + 6} L${n.x + 98} ${n.y + 98} M${n.x + 98} ${n.y + 6} L${n.x + 6} ${n.y + 98}`}
          stroke="#ff00ab"
          strokeWidth="6"
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: enPila ? 1 : 0, opacity: enPila ? 1 : 0 }}
          transition={{ duration: 0.4, delay: enPila ? 0.5 : 0 }}
        />
      )}
    </motion.g>
  )
}

function Capa({ visible, opacidad = 1, children, retraso = 0, className }) {
  return (
    <motion.g
      className={className}
      initial={false}
      animate={{ opacity: visible ? opacidad : 0 }}
      transition={{ duration: 0.5, delay: visible ? retraso : 0 }}
      style={{ pointerEvents: 'none' }}
    >
      {children}
    </motion.g>
  )
}

export default function PliegoEvolutivo({ etapa }) {
  const final = etapa === 5
  const ajuste = etapa === 4 ? 14 : 0

  return (
    <svg viewBox="0 0 1200 800" className={s.pliego} role="img" aria-label={`Esquema de la página en la etapa ${etapa + 1}`}>
      <defs>
        <linearGradient id="pliego-lomo" x1="0" x2="1">
          <stop offset="0" stopColor="#050b06" stopOpacity="0" />
          <stop offset="0.5" stopColor="#050b06" stopOpacity="0.18" />
          <stop offset="1" stopColor="#050b06" stopOpacity="0" />
        </linearGradient>
        <pattern id="pliego-anillos" width="470" height="370" patternUnits="userSpaceOnUse" x="630" y="50">
          <rect width="470" height="370" fill="#ff00ab" />
          {Array.from({ length: 15 }, (_, k) => (
            <circle key={k} cx="210" cy="210" r={(15 - k) * 26} fill={k % 2 ? '#ff00ab' : '#050b06'} />
          ))}
          <circle cx="210" cy="210" r="58" fill="#b9ff15" stroke="#050b06" strokeWidth="6" />
          <circle cx="210" cy="210" r="24" fill="#050b06" />
        </pattern>
        <pattern id="pliego-ondas" width="190" height="150" patternUnits="userSpaceOnUse" x="370" y="540">
          <rect width="190" height="150" fill="#00e0ff" />
          {Array.from({ length: 8 }, (_, k) => (
            <path key={k} d={`M0 ${k * 22 + 6} q24 -16 48 0 t48 0 t48 0 t48 0`} fill="none" stroke="#16301f" strokeWidth="9" />
          ))}
        </pattern>
      </defs>

      {/* Mesa de montaje */}
      <rect x="0" y="0" width="1200" height="800" rx="22" className={s.mesa} />

      {/* Páginas (en el arte final el fondo del sangrado se extiende) */}
      <rect x="120" y="70" width="960" height="660" className={s.papel} />
      <rect x="590" y="70" width="20" height="660" fill="url(#pliego-lomo)" />

      {/* ——— 0 Investigación: fragmentos subrayados, fotos, preguntas ——— */}
      <Capa visible={etapa === 0}>
        <g fill={GRIS} opacity="0.55">{lineas(165, 300, 380, 150, 14, 5, 2)}</g>
        <rect x="160" y="326" width="160" height="12" fill="#b9ff15" opacity="0.9" />
        <g fill={GRIS} opacity="0.55">{lineas(420, 470, 560, 140, 14, 5, 4)}</g>
        <rect x="415" y="510" width="120" height="12" fill="#00e0ff" opacity="0.9" />
        <g>
          <rect x="900" y="520" width="130" height="100" fill="url(#pliego-anillos)" stroke="#050b06" strokeWidth="2" transform="rotate(5 965 570)" />
          <circle cx="965" cy="522" r="7" fill="#ff00ab" stroke="#050b06" strokeWidth="2" />
          <rect x="420" y="600" width="120" height="90" fill="url(#pliego-ondas)" stroke="#050b06" strokeWidth="2" transform="rotate(-6 480 645)" />
          <circle cx="480" cy="602" r="7" fill="#b9ff15" stroke="#050b06" strokeWidth="2" />
        </g>
        <g className={s.pregunta}>
          <text x="560" y="140">?</text>
          <text x="1020" y="250">?</text>
          <text x="190" y="640">?</text>
        </g>
      </Capa>

      {/* ——— 1 Selección: cajas de contenido ——— */}
      <Capa visible={etapa === 1} retraso={0.25}>
        <g className={s.caja}>
          <rect x="160" y="112" width="400" height="160" />
          <rect x="160" y="292" width="400" height="400" />
          <rect x="640" y="110" width="400" height="300" />
          <rect x="640" y="440" width="190" height="250" />
          <rect x="850" y="440" width="190" height="250" />
        </g>
        <g className={s.cajaTexto}>
          <text x="360" y="200">Título</text>
          <text x="360" y="500">Texto</text>
          <text x="840" y="268">Imagen</text>
          <text x="735" y="572">Texto</text>
          <text x="945" y="572">Cita</text>
        </g>
      </Capa>

      {/* Notas: dispersas en la investigación, apiladas al margen en la selección */}
      {NOTAS.map((n, i) => (
        <Nota key={i} n={n} i={i} etapa={etapa} />
      ))}

      {/* ——— 2 Diagramación: retícula ——— */}
      <Capa visible={etapa >= 2 && etapa <= 4} opacidad={etapa === 2 ? 1 : 0.35}>
        <g className={s.margenes}>
          <rect x="160" y="110" width="400" height="580" />
          <rect x="640" y="110" width="400" height="580" />
        </g>
        <g className={s.columnas}>
          <path d="M350 110V690M370 110V690M830 110V690M850 110V690" />
        </g>
        <g className={s.linea_base}>
          {Array.from({ length: 41 }, (_, k) => (
            <path key={k} d={`M160 ${110 + k * 14.5}H560M640 ${110 + k * 14.5}H1040`} />
          ))}
        </g>
      </Capa>

      {/* Contenido diagramado (desde la etapa 2) */}
      <Capa visible={etapa >= 2}>
        <g fill={GRIS}>
          {etapa === 2 && (
            <>
              <rect x="160" y="122" width="360" height="46" />
              <rect x="160" y="178" width="250" height="46" />
            </>
          )}
          <rect x="160" y="300" width="400" height="8" />
          <rect x="160" y="316" width="380" height="8" />
          <rect x="160" y="332" width="220" height="8" />
          {lineas(160, 362, 690, 190, 14, 5, 1)}
          {lineas(370, 362, 520, 190, 14, 5, 3)}
          <rect x="640" y={424 + ajuste} width="260" height="5" />
          {lineas(640, 450, 690, 190, 14, 5, 5)}
          {lineas(850, 575, 690, 190, 14, 5, 6)}
          <circle cx="160" cy="712" r="5" />
          <circle cx="1040" cy="712" r="5" />
        </g>
        {/* cajas de imagen vacías (solo en diagramación) */}
        {etapa === 2 && (
          <g className={s.marco}>
            <rect x="640" y="110" width="400" height="300" />
            <path d="M640 110L1040 410M1040 110L640 410" />
            <rect x="370" y="540" width="190" height="150" />
            <path d="M370 540L560 690M560 540L370 690" />
            <rect x="850" y="450" width="190" height="110" />
          </g>
        )}
      </Capa>

      {/* ——— 3 Ilustración: imágenes, color y titulares ——— */}
      <Capa visible={etapa >= 3} retraso={0.1}>
        <motion.g initial={false} animate={{ y: ajuste }} transition={T}>
          <rect
            x="640"
            y={final ? 58 : 110}
            width={final ? 452 : 400}
            height={final ? 352 : 300}
            fill="url(#pliego-anillos)"
            className={s.transicionGeo}
          />
        </motion.g>
        <rect x="370" y="540" width="190" height="150" fill="url(#pliego-ondas)" />
        <rect x="850" y="450" width="190" height="110" fill="#ff00ab" />
        <g fill="#050b06">
          <rect x="866" y="470" width="150" height="12" />
          <rect x="866" y="492" width="130" height="12" />
          <rect x="866" y="514" width="90" height="12" />
        </g>
        <text x="156" y="215" className={s.titular}>
          ACID
        </text>
        <text x="160" y="266" className={s.titularB}>
          GRAPHICS
        </text>
        <rect x="160" y="112" width="70" height="14" fill="#ff00ab" />
      </Capa>

      {/* ——— 4 Correcciones ——— */}
      <Capa visible={etapa === 4} retraso={0.2} className={s.correcciones}>
        <ellipse cx="236" cy="404" rx="72" ry="15" />
        <path d="M372 433H556" />
        <path d="M292 476l10 -14l10 14" />
        <path d="M118 430H40" />
        <path d="M1082 200h70" />
        <path d="M1110 186l30 -14M1110 214l30 14" />
        <path d="M560 238l12 12l24 -26" />
        <text x="22" y="418">Interlineado</text>
        <text x="1104" y="250">Subir</text>
        <text x="1104" y="272">2 mm</text>
        <text x="600" y="228">Bien</text>
        <text x="300" y="498">ñ</text>
      </Capa>

      {/* ——— 5 Arte final: marcas de impresión ——— */}
      <Capa visible={final} retraso={0.25} className={s.marcas}>
        <path d="M120 20V52M70 70H102M1080 20V52M1098 70H1130M120 748V780M70 730H102M1080 748V780M1098 730H1130M600 20V52M600 748V780" />
        <rect x="108" y="58" width="984" height="684" className={s.sangrado} />
        <g className={s.registro}>
          <circle cx="600" cy="36" r="9" />
          <path d="M586 36H614M600 22V50" />
          <circle cx="600" cy="764" r="9" />
          <path d="M586 764H614M600 750V778" />
          <circle cx="40" cy="400" r="9" />
          <path d="M26 400H54M40 386V414" />
          <circle cx="1160" cy="400" r="9" />
          <path d="M1146 400H1174M1160 386V414" />
        </g>
        <g>
          {['#00aeef', '#ec008c', '#fff200', '#050b06', '#b9ff15', '#ff00ab', '#00e0ff', '#ff8000', '#16301f'].map((c, k) => (
            <rect key={c} x={760 + k * 30} y="752" width="30" height="24" fill={c} stroke="#050b06" strokeWidth="1.5" />
          ))}
        </g>
        <text x="120" y="772" className={s.etiquetaPliego}>
          LOGOS 41, arte final
        </text>
      </Capa>
    </svg>
  )
}
