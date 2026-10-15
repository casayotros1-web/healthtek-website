import { createServer } from 'vite';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../MiEnfermero-Website/', import.meta.url));
const cacheDir = fileURLToPath(new URL('./node_modules/.vite-mienfermero/', import.meta.url));
const server = await createServer({ root, configLoader: 'runner', cacheDir, server: { host: '127.0.0.1', port: 5173, strictPort: true } });
await server.listen();
server.printUrls();
