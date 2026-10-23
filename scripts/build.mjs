import { build } from 'vite';
import fs from 'node:fs/promises';
import path from 'node:path';
const root=process.cwd();
for (const product of ['', 'mienfermero']) {
  for (const name of ['aviso-de-privacidad.html','terminos-y-condiciones.html']) {
    try {
      await fs.access(path.join(root,product,'public',name));
    } catch (error) {
      if (error.code === 'ENOENT') continue;
      throw error;
    }
    throw new Error('Unapproved legal drafts must remain outside public output: '+name);
  }
}
for (const file of ['mienfermero/src/interest-registration.json','heklum-lab/interest-registration.json']) {
  const registration=JSON.parse(await fs.readFile(path.join(root,file),'utf8'));
  if (registration.enabled || registration.activationApproved || registration.privacyApproved) {
    throw new Error('Registration must remain disabled pending verification and legal approval: '+file);
  }
}
// The corporate appearance bootstrap is authoritative for every product.
for (const product of ['mienfermero','heklum-lab']) {
  await fs.copyFile(path.join(root,'public/appearance.js'),path.join(root,product,'public/appearance.js'));
  await fs.copyFile(path.join(root,'public/portal.css'),path.join(root,product,'public/portal.css'));
}
// The corporate build owns dist; product builds write only inside it.
await build({root,build:{outDir:'dist',emptyOutDir:true}});
await build({root:path.join(root,'heklum-lab'),configFile:path.join(root,'heklum-lab/vite.config.js'),build:{outDir:path.join(root,'dist/heklum-lab'),emptyOutDir:true}});
await build({root:path.join(root,'mienfermero'),configFile:path.join(root,'mienfermero/vite.config.ts'),build:{outDir:path.join(root,'dist/mienfermero'),emptyOutDir:true}});
const help=path.join(root,'dist/mienfermero/ayuda');
await fs.mkdir(help,{recursive:true});
const html=await fs.readFile(path.join(root,'dist/mienfermero/index.html'),'utf8');
await fs.writeFile(path.join(help,'index.html'),html.replaceAll('https://healthtek-website.vercel.app/mienfermero/','https://healthtek-website.vercel.app/mienfermero/ayuda/').replace('<title>MiEnfermero | Prelanzamiento en Colima, México</title>','<title>Centro de ayuda | MiEnfermero · Health-Tek</title>'));
console.log('Portal built: /, /mienfermero/, /mienfermero/ayuda/, /heklum-lab/');
