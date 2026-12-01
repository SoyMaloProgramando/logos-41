# LOGOS · Edición 41 — Recorrido interactivo

Página web en **React** (Vite) que recorre, en seis estaciones, el proceso creativo, editorial y gráfico de la revista **LOGOS, Edición 41**, del programa de Diseño Gráfico de la Universidad de Boyacá.

La estética, los colores, las tipografías y los textos siguen la página original hecha en Lovable; sobre esa base se agregaron el ojo psicodélico animado, el cursor mancha y las interacciones de cada estación.

**Ver en línea:** https://soymaloprogramando.github.io/logos-41/

---

## 1. Verla sin instalar nada

- **Vista previa:** abre `vista-previa/LOGOS41-vista-previa.html` con doble clic (Chrome, Edge, Firefox o Safari). Es todo el sitio en un solo archivo.
- **Publicarla en internet:** sube el contenido de la carpeta `dist/` a cualquier hosting estático (Netlify Drop, Vercel, GitHub Pages o el servidor de la universidad). No necesita configuración: las direcciones usan `#/` (por ejemplo `#/personas`).
  Si abres `dist/index.html` con doble clic, el navegador no deja animar la imagen del ojo y se muestra fija; publicado en un servidor (o con `npm run preview`) se anima.

### Publicación automática

El repositorio tiene el archivo `.github/workflows/publicar.yml`: cada vez que se sube un cambio a la rama `main`, GitHub construye la página y la publica sola en el enlace de arriba (tarda uno o dos minutos; el avance se ve en la pestaña **Actions** del repositorio). Se puede cambiar un texto directamente en GitHub (abrir el archivo en `src/content/`, tocar el lápiz y guardar) y la página se actualiza sola.

## 2. Trabajar con el código

Requisito: [Node.js](https://nodejs.org) 18 o superior.

```bash
npm install          # instala las dependencias (solo la primera vez)
npm run dev          # servidor de desarrollo: http://localhost:5173
npm run build        # versión final en dist/
npm run build:unico  # todo el sitio en un solo HTML (vista-previa/LOGOS41-vista-previa.html)
npm run preview      # revisa localmente lo que quedó en dist/
```

Después de cambiar textos o imágenes, vuelve a ejecutar `npm run build` (y `npm run build:unico` si quieres actualizar la vista previa).

## 3. Cambiar textos e imágenes

Todo el contenido está en **`src/content/`**, un archivo por estación. No hace falta tocar los componentes.

| Archivo | Qué contiene |
| --- | --- |
| `revista.js` | Datos generales: nombre, edición, programa, frase final, año y enlace de la revista |
| `estaciones.js` | Nombre de las seis estaciones, su etiqueta ("Contexto", "Producción"…) y su color de acento |
| `01-bienvenida.js` | Textos de la portada y la cinta |
| `02-que-es-logos.js` | Definición, cita, cinta, índice A-B-C, nota y **los dos espacios para fotos de la revista** |
| `03-idea.js` | Proceso de conceptualización, galería de referentes, paleta y laboratorio |
| `04-proceso.js` | Seis etapas de producción y archivo del proceso |
| `05-personas.js` | Equipo (nombre, rol, foto, aporte), docente, colaboradores, artistas y colaboraciones |
| `06-resultado.js` | Foto o portada de la revista, páginas interiores, detalles, reflexión y botones |

**Imágenes reales:** cópialas en `src/assets/media/` (puedes crear subcarpetas) y escribe la ruta desde esa carpeta en el archivo de contenido. Ejemplo: `imagenRevista: 'estacion-02/revista-abierta.jpg'`. Las fotos del equipo están en `src/assets/media/personas/` (la del docente, en blanco y negro: `docente-01.webp`).

**Marcadores:** todo dato que está en `null` se muestra como "por confirmar" o "[Nombre por confirmar]", y toda imagen faltante muestra una imagen ilustrativa con la marca **"Imagen ilustrativa · Reemplazar por material real"**, como en la página original. Así la página nunca inventa nombres, fechas ni datos institucionales.

### Pendientes por completar

- **Nombre del docente** (su foto ya está) — `05-personas.js`.
- Año de publicación y enlace para ver la revista — `revista.js`.
- Fotos de la revista abierta para la estación 02 (`imagenRevista`, `imagenInterior`) — `02-que-es-logos.js`.
- Imágenes de los cinco referentes y la paleta oficial de la edición — `03-idea.js`.
- Material del proceso: una imagen por etapa y las seis piezas del archivo — `04-proceso.js`.
- Colaboradores y artistas (o borrar esos marcadores), textos de colaboraciones y, si quieren, el aporte de cada persona — `05-personas.js`.
- Foto de la revista impresa o su portada, las páginas interiores y las tipografías de la edición — `06-resultado.js`.

## 4. Estructura

```
src/
  content/        ← textos y datos (editar aquí)
  assets/media/   ← imágenes reales del proyecto (y la imagen del ojo neón)
  assets/fonts/   ← tipografías (licencia OFL)
  components/
    hud/          ← cabecera, línea de progreso, menú lateral, mapa, transiciones, cursor mancha
    graficos/     ← ojo WebGL, ojos SVG, anillos, insignia, cinta
    media/        ← imagen real o ilustrativa, maqueta de la revista abierta
    ui/           ← botón, portada de estación, letras vivas, visor, lupa, pie de estación
  estaciones/     ← una carpeta por estación (e01 … e06)
  context/        ← navegación, preferencias del visitante, avisos
  lib/            ← arte provisional, paleta, progreso, almacenamiento
  styles/         ← tokens (colores, tipografía, espacios) y estilos globales
```

## 5. Sistema visual (el de la página original)

- **Fondo:** negro verdoso profundo en todas las estaciones, con grano de impresión; el "Archivo del proceso" y las notas van sobre papel.
- **Paleta** (`src/styles/tokens.css` y `src/lib/paleta.js`): lima ácido `#B9FF15`, magenta `#FF00AB`, cian eléctrico `#00E0FF`, naranja llama `#FF8000`, negro profundo `#050B06`, crema `#F6F7E4` y papel `#F5F2E3` (en pantallas de gama amplia se usan los mismos valores en oklch).
- **Acento por estación:** lima (01, 02, 06), magenta (03), cian (04) y naranja (05).
- **Tipografías:** *Climate Crisis* (logotipo, números gigantes y letras A-B-C), *Unbounded* (titulares, botones y cintas), *Instrument Sans* (texto) y *Space Mono* (etiquetas). Todas con licencia SIL Open Font License 1.1.
- **Efectos:** desfase cromático magenta/cian, texto con degradado ácido, sombra lima + magenta en botones y tarjetas, palabras que entran con desenfoque.
- **Identificador:** el logo de LOGOS, vectorizado a partir de la imagen del equipo, está en `src/assets/identificador/identificador-logos.svg` (blanco, para usar en otras piezas) y como componente en `src/components/graficos/Identificador.jsx`. Aparece en la cabecera, en la portada, en la revista 3D y en el cierre.

## 6. Interacciones

- **Cursor mancha:** una gota lima que sigue al mouse por toda la página, cambia de forma y se estira con el movimiento (en celulares no aparece).
- **01:** el ojo psicodélico (la imagen del ojo neón animada en WebGL) mira al cursor, parpadea solo, contrae la pupila cuando el cursor se acerca, se dilata sobre el botón y cambia de color y lanza una onda al hacer clic. Cada parte del identificador de LOGOS salta y se vuelve lima al pasar el cursor, y la espiral de la O da una vuelta.
- **02:** revista abierta junto a la cita, cinta magenta e índice A-B-C.
- **03:** proceso desplegable, galería de referentes con visor y contador, paleta que se expande (clic = copiar el color) y laboratorio para deformar letras.
- **04:** línea de tiempo de seis etapas (con un pliego ilustrativo que cambia en cada paso mientras no haya fotos) y archivo en polaroids que recuperan el color.
- **05:** filtros por grupo (y por equipo dentro de estudiantes), tarjetas que se inclinan, brillan y se voltean.
- **06:** revista en 3D, "Pasa la página", "Mira de cerca" con lupa, reflexión, compartir y la frase final que se arma letra por letra.
- **Navegación:** pie con Regresar / Siguiente, menú lateral numerado, mapa (tecla **M**), flechas **← →** y botones atrás/adelante del navegador.
- **Ojos ocultos:** hay uno en cada estación; con los seis se activa el **modo ácido**.
- **Accesibilidad:** respeta "movimiento reducido" del sistema (y tiene su propio interruptor en el mapa), foco visible, textos alternativos y navegación completa con teclado.

## 7. Notas

- Los nombres y roles del equipo se tomaron de los nombres de archivo de las fotografías.
- Las descripciones de cada rol son generales; ajústalas a lo que hizo cada equipo.
- Las imágenes ilustrativas son dibujos generados con código (`src/lib/arte.js`), no material de la revista.
