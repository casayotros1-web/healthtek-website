import SiteBrand from './SiteBrand'
import HelpPage from './HelpPage'
import registration from './interest-registration.json'
import { useEffect, useRef, useState } from 'react'
import AppearanceSelector from './AppearanceSelector'
import { officialAppUrl, WebDownload, WebInstallGuide } from './WebDownload'
import './App.css'
import hero from './assets/hero-martha-aprobado.png'
const stepsPatient = [['Solicita el servicio','Elige el tipo de cuidado, domicilio, fecha y horario.'],['Revisa la solicitud','Consulta el perfil del profesional y los detalles de la visita.'],['Da seguimiento','Mantente al tanto del estado del servicio y conserva tu historial.']]
const stepsNurse = [['Recibe solicitudes','Consulta solicitudes según tu zona, horario y servicios ofrecidos.'],['Organiza tu agenda','Gestiona visitas, datos necesarios del paciente y ubicación desde un solo lugar.'],['Da seguimiento al servicio','Consulta los servicios programados y registra su finalización.']]
function Steps({items}:{items:string[][]}) { return <ol className="steps-list">{items.map(([a,b],i)=><li key={a}><span>{i+1}</span><div><strong>{a}</strong><p>{b}</p></div></li>)}</ol> }
function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  return (
    <header className="header" onKeyDown={event => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <div className="container nav">
        <SiteBrand />
        <button
          ref={menuButton}
          className="mobile-menu"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="navigation"
          onClick={() => setMenuOpen(open => !open)}
        >
          Menú
        </button>
        <AppearanceSelector />
        <nav
          id="navigation"
          aria-label="Navegación principal"
          className={menuOpen ? 'open' : ''}
          onClick={event => {
            if ((event.target as HTMLElement).closest('a')) setMenuOpen(false)
          }}
        >
          <a href="#funciona">Cómo funciona</a>
          <a href="#seguridad">Seguridad</a>
          <a href="#enfermeros">Únete</a>
          <a href="#descargas">Descargas</a>
          <a className="btn nav-app-button" href={officialAppUrl} aria-describedby="web-access-note">Usar MiEnfermero</a>
          <a href="#contacto">Contacto</a>
          <a href="#preguntas">Preguntas</a>
          <a href="/mienfermero/ayuda/">Ayuda</a>
        </nav>
      </div>
    </header>
  )
}

function App() {
  const [year] = useState(() => new Date().getFullYear())

  useEffect(() => {
    // Deep links can load before React has rendered their target.
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return window.location.pathname.replace(/\/$/, '') === '/mienfermero/ayuda' ? <HelpPage /> : <><a className="skip" href="#contenido">Ir al contenido</a><SiteHeader /><main id="contenido" tabIndex={-1}><section id="inicio" tabIndex={-1} className="hero"><div className="container hero-grid"><div><span className="pill">PRELANZAMIENTO · COLIMA, MÉXICO</span><h1>Cuidado profesional en casa.</h1><p className="lead">MiEnfermero, una aplicación de Health-Tek, conectará a pacientes y familias con profesionales de enfermería para solicitar atención a domicilio, organizar visitas y dar seguimiento a los servicios.</p><div className="actions"><a className="btn" href="#descargas">Disponibilidad prevista</a><a className="btn btn-light" href="#funciona">Conocer el proyecto</a></div><div className="mini-grid"><article><b>Atención en casa</b><p>Solicitudes de cuidados a domicilio.</p></article><article><b>Perfiles profesionales</b><p>Información del personal disponible.</p></article><article><b>Seguimiento simple</b><p>Agenda, horarios y estado del servicio.</p></article></div></div><figure className="hero-art"><img src={hero} alt="Profesional de enfermería atendiendo a una persona mayor en casa, junto a una vista ilustrativa de una aplicación móvil"/><figcaption>Imagen promocional ilustrativa. Los valores mostrados no corresponden a registros clínicos reales.</figcaption></figure></div></section><section id="funciona" tabIndex={-1} className="how"><div className="container"><h2>Una app para coordinar cuidados sin complicaciones.</h2><p className="section-intro">Experiencia prevista, sujeta a pruebas y validación; aún no disponible. Está pensada para dos necesidades: que el paciente solicite ayuda con confianza y que el profesional de enfermería gestione sus servicios con orden.</p><div className="two-cols"><article className="panel"><h3>Para pacientes y familias</h3><Steps items={stepsPatient}/></article><article className="panel"><h3>Para enfermeros</h3><Steps items={stepsNurse}/></article></div></div></section><section id="seguridad" tabIndex={-1} className="security"><div className="container"><h2>Confianza para el cuidado diario.</h2><p className="section-intro">Estos son objetivos de diseño en preparación. No se afirma una certificación ni que los perfiles o los controles de seguridad ya estén validados.</p><div className="four-cols"><article><span className="tile-icon"><img src="/mienfermero/original-icon-1.svg" alt="" /></span><h3>Perfiles y datos claros</h3><p>Información profesional para tomar decisiones antes de solicitar un servicio.</p></article><article><span className="tile-icon"><img src="/mienfermero/original-icon-2.svg" alt="" /></span><h3>Seguimiento del servicio</h3><p>Agenda, estado de visita e historial en un mismo lugar.</p></article><article><span className="tile-icon"><img src="/mienfermero/original-icon-3.svg" alt="" /></span><h3>Privacidad cuidada</h3><p>Diseño orientado a proteger información sensible y gestionar el acceso.</p></article><article><span className="tile-icon"><img src="/mienfermero/original-icon-4.svg" alt="" /></span><h3>Operaciones ordenadas</h3><p>Herramientas para coordinar disponibilidad, citas y comunicación.</p></article></div><div className="banner"><div><h2>MiEnfermero, próximamente.</h2><p>Estamos preparando el lanzamiento de la primera aplicación de Health-Tek.</p></div><a className="btn btn-white" href="#descargas">Ver plataformas</a></div></div></section><section id="enfermeros" tabIndex={-1} className="nurse-join" aria-labelledby="nurse-join-title"><div className="container nurse-join-grid"><div><span className="pill">PARA PROFESIONALES DE ENFERMERÍA</span><h2 id="nurse-join-title">¿Eres profesional de enfermería?<br/>Conoce el prelanzamiento en Colima.</h2><p className="section-intro">Estamos preparando una propuesta para profesionales de enfermería en Colima, México. La app está pensada para que puedas organizar tu agenda, recibir solicitudes y dar seguimiento a tus servicios.</p><div className="actions"><button className="btn disabled" type="button" disabled={!registration.enabled} aria-describedby="nurse-download-note">Registro de interés · Aún no habilitado</button><a className="btn btn-light" href="mailto:healthtek.oficial@gmail.com?subject=Consulta%20general%20sobre%20MiEnfermero">¿Tienes dudas? Escríbenos</a></div><p id="nurse-download-note" className="nurse-join-note">El contacto por correo es para consultas generales; no confirma registro, contratación ni aceptación. No envíes cédulas, identificaciones, expedientes ni datos de pacientes. El registro se habilitará después de aprobar el aviso de privacidad y su mecanismo de consentimiento.</p></div><aside className="nurse-join-card" aria-label="Cómo unirte"><span className="nurse-join-symbol" aria-hidden="true">＋</span><h3>Tu vocación, más cerca de quienes la necesitan.</h3><p>Conoce las plataformas en las que estará disponible MiEnfermero o escríbenos para saber más sobre cómo participar.</p><a className="email" href="mailto:healthtek.oficial@gmail.com?subject=Dudas%20para%20profesionales%20de%20enfermer%C3%ADa">healthtek.oficial@gmail.com ↗</a></aside></div></section><section id="descargas" tabIndex={-1} className="downloads"><div className="container"><h2>Descargas</h2><p className="section-intro">Abre el prelanzamiento web en tu navegador. Las aplicaciones para Android, iOS y Windows están en preparación.</p><div className="three-cols download-grid"><article><span className="tile-icon"><img src="/mienfermero/original-icon-5.svg" alt="" /></span><h3>Android</h3><p>Próximamente para teléfonos y tabletas Android.</p><span className="platform-status">Próximamente</span></article><article><span className="tile-icon"><img src="/mienfermero/original-icon-6.svg" alt="" /></span><h3>iOS</h3><p>Estamos preparando la versión para iPhone.</p><span className="platform-status">Próximamente</span></article><article><span className="tile-icon"><img src="/mienfermero/original-icon-7.svg" alt="" /></span><h3>Windows</h3><p>Versión de escritorio orientada a la administración y coordinación.</p><span className="platform-status">Próximamente</span></article><WebDownload /></div><WebInstallGuide /></div></section><section id="preguntas" tabIndex={-1} className="how"><div className="container"><h2>Preguntas frecuentes.</h2><div className="public-faq"><details><summary>¿Ya puedo solicitar un servicio?</summary><p>MiEnfermero está en preparación para su lanzamiento inicial en Colima. La fecha y cobertura operativa están por confirmar.</p></details><details><summary>¿Puedo registrarme como profesional?</summary><p>El registro de interés aún no está habilitado. La apertura se anunciará cuando estén revisados el canal y la información de privacidad.</p></details><details><summary>¿Dónde puedo conocer la aplicación?</summary><p>El centro de ayuda contiene una guía y capturas de demostración de la versión en desarrollo.</p><a href="/mienfermero/ayuda/">Ver la guía y las capturas</a></details><details className="supplemental-information"><summary>¿Qué significa que MiEnfermero esté en prelanzamiento?</summary><p>Estamos preparando la propuesta y sus plataformas. Las funciones previstas requieren pruebas y validación; todavía no se pueden solicitar servicios ni registrar profesionales desde este portal.</p></details><details className="supplemental-information"><summary>¿Cómo puedo hacer una consulta general?</summary><p>Escribe a healthtek.oficial@gmail.com. Este correo no realiza registros. No envíes documentos profesionales ni información de pacientes.</p></details></div></div></section><section id="contacto" tabIndex={-1} className="contact"><div className="container two-cols"><article className="panel"><h3>Contacto</h3><p>¿Te interesa MiEnfermero como paciente, profesional de enfermería o institución? Escríbenos a nuestro correo oficial.</p><a className="email" href="mailto:healthtek.oficial@gmail.com">✉ &nbsp; healthtek.oficial@gmail.com</a></article><article className="panel blue"><h3>Listos para crecer.</h3><p>Health-Tek desarrolla soluciones digitales para acercar el cuidado a las personas. MiEnfermero es nuestra primera aplicación.</p><p>El lanzamiento inicial previsto es en Colima, México. La fecha y la cobertura operativa aún están por confirmar.</p><a className="btn" data-appearance-link href="/">Conocer Health-Tek ↗</a></article></div></section></main><footer><div className="container foot"><a className="brand" data-appearance-link href="/" aria-label="Ir a la página principal de Health-Tek"><span className="mark healthtek-logo"><img src="/mienfermero/healthtek-mark.svg" alt="" /></span><strong>Health-Tek</strong></a><nav><a href="#funciona">Cómo funciona</a><a href="#seguridad">Seguridad</a><a href="#enfermeros">Únete</a><a href="#descargas">Descargas</a><a href="#contacto">Contacto</a><a href="#preguntas">Preguntas</a><a href="/mienfermero/ayuda/">Ayuda</a></nav><span>© {year} Health-Tek. Todos los derechos reservados.</span><div className="legal-links"><p>Documentación de privacidad en revisión. Registro no habilitado.</p></div></div></footer></>}
export default App
