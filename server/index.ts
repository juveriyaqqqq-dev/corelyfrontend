import { exec } from 'child_process';

// Since we're using an external backend, just run Vite for the frontend
const viteProcess = exec('npx vite --port 5000 --host 0.0.0.0', {
  cwd: process.cwd()
});

viteProcess.stdout?.pipe(process.stdout);
viteProcess.stderr?.pipe(process.stderr);

viteProcess.on('exit', (code) => {
  process.exit(code || 0);
});

process.on('SIGTERM', () => {
  viteProcess.kill();
});

process.on('SIGINT', () => {
  viteProcess.kill();
});