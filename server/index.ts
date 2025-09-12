import { exec } from 'child_process';

// Since we're using an external backend, run Vite with disabled host checking
const viteProcess = exec('npx vite --port 5000 --host 0.0.0.0', {
  cwd: process.cwd(),
  env: {
    ...process.env,
    VITE_HOST_CHECK: 'false'
  }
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