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

    // Override the allowedHosts configuration
    if (server.config.server) {
      server.config.server.host = '0.0.0.0';
      // Disable host checking entirely
      (server.config.server as any).allowedHosts = 'all';
    }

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