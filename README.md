# Health-Tek · Sitio corporativo

Proyecto activo: `C:\Projects\Health-Tek\Health-Tek-Website`.
Sitio hermano: `../MiEnfermero-Website`. No requiere la app móvil.

## Uso

- `npm ci`: instalar dependencias fijadas.
- `npm run dev`: vista local en http://127.0.0.1:5174/.
- `npm run build`: generar `dist/`.
- `npm run preview`: revisar `dist/` en http://127.0.0.1:4174/.
- `node preview-mienfermero.mjs`: servir el sitio hermano en el puerto 5173; requiere sus dependencias instaladas.

## Contenido

Sitio informativo de prelanzamiento en Colima. Misión, visión y valores son propuestas. Aviso de privacidad y términos están identificados como borradores pendientes de aprobación. No hay registro de interés habilitado ni servicios disponibles desde el sitio. Contacto público: healthtek.oficial@gmail.com.

Los enlaces de producto están en `config.js` e `index.html`. El selector Claro/Oscuro/Sistema conserva la preferencia en `healthtek.appearance.v1`. Los enlaces `data-appearance-link` transmiten la preferencia por URL; los orígenes conservan almacenamiento independiente.

## Conservación y publicación

No añadir cuentas, códigos de recuperación, variables de entorno, expedientes ni capturas de usuarios reales. Los respaldos y los informes locales se conservan fuera del repositorio. Revisar los archivos preparados, compilar y realizar push normal, sin forzar historial. Un push puede activar el despliegue del proveedor si existe integración.
