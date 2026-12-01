/*
  IMÁGENES REALES DEL PROYECTO
  ——————————————————————————————————————————————————————————————
  Copia las imágenes dentro de src/assets/media/ (puedes crear subcarpetas)
  y escribe en los archivos de src/content solo la ruta desde esa carpeta,
  p. ej. 'personas/angel-chaparro.webp' o 'estacion-03/referente-01.jpg'.
  Vite las optimiza y las incluye automáticamente al compilar.
*/

const archivos = import.meta.glob('../assets/media/**/*.{jpg,jpeg,png,webp,avif,gif,svg,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default',
})

const mapa = {}
for (const [ruta, url] of Object.entries(archivos)) {
  mapa[ruta.replace('../assets/media/', '')] = url
}

/** Convierte 'personas/foto.webp' en la URL final de la imagen. */
export function resolverMedio(nombre) {
  if (!nombre) return null
  if (/^(https?:|data:|blob:|\/)/.test(nombre)) return nombre
  const limpio = nombre.replace(/^\.?\/?/, '').replace(/^(src\/assets\/media\/|assets\/media\/|media\/)/, '')
  return mapa[limpio] || nombre
}
