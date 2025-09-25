import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig(({ command, mode }) => {
  // Load env file based on `mode` in the current working directory
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
  plugins: [react()],
  server:{
    host: true,
    port:5173,
    strictPort: true, 
  },
  base: './',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
     build: {
      outDir: 'dist',
      sourcemap: true
    },
    // Expose env variables to your client code
    define: {
      'process.env': env
    }
  };
});