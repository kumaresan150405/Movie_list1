import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: "/Movie_list1/",  // 👈 important for GitHub Pages
  plugins: [react()],
})
