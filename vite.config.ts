import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    visualizer({
      template: 'treemap', // or 'sunburst'
      open: true, // Open visualization after build
      gzipSize: true,
      brotliSize: true,
      filename: 'dist/stats.html', // Save stats file to dist
    }),
  ],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Core React libraries
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          // UI component library
          'vendor-ui': [
            '@mantine/core',
            '@mantine/hooks',
            '@mantine/form',
            '@mantine/notifications',
          ],
          // Data and state management
          'vendor-state': ['zustand', 'axios', 'date-fns', 'zod'],
          // Charts and visualization
          'vendor-charts': ['lightweight-charts'],
          // Database
          'vendor-db': ['@supabase/supabase-js'],
        },
      },
    },
    // Increase chunk size warning limit since we're manually splitting chunks
    chunkSizeWarningLimit: 600,
  },
});
