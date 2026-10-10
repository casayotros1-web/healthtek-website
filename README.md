# Health-Tek · Sitio corporativo

Ruta: C:\Projects\Health-Tech\healthtek-website
Vista local: http://127.0.0.1:5174/

## Uso
Desde esta carpeta:
- npm install
- npm run dev
- npm run build (salida en dist/)
- npm run preview (compilación en http://127.0.0.1:4174/)

## Contenido y enlace
Misión, visión y valores son propuestas pendientes de aprobación. MiEnfermero es la primera aplicación, aún por lanzarse. No se incluyen cifras, testimonios, domicilio, marcas futuras ni fechas de lanzamiento sin confirmar.

No se identificó una URL publicada verificable de MiEnfermero en los archivos fuente, la conversación recuperada ni una búsqueda pública. config.js contiene el enlace local http://localhost:5173/. Sustituirlo por la URL real verificada antes de publicar este sitio. La página identifica claramente el enlace como vista local.

Para servir el sitio existente de MiEnfermero sin cambiar sus archivos: node preview-mienfermero.mjs. Este servidor usa las dependencias del sitio existente y guarda toda caché en node_modules/.vite-mienfermero dentro de healthtek-website. No instala dependencias ni escribe archivos en website ni app.

## Identidad
Logos copiados desde website/public, sin modificar originales. Paleta verde, turquesa y azul profundo, tipografía del sistema con la misma cadena de fuentes que MiEnfermero. No se depende de fuentes externas.

## Comprobación
Instalación y compilación completadas. Respuesta HTTP 200 en ambos sitios. Revisión visual de escritorio y móvil de 390 px; menú abre/cierra al navegar; copiar correo funciona; logos cargan; no hay desbordamiento horizontal móvil. Enlaces de navegación y correo comprobados. Sin publicación externa.

## Apariencia (sin publicación)
Selector Claro / Oscuro / Predeterminado (sistema) en la barra superior. `public/appearance.js` se ejecuta antes del contenido: valida `appearance` de la URL, restaura `healthtek.appearance.v1` de localStorage y resuelve prefers-color-scheme. Sistema escucha cambios en tiempo real. Si el almacenamiento está bloqueado, la selección funciona durante la sesión.

Los enlaces marcados `data-appearance-link` transmiten la preferencia, incluyendo `system`, mediante `?appearance=light|dark|system`; el destino la guarda y elimina ese parámetro sin perder otros parámetros ni fragmentos. Solo se modifican los enlaces cruzados existentes, sin inventar direcciones públicas. Verificar las URLs locales antes del despliegue.

Las pestañas del MISMO origen (protocolo, hostname y puerto iguales) se sincronizan con el evento storage. Dominios, puertos diferentes y localhost/127.0.0.1 tienen almacenamiento independiente: las pestañas ya abiertas en el otro origen no se actualizan automáticamente. Al seguir un enlace cruzado reciben la elección actual. No existe servicio compartido fiable configurado; no se añade backend, iframe, cookies de terceros ni postMessage con destinos comodín. Los scripts de ambos sitios deben mantenerse idénticos.

Para revisar y guardar después: `git status`, `git diff`, `npm run build` (y `npm run lint` en MiEnfermero), luego agregar únicamente los archivos de este cambio, crear commit y hacer push a la rama deseada. No se ha realizado commit, push ni despliegue. Si Vercel despliega automáticamente al hacer push, revisar o pausar esa integración antes de subir.

Ajuste visual: fondos azul marino, superficies azul pizarra y verde en detalles. Los archivos *-mark.svg muestran el arte original completo con el lienzo blanco eliminado mediante filtro SVG; *-mark-dark.svg adapta su luminosidad al fondo oscuro. PNG originales intactos. Comprobado visualmente en escritorio claro/oscuro y builds correctos.
