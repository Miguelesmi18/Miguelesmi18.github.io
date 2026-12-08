/* =====================================================================
   DATOS DEL PORTAFOLIO
   Todo el contenido (proyectos, habilidades, experiencia, enlaces…) vive
   aquí. Lo usan:
     - js/main.js                 → la web interactiva
     - tools/generar-resumen.mjs  → el resumen sin JavaScript / impresión
   Si cambias algo aquí, ejecuta:  node tools/generar-resumen.mjs

   Textos traducibles: { es: '…', en: '…' }.
   "[RELLENAR]" marca datos que faltan: se ven resaltados en la web para
   que no se te olviden. NO inventes datos: rellénalos tú.
   ===================================================================== */
(function (root) {

  /* ---------- MODO DE LA WEB ----------
     'publicacion' → lo que falte ([RELLENAR], capturas, CV…) se OCULTA.
                     Es el modo para publicar y mandar a empresas.
     'borrador'    → se ve todo lo que falta, resaltado, y arriba aparece una
                     barra "BORRADOR · faltan N datos" con la lista.
     Tras cambiarlo, ejecuta:  node tools/generar-resumen.mjs              */
  const MODO = 'publicacion';   // o 'borrador'

  const TODO = '[RELLENAR]';

  /* ---------- Archivos que subes tú (pon true cuando existan) ---------- */
  const CV = {
    url: 'assets/cv/CV_Miguel_Martinez_Costa.pdf',
    ready: true             // CV público (lleva teléfono: las empresas suelen llamar)
  };
  const PHOTO = {
    url: 'assets/img/foto.webp',
    ready: false            // TODO: true si subes una foto (cuadrada, ~600×600)
  };

  /* ---------- Repositorios ----------
     Una URL, una lista de { url, label } si hay varios repos, o null si
     el repositorio es privado (se muestra "Repositorio privado del equipo"). */
  const GH = 'https://github.com/Miguelesmi18';
  const REPOS = {
    'vigia-precios':    GH + '/vigia-precios',
    'proyectada':       null,   // privado por decisión del equipo (ProyectadaPriv)
    'fruit-catcher':    GH + '/Fruit-Catcher-Java-Swing-MySQL-',
    'football-manager': [
      { url: GH + '/FootballManager-DAM1-APP', label: { es: 'Código de la app', en: 'App code' } },
      { url: GH + '/Web-Football-Manager',     label: { es: 'Código de la web', en: 'Web code' } }
    ]
  };

  /* ---------- Email "ofuscado": se monta por partes ---------- */
  const EMAIL = ['costamarmi18', 'gmail.com'].join('@');

  /* =============================== PROYECTOS ===============================
     img: true cuando exista assets/img/proyectos/<id>.webp (1600×900, 16:9)
     demo: URL de la demo o null (si es null no se muestra el botón)        */
  const PROJECTS = [
    {
      id: 'vigia-precios', icon: 'i-bot', c: '#5FE3FF', featured: true, diagram: true,
      // Texto corto para la tarjeta de la portada (máx. ~60 caracteres; se lee entero, sin recortes)
      teaser: { es: 'Agente de IA que me avisa por Telegram de ofertas reales', en: 'AI agent that alerts me on Telegram about real deals' },
      name: { es: 'Vigía de precios con IA', en: 'AI price watcher' },
      type: { es: 'Personal', en: 'Personal' },
      status: { es: 'En marcha 24 h', en: 'Running 24/7' },
      team: { es: 'Individual', en: 'Solo' },
      year: '2026',
      cardTech: ['Python', 'Hermes Agent', 'SQLite'],
      tech: ['Python', 'Hermes Agent', 'Gemini API', 'SQLite', 'matplotlib', 'Ubuntu Server', 'pytest', 'GitHub Actions'],
      problem: {
        es: 'Un agente de IA que vigila los precios de lo que sigo y me avisa por Telegram de las ofertas reales, descartando las falsas.',
        en: 'An AI agent that watches the prices of what I follow and pings me on Telegram about real deals, filtering out fake ones.'
      },
      did: {
        es: [
          'Configuré Hermes Agent (Nous Research) con Gemini para hablar con él por Telegram, con una skill propia que consulta mis precios.',
          'Programé en Python las tareas que Hermes ejecuta 4 veces al día y cada lunes: avisos de ofertas nuevas (sin repetir), detector de ofertas falsas y resumen semanal con gráfica.',
          'Conecté APIs REST oficiales (IsThereAnyDeal, GG.deals y SerpApi), sin scraping, y guardo el historial de precios en SQLite.',
          'Monté el servidor 24 h en un portátil reciclado con Ubuntu Server (SSH con claves y firewall) y lo cubrí con 72 tests de pytest en GitHub Actions.'
        ],
        en: [
          'Set up Hermes Agent (Nous Research) with Gemini so I can talk to it on Telegram, with a custom skill that queries my prices.',
          'Wrote the Python tasks Hermes runs 4 times a day and every Monday: alerts for new deals (no repeats), a fake-deal detector and a weekly summary with a chart.',
          'Connected official REST APIs (IsThereAnyDeal, GG.deals and SerpApi), no scraping, and store the price history in SQLite.',
          'Run the 24/7 server on a recycled laptop with Ubuntu Server (key-based SSH and firewall), covered by 72 pytest tests on GitHub Actions.'
        ]
      },
      challenge: {
        es: 'Distinguir una rebaja real de una falsa. El detector compara cada precio con el historial guardado en SQLite y aplica tres comprobaciones: la regla europea de los 30 días (Omnibus), si el precio se infló justo antes de la «rebaja» y el mínimo histórico. Además, las tareas automáticas se ejecutan sin pasar por la IA, así que el modelo solo se usa cuando le hago una pregunta.',
        en: 'Telling a real discount from a fake one. The detector compares each price with the history stored in SQLite and runs three checks: the EU 30-day rule (Omnibus), whether the price was inflated just before the "discount", and the all-time low. Scheduled tasks also run without going through the AI, so the model is only used when I ask it something.'
      },
      demo: null, img: true
    },
    {
      id: 'proyectada', icon: 'i-kanban', c: '#2F7DE1',
      name: { es: 'PROYECTADA', en: 'PROYECTADA' },
      type: { es: 'Intermodular DAM', en: 'DAM capstone' },
      status: { es: 'En curso', en: 'In progress' },
      team: { es: '3 personas', en: '3 people' },
      year: '2026',
      cardTech: ['C#', 'ASP.NET Core', 'Kotlin'],
      tech: ['C#', 'ASP.NET Core', 'Windows Forms', 'Kotlin', 'Android', 'SQL Server', 'JWT', 'Figma', 'Scrum'],
      problem: {
        es: 'Proyecto intermodular de DAM: gestión de proyectos con una API REST, una app de escritorio y una app Android que comparten la misma base de datos.',
        en: 'DAM capstone project: project management with a REST API, a desktop app and an Android app sharing the same database.'
      },
      did: {
        es: [
          'Mi parte: participo en todas las partes y me encargo de la app de escritorio en Windows Forms (proyectos, tablero, cronograma, estadísticas y usuarios) y de su cliente HTTP para la API.',
          'API REST en ASP.NET Core (.NET 10) con autenticación JWT y dos roles: administrador y técnico.',
          'Modelo relacional de 9 tablas y 2 vistas, migrado de MySQL a SQL Server.',
          'App Android en Kotlin, wireframes en Figma y Scrum con sprints en Airtable y repositorio común en GitHub.',
          'API probada con 72 peticiones y 31 casos de error.'
        ],
        en: [
          'My part: I work on every part and own the Windows Forms desktop app (projects, board, timeline, statistics and users) and its HTTP client for the API.',
          'REST API in ASP.NET Core (.NET 10) with JWT authentication and two roles: admin and technician.',
          'Relational model with 9 tables and 2 views, migrated from MySQL to SQL Server.',
          'Android app in Kotlin, Figma wireframes, Scrum sprints in Airtable and a shared GitHub repository.',
          'API tested with 72 requests and 31 error cases.'
        ]
      },
      challenge: {
        es: 'Compartir una sola base de datos entre los tres sin pisarnos. Cada uno tenía su propio SQL Server, así que la cadena de conexión pasó a appsettings.json para cambiarla sin tocar el código ni crear conflictos en Git. Después migramos el modelo de MySQL a SQL Server y lo llevamos al servidor del centro, con un script que solo crea y borra nuestras 9 tablas y 2 vistas.',
        en: 'Sharing one database among the three of us without stepping on each other. Each of us had our own SQL Server, so the connection string moved to appsettings.json to change it without touching code or causing Git conflicts. Then we migrated the model from MySQL to SQL Server and moved it to the school server, with a script that only creates and drops our 9 tables and 2 views.'
      },
      demo: null, img: true
    },
    {
      id: 'fruit-catcher', icon: 'i-game', c: '#8EA9FF',
      name: { es: 'Fruit Catcher', en: 'Fruit Catcher' },
      type: { es: '[RELLENAR]', en: '[RELLENAR]' },   // Personal / Académico
      status: { es: 'Terminado', en: 'Finished' },
      team: { es: 'Individual', en: 'Solo' },        // confírmalo
      year: '2026',
      cardTech: ['Java', 'Swing', 'MySQL'],
      tech: ['Java', 'Swing', 'MySQL', 'JDBC'],
      problem: {
        es: 'Juego de escritorio en Java: recoge la fruta que cae, esquiva las rocas y guarda las mejores puntuaciones en una base de datos.',
        en: 'Java desktop game: catch the falling fruit, dodge the rocks and save the best scores to a database.'
      },
      did: {
        es: [
          'Juego en Java Swing con temporizador, puntos (manzana +10, piña +50) y vidas que se pierden con las rocas.',
          'Puntuaciones guardadas en MySQL mediante JDBC, con una clase propia para la base de datos.',
          'Empaquetado como .jar ejecutable.'
        ],
        en: [
          'Java Swing game with a timer, points (apple +10, pineapple +50) and lives lost to rocks.',
          'Scores saved to MySQL through JDBC, with a dedicated database class.',
          'Packaged as an executable .jar.'
        ]
      },
      challenge: { es: '[RELLENAR]', en: '[RELLENAR]' },
      demo: null, img: true
    },
    {
      id: 'football-manager', icon: 'i-ball', c: '#C9D6EE',
      name: { es: 'Football Manager', en: 'Football Manager' },
      type: { es: 'Académico', en: 'Academic' },
      status: { es: 'Terminado', en: 'Finished' },
      team: { es: '2 personas', en: '2 people' },
      year: '2025–26',
      cardTech: ['Java', 'JavaScript', 'JSON'],
      tech: ['Java', 'HTML', 'CSS', 'JavaScript', 'JSON', 'Figma'],
      problem: {
        es: 'Gestor de una liga de fútbol femenino de 1.º de DAM: app en Java con login por roles y una web que muestra plantillas, resultados y clasificación a partir de JSON.',
        en: 'Women\'s football league manager from first-year DAM: a Java app with role-based login and a website that shows squads, results and standings from JSON.'
      },
      did: {
        es: [
          'Mi parte: participé en todo el proyecto; en la app Java programé las clases Persona, Jugador y Entrenador.',
          'App de consola en Java con login por roles (administrador y gestor de equipos): altas, consultas, simulación de liga y datos guardados en ficheros.',
          'Web en HTML, CSS y JavaScript que genera la plantilla, los resultados y la clasificación a partir de JSON.'
        ],
        en: [
          'My part: I worked on the whole project; in the Java app I wrote the Person, Player and Coach classes.',
          'Java console app with role-based login (admin and team manager): sign-ups, queries, league simulation and data saved to files.',
          'Website in HTML, CSS and JavaScript that builds the squads, results and standings from JSON.'
        ]
      },
      challenge: { es: '[RELLENAR]', en: '[RELLENAR]' },
      demo: 'https://miguelesmi18.github.io/Web-Football-Manager/',   // la web publicada en GitHub Pages
      img: true
    }
  ];

  /* ============================== HABILIDADES ==============================
     "used": ids de PROJECTS donde se usó. Vacío = se muestra sin enlace.  */
  const S = (name, used = []) => ({ name, used });
  const SKILLS = [
    { id: 'lenguajes', icon: 'i-code', c: '#5FE3FF', name: { es: 'Lenguajes', en: 'Languages' }, items: [
      S('Java', ['fruit-catcher', 'football-manager']), S('C#', ['proyectada']), S('Python', ['vigia-precios']),
      S('JavaScript', ['football-manager']), S('HTML5', ['football-manager']), S('CSS3', ['football-manager']),
      S({ es: 'Kotlin (básico)', en: 'Kotlin (basic)' }, ['proyectada'])] },
    { id: 'ia', icon: 'i-spark', c: '#8EA9FF', name: { es: 'Inteligencia artificial', en: 'Artificial intelligence' }, items: [
      S('Hermes Agent', ['vigia-precios']), S('Gemini API', ['vigia-precios']),
      S({ es: 'Tareas programadas', en: 'Scheduled tasks' }, ['vigia-precios'])] },
    { id: 'bases-de-datos', icon: 'i-db', c: '#2F7DE1', name: { es: 'Bases de datos', en: 'Databases' }, items: [
      S('MySQL', ['fruit-catcher', 'proyectada']), S('SQL Server', ['proyectada']), S('SQLite', ['vigia-precios']), S('PostgreSQL')] },
    { id: 'frameworks', icon: 'i-layers', c: '#5FE3FF', name: { es: 'Frameworks y APIs', en: 'Frameworks & APIs' }, items: [
      S('.NET Windows Forms', ['proyectada']), S('ASP.NET Core', ['proyectada']),
      S({ es: 'APIs REST', en: 'REST APIs' }, ['vigia-precios', 'proyectada']), S('JSON', ['football-manager']),
      S('Java Swing', ['fruit-catcher']), S('Android', ['proyectada'])] },
    { id: 'herramientas', icon: 'i-tool', c: '#C9D6EE', name: { es: 'Herramientas', en: 'Tools' }, items: [
      S('Git', ['vigia-precios', 'proyectada']), S('GitHub', ['vigia-precios', 'proyectada', 'football-manager']),
      S('GitHub Actions', ['vigia-precios']), S('pytest', ['vigia-precios']),
      S('IntelliJ IDEA'), S('VS Code'), S('Figma', ['proyectada', 'football-manager'])] },
    { id: 'sistemas', icon: 'i-server', c: '#8EA9FF', name: { es: 'Sistemas', en: 'Systems' }, items: [
      S('Windows'), S('Ubuntu Server', ['vigia-precios']), S('SSH', ['vigia-precios']), S('ERP Odoo'),
      S({ es: 'Redes', en: 'Networking' })] },
    { id: 'metodologias', icon: 'i-flow', c: '#2F7DE1', name: { es: 'Metodologías y gestión', en: 'Methodologies & management' }, items: [
      S('Scrum', ['proyectada']), S('Airtable', ['proyectada']), S('Notion'), S('Jira')] }
  ];

  /* =============================== SOBRE MÍ =============================== */
  const ABOUT = [
    { id: 'perfil', icon: 'i-user', c: '#5FE3FF', name: { es: 'Perfil', en: 'Profile' },
      sub: { es: 'Quién soy', en: 'Who I am' },
      // **texto** = palabra clave resaltada en la tarjeta (en el resumen se muestra como texto normal)
      text: {
        es: [
          'Soy Miguel, estudiante de **2.º de DAM** en el Centre d\'Estudis Politècnics de Barcelona. Antes cursé **SMIX** en STUCOM y tengo **seis meses de experiencia en soporte IT**.',
          'Programo en **Java, C# y Python**, y trabajo con **SQL Server, MySQL y APIs REST**. En equipo uso **Git, GitHub y Scrum**.',
          'Me gusta montar cosas que funcionen de verdad: tengo mi propio **servidor Linux encendido 24 horas** con un **agente de IA** que vigila precios y me avisa por Telegram.'
        ],
        en: [
          'I\'m Miguel, a **second-year DAM student** (Multiplatform App Development) at Centre d\'Estudis Politècnics in Barcelona. Before that I completed **SMIX** at STUCOM, and I have **six months of IT support experience**.',
          'I code in **Java, C# and Python**, and work with **SQL Server, MySQL and REST APIs**. In teams I use **Git, GitHub and Scrum**.',
          'I like building things that actually work: I run my own **Linux server, on 24/7**, with an **AI agent** that watches prices and alerts me on Telegram.'
        ]
      },
      cta: {
        es: 'Busco **prácticas de desarrollo en horario de mañana** (hasta 4 h al día, de lunes a viernes), con incorporación inmediata.',
        en: 'I\'m looking for a **software development internship in the mornings** (up to 4 h a day, Monday to Friday), available immediately.'
      } },
    { id: 'habilidades-sociales', icon: 'i-team', c: '#2F7DE1', name: { es: 'Habilidades sociales', en: 'Soft skills' },
      sub: { es: '4 puntos fuertes', en: '4 strengths' },
      soft: [
        { name: { es: 'Trabajo en equipo', en: 'Teamwork' }, text: { es: 'Proyectos en Scrum, con sprints y tareas repartidas.', en: 'Scrum projects with sprints and shared tasks.' } },
        { name: { es: 'Atención al usuario', en: 'User support' }, text: { es: 'Seis meses resolviendo incidencias en soporte IT.', en: 'Six months solving IT support tickets.' } },
        { name: { es: 'Autonomía', en: 'Autonomy' }, text: { es: 'Monté por mi cuenta un servidor Linux y un bot con IA.', en: 'Set up a Linux server and an AI bot on my own.' } },
        { name: { es: 'Responsabilidad', en: 'Reliability' }, text: { es: 'Soy puntual y cumplo los plazos de entrega.', en: 'Punctual and I meet deadlines.' } }
      ] },
    { id: 'idiomas', icon: 'i-globe', c: '#8EA9FF', name: { es: 'Idiomas y más', en: 'Languages & more' },
      sub: { es: 'CA · ES · EN', en: 'CA · ES · EN' },
      langs: [
        { name: { es: 'Catalán', en: 'Catalan' }, level: { es: 'Nativo', en: 'Native' } },
        { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
        { name: { es: 'Inglés', en: 'English' }, level: { es: 'B1', en: 'B1' } }
      ],
      extra: [
        { k: { es: 'Carnet B', en: 'Driving licence (B)' }, v: { es: 'Teórico aprobado', en: 'Theory test passed' } },
        { k: { es: 'Ubicación', en: 'Location' }, v: { es: 'Barcelona', en: 'Barcelona' } }
      ] }
  ];

  /* ============================== EXPERIENCIA ============================== */
  const EXPERIENCE = [
    { id: 'dam', kind: 'study', icon: 'i-study', c: '#5FE3FF',
      date: { es: '2025 – HOY', en: '2025 – NOW' },
      short: { es: '2025 – hoy', en: '2025 – now' },
      name: { es: 'CFGS DAM', en: 'DAM (Higher VET)' },
      title: { es: 'CFGS Desarrollo de Aplicaciones Multiplataforma', en: 'Higher VET in Multiplatform App Development (DAM)' },
      place: 'Centre d\'Estudis Politècnics · Barcelona',
      points: {
        es: ['2.º curso.',
             'Primer curso: Programación, Bases de datos, Sistemas informáticos y Lenguajes de marcas.',
             'Segundo curso: Acceso a datos, Desarrollo de interfaces, Programación multimedia y dispositivos móviles, Programación de servicios y procesos, Sistemas de gestión empresarial y el proyecto intermodular (PROYECTADA).'],
        en: ['Second year.',
             'First year: Programming, Databases, Computer systems and Markup languages.',
             'Second year: Data access, Interface development, Multimedia and mobile programming, Services and processes programming, Business management systems and the capstone project (PROYECTADA).']
      },
      project: 'proyectada' },
    { id: 'soporte-it', kind: 'work', icon: 'i-work', c: '#E8EEF9',
      date: { es: 'SEPT 2024 – FEB 2025', en: 'SEP 2024 – FEB 2025' },
      short: { es: '09/24 – 02/25', en: '09/24 – 02/25' },
      name: { es: 'Soporte IT (prácticas)', en: 'IT support (internship)' },
      title: { es: 'Técnico de soporte IT (prácticas)', en: 'IT support technician (internship)' },
      place: 'Escuela Superior de Economía de Barcelona',
      points: {
        es: ['Resolución de incidencias de hardware y software con sistema de tickets.', 'Instalación y configuración de equipos.', 'Control del inventario.'],
        en: ['Solved hardware and software incidents through a ticketing system.', 'Installed and configured computers.', 'Kept the inventory up to date.']
      } },
    { id: 'smix', kind: 'study', icon: 'i-study', c: '#8EA9FF',
      date: { es: '2023 – 2025', en: '2023 – 2025' },
      short: { es: '2023 – 25', en: '2023 – 25' },
      name: { es: 'CFGM SMIX', en: 'SMIX (Intermediate VET)' },
      title: { es: 'CFGM Sistemas Microinformáticos y Redes', en: 'Intermediate VET in IT Systems and Networks (SMIX)' },
      place: 'STUCOM Centre d\'Estudis Pelai · Barcelona',
      points: {
        es: ['Montaje y mantenimiento de equipos, y sistemas operativos monopuesto y en red.',
             'Redes locales, servicios de red y seguridad informática.',
             'Aplicaciones ofimáticas y aplicaciones web.'],
        en: ['Computer assembly and maintenance, and single-user and network operating systems.',
             'Local networks, network services and IT security.',
             'Office applications and web applications.']
      } }
  ];

  /* ================================ ENLACES ================================ */
  const LINKS = [   // el email va primero: es la sección de Contacto
    { id: 'email', icon: 'i-mail', c: '#5FE3FF', name: { es: 'Email', en: 'Email' },
      url: 'mailto:' + EMAIL, handle: EMAIL, copy: true,
      action: { es: 'Escribir correo', en: 'Send an email' },
      desc: { es: 'Para propuestas de prácticas o cualquier consulta.', en: 'For internship offers or any question.' } },
    { id: 'linkedin', icon: 'i-linkedin', c: '#2F7DE1', name: { es: 'LinkedIn', en: 'LinkedIn' },
      url: 'https://www.linkedin.com/in/miguel-martinez-costa-6265662ba', handle: 'miguel-martinez-costa',
      action: { es: 'Perfil profesional', en: 'Professional profile' },
      desc: { es: 'Mi formación, experiencia y contacto profesional.', en: 'My education, experience and professional contact.' } },
    { id: 'github', icon: 'i-github', c: '#C9D6EE', name: { es: 'GitHub', en: 'GitHub' },
      url: GH, handle: '@Miguelesmi18',
      action: { es: 'Ver código', en: 'View code' },
      desc: { es: 'Repositorios de mis proyectos: vigía de precios con IA, PROYECTADA, Fruit Catcher y Football Manager.', en: 'Repositories of my projects: AI price watcher, PROYECTADA, Fruit Catcher and Football Manager.' } },
    { id: 'cv', icon: 'i-file', c: '#8EA9FF', name: { es: 'CV', en: 'CV' },
      url: CV.ready ? CV.url : null, handle: 'PDF',
      action: { es: 'Descargar PDF', en: 'Download PDF' },
      desc: { es: 'Mi currículum completo, listo para imprimir o adjuntar.', en: 'My full résumé, ready to print or attach.' } }
  ];

  /* ---------- Lista de lo que falta (barra de borrador y README) ----------
     Ordenada por importancia. Devuelve textos en español.              */
  function pendientes() {
    const has = v => JSON.stringify(v).includes(TODO);
    const out = [];
    if (!CV.ready) out.push('CV en PDF sin teléfono → assets/cv/CV_Miguel_Martinez_Costa.pdf');
    PROJECTS.forEach(p => { if (!p.img) out.push(`Captura de ${p.name.es} → assets/img/proyectos/${p.id}.webp`); });
    PROJECTS.forEach(p => { if (REPOS[p.id] === GH) out.push(`URL del repositorio de ${p.name.es} → REPOS en js/data.js`); });
    PROJECTS.forEach(p => { if (has(p.challenge)) out.push(`Reto técnico de ${p.name.es}`); });
    const campos = { year: 'año', type: 'tipo', status: 'estado', team: 'equipo' };
    PROJECTS.forEach(p => {
      const f = Object.keys(campos).filter(k => has(p[k])).map(k => campos[k]);
      if (f.length) out.push(`${p.name.es}: ${f.join(', ')}`);
    });
    PROJECTS.forEach(p => p.did.es.filter(d => d.includes(TODO))
      .forEach(d => out.push(`${p.name.es}: ${d.replace(TODO, '').trim()}`)));
    EXPERIENCE.forEach(e => e.points.es.filter(d => d.includes(TODO))
      .forEach(d => out.push(`${e.name.es}: ${d.replace(TODO, '').trim()}`)));
    if (!PHOTO.ready) out.push('Foto (opcional) → assets/img/foto.webp');
    return out;
  }

  root.PORTFOLIO = { MODO, TODO, GH, CV, PHOTO, REPOS, EMAIL, PROJECTS, SKILLS, ABOUT, EXPERIENCE, LINKS, pendientes };
})(typeof window !== 'undefined' ? window : globalThis);
