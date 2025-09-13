import { createServer } from 'vite';
import path from 'path';

async function startServer() {
  try {
    // Create Vite server with custom configuration
    const server = await createServer({
      configFile: path.resolve(process.cwd(), 'vite.config.ts'),
      server: {
        host: '0.0.0.0',
        port: 5000,
        hmr: {
          port: 5001
        }
      }
    });

    // Override the allowedHosts configuration to disable host checking entirely
    if (server.config.server) {
      server.config.server.host = '0.0.0.0';
      // Force disable host checking completely
      (server.config.server as any).allowedHosts = 'all';
      (server.config.server as any).disableHostCheck = true;
    }
    
    // Also override via middlewares if needed
    server.middlewares.use((req, res, next) => {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
      next();
    });

    await server.listen();
    server.printUrls();
  } catch (error) {
    console.error('Failed to start Vite server:', error);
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