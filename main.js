import './style.css';
import {miEnfermeroUrl} from './config.js';
const menu=document.querySelector('.menu'),nav=document.querySelector('#navigation');
const appsDropdown=nav.querySelector('.apps-dropdown');
const appsToggle=appsDropdown.querySelector('.apps-toggle');
const appsOptions=appsDropdown.querySelector('.apps-options');
function setAppsOpen(open){appsToggle.setAttribute('aria-expanded',String(open));appsOptions.hidden=!open;}
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');setAppsOpen(false);}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
appsToggle.addEventListener('click',()=>setAppsOpen(appsOptions.hidden));
appsDropdown.querySelector('.apps-section-link').addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')setAppsOpen(true);});
appsDropdown.addEventListener('pointerleave',()=>{if(!appsDropdown.contains(document.activeElement))setAppsOpen(false);});
appsDropdown.querySelector('.apps-section-link').addEventListener('focus',()=>{if(matchMedia('(hover:hover)').matches)setAppsOpen(true);});
appsDropdown.addEventListener('focusout',event=>{if(!appsDropdown.contains(event.relatedTarget))setAppsOpen(false);});
document.addEventListener('click',event=>{if(!appsDropdown.contains(event.target))setAppsOpen(false);});
document.addEventListener('keydown',event=>{
  if(event.key!=='Escape')return;
  if(!appsOptions.hidden){setAppsOpen(false);appsToggle.focus();}
  else if(menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}
});
document.querySelector('#app-link').href=miEnfermeroUrl;
window.healthtekAppearance.set(window.healthtekAppearance.get());
document.querySelector('#app-note').textContent='Sección del portal Health-Tek';
document.querySelector('#year').textContent=new Date().getFullYear();
document.querySelector('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('healthtek.oficial@gmail.com');document.querySelector('#copy-status').textContent='Correo copiado.';}catch{document.querySelector('#copy-status').textContent='Puedes seleccionar y copiar el correo de arriba.';}});
