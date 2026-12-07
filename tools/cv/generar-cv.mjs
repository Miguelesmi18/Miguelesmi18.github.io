// Genera assets/cv/CV_Miguel_Martinez_Costa.pdf desde tools/cv/cv.html (texto vectorial, enlaces activos).
// Uso: node tools/cv/generar-cv.mjs   (necesita Playwright: npm i -D playwright)
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const dir = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(dir, '../../assets/cv/CV_Miguel_Martinez_Costa.pdf');
const b = await chromium.launch(); const pg = await b.newPage();
await pg.goto('file://' + path.join(dir, 'cv.html')); await pg.evaluate(() => document.fonts.ready);
await pg.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true });
await b.close(); console.log('PDF →', out);
