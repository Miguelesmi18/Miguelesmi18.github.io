/* =====================================================================
   TEXTOS DE LA INTERFAZ · ES / EN
   data-i18n="clave"       → cambia el texto del elemento
   data-i18n-aria="clave"  → cambia su aria-label
   En JS: t('clave').  Los textos de contenido (proyectos, habilidades…)
   están en js/data.js, cada uno con su versión es/en.
   ===================================================================== */
window.I18N = {
  es: {
    title: 'Miguel Martínez Costa — Desarrollador junior',
    skip: 'Saltar al contenido',
    boot1: 'SYS.BOOT ▸ MMC',
    boot2: 'CARGANDO PERFIL… OK',
    introSkip: 'Saltar ▸ Esc',
    langGroup: 'Idioma',
    kicker: 'PORTADA',
    role: 'Desarrollador junior',
    pitch: 'Estudiante de 2.º de DAM en Barcelona. Construyo cosas que funcionan 24/7: mi propio servidor Linux con un agente de IA que vigila precios, con tests y CI. Programo en Java, C# y Python.',
    cv: 'CV en PDF', cvSoon: 'CV (pronto)', cvSoonTitle: 'El PDF todavía no está subido',
    navLabel: 'Secciones',
    m1: 'Proyectos', m2: 'Sobre mí', m3: 'Habilidades', m4: 'Experiencia', m5: 'Contacto',
    available: 'Disponible',
    s1k: 'Busco',         s1v: 'Prácticas de desarrollo',
    s2k: 'Horario',       s2v: 'Mañanas · hasta 4 h/día · L–V',
    s3k: 'Incorporación', s3v: 'Inmediata',
    s5k: 'Idiomas',       s5v: 'CA · ES nativos · EN B1',
    kNav: 'Navegar', kSel: 'Seleccionar', kBack: 'Volver',

    /* Componente lista + detalle */
    prev: 'Anterior', next: 'Siguiente',
    backMenu: 'Volver al menú', back: 'Volver',
    listLabel: 'Lista', detailLabel: 'Detalle',
    open: 'Abrir', soon: 'Pronto',
    copy: 'Copiar dirección', copied: '¡Copiada!', copyFail: 'Cópiala a mano',

    /* Proyectos */
    featured: 'Destacado',
    stType: 'Tipo', stStatus: 'Estado', stTeam: 'Equipo', stYear: 'Año',
    techTitle: 'Tecnologías', didTitle: 'Qué hice yo', challengeTitle: 'Reto técnico',
    archTitle: 'Arquitectura',
    viewCode: 'Ver código', viewGithub: 'Ver en GitHub', demo: 'Ver la web en vivo', live: 'En vivo',
    privateRepo: 'Repositorio privado del equipo · código disponible bajo petición',
    more: 'más', zoom: 'Ampliar captura', close: 'Cerrar',
    sumLink: 'Ver resumen en una página →', print: 'Imprimir / PDF',
    featHome: 'Proyecto destacado', featOpen: 'Ver proyecto →',
    shotPending: 'Captura o GIF pendiente', shotWhere: 'Súbela a',
    shotAlt: 'Captura de',
    /* Diagrama */
    dgDesc: 'Telegram se comunica con Hermes Agent y Gemini, que ejecutan scripts de Python con tareas programadas; estos consultan APIs REST y guardan los datos en SQLite. Todo corre en un Ubuntu Server encendido 24 horas. GitHub Actions ejecuta 72 tests de pytest.',
    dgServer: 'UBUNTU SERVER · 24 H', dgSecure: 'SSH CON CLAVES · FIREWALL',
    dgChat: 'chat', dgSkill: '+ Gemini · skill propia', dgScripts: 'Scripts Python',
    dgCron: 'tareas programadas', dgData: 'datos de precios', dgTests: '72 tests',
    /* Habilidades */
    techCount: n => n + (n === 1 ? ' tecnología' : ' tecnologías'),
    usedIn: 'Usado en', noProject: 'Usado fuera de estos proyectos',
    skillsNote: 'Pulsa un proyecto para ver dónde usé cada tecnología.',
    /* Sobre mí */
    photoAlt: 'Foto de Miguel Martínez Costa', cvDownload: 'Descargar mi CV (PDF)',
    /* Experiencia */
    work: 'Trabajo', study: 'Formación', seeProject: 'Proyecto intermodular',
  },
  en: {
    title: 'Miguel Martínez Costa — Junior developer',
    skip: 'Skip to content',
    boot1: 'SYS.BOOT ▸ MMC',
    boot2: 'LOADING PROFILE… OK',
    introSkip: 'Skip ▸ Esc',
    langGroup: 'Language',
    kicker: 'HOME',
    role: 'Junior developer',
    pitch: 'Second-year DAM student in Barcelona. I build things that run 24/7: my own Linux server with an AI agent that tracks prices, backed by tests and CI. I code in Java, C# and Python.',
    cv: 'CV (PDF)', cvSoon: 'CV (soon)', cvSoonTitle: 'The PDF is not uploaded yet',
    navLabel: 'Sections',
    m1: 'Projects', m2: 'About me', m3: 'Skills', m4: 'Experience', m5: 'Contact',
    available: 'Available',
    s1k: 'Looking for', s1v: 'Software development internship',
    s2k: 'Schedule',    s2v: 'Mornings · up to 4 h/day · Mon–Fri',
    s3k: 'Start',       s3v: 'Immediately',
    s5k: 'Languages',   s5v: 'Catalan & Spanish (native) · English B1',
    kNav: 'Navigate', kSel: 'Select', kBack: 'Back',

    prev: 'Previous', next: 'Next',
    backMenu: 'Back to menu', back: 'Back',
    listLabel: 'List', detailLabel: 'Details',
    open: 'Open', soon: 'Soon',
    copy: 'Copy address', copied: 'Copied!', copyFail: 'Copy it manually',

    featured: 'Featured',
    stType: 'Type', stStatus: 'Status', stTeam: 'Team', stYear: 'Year',
    techTitle: 'Tech stack', didTitle: 'What I did', challengeTitle: 'Technical challenge',
    archTitle: 'Architecture',
    viewCode: 'View code', viewGithub: 'View on GitHub', demo: 'See it live', live: 'Live',
    privateRepo: 'Private team repository · code available on request',
    more: 'more', zoom: 'Enlarge screenshot', close: 'Close',
    sumLink: 'See one-page summary →', print: 'Print / PDF',
    featHome: 'Featured project', featOpen: 'See project →',
    shotPending: 'Screenshot or GIF pending', shotWhere: 'Upload it to',
    shotAlt: 'Screenshot of',
    dgDesc: 'Telegram talks to Hermes Agent and Gemini, which run scheduled Python scripts; these query REST APIs and store the data in SQLite. Everything runs on an always-on Ubuntu Server. GitHub Actions runs 63 pytest tests.',
    dgServer: 'UBUNTU SERVER · 24/7', dgSecure: 'KEY-BASED SSH · FIREWALL',
    dgChat: 'chat', dgSkill: '+ Gemini · custom skill', dgScripts: 'Python scripts',
    dgCron: 'scheduled tasks', dgData: 'price data', dgTests: '72 tests',
    techCount: n => n + (n === 1 ? ' technology' : ' technologies'),
    usedIn: 'Used in', noProject: 'Used outside these projects',
    skillsNote: 'Select a project to see where I used each technology.',
    photoAlt: 'Photo of Miguel Martínez Costa', cvDownload: 'Download my CV (PDF)',
    work: 'Work', study: 'Education', seeProject: 'Capstone project',
  }
};
