import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  servver: {
    port: 5174,
    strictPort: true,
    host: "localhost",
  }
})
