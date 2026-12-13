import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages serves the site from /<repo>/; dev and preview use the same path
export default defineConfig({
  base: '/rick-and-morty/',
  plugins: [react(), tailwindcss()],
})
