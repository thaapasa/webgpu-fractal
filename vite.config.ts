import { resolve } from 'path';
import { defineConfig } from 'vite';
import glsl from 'vite-plugin-glsl';

export default defineConfig({
  plugins: [
    glsl({
      include: ['**/*.glsl', '**/*.vert', '**/*.frag', '**/*.vs', '**/*.fs'],
      defaultExtension: 'glsl',
      compress: false, // Keep readable for debugging
    }),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  build: {
    target: 'es2020',
    sourcemap: true,
  },
  server: {
    port: 12110,
    strictPort: true,
    open: true, // Auto-open browser on dev server start
  },
  preview: {
    port: 12111,
    strictPort: true,
  },
});
