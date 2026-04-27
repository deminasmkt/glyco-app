import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'GlycoTracker',
        short_name: 'Glyco',
        theme_color: '#0f1923',
        background_color: '#0f1923',
        display: 'standalone',
        start_url: '/'
      }
    })
  ]
})
