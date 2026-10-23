// Plain data, no app imports: the public website may consume the same articles.
export const HELP_VERSION = 3;
export const HELP_CATEGORIES = ['Primeros pasos','Solicitar un servicio','Para profesionales de enfermería','Verificación de identidad','Pagos','Expedientes y familia','Seguridad y SOS','Cuenta y privacidad'] as const;
export type HelpArticle = { id: string; category: typeof HELP_CATEGORIES[number]; title: string; steps: string[]; screenshots?: string[] };
export const HELP_ARTICLES: HelpArticle[] = [
 { id:'start',screenshots:["home","tutorial"],category:'Primeros pasos',title:'Crear y preparar mi cuenta',steps:['En Crear cuenta escribe tu correo y contraseña y confirma tu correo.','Elige Quiero recibir cuidados o Soy profesional de enfermería. Conserva una sola cuenta personal.','Completa los pasos de preparación; los datos guardados se recuperan al volver a iniciar sesión. Los textos legales pendientes no se consideran aceptados.'] },
 { id:'avatar',screenshots:["avatar"],category:'Primeros pasos',title:'Elegir o cambiar mi avatar',steps:['Elige una ilustración en el paso de perfil o en Cuenta. No necesitas subir tu foto.','Cada persona de cuidado puede elegir su propia ilustración.','El avatar se guarda en este dispositivo. Compartirlo entre cuentas/dispositivos requiere habilitación segura pendiente.'] },
 { id:'booking',screenshots:["search-home","schedule-type","directory","profile","request","booking"],category:'Solicitar un servicio',title:'Buscar y solicitar cuidados',steps:['Abre Buscar y elige Enfermeros para cuidados por hora o Servicios para un procedimiento único. En Enfermeros selecciona primero el tipo de horario; continúa con cuidado, domicilio, persona y fechas.','Revisa los profesionales disponibles y su perfil. Si no hay disponibilidad, prueba las alternativas de fecha y hora que conservan tu selección.','Revisa el resumen antes de solicitar. Consulta la respuesta y estado en Citas; la solicitud no significa que ya esté aceptada.'] },
 { id:'chat',screenshots:["chat"],category:'Solicitar un servicio',title:'Hablar con mi profesional',steps:['Abre Citas y entra a la cita o abre Chat.','El envío de mensajes depende del estado de la cita. Las conversaciones finalizadas pueden ser de solo lectura.','El profesional usa foto pública revisada cuando está disponible; el paciente usa ilustración. Una imagen no acredita verificación.'] },
 { id:'nurse',screenshots:["availability"],category:'Para profesionales de enfermería',title:'Preparar mi perfil profesional',steps:['Completa descripción, experiencia, documentos profesionales, servicios, precios, zonas y disponibilidad.','Los documentos privados son revisados por administración. Corrige los rechazos sin duplicar tu cuenta.','Una vez aprobado, encontrarás formación profesional continua. La preparación del perfil no te autoriza por sí sola a recibir servicios.'] },
 { id:'hybrid',category:'Para profesionales de enfermería',title:'Activar enfermería desde mi cuenta de paciente',steps:['En Cuenta abre ¿Eres profesional de enfermería? Únete a MiEnfermero.','Confirma tus datos y verifica tu teléfono para iniciar tu solicitud. Tu cuenta personal se conserva.','La solicitud reutiliza tu documento vigente y requiere una nueva prueba de vida. La verificación por SMS y de identidad requieren proveedores habilitados; no se confirma una verificación pendiente.'] },
 { id:'photo',screenshots:["photo"],category:'Para profesionales de enfermería',title:'Elegir mi foto profesional',steps:['En Cuenta selecciona Foto profesional o utiliza la cámara en móvil.','Usa una foto de frente, buena iluminación, fondo sencillo y sin filtros excesivos.','La vista previa es local. La publicación y almacenamiento seguro están pendientes de habilitación; no uses documentos privados como foto pública.'] },
 { id:'identity',category:'Verificación de identidad',title:'Qué significa cada verificación',steps:['La confirmación de correo acredita acceso al correo, no tu identidad.','La revisión administrativa de documentos es distinta de la verificación facial y prueba de vida. El proveedor facial todavía no está integrado.','La aprobación profesional depende de administración y de las reglas del servidor. No se simula verificación por completar la guía.'] },
 { id:'alternate',category:'Verificación de identidad',title:'Una persona no tiene teléfono o no puede hacerse selfie',steps:['No necesita crear una cuenta ni tener un teléfono para aparecer como persona de cuidado.','La verificación asistida o alternativa queda pendiente de un flujo seguro.','Menores y adultos representados necesitan acreditación legal independiente; el parentesco no acredita autoridad y no activa consentimiento.'] },
 { id:'payments',screenshots:["payments"],category:'Pagos',title:'Métodos de pago y cobros',steps:['Consulta Cuenta → Métodos de pago cuando necesites configurar el pago. No es obligatorio agregar tarjeta para preparar tu cuenta.','Revisa el precio y condiciones de la cita antes de confirmar.','Los métodos admitidos dependen de la plataforma; consulta Soporte ante un problema y evita compartir datos completos de tarjeta en el chat.'] },
 { id:'finance',screenshots:["finance"],category:'Pagos',title:'Finanzas del profesional',steps:['Abre Finanzas desde tu cuenta o Panel de control.','Selecciona el periodo para consultar ingresos, pagos y obligaciones según los datos disponibles.','Los avisos de comisión o restricciones conservan sus reglas. El tutorial y la aprobación del perfil no eliminan una restricción.'] },
 { id:'family',screenshots:["family","records"],category:'Expedientes y familia',title:'Agregar una persona de cuidado',steps:['En Expedientes/personas de cuidado elige Agregar persona y revisa los datos requeridos. El teléfono y correo no son una cuenta obligatoria.','Selecciona una ilustración y, si corresponde, un grupo familiar. Se mantienen las reglas de identidad y familia existentes.','Comprueba los datos antes de guardar. Las correcciones de datos protegidos se solicitan por Soporte. La captura clínica depende del consentimiento y permisos vigentes.'] },
 { id:'sos',screenshots:["sos"],category:'Seguridad y SOS',title:'Configurar seguridad y SOS',steps:['Como profesional, abre Cuenta → Seguridad, contactos y SOS.','Configura tus contactos y preferencias desde la pantalla disponible.','SOS conserva su flujo de emergencia real. El tutorial no activa incidentes ni envía alertas; revisa tu configuración antes de necesitarla.'] },
 { id:'recovery',category:'Cuenta y privacidad',title:'Recuperar acceso o reenviar confirmación',steps:['En Iniciar sesión abre la recuperación, o usa Reenviar confirmación si tu correo sigue pendiente.','Abre el enlace en el mismo dispositivo y entorno donde lo solicitaste para conservar el verificador de seguridad.','Si el enlace venció o ya se usó solicita uno nuevo. La entrega depende del correo configurado y debe validarse antes de producción.'] },
 { id:'privacy',category:'Cuenta y privacidad',title:'Privacidad y consentimiento',steps:['Consulta Privacidad desde Cuenta para revisar el estado de los documentos legales.','Los borradores no se aceptan y no acreditan consentimiento de salud.','La representación y consentimiento de otra persona necesitan acreditación independiente. Ningún avatar, tutorial o grupo familiar cambia estos permisos.'] },
];
export type HelpScreenshot = { id:string; files:{light:string;dark:string}; alt:string; caption:string; width:number; height:number };
export const HELP_SCREENSHOTS: Record<string, HelpScreenshot> = {
  "home": {
    "id": "home",
    "files": {
      "light": "patient-home-light.png",
      "dark": "patient-home-dark.png"
    },
    "alt": "Panel de control con datos sintéticos",
    "caption": "Panel de control de paciente.",
    "width": 390,
    "height": 843
  },
  "avatar": {
    "id": "avatar",
    "files": {
      "light": "patient-avatar-selection-light.png",
      "dark": "patient-avatar-selection-dark.png"
    },
    "alt": "Cuenta y selector de avatar",
    "caption": "El avatar se guarda en el dispositivo.",
    "width": 390,
    "height": 843
  },
  "directory": {
    "id": "directory",
    "files": {
      "light": "patient-nurse-directory-light.png",
      "dark": "patient-nurse-directory-dark.png"
    },
    "alt": "Directorio real con fotografía profesional pendiente y datos públicos",
    "caption": "Solo se muestran profesionales elegibles y datos públicos.",
    "width": 390,
    "height": 843
  },
  "profile": {
    "id": "profile",
    "files": {
      "light": "patient-nurse-profile-light.png",
      "dark": "patient-nurse-profile-dark.png"
    },
    "alt": "Cabecera y datos de un profesional ficticio",
    "caption": "Perfil de demostración; la imagen no acredita identidad.",
    "width": 390,
    "height": 843
  },
  "request": {
    "id": "request",
    "files": {
      "light": "patient-service-request-light.png",
      "dark": "patient-nurses-request-dark.png"
    },
    "alt": "Formulario real para solicitar un servicio",
    "caption": "Revisa los datos antes de enviar la solicitud.",
    "width": 390,
    "height": 843
  },
  "booking": {
    "id": "booking",
    "files": {
      "light": "patient-booking-arrived-light.png",
      "dark": "patient-booking-arrived-dark.png"
    },
    "alt": "Detalle de una cita aceptada",
    "caption": "La aceptación y el inicio del servicio son etapas distintas.",
    "width": 390,
    "height": 843
  },
  "chat": {
    "id": "chat",
    "files": {
      "light": "patient-booking-chat-light.png",
      "dark": "patient-booking-chat-dark.png"
    },
    "alt": "Chat con identidad agrupada por remitente",
    "caption": "Mensajes ficticios de una cita de demostración.",
    "width": 390,
    "height": 843
  },
  "photo": {
    "id": "photo",
    "files": {
      "light": "nurse-professional-photo-light.png",
      "dark": "nurse-professional-photo-dark.png"
    },
    "alt": "Selector de foto profesional con publicación pendiente",
    "caption": "La selección de foto y su publicación son pasos distintos; la publicación sigue pendiente.",
    "width": 390,
    "height": 843
  },
  "availability": {
    "id": "availability",
    "files": {
      "light": "nurse-availability-light.png",
      "dark": "nurse-availability-dark.png"
    },
    "alt": "Pantalla de disponibilidad profesional",
    "caption": "Configura los horarios desde tu cuenta profesional.",
    "width": 390,
    "height": 843
  },
  "en-route": {
    "id": "en-route",
    "files": {
      "light": "nurse-en-route-light.png",
      "dark": "nurse-en-route-dark.png"
    },
    "alt": "Detalle con estado En camino y botón Llegué",
    "caption": "Estado compartido de traslado en una cita sintética de Staging; sin ubicación en vivo.",
    "width": 390,
    "height": 244
  },
  "arrived": {
    "id": "arrived",
    "files": {
      "light": "nurse-arrived-light.png",
      "dark": "nurse-arrived-dark.png"
    },
    "alt": "Detalle con estado Llegué",
    "caption": "La llegada se comparte con el paciente; el servicio sigue sujeto a la verificación de inicio.",
    "width": 390,
    "height": 843
  },
  "payments": {
    "id": "payments",
    "files": {
      "light": "patient-payments-light.png",
      "dark": "patient-payments-dark.png"
    },
    "alt": "Métodos de pago en la versión web",
    "caption": "La gestión de tarjetas requiere la app móvil.",
    "width": 390,
    "height": 843
  },
  "finance": {
    "id": "finance",
    "files": {
      "light": "nurse-finance-light.png",
      "dark": "nurse-finance-dark.png"
    },
    "alt": "Resumen de finanzas del profesional",
    "caption": "Los datos dependen de los registros disponibles.",
    "width": 390,
    "height": 843
  },
  "family": {
    "id": "family",
    "files": {
      "light": "patient-family-light.png",
      "dark": "patient-family-dark.png"
    },
    "alt": "Grupo familiar y persona propia de cuidado",
    "caption": "El grupo familiar no acredita representación legal ni consentimiento.",
    "width": 390,
    "height": 843
  },
  "records": {
    "id": "records",
    "files": {
      "light": "patient-vitals-charts-light.png",
      "dark": "patient-vitals-charts-dark.png"
    },
    "alt": "Sección de signos vitales sin registros",
    "caption": "Estado vacío real: no hay mediciones ni gráficas pobladas en esta cuenta sintética.",
    "width": 390,
    "height": 843
  },
  "sos": {
    "id": "sos",
    "files": {
      "light": "nurse-sos-light.png",
      "dark": "nurse-sos-dark.png"
    },
    "alt": "Preferencias de seguridad y SOS",
    "caption": "Esta captura no activa incidentes ni envía alertas.",
    "width": 390,
    "height": 843
  },
  "operations": {
    "id": "operations",
    "files": {
      "light": "admin-operations-light.png",
      "dark": "admin-operations-dark.png"
    },
    "alt": "Panel administrativo de operaciones",
    "caption": "Solo administración puede acceder a estas herramientas.",
    "width": 390,
    "height": 843
  },
  "tutorial": {
    "id": "tutorial",
    "files": {
      "light": "patient-tutorial-light.png",
      "dark": "patient-tutorial-dark.png"
    },
    "alt": "Ejemplo real de tutorial sobre el inicio",
    "caption": "El tutorial se puede omitir y repetir desde Ayuda.",
    "width": 390,
    "height": 843
  },
  "search-home": {
    "id": "search-home",
    "alt": "Búsqueda guiada real de MiEnfermero",
    "caption": "Captura real con datos ficticios de Staging.",
    "files": {
      "light": "patient-search-home-light.png",
      "dark": "patient-search-home-dark.png"
    },
    "width": 390,
    "height": 843
  },
  "schedule-type": {
    "id": "schedule-type",
    "alt": "Búsqueda guiada real de MiEnfermero",
    "caption": "Enfermeros permite elegir cuidado único, continuo o varias fechas.",
    "files": {
      "light": "patient-search-schedule-type-light.png",
      "dark": "patient-search-schedule-type-dark.png"
    },
    "width": 390,
    "height": 843
  }
};
HELP_ARTICLES.push(
 {id:'travel',screenshots:['en-route','arrived'],category:'Solicitar un servicio',title:'Voy en camino y Llegué',steps:['El profesional abre el detalle de una cita aceptada y marca Voy en camino; después puede marcar Llegué.','Son estados manuales de traslado, sin GPS ni mapa en vivo. Llegué no inicia ni completa el servicio: se conserva la verificación de inicio y las reglas del servidor.','Cuando el traslado compartido está habilitado, paciente y administración pueden consultar el estado en la cita. Las notificaciones push requieren que esté disponible el servicio de entrega; marcar un estado no garantiza una notificación push.']},
 {id:'admin',screenshots:['operations'],category:'Cuenta y privacidad',title:'Herramientas de administración',steps:['Las herramientas administrativas se muestran únicamente a cuentas autorizadas.','Operaciones permite consultar las reservas accesibles y su estado de traslado cuando está habilitado.','Las capturas de esta guía usan datos ficticios y no muestran información de usuarios reales.']}
);
export function searchHelp(query: string, category?: string) {
 const normalized = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const terms = normalized(query).trim().split(/\s+/).filter(Boolean);
 return HELP_ARTICLES.filter(article => (!category || article.category === category) && terms.every(term => normalized([article.title,...article.steps].join(' ')).includes(term)));
}
