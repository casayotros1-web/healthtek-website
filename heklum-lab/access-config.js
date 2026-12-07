// WEB-001: una sola fuente para la URL oficial de la aplicación. El valor se
// inyecta en compilación con VITE_HEKLUM_APP_URL; el respaldo es el dominio
// público aprobado. Nunca se publica un host interno, QA ni de preview.
const configured = import.meta.env?.VITE_HEKLUM_APP_URL;
export const webPortalUrl = (
  configured && configured.trim() ? configured.trim() : 'https://heklum.health-tek.net/'
).replace(/\/+$/, '') + '/';
// Set only verified, approved public HTTPS URLs. Null keeps each access disabled.
export const windowsDownloadUrl = null;