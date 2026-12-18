import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' — относительные пути: сборка работает и в корне домена (Netlify),
// и в подпапке /имя-репозитория/ (GitHub Pages) без правок.
// Маршруты — HashRouter, поэтому прямые ссылки и F5 не дают 404.
export default defineConfig({
  plugins: [react()],
  base: './',
})
