import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    // Uncomment these only if needed:
    // ...(process.env.REPL_ID ? [await import('@replit/vite-plugin-cartographer').then(m => m.cartographer())] : []),
    // runtime error overlay if you want: runtimeErrorOverlay()
  ],
  root: path.resolve(__dirname, 'client'), // index.html is inside client/
  build: {
    outDir: path.resolve(__dirname, 'dist'), // production output
    emptyOutDir: true,
  },
  server: {
    host: true,          // expose dev server externally
    port: 5173,
    strictPort: true,    // prevent random port changes
    fs: {
      strict: false,     // allow serving files outside root
    },
    allowedHosts: ['*'], // allow all Replit subdomains dynamically
    watch: {
      usePolling: true,  // fixes hot reload in Replit
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'client', 'src'),
      '@shared': path.resolve(__dirname, 'shared'),
      '@assets': path.resolve(__dirname, 'attached_assets'),
    },
  },
})

 