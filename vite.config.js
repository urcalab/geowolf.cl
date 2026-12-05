import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

const page = (path) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      input: {
        main: page('./index.html'),
        nube: page('./nube-de-puntos/index.html'),
        puertos: page('./puertos/index.html'),
      },
    },
  },
})
