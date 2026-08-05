import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Один проект — несколько независимых бандлов.
// Каждый entry регистрирует свой custom element.
// Общий код (react, src/shared/) Vite сам выносит в отдельный чанк,
// который браузер скачивает один раз и кэширует.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        hello: 'src/entries/hello.tsx',
        counter: 'src/entries/counter.tsx',
        'api-list': 'src/entries/api-list.tsx',
      },
      output: {
        format: 'es',
        entryFileNames: '[name].js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
});
