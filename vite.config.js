import { defineConfig } from 'vite';

export default defineConfig({
  root: 'client',
  server: {
    port: 5173,
    proxy: {
      // Proxy Socket.IO requests to Express server
      '/socket.io': 'http://localhost:3000',
      // Optional: proxy other API routes
      '/api': 'http://localhost:3000'
    }
  },
  build: {
    outDir: 'dist',
  }
});
