import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'icons-fa':     ['react-icons/fa'],
          'icons-si':     ['react-icons/si'],
          'icons-tb':     ['react-icons/tb'],
          'icons-other':  ['react-icons/im', 'react-icons/io5', 'react-icons/ai', 'react-icons/vsc', 'react-icons/fa6', 'react-icons/md'],
        },
      },
    },
  },
})
