import { defineConfig } from 'vite';
import { copyFileSync } from 'fs';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  root: '.',
  envPrefix: ['VITE_', 'GEMINI_'],
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
  },
  server: {
    port: 3000,
    open: true,
  },
  plugins: [{
    name: 'copy-root-cover',
    closeBundle() {
      copyFileSync(resolve('cover.png'), resolve('dist/cover.png'));
    },
  }],
});
