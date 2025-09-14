import { createServer } from 'vite';
import { createApp } from './app.js';
import path from 'path';

const isDevelopment = process.env.NODE_ENV !== 'production';
const port = parseInt(process.env.PORT || '5000', 10);

async function startServer() {
  try {
    if (isDevelopment) {
      // Development mode: Use Vite dev server with API routes
      const app = createApp();
      
      // Create Vite server with inline configuration to avoid config file conflicts
      const { default: react } = await import('@vitejs/plugin-react');
      const vite = await createServer({
        configFile: false,
        appType: 'custom',
        root: path.resolve(process.cwd(), 'client'),
        plugins: [react()],
        resolve: {
          alias: {
            '@': path.resolve(process.cwd(), 'client', 'src'),
            '@shared': path.resolve(process.cwd(), 'shared'),
            '@assets': path.resolve(process.cwd(), 'attached_assets'),
          },
        },
        server: { 
          middlewareMode: true,
          host: true,
          allowedHosts: true, // This is the key fix - allows all hosts
          watch: {
            usePolling: true,  // fixes hot reload in Replit
          },
        },
      });

      // Use Vite's connect middleware
      app.use(vite.middlewares);

      app.listen(port, '0.0.0.0', () => {
        console.log(`Development server running at http://0.0.0.0:${port}`);
      });
    } else {
      // Production mode: Serve static files with API routes
      const app = createApp();
      
      app.listen(port, '0.0.0.0', () => {
        console.log(`Production server running at http://0.0.0.0:${port}`);
      });
    }
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

// Graceful shutdown handlers
process.on('SIGTERM', () => {
  process.exit(0);
});

process.on('SIGINT', () => {
  process.exit(0);
});