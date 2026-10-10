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
