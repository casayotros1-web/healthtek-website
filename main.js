import './style.css';
import {miEnfermeroUrl} from './config.js';
const menu=document.querySelector('.menu'),nav=document.querySelector('#navigation');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
document.querySelector('#app-link').href=miEnfermeroUrl;
window.healthtekAppearance.set(window.healthtekAppearance.get());
if(new URL(miEnfermeroUrl).hostname==='localhost')document.querySelector('#app-note').textContent='Vista local de MiEnfermero · abre otra pestaña';
document.querySelector('#year').textContent=new Date().getFullYear();
document.querySelector('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('healthtek.oficial@gmail.com');document.querySelector('#copy-status').textContent='Correo copiado.';}catch{document.querySelector('#copy-status').textContent='Puedes seleccionar y copiar el correo de arriba.';}});
