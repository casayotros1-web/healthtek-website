# Portal unificado Health-Tek

Un solo repositorio corporativo: `EvanDmbacher/healthtek-website`.

| Sección | Ruta | Fuente |
|---|---|---|
| Inicio | `/` | `index.html`, `main.js`, `style.css` |
| MiEnfermero | `/mienfermero/` | `mienfermero/` |
| Ayuda de MiEnfermero | `/mienfermero/ayuda/` | `mienfermero/src/HelpPage.tsx` |
| HEKLUM-Lab | `/heklum-lab/` | `heklum-lab/` |

La cabecera muestra solo Health-Tek en Inicio, Health-Tek y MiEnfermero en MiEnfermero/Ayuda, y Health-Tek y HEKLUM-Lab en Laboratorio. Los logos son enlaces reales y conservan el historial del navegador; se elimina la barra de pestañas superior. Cada producto conserva sus estilos, imágenes y navegación interna. La preferencia Claro/Oscuro/Sistema usa la clave común `healthtek.appearance.v1`.

## Compilación y pruebas

Desde la raíz: `npm ci`, `npm run build`, `npm run lint`.
`npm run typecheck` comprueba los archivos TypeScript de la web de MiEnfermero.
`npm run preview` sirve la salida de producción en el puerto 4174.
Con esa vista previa iniciada, `PORTAL_BASE_URL=http://127.0.0.1:4174 node scripts/verify.mjs` verifica todos los archivos compilados y las rutas principales. En PowerShell se establece la variable con `$env:PORTAL_BASE_URL='http://127.0.0.1:4174'`.

El build de la raíz genera las tres secciones en `dist/`. También crea una entrada HTML independiente para la ayuda, con su URL canónica. No se necesitan aplicaciones móviles ni el sistema LIS para compilar estas páginas. Las fuentes de ayuda son autónomas y las capturas contienen datos de demostración.

## Despliegue existente en Vercel

Usar exclusivamente el proyecto corporativo existente, conectado a `EvanDmbacher/healthtek-website`. Framework: **Vite**. Root Directory: **./** (campo vacío equivale a la raíz). Output Directory: **dist**. Build: **npm run build**. Rama de producción: **main**.

`vercel.json` declara framework, build, salida, CSP y rutas. La raíz del proyecto, el repositorio conectado y la rama de producción deben verificarse en la cuenta de Vercel antes de push/despliegue. La configuración local no acredita esos ajustes privados.

No desplegar por separado la subcarpeta `mienfermero`. La instalación, el archivo de dependencias fijadas y la configuración de publicación se centralizan en la raíz corporativa. El dominio antiguo de MiEnfermero no se cambia ni elimina automáticamente; una redirección desde ese proyecto requiere revisar su configuración por separado.

## Legal y registro

Registro desactivado en ambos productos. Se conserva la URL previamente identificada de Google Forms solo en configuración, sin enlace público ni iframe. Faltan revisión de campos, recepción, consentimiento, permisos y conservación, más aprobación legal y de activación. No se inventó ningún cuestionario de HEKLUM-Lab.

Los borradores legales permanecen en los originales y respaldos. Se excluyen de `public/` y de la salida. La compilación falla si reaparecen los nombres de borrador conocidos o se habilitan los indicadores de registro. La CSP bloquea envío de formularios e iframes. Este portal ofrece información de proyectos en preparación, sin afirmar disponibilidad comercial ni controles certificados.

## Preservación

Base corporativa: commit `53f10f65648662d2d546d01b1fa8d85a6b372ce7`, más fuentes preparadas en la entrega del 22 de octubre de 2026. MiEnfermero procede de la entrega validada basada en `1607a12` y sus cambios locales aprobados. No se modificaron los repositorios originales de Windows ni aplicaciones móviles. Conservar sus respaldos y los parches antes de actualizar cualquier copia activa.
