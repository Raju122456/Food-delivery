import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite dev server runs the React app on :5173
// json-server (see package.json "server" script) runs the mock API on :3001
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
})
