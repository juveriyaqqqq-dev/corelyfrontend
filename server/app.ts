import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createApp() {
  const app = express();

  // Middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // CORS headers and request logging
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    if (req.method === 'OPTIONS') {
      res.sendStatus(200);
      return;
    }
    next();
  });

  // API routes - basic endpoints that the frontend expects
  app.post('/api/auth/login', (req, res) => {
    // Mock login endpoint for now
    const { email, password } = req.body;
    if (email && password) {
      res.json({ 
        user: { 
          id: '1', 
          email, 
          name: 'Demo User',
          role: 'buyer' 
        } 
      });
    } else {
      res.status(400).json({ error: 'Invalid credentials' });
    }
  });

  app.post('/api/auth/register', (req, res) => {
    // Mock register endpoint for now
    const { email, password, name, role } = req.body;
    if (email && password && name) {
      res.json({ 
        user: { 
          id: '1', 
          email, 
          name,
          role: role || 'buyer'
        } 
      });
    } else {
      res.status(400).json({ error: 'Missing required fields' });
    }
  });

  // Mock product endpoints
  app.get('/api/products', (req, res) => {
    res.json([]);
  });

  app.get('/api/products/:id', (req, res) => {
    res.json({ id: req.params.id, name: 'Demo Product', price: 100 });
  });

  app.post('/api/products', (req, res) => {
    res.json({ id: '1', ...req.body });
  });

  // Mock other endpoints
  app.get('/api/posts', (req, res) => {
    res.json([]);
  });

  app.get('/api/orders/user/:userId', (req, res) => {
    res.json([]);
  });

  app.get('/api/cart/:userId', (req, res) => {
    res.json([]);
  });

  app.post('/api/upload', (req, res) => {
    res.json({ url: 'https://via.placeholder.com/300' });
  });

  // In production, serve static files from dist directory
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, '../dist');
    
    // Serve static files
    app.use(express.static(distPath));
    
    // Handle client-side routing - serve index.html for all non-API routes
    app.get('*', (req, res) => {
      if (!req.path.startsWith('/api')) {
        res.sendFile(path.join(distPath, 'index.html'));
      } else {
        res.status(404).json({ error: 'API endpoint not found' });
      }
    });
  }

  return app;
}