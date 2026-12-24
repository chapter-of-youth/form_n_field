import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/form_n_field/', // GitHub Pages 주소의 하위 경로
  plugins: [react()],
})
