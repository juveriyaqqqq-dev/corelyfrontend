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
      
      // Create Vite server with custom configuration
      const vite = await createServer({
        configFile: path.resolve(process.cwd(), 'vite.config.ts'),
        server: { 
          middlewareMode: true,
          host: '0.0.0.0',
          allowedHosts: true
        },
        appType: 'custom'
      });

      // Use Vite's connect middleware
      app.use(vite.middlewares);

      // Force override the allowedHosts configuration for Replit
      if (vite.config.server) {
        vite.config.server.host = '0.0.0.0';
        (vite.config.server as any).allowedHosts = 'all';
        (vite.config.server as any).disableHostCheck = true;
      }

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