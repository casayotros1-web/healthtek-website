# WEB-001 · dominio oficial de la aplicación

Fecha: 2026-12-07

- URL oficial: `https://heklum.health-tek.net/`.
- Los accesos del portal (`Acceder`, `Contratar` y «Acceder a la versión Web») usan
  `heklum-lab/access-config.js`, alimentado por `VITE_HEKLUM_APP_URL`; el respaldo es el
  dominio oficial.
- `heklum-lab-oficial.vercel.app` queda como alias transitorio con redirección permanente
  (308) hacia el dominio oficial, conservando ruta y parámetros; `/api/*` no se redirige.
- Canonical, `og:url`, `sitemap.xml` y `robots.txt` del portal anuncian `https://health-tek.net`.
- Supabase Auth: `site_url` es el dominio oficial (verificado con un enlace de recuperación
  inválido, que vuelve al sitio oficial).
