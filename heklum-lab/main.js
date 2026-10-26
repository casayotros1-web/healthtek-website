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
