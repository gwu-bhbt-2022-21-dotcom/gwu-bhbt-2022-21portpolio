import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/gwu-bhbt-2022-21portpolio/', // GitHub Pages subpath
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
