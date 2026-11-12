export const officialAppUrl = 'https://mienfermero-oficial.vercel.app/'

export function WebDownload() {
  return (
    <article className="web-download">
      <span className="tile-icon" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18m-14-2.5h.01m3 0h.01" strokeLinecap="round" />
        </svg>
      </span>
      <h3>MiEnfermero Web</h3>
      <p>Accede desde tu teléfono o computadora sin descargar ninguna aplicación. Compatible con Android, iPhone, iPad y Windows.</p>
      <p className="web-access-note" id="web-access-note">
        Prelanzamiento restringido, reservado a cuentas de Vercel autorizadas por Health-Tek. MiEnfermero Oficial todavía no presta servicios a pacientes.
      </p>
      <a className="btn" href={officialAppUrl} aria-describedby="web-access-note">
        Usar MiEnfermero
      </a>
    </article>
  )
}

export function WebInstallGuide() {
  return (
    <>
      <details className="web-install-guide">
        <summary>Instalar o agregar a la pantalla de inicio</summary>
        <p>La instalación es opcional. Abre <a href={officialAppUrl}>MiEnfermero Oficial</a> y, una vez dentro, usa la opción de instalación de tu navegador si aparece. También puedes seguir estos pasos desde la página oficial.</p>
        <div className="web-install-platforms">
          <div>
            <h3>Android</h3>
            <p>En Chrome, abre el menú de tres puntos y toca <strong>Agregar a la pantalla principal</strong>. Elige <strong>Instalar</strong> o <strong>Crear acceso directo</strong>, según las opciones disponibles.</p>
          </div>
          <div>
            <h3>iPhone y iPad</h3>
            <p>En Safari, toca <strong>Compartir</strong> y elige <strong>Agregar a pantalla de inicio</strong>. Activa <strong>Abrir como app web</strong> si aparece y toca <strong>Agregar</strong>.</p>
          </div>
          <div>
            <h3>Computadora</h3>
            <p>En Chrome o Edge, busca el icono de instalación en la barra de direcciones o la opción para instalar el sitio en el menú. En Safari para Mac, elige <strong>Archivo → Agregar al Dock</strong>. Si tu navegador no ofrece estas opciones, puedes guardar la página en favoritos.</p>
          </div>
        </div>
      </details>
      <details className="web-install-guide">
        <summary>Desinstalar o quitar el acceso directo</summary>
        <p>Quitar MiEnfermero de tu dispositivo no borra tu cuenta.</p>
        <div className="web-install-platforms">
          <div>
            <h3>Android</h3>
            <p>Mantén pulsado el icono y elige <strong>Desinstalar</strong> si es una app o <strong>Quitar</strong> si es un acceso directo.</p>
          </div>
          <div>
            <h3>iPhone y iPad</h3>
            <p>Mantén pulsado el icono y elige la opción para eliminarlo de la pantalla de inicio. Confirma si el dispositivo te lo pide.</p>
          </div>
          <div>
            <h3>Computadora</h3>
            <p>Abre el menú de la app y elige <strong>Desinstalar</strong>, o búscala en las aplicaciones instaladas del navegador. En Mac, si la agregaste desde Safari, elimínala desde la carpeta Aplicaciones de tu usuario en Finder.</p>
          </div>
        </div>
      </details>
    </>
  )
}
