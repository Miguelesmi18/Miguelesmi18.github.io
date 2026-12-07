# Miguel Martínez Costa · Portafolio

Portafolio personal de **Miguel Martínez Costa**, estudiante de 2.º de DAM en Barcelona y desarrollador junior (Java · C# · Python). Busco **prácticas de desarrollo en horario de mañana** (hasta 4 h/día, de lunes a viernes) con incorporación inmediata.

🔗 **https://miguelesmi18.github.io**

![Portada del portafolio](docs/captura-portada.webp)
![Sección Proyectos con la ficha del Vigía de precios](docs/captura-proyectos.webp)

## Qué es

Una web estática con estética nocturna (azul marino, azul eléctrico y cian) inspirada en los menús de los JRPG, sin usar ningún recurso de ningún juego: todo el fondo (agua, luna, reloj) y los iconos son CSS, SVG y canvas propios.

- **Portada** con tarjeta de estado («Disponible»), menú inclinado y accesos a CV, GitHub y LinkedIn.
- **Cinco secciones con el mismo patrón** (lista de tarjetas + panel de detalle): Proyectos, Sobre mí, Habilidades, Experiencia y Enlaces sociales.
- **Proyectos** con ficha completa, enlace directo (`#proyectos/vigia-precios`) y diagrama de arquitectura animado.
- **Habilidades sin porcentajes inventados**: cada tecnología enlaza al proyecto donde la usé.
- Navegación completa con teclado (↑↓ ←→ Enter Esc), botón «atrás» del navegador, ES/EN y `prefers-reduced-motion`.
- **Enlace por idioma** para mandar a cada empresa su versión: `https://miguelesmi18.github.io/?lang=es` o `?lang=en`.
- **Resumen de una página** para reclutadores en `#resumen` (también se ve sin JavaScript y es la versión para imprimir / guardar como PDF).
- **Modo publicación**: lo que aún no está rellenado se oculta solo, así la web nunca se ve «a medias».

## Tecnologías

HTML5, CSS3 y JavaScript sin frameworks ni librerías. Animaciones con CSS y la Web Animations API (solo `transform` y `opacity`), fondo con `<canvas>` y SVG.

## Estructura

```
index.html            Página principal (las secciones se construyen desde js/data.js)
404.html              Página de error con el mismo estilo
favicon.svg
css/fonts.css         @font-face de todas las fuentes (locales, sin Google Fonts)
css/style.css         Estilos (comentados por bloques)
js/data.js            ← TODO EL CONTENIDO: proyectos, habilidades, experiencia, enlaces…
js/i18n.js            Textos de la interfaz en español e inglés
js/main.js            Lógica: componente lista + detalle, navegación, animaciones
assets/fonts/         Fuentes .woff2 y sus licencias
assets/img/           og.png (vista previa al compartir), apple-touch-icon.png, capturas
assets/cv/            CV en PDF (se genera desde tools/cv/cv.html)
tools/                Scripts de mantenimiento (no se publican)
extras-github/        README para tu perfil y tus repos (no se publican, ver _config.yml)
docs/                 Capturas de la web para este README (no se publican)
_config.yml           Excluye tools/, extras-github/ y docs/ de la web de GitHub Pages
LICENSE               MIT para el código; textos y datos personales, todos los derechos reservados
```

## Ejecutarlo en local

No hace falta instalar nada. Desde la carpeta del proyecto:

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

(Abrir `index.html` con doble clic también funciona, pero un servidor local se parece más a GitHub Pages.)

## Publicar y actualizar (GitHub Pages)

1. Repositorio público **`Miguelesmi18.github.io`** con estos archivos en la raíz.
2. *Settings → Pages → Deploy from a branch → `main` / `(root)`*.
3. Para actualizar: `node tools/generar-resumen.mjs` y `node tools/comprobar-datos.mjs`, luego `git add . && git commit -m "…" && git push`.
4. Comprueba la vista previa del enlace en el [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).

## Cómo editar el contenido

1. Cambia los datos en **`js/data.js`** (cada texto tiene versión `es` y `en`).
2. Ejecuta **`node tools/generar-resumen.mjs`** para actualizar el resumen (#resumen, sin JavaScript e impresión) que va dentro de `index.html`.
3. Ejecuta **`node tools/comprobar-datos.mjs`**: avisa si el número de tests, la URL de LinkedIn o el email no coinciden entre `js/data.js` (la referencia), `js/i18n.js`, `index.html`, el CV (`tools/cv/cv.html`) y los README de `extras-github/`. Si sale algún ✗, corrígelo antes de publicar.
4. Si cambias algo del CV: edita **`tools/cv/cv.html`** y ejecuta `node tools/cv/generar-cv.mjs` (necesita `npm i -D playwright`). Sale un PDF de una página, con texto seleccionable y enlaces activos. El PDF es público y lleva tu teléfono a propósito (las empresas suelen llamar).
5. Si cambias la imagen para compartir: edita `tools/og.html` y ejecuta `python3 tools/capturas.py` (necesita `pip install playwright && playwright install chromium`).

### Modo publicación y modo borrador

Al principio de `js/data.js`:

```js
const MODO = 'publicacion';   // o 'borrador'
```

- **`'publicacion'`** (el que debe estar en la web): todo lo pendiente se oculta. Desaparecen los datos con `[RELLENAR]`, el reto técnico sin escribir, las cajas de captura sin imagen y el botón de CV si aún no hay PDF. Si un repositorio apunta solo a tu perfil, el botón dice «Ver en GitHub».
- **`'borrador'`**: se ve todo lo que falta, resaltado, y arriba aparece una barra **«BORRADOR · faltan N datos»** con la lista al pulsarla.

Después de cambiar `MODO` (o cualquier dato), ejecuta `node tools/generar-resumen.mjs` para que el resumen siga la misma regla.

## Pendiente de subir o rellenar

Por orden de importancia. En modo publicación nada de esto se ve en la web; en modo borrador, la barra de arriba lo lista.

| # | Qué | Dónde |
|---|---|---|
| 1 | Reto técnico de Fruit Catcher y de Football Manager (problema · qué probé · cómo lo resolví) | `challenge` en `PROJECTS` |
| 2 | Tipo de Fruit Catcher (personal o académico); confirmar que fue individual | `type`, `team` |
| 3 | Cifras reales si las tienes (productos vigilados, avisos enviados…) | textos de `did` / `points` |
| 4 | Foto (opcional, cuadrada ~600×600) | `assets/img/foto.webp` → `PHOTO.ready = true` |
| — | Fuentes BM Space y Faktos (opcional, ver licencias) | `assets/fonts/bm-space.woff2`, `faktos.woff2` y descomentar en `css/fonts.css` |

Después de cada cambio: `node tools/generar-resumen.mjs`.

## Créditos y licencias de fuentes

| Fuente | Uso | Licencia |
|---|---|---|
| [Inter](https://rsms.me/inter/) | Texto de lectura | SIL Open Font License 1.1 |
| [Zen Kaku Gothic New](https://fonts.google.com/specimen/Zen+Kaku+Gothic+New) | Menús y títulos | SIL OFL 1.1 |
| [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) | Rótulos grandes | SIL OFL 1.1 |
| [Michroma](https://fonts.google.com/specimen/Michroma) | Nombre (sustituto de Faktos) | SIL OFL 1.1 |
| [Silkscreen](https://fonts.google.com/specimen/Silkscreen) | Texto de «sistema» (sustituto de BM Space) | SIL OFL 1.1 |

Las licencias completas están en `assets/fonts/licencias/`. Los archivos `.woff2` vienen del proyecto [Fontsource](https://fontsource.org).

**BM Space** (BitmapMania) y **Faktos** (Cory Maylett) **no se incluyen**. BM Space aparece como gratuita en dafont, pero el archivo dice «All rights reserved». Faktos se distribuyó en 1994 como *shareware* de pago. Antes de activarlas, comprueba su licencia o pide permiso a sus autores.

Diseño inspirado en la estética de los menús de *Persona 3 Reload*. No se usa ningún logo, personaje, imagen, sonido ni fuente del juego.

## Licencia

- **Código** (HTML, CSS, JavaScript y scripts): [MIT](LICENSE).
- **Contenido** (textos, datos personales, CV, foto y capturas): © Miguel Martínez Costa, todos los derechos reservados.
- **Fuentes**: cada una con su licencia (ver arriba).
