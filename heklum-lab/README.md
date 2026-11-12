# HEKLUM Lab en el portal Health-Tek

La sección informativa vive en `/heklum-lab/`. El build de la raíz integra esta página junto con Inicio, MiEnfermero y su ayuda. Comparte la preferencia Claro/Oscuro/Sistema del portal.

## Revisión local

Desde la raíz corporativa, ejecutar `npm run typecheck`, `npm run lint` y `npm run build`. Iniciar `npm run preview` y abrir `http://127.0.0.1:4174/heklum-lab/`. En PowerShell, usar `$env:PORTAL_BASE_URL='http://127.0.0.1:4174'` y `node scripts/verify.mjs` para comprobar la salida servida.

## Evidencia del producto

Se revisó en lectura el código y las pruebas de HEKLUM Lab en la revisión `cc5acd8`. Las referencias indican dónde se implementa cada capacidad y qué casos cubren las pruebas del repositorio. La revisión del portal no ejecuta esas pruebas contra la aplicación clínica.

| Área | Evidencia revisada |
| --- | --- |
| Organización, sucursal y permisos | `web/src/auth/AuthGate.tsx`, `web/src/modules/organization/MembersWorkspace.tsx`, `tests/branch-scope-db.test.mjs` |
| Pacientes, catálogo, solicitudes, cotizaciones, caja y órdenes | `PatientsWorkspace.tsx`, `CatalogWorkspace.tsx`, `RequestsWorkspace.tsx`, `OrdersWorkspace.tsx`, `tests/browser/requests.spec.ts`, `tests/browser/orders.spec.ts`, `tests/order-quote-payments-db.test.mjs` |
| Muestras y recepción | `web/src/modules/specimens/SpecimensWorkspace.tsx`, con planificación, impresión de etiquetas Code 39 y registro por etapa |
| Inventario central, por sucursal y mixto | `InventoryConfigPanel.tsx`, `InventoryWorkspace.tsx`, `tests/inventory-db.test.mjs`, pruebas de almacén y transferencias en `tests/browser/workspace.spec.ts` |
| Calidad y analizadores | `QualityWorkspace.tsx`, `MeasurementBoard.tsx`, `AnalyzersWorkspace.tsx`, `ReconciliationBoard.tsx`, `tests/technical-quality-analyzers-db.test.mjs` y `tests/browser/quality-analyzers.spec.ts`. Conexión real sujeta a validación de cada equipo |
| Resultados, informes y entrega | `ResultsWorkspace.tsx`, `ReportPrintView.tsx`, `PatientFollowupWorkspace.tsx`, `tests/results-db.test.mjs`, `tests/reports-db.test.mjs` y `tests/browser/results.spec.ts`. El registro de entrega requiere evidencia y destinatario autorizado |

### Recursos visuales

- `public/media/inicio.webp` proviene de `docs/evidence/ux-ui/desktop-mist-inicio.png` del frontend. El informe `docs/ux-ui-report.md` documenta sus cuentas y respuestas sintéticas.
- `public/media/solicitudes.webp` proviene de `docs/evidence/lis-058/centro-solicitudes-escritorio.png`. El paciente y folio visibles coinciden con los datos de prueba de `tests/browser/requests.spec.ts`.
- `public/media/laboratorio*.webp` y `public/media/revision-resultados.webp` son escenas generadas para el portal y se identifican en la página como ilustrativas.
- Sora se sirve localmente con su licencia OFL. Los archivos de la familia proceden de `@fontsource/sora`.

El frontend local devolvió la pantalla de acceso en una sesión anónima. Se usaron capturas archivadas que se pudieron revisar visualmente. La evidencia archivada de Calidad muestra el estado de verificación de acceso, por lo que la página usa esquemas para inventario y conciliación.

## Accesos y publicación

`access-config.js` conserva ambos destinos en `null`. Para activar Web, se requiere verificar en sesión anónima que la URL HTTPS oficial abre el inicio de sesión de producción. Para activar Windows, se requiere un instalador oficial autorizado para distribución pública. El paquete de evaluación documentado por HEKLUM no es ese instalador.

Después de la autorización expresa:

1. Revisar los cambios de `heklum-lab/` y ejecutar las comprobaciones locales de arriba.
2. Confirmar en Vercel el repositorio conectado, la rama de producción y el dominio del proyecto corporativo existente. Conservar la configuración y las demás aplicaciones.
3. Crear un commit con los cambios aprobados de `heklum-lab/`, subir una rama de revisión al repositorio corporativo y abrir el PR a la rama de producción confirmada.
4. Validar la vista previa de Vercel, incluidas las cuatro rutas del portal y ambos estados de acceso. Integrar el PR cuando corresponda y esperar a que el despliegue del proyecto corporativo termine correctamente.
5. Comprobar `https://healthtek-website.vercel.app/heklum-lab/` y las rutas de Inicio, MiEnfermero y Ayuda en el dominio corporativo.
