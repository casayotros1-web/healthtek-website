import {createServer} from 'vite';
const server = await createServer({root:'C:/Projects/Health-Tech/website',configLoader:'runner',cacheDir:'C:/Projects/Health-Tech/healthtek-website/node_modules/.vite-mienfermero',server:{host:'127.0.0.1',port:5173,strictPort:true}});
await server.listen();server.printUrls();
