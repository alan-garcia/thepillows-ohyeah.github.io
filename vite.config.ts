import react from '@vitejs/plugin-react-swc';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // This is the user/organization Pages site, served from the domain root.
  base: '/',
  build: {
    rollupOptions: {
      output: {
        // Split the heavy UI dependencies so browsers can cache them
        // independently from the application code.
        manualChunks(id) {
          if (!id.includes('node_modules')) {
            return undefined;
          }

          if (id.includes('@mui/x-data-grid')) {
            return 'datagrid-vendor';
          }

          if (id.includes('@mui/x-charts') || id.includes('react-countup')) {
            return 'charts-vendor';
          }

          if (id.includes('@mui') || id.includes('@emotion')) {
            return 'mui-vendor';
          }

          if (id.includes('react')) {
            return 'react-vendor';
          }

          return 'vendor';
        },
      },
    },
  },
});
