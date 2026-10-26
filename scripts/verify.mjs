import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
const base=process.env.PORTAL_BASE_URL || 'http://127.0.0.1:4175';
const root=path.resolve('dist');
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const results=[];
async function walk(dir){let files=[];for(const entry of await fs.readdir(dir,{withFileTypes:true})){const full=path.join(dir,entry.name);files.push(...(entry.isDirectory()?await walk(full):[full]));}return files;}
for(const file of await walk(root)){
 const route='/'+path.relative(root,file).replaceAll('\\','/');
 const response=await fetch(base+route);
 const bytes=Buffer.from(await response.arrayBuffer());
 assert.equal(response.status,200,route);
 assert.equal(sha(bytes),sha(await fs.readFile(file)),route+' must serve the compiled bytes');
 results.push({route,status:response.status,bytes:bytes.length});
}
for(const route of ['/','/mienfermero/','/mienfermero/ayuda/','/heklum-lab/']){
 const response=await fetch(base+route);const html=await response.text();
 assert.equal(response.status,200,route);assert.doesNotMatch(html,/<nav[^>]*class=["']portal-tabs/);
 assert.doesNotMatch(html,/<form\b|<iframe\b|href=["'][^"']*(?:forms\.gle|docs\.google\.com\/forms)/i);
 results.push({route,status:response.status});
}
for(const route of ['/aviso-de-privacidad.html','/terminos-y-condiciones.html','/mienfermero/aviso-de-privacidad.html','/mienfermero/terminos-y-condiciones.html','/pagina-inexistente']){
 const response=await fetch(base+route);assert.equal(response.status,404,route);results.push({route,status:404});
}
const config=JSON.parse(await fs.readFile('vercel.json','utf8'));
assert.equal(config.framework,'vite');assert.equal(config.outputDirectory,'dist');
assert(config.headers.some(rule=>rule.headers.some(h=>h.key==='Content-Security-Policy'&&h.value.includes("form-action 'none'")&&h.value.includes("frame-src 'none'"))));
assert(config.redirects.some(r=>r.source==='/ayuda'&&r.destination==='/mienfermero/ayuda/'));
console.log(JSON.stringify({base,checked:results.length,failures:0,results},null,2));
