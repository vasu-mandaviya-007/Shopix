import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'; // Ye import karna jaruri hai

// https://vite.dev/config/ 
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  resolve: {
    alias: {
      // Is line se 'assets' path set ho jayega
      'assets': path.resolve(__dirname, './src/assets')
    }
  }
})
