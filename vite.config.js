import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build`        → carpeta dist/ lista para cualquier hosting estático.
// `npm run build:unico`  → vista-previa/LOGOS41-vista-previa.html: todo el sitio en un
//                          solo archivo que se abre con doble clic (para revisar o enviar).
const renombrarVistaPrevia = {
  name: 'renombrar-vista-previa',
  enforce: 'post',
  generateBundle(_, bundle) {
    if (bundle['index.html']) bundle['index.html'].fileName = 'LOGOS41-vista-previa.html'
  },
}

export default defineConfig(({ mode }) => {
  const unico = mode === 'unico'
  return {
    base: './',
    plugins: [react(), unico && viteSingleFile(), unico && renombrarVistaPrevia].filter(Boolean),
    build: unico
      ? {
          outDir: 'vista-previa',
          emptyOutDir: true,
          copyPublicDir: false,
          assetsInlineLimit: 100_000_000,
          cssCodeSplit: false,
          chunkSizeWarningLimit: 4000,
        }
      : {
          outDir: 'dist',
          chunkSizeWarningLimit: 1200,
        },
  }
})
