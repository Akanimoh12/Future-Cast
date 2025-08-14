import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  optimizeDeps: {
    include: ['starknet'],
    esbuildOptions: {
      target: 'es2020' // StarkNet requires ES2020 features
    }
  },
  build: {
    target: 'es2020'
  }
})
