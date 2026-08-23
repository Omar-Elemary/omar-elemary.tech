import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Deployed as a GitHub Pages user site (Omar-Elemary.github.io), so the app is
// served from the domain root. Change to '/<repo>/' for a project-site repo.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
