// Comprueba que los datos que se repiten en varios archivos dicen lo mismo:
// número de tests del Vigía, URL de LinkedIn y email.
// La referencia es js/data.js. Uso:  node tools/comprobar-datos.mjs
// Sale con código 1 si encuentra alguna diferencia (útil antes de publicar).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const leer = f => readFileSync(path.join(raiz, f), 'utf8');

// Archivos que se revisan (los que existan)
const archivos = [
  'js/data.js', 'js/i18n.js', 'index.html', 'README.md', 'tools/cv/cv.html',
  ...(existsSync(path.join(raiz, 'extras-github'))
    ? readdirSync(path.join(raiz, 'extras-github')).filter(f => f.endsWith('.md')).map(f => 'extras-github/' + f)
    : [])
].filter(f => existsSync(path.join(raiz, f)));

// Qué se busca en cada archivo
const reglas = {
  'número de tests': t => [...t.matchAll(/\b(\d{2,3})(?:\s|&nbsp;| )+tests?\b/gi)].map(m => m[1]),
  'LinkedIn':        t => [...t.matchAll(/linkedin\.com\/in\/([\w-]+)/gi)].map(m => m[1]),
  'email':           t => [...t.matchAll(/[\w.+-]+@[\w-]+\.[a-z]{2,}/gi)].map(m => m[0].toLowerCase())
                          .filter(e => !/example|ejemplo|tu-?correo/.test(e))
};

// Valores de referencia: los de data.js
// (en data.js el email está partido a propósito contra los bots: ['usuario', 'dominio'].join('@'))
const data = leer('js/data.js').replace(/\[\s*'([^']+)'\s*,\s*'([^']+)'\s*\]\.join\('@'\)/g, '$1@$2');
const ref = Object.fromEntries(Object.entries(reglas).map(([k, f]) => [k, [...new Set(f(data))]]));

let errores = 0;
for (const [dato, valores] of Object.entries(ref)) {
  if (valores.length !== 1) {
    console.log(`✗ ${dato}: data.js debería tener un solo valor y tiene ${valores.length ? valores.join(', ') : 'ninguno'}`);
    errores++; continue;
  }
  const bueno = valores[0];
  for (const f of archivos) {
    const texto = f === 'js/data.js' ? data : leer(f);
    const malos = [...new Set(reglas[dato](texto))].filter(v => v !== bueno);
    if (malos.length) { console.log(`✗ ${dato} en ${f}: ${malos.join(', ')} (debería ser ${bueno})`); errores++; }
  }
  console.log(`· ${dato}: ${bueno}`);
}
console.log(errores ? `\n${errores} diferencia(s). Corrígelas antes de publicar.` : `\n✓ Todo coincide en ${archivos.length} archivos.`);
console.log('Recuerda: el PDF del CV se genera desde tools/cv/cv.html (node tools/cv/generar-cv.mjs).');
process.exit(errores ? 1 : 0);
