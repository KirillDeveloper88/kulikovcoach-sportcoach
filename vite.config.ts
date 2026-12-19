import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * База для GitHub Pages: сайт живёт по адресу
 * https://<user>.github.io/<repo>/ — поэтому в production-сборке
 * нужен префикс с именем репозитория. В dev-режиме оставляем корень.
 */
const REPO_BASE = '/kulikovcoach-sportcoach/';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? REPO_BASE : '/',
  plugins: [react()],
  server: { port: 5173, open: true },
  build: { target: 'es2020', sourcemap: false },
}));
