/**
 * Generates theme/core3.css from theme/core3.src.css, replacing the __FONTS__ marker
 * with @font-face rules whose font files are base64-embedded as data: URIs.
 *
 * Why embed: Marp injects the theme CSS as an inline <style>, so relative url() paths
 * resolve against the HTML document rather than the CSS file — and Chrome blocks
 * file:// font fetches regardless. Data URIs are the only form that works identically
 * in server mode, `--images png`, `--pdf`, and the built index.html.
 *
 * Fonts are copied from core3-frontend/packages/ui-components/public/fonts.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));

const FACES = [
  { family: 'PP Mori', file: 'PPMori-Regular.otf', weight: 400 },
  { family: 'PP Mori', file: 'PPMori-SemiBold.otf', weight: 600 },
  { family: 'Aeonik', file: 'Aeonik-Regular.otf', weight: 400 },
  { family: 'Aeonik', file: 'Aeonik-Medium.otf', weight: 500 },
  { family: 'Aeonik', file: 'Aeonik-Bold.otf', weight: 700 },
  { family: 'JetBrains Mono', file: 'JetBrainsMono-Regular.ttf', weight: 400 },
];

const MIME = { otf: 'font/otf', ttf: 'font/ttf', woff2: 'font/woff2' };
const FORMAT = { otf: 'opentype', ttf: 'truetype', woff2: 'woff2' };

/**
 * Two rules per face, in this order:
 *   1. relative url() — the only one that survives `marp -s` server mode, which strips
 *      the huge data URIs. Resolves over HTTP against the served directory.
 *   2. data URI — wins wherever it survives (build / --images / --pdf), because for
 *      duplicate family+weight+style the last @font-face declared takes precedence.
 * Emitting both means every output mode gets real PP Mori / Aeonik with no manual step.
 */
const face = (family, weight, src) =>
  [
    '@font-face {',
    `  font-family: '${family}';`,
    `  src: ${src};`,
    `  font-weight: ${weight};`,
    '  font-style: normal;',
    '  font-display: block;',
    '}',
  ].join('\n');

const faces = FACES.flatMap(({ family, file, weight }) => {
  const ext = file.split('.').pop();
  const b64 = readFileSync(join(root, 'fonts', file)).toString('base64');
  return [
    face(family, weight, `url("./fonts/${file}") format('${FORMAT[ext]}')`),
    face(family, weight, `url("data:${MIME[ext]};base64,${b64}") format('${FORMAT[ext]}')`),
  ];
}).join('\n');

const src = readFileSync(join(root, 'theme-src', 'core3.css'), 'utf8');
if (!src.includes('__FONTS__')) {
  console.error('theme-src/core3.css is missing the __FONTS__ marker');
  process.exit(1);
}

const out = src.replace('__FONTS__', faces);
writeFileSync(join(root, 'theme', 'core3.css'), out);

const kb = Math.round(Buffer.byteLength(out) / 1024);
console.log(`theme/core3.css written — ${FACES.length} faces embedded, ${kb} KB`);
