# HEKLUM-Lab: sitio informativo

Fuente web integrada en el repositorio corporativo, independiente del sistema de laboratorio y de la app móvil. El proyecto histórico de C:/Projects/Health-Tech/HEKLUM-Lab conserva la misma corrección para su servidor en 5175.

`npm run build:lab` desde el corporativo genera public/heklum-lab. `npm run build` reconstruye el laboratorio antes de compilar el corporativo. No copiar builds manualmente. El resultado se sirve en /heklum-lab/.

El bootstrap síncrono en index.html y public/appearance.js deben mantenerse iguales. Preferencia HEKLUM separada por clave; enlaces compatibles transmiten appearance. Logos procedentes de HEKLUM-Lab-Synapse-final.zip; no existe una variante oscura en el ZIP, por lo que se conserva una superficie clara.

Cuestionario sin URL verificada y deshabilitado. No hay precios, promesas de integración ni validación clínica. Sin autorización de publicación.

## Descarga y acceso web (26 de octubre de 2026)

La sección `#accesos` ofrece exclusivamente descarga para Windows y acceso al LIS en navegador. Ambos controles permanecen deshabilitados con “Próximamente”, también sin JavaScript.

`access-config.js` centraliza `windowsDownloadUrl` y `webPortalUrl`, inicialmente `null`. Sustituirlos solo por URLs HTTPS públicas verificadas y aprobadas; reconstruir y revisar antes de publicar. Cada acceso se habilita de forma independiente, abre en otra pestaña con `noopener noreferrer` y actualiza su mensaje de disponibilidad. No utilizar rutas locales, artefactos temporales de CI ni URLs de evaluación como distribución pública.

Investigación: el sitio unificado no contiene destinos aprobados. `C:/Projects/Health-Tek/HEKLUM-Lab/docs/windows.md` documenta un paquete de evaluación sin firma y artefactos temporales, sin releases públicas. La documentación de desarrollo solo indica servidores locales. No se conectó ningún destino inferido.
