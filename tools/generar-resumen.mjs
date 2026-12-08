// =====================================================================
// Genera el RESUMEN de una página dentro de index.html a partir de js/data.js.
// Ese resumen se usa:
//   - en la ruta #resumen (versión rápida para reclutadores)
//   - si el navegador no ejecuta JavaScript (nunca una página vacía)
//   - al imprimir (versión limpia en blanco y negro)
// y ayuda al SEO, porque todo el contenido queda en el HTML.
//
// Uso (desde la carpeta del proyecto):   node tools/generar-resumen.mjs
// Ejecútalo cada vez que cambies js/data.js (también al cambiar MODO).
//
// Sigue la misma regla que la web:
//   MODO 'publicacion' → se omite todo lo pendiente ([RELLENAR], CV sin subir…)
//   MODO 'borrador'    → se muestra tal cual, para revisar
// Genera las dos versiones (ES y EN); el CSS enseña la del idioma elegido.
// =====================================================================
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(root, 'js/data.js'), 'utf8'), ctx);
const D = ctx.window.PORTFOLIO;
const DRAFT = D.MODO === 'borrador';

// Textos fijos del resumen en los dos idiomas
const TXT = {
  es: {
    role: 'Desarrollador junior (Java · C# · Python)', city: 'Barcelona',
    seek: 'Busco prácticas de desarrollo en horario de mañana (hasta 4 h/día, de lunes a viernes) con incorporación inmediata.',
    who: 'Quién soy y qué busco', projects: 'Proyectos', skills: 'Habilidades', exp: 'Experiencia y formación', contact: 'Contacto',
    type: 'Tipo', status: 'Estado', team: 'Equipo', year: 'Año', tech: 'Tecnologías', did: 'Qué hice', challenge: 'Reto técnico',
    code: 'Código', github: 'GitHub', demo: 'Web en vivo', work: 'Trabajo', study: 'Formación', capstone: 'Proyecto intermodular',
    soft: 'Habilidades sociales', langs: 'Idiomas', cv: 'CV en PDF', email: 'Email',
    private: 'Repositorio privado del equipo · código disponible bajo petición'
  },
  en: {
    role: 'Junior developer (Java · C# · Python)', city: 'Barcelona, Spain',
    seek: 'Looking for a software development internship in the mornings (up to 4 h/day, Monday to Friday), available immediately.',
    who: 'About me', projects: 'Projects', skills: 'Skills', exp: 'Experience and education', contact: 'Contact',
    type: 'Type', status: 'Status', team: 'Team', year: 'Year', tech: 'Tech stack', did: 'What I did', challenge: 'Technical challenge',
    code: 'Code', github: 'GitHub', demo: 'Live site', work: 'Work', study: 'Education', capstone: 'Capstone project',
    soft: 'Soft skills', langs: 'Languages', cv: 'CV (PDF)', email: 'Email',
    private: 'Private team repository · code available on request'
  }
};

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ok = s => DRAFT || (s && !String(s).includes(D.TODO));        // ¿se muestra?
const ent = s => [...s].map(c => `&#${c.codePointAt(0)};`).join('');  // email ofuscado
const short = u => u.replace(/^(https?:\/\/)?(www\.)?/, '');

function build(lang) {
  const T = TXT[lang];
  const L = v => v == null ? '' : typeof v === 'string' ? v : (v[lang] ?? v.es);
  const about = D.ABOUT.find(a => a.text), soft = D.ABOUT.find(a => a.soft), langs = D.ABOUT.find(a => a.langs);

  // 1) Quién soy y qué busco
  const who = `
      <h2>${T.who}</h2>
      ${[...L(about.text), ...(about.cta ? [L(about.cta)] : [])].map(x => `<p>${esc(x.replace(/\*\*/g, ''))}</p>`).join('\n      ')}
      <p class="s-meta">${T.langs}: ${langs.langs.map(l => `${esc(L(l.name))} (${esc(L(l.level))})`).join(', ')} · ${langs.extra.map(x => `${esc(L(x.k))}: ${esc(L(x.v))}`).join(' · ')}</p>`;

  // 2) Proyectos (con lo que hice)
  const projects = D.PROJECTS.map(p => {
    const stats = [[T.type, p.type], [T.status, p.status], [T.team, p.team], [T.year, p.year]]
      .filter(([, v]) => ok(L(v))).map(([k, v]) => `${k}: ${esc(L(v))}`).join(' · ');
    const did = L(p.did).filter(ok).map(x => `<li>${esc(x)}</li>`).join('');
    const repo = D.REPOS[p.id], isProfile = repo === D.GH;
    // Código: un repo, varios o privado
    const code = repo === null ? T.private
      : Array.isArray(repo) ? repo.map(r => `${esc(L(r.label))}: <a href="${esc(r.url)}">${esc(short(r.url))}</a>`).join(' · ')
      : `${isProfile ? T.github : T.code}: <a href="${esc(repo)}">${esc(short(repo))}</a>`;
    return `
      <article>
        <h3>${esc(L(p.name))}</h3>
        ${stats ? `<p class="s-meta">${stats}</p>` : ''}
        <p>${esc(L(p.problem))}</p>
        ${did ? `<ul>${did}</ul>` : ''}
        ${ok(L(p.challenge)) ? `<p><strong>${T.challenge}:</strong> ${esc(L(p.challenge))}</p>` : ''}
        <p class="s-meta"><strong>${T.tech}:</strong> ${p.tech.map(esc).join(', ')}</p>
        <p class="s-meta">${code}${p.demo ? ` · ${T.demo}: <a href="${esc(p.demo)}">${esc(short(p.demo))}</a>` : ''}</p>
      </article>`;
  }).join('');

  // 3) Habilidades
  const skills = D.SKILLS.map(c => `<dt>${esc(L(c.name))}</dt><dd>${c.items.map(s => esc(L(s.name))).join(', ')}</dd>`)
    .concat(`<dt>${T.soft}</dt><dd>${soft.soft.map(s => esc(L(s.name))).join(', ')}</dd>`).join('\n        ');

  // 4) Experiencia y formación
  const exp = D.EXPERIENCE.map(e => {
    const pts = L(e.points).filter(ok).map(x => `<li>${esc(x)}</li>`).join('');
    const p = e.project && D.PROJECTS.find(x => x.id === e.project);
    return `
      <article>
        <h3>${esc(L(e.title))}</h3>
        <p class="s-meta">${esc(e.place)} · ${esc(L(e.date).toLowerCase())} · ${e.kind === 'work' ? T.work : T.study}</p>
        ${pts ? `<ul>${pts}</ul>` : ''}
        ${p ? `<p class="s-meta">${T.capstone}: ${esc(L(p.name))}</p>` : ''}
      </article>`;
  }).join('');

  // 5) Contacto (el email va codificado para que los bots no lo lean fácil)
  const contact = [
    `<li>${T.email}: <a href="${ent('mailto:' + D.EMAIL)}">${ent(D.EMAIL)}</a></li>`,
    ...D.LINKS.filter(l => l.url && !l.url.startsWith('mailto:') && l.id !== 'cv')
      .map(l => `<li>${esc(L(l.name))}: <a href="${esc(l.url)}">${esc(short(l.url))}</a></li>`),
    ...(D.CV.ready ? [`<li><a href="${esc(D.CV.url)}">${T.cv}</a></li>`] : []),
    `<li>${T.city}</li>`
  ].join('\n        ');

  return `
    <div class="summary__lang" lang="${lang}">
      <header>
        <h1 class="summary__title" tabindex="-1">Miguel Martínez Costa</h1>
        <p class="summary__role"><strong>${T.role}</strong> · ${T.city}</p>
        <p class="summary__seek">${T.seek}</p>
      </header>
      ${who}
      <h2>${T.projects}</h2>${projects}
      <h2>${T.skills}</h2>
      <dl>
        ${skills}
      </dl>
      <h2>${T.exp}</h2>${exp}
      <h2>${T.contact}</h2>
      <ul>
        ${contact}
      </ul>
    </div>`;
}

const block = `<!-- RESUMEN:INICIO — generado por tools/generar-resumen.mjs (MODO: ${D.MODO}). No lo edites a mano. -->
  <section class="summary" id="resumen" role="main" aria-label="Resumen / Summary">
    <!-- Barra solo visible con JavaScript en la ruta #resumen (ni sin JS ni al imprimir) -->
    <div class="summary__bar">
      <a class="back" href="#" data-nav><span data-i18n="backMenu">Volver al menú</span> <kbd class="sys">Esc</kbd></a>
      <button type="button" class="btn btn--main" data-print><span data-i18n="print">Imprimir / PDF</span></button>
    </div>${build('es')}${build('en')}
  </section>
  <!-- RESUMEN:FIN -->`;

const file = join(root, 'index.html');
const html = readFileSync(file, 'utf8');
const re = /<!-- RESUMEN:INICIO[\s\S]*?<!-- RESUMEN:FIN -->/;
if (!re.test(html)) { console.error('No encuentro las marcas RESUMEN:INICIO / RESUMEN:FIN en index.html'); process.exit(1); }
writeFileSync(file, html.replace(re, block));
console.log(`✔ Resumen actualizado en index.html (MODO: ${D.MODO})`);
