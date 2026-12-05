import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative assets keep the site working on GitHub Pages project URLs.
  base: './',
  build: {
    sourcemap: false,
    target: 'es2022',
    assetsDir: 'assets',
  },
});
