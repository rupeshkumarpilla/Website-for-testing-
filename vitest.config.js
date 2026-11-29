import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  root: new URL('./src', import.meta.url).pathname,
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./testSetup.js'],
    include: ['**/*.{test,spec}.{js,jsx}'],
  },
});
