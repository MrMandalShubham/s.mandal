import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Three.js (the hero orb) is an intentionally large, lazy-loaded chunk (~870 KB).
    // It streams in asynchronously and never blocks the rest of the site, so raise the
    // warning threshold above it to keep production builds clean.
    chunkSizeWarningLimit: 900,
  },
})
