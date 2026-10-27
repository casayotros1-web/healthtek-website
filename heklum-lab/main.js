import './style.css';
const menu=document.querySelector('#menu'),nav=document.querySelector('#navigation');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
function close(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){close();menu.focus()}});

document.querySelector('#copy-contact-email').addEventListener('click',async()=>{
 const status=document.querySelector('#contact-copy-status');
 try{
  await navigator.clipboard.writeText('healthtek.oficial@gmail.com');
  status.textContent='Correo copiado.';
 }catch{
  status.textContent='Puedes seleccionar y copiar healthtek.oficial@gmail.com.';
 }
});

// Add a brief entrance only as sections enter view; content stays available without JS.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const observer = new IntersectionObserver(items => items.forEach(item => {
  if (item.isIntersecting) { item.target.classList.add('reveal'); observer.unobserve(item.target); }
 }), {threshold: .08});
 document.querySelectorAll('.section .wrap').forEach(section => observer.observe(section));
}

// Keep the HTML unavailable by default, including when JavaScript is disabled.
import { windowsDownloadUrl, webPortalUrl } from './access-config.js';
for (const [id, url, message] of [
 ['windows-access', windowsDownloadUrl, 'Descarga disponible exclusivamente para Windows.'],
 ['web-access', webPortalUrl, 'Portal disponible para abrir en el navegador.'],
]) {
 if (!url) continue;
 let destination;
 try { destination = new URL(url); } catch { continue; }
 if (destination.protocol !== 'https:' || destination.username || destination.password) continue;
 const button = document.getElementById(id);
 const link = document.createElement('a');
 link.className = button.className;
 link.id = id;
 link.textContent = button.textContent;
 link.href = destination.href;
 link.target = '_blank';
 link.rel = 'noopener noreferrer';
 link.setAttribute('aria-describedby', button.getAttribute('aria-describedby'));
 document.getElementById(button.getAttribute('aria-describedby')).textContent = message;
 button.replaceWith(link);
}
