import { readFile, readdir, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';

const base = '/ObservatorioDoVulcao/';
const dist = 'dist';
const wanted = ['', 'arquitetura', 'modulos/dj', 'modulos/jornal', 'modulos/radio', 'modulos/vulcao-mais', 'modulos/observatorio', 'participar/contribuir', 'participar/publicacao', 'referencia/readme-completo'];
for (const page of wanted) await stat(join(dist, page, 'index.html'));
for (const a of ['vulcao.svg', 'fluxo.svg', 'fluxo.gif']) await stat(join(dist, 'assets', a));
for (const a of ['planalto.svg', 'jornal-filtros.gif', 'corta-edicao.gif']) await stat(join(dist, 'readme', a));
async function walk(r) {
  const all = await readdir(r, { withFileTypes: true });
  return (await Promise.all(all.map((e) => e.isDirectory() ? walk(join(r, e.name)) : join(r, e.name)))).flat();
}
const paths = new Set((await walk(dist)).map((p) => relative(dist, p)));
const misses = new Set();
for (const p of paths) {
  if (!p.endsWith('.html')) continue;
  const html = await readFile(join(dist, p), 'utf8');
  const origin = 'https://vulcanobservatory.github.io';
  const current = new URL(base + p, origin);
  for (const m of html.matchAll(/(?:href|src)="([^"<>]+)"/g)) {
    if (m[1].startsWith('#')) continue;
    if (p === "404.html" && m[1].endsWith(`${base}404/`)) continue; // Intentional 404 canonical.
    const u = new URL(m[1], current);
    if (u.origin !== origin || !u.pathname.startsWith(base)) continue;
    const v = decodeURI(u.pathname.slice(base.length));
    if (![v, join(v, 'index.html')].some((f) => paths.has(f))) misses.add(`${p}: ${m[1]}`);
  }
}
if (misses.size) throw new Error([...misses].join('\n'));
console.log(`${wanted.length} rotas, 6 recursos visuais e links internos conferidos.`);
