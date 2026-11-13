import './style.css';
import { webPortalUrl, windowsDownloadUrl } from './access-config.js';

const menu = document.querySelector('#menu');
const nav = document.querySelector('#navigation');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}

document.documentElement.classList.add('menu-ready');
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  if (menu.getAttribute('aria-expanded') !== 'true') return;
  setMenu(false);
  document.querySelector(link.hash).focus({ preventScroll: true });
}));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

document.querySelector('#copy-contact-email').addEventListener('click', async () => {
  const email = document.querySelector('.contact-email').textContent.trim();
  const status = document.querySelector('#contact-copy-status');
  try {
    await navigator.clipboard.writeText(email);
    status.textContent = 'Correo copiado.';
  } catch {
    status.textContent = 'Selecciona la dirección de correo para copiarla.';
  }
});

const flow = document.querySelector('.flow');
const flowDescription = document.createElement('p');
flowDescription.className = 'flow-description';
flowDescription.id = 'flow-description';
flowDescription.setAttribute('role', 'status');
const flowButtons = [...flow.children].map((stage, index) => {
  const [heading, description] = stage.children;
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = heading.textContent;
  button.setAttribute('aria-controls', flowDescription.id);
  button.setAttribute('aria-pressed', String(index === 0));
  if (index === 0) flowDescription.textContent = description.textContent;
  button.addEventListener('click', () => {
    flowButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    flowDescription.textContent = description.textContent;
  });
  stage.replaceChildren(button);
  return button;
});
flow.after(flowDescription);
flow.classList.add('interactive');

const captureDialog = document.querySelector('.capture-dialog');
const captureImage = captureDialog.querySelector('img');
const captureStatus = captureDialog.querySelector('[role="status"]');
let captureTrigger;

captureImage.addEventListener('load', () => {
  captureImage.hidden = false;
  captureStatus.hidden = true;
});
captureImage.addEventListener('error', () => {
  captureImage.hidden = true;
  captureStatus.textContent = 'No se pudo cargar la captura.';
});
captureDialog.querySelector('button').addEventListener('click', () => captureDialog.close());
captureDialog.addEventListener('close', () => captureTrigger?.focus());
document.querySelectorAll('[data-capture]').forEach(link => {
  if (typeof captureDialog.showModal !== 'function') return;
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    captureTrigger = link;
    captureDialog.querySelector('h2').textContent = link.dataset.title;
    captureImage.alt = link.querySelector('img').alt;
    captureImage.hidden = true;
    captureStatus.hidden = false;
    captureStatus.textContent = 'Cargando captura…';
    captureImage.src = link.href;
    captureDialog.showModal();
    captureDialog.scrollTop = 0;
    if (captureImage.complete && captureImage.naturalWidth) {
      captureImage.hidden = false;
      captureStatus.hidden = true;
    }
  });
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('reveal');
      observer.unobserve(entry.target);
    }
  }, { threshold: .12 });
  document.querySelectorAll('.product-frame, .diagram, .access-card').forEach(item => observer.observe(item));
}

function enableAccess(kind, url, message) {
  if (!url) return null;
  let destination;
  try {
    destination = new URL(url);
  } catch {
    return null;
  }
  const hostname = destination.hostname;
  const internalHost = !hostname.includes('.') || /^(?:\d|\[)/.test(hostname)
    || /(?:^|[.-])(?:localhost|qa|preview|staging|supabase)(?:[.-]|$)/i.test(hostname)
    || /\.(?:local|internal|test|invalid|example)\.?$/i.test(hostname);
  if (destination.protocol !== 'https:' || destination.username || destination.password
    || destination.port || internalHost) return null;

  const button = document.getElementById(kind + '-access');
  const link = document.createElement('a');
  link.className = button.className;
  link.id = button.id;
  link.textContent = button.textContent;
  link.href = destination.href;
  link.setAttribute('aria-describedby', kind + '-status');
  document.getElementById(kind + '-availability').textContent = 'Disponible';
  document.getElementById(kind + '-status').textContent = message;
  document.getElementById('faq-' + kind).textContent = message + ' Encuentra el enlace en la sección de acceso.';
  button.replaceWith(link);
  return link;
}

const webAccess = enableAccess('web', webPortalUrl, 'Acceso oficial para cuentas autorizadas por su laboratorio.');
enableAccess('windows', windowsDownloadUrl, 'Instalador oficial de HEKLUM Lab para Windows.');
if (webAccess) {
  const heroAccess = document.querySelector('.hero .text-link');
  heroAccess.href = webAccess.href;
  heroAccess.textContent = 'Acceder a la versión Web ↗';
  document.querySelector('.launch').textContent = 'Acceso web para usuarios autorizados';
}
