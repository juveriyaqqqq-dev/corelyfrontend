import { createServer } from 'vite';
import { createApp } from './app.js';
import path from 'path';

const isDevelopment = process.env.NODE_ENV !== 'production';
const port = parseInt(process.env.PORT || '5000', 10);

async function startServer() {
  try {
    if (isDevelopment) {
      // Development mode: Use Vite dev server directly
      const server = await createServer({
        configFile: path.resolve(process.cwd(), 'vite.config.ts'),
        server: {
          host: '0.0.0.0',
          port: port,
          hmr: {
            port: 5001
          }
        }
      });

      // Override the allowedHosts configuration to allow all hosts for Replit
      if (server.config.server) {
        server.config.server.allowedHosts = true;
      }
      
      // Add API middleware
      const app = createApp();
      server.middlewares.use('/api', app);

      await server.listen();
      server.printUrls();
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