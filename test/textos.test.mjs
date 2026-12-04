// Lo que ve alguien de fuera: el temario del Path antes que el calendario, el día en un solo sitio, los enlaces a
// otros repos, la marca y que en el equipo de quien lo usa no se ejecuta nada.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (f) => fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n');
const plano = (t) => t.replace(/^> ?/gm, '').replace(/\s+/g, ' ');

// El día del calendario de adviento. Si la herramienta cambia de día, se cambia aquí y en los textos que lo dicen
// (AGENTS.md, al final del primer uso, y el README, arriba y al pie): este test falla hasta que cuadren.
const DIA = 10;
const NOMBRE = 'De la reunión a tareas';
const REPO = 'https://github.com/CardanSchool/tu-reunion-a-tareas';
const TEMARIO = 'https://www.cardanschool.com/es/full-path-landing';
// Las herramientas de la escuela que ya son públicas: las únicas que se enlazan, además de este repo.
const PUBLICAS = ['platon', 'tus-primeras-evals', 'ai-advent', 'builder-recap'].map((r) => `https://github.com/CardanSchool/${r}`);
const PUBLICOS = ['README.md', 'AGENTS.md', 'SECURITY.md', 'CONTRIBUTING.md', 'LICENSE', 'package.json',
  'plantilla/reunion.md', 'plantilla/tareas.csv', 'ejemplo/reunion.md', 'ejemplo/tareas.csv', 'ejemplo/transcripcion.txt'];

function archivos(dir = root, rel = '') {
  const ignorados = rd('.gitignore').split('\n').map((l) => l.trim().replace(/\/$/, '')).filter(Boolean);
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const r = rel ? `${rel}/${e.name}` : e.name;
    if (e.name === '.git' || ignorados.includes(r) || ignorados.includes(e.name)) return [];
    return e.isDirectory() ? archivos(path.join(dir, e.name), r) : [r];
  });
}

test(`el día ${DIA} sale igual en AGENTS.md y en el README`, () => {
  const a = plano(rd('AGENTS.md'));
  const r = plano(rd('README.md'));
  assert.ok(a.includes(`${NOMBRE} es el día ${DIA} del calendario de adviento de Cardan School: cada día, una herramienta nueva en`));
  assert.ok(r.includes(`Es el **día ${DIA} del calendario de adviento`));
  assert.ok(r.includes(`Día ${DIA} del calendario de adviento de Cardan School: cada día, una herramienta nueva en`));
  for (const t of [a, r]) for (const m of t.matchAll(/día (\d+) del calendario/gi)) assert.equal(Number(m[1]), DIA, m[0]);
});

test('al terminar el primer uso: primero el curso y el temario del Path, después el calendario', () => {
  const a = plano(rd('AGENTS.md'));
  const curso = a.indexOf('se ve en Agentes en Local, uno de los cursos del AI Product Engineer Path');
  const temario = a.indexOf(`${TEMARIO}?utm_source=tu-reunion-a-tareas&utm_medium=asistente&utm_campaign=adviento-2026#temario`);
  const calendario = a.indexOf(`es el día ${DIA} del calendario de adviento`);
  assert.ok(curso > 0 && curso < temario && temario < calendario, 'orden: curso, temario, calendario');
  assert.ok(a.indexOf('dos líneas y en este orden') < curso);
});

test('el README lleva «Para ir más lejos» con el temario y la pregunta «¿Dónde aprendo…?», antes de las demás herramientas', () => {
  const r = rd('README.md');
  const lejos = r.indexOf('## Para ir más lejos');
  const boton = r.indexOf(`[📄 Descárgate el temario del AI Product Engineer Path](${TEMARIO}?utm_source=tu-reunion-a-tareas&utm_medium=readme&utm_campaign=adviento-2026#temario)`);
  const pregunta = r.indexOf('**¿Dónde aprendo');
  const mas = r.indexOf('## Más herramientas de Cardan School');
  assert.ok(lejos > 0 && lejos < boton && boton < pregunta && pregunta < mas, 'orden: Para ir más lejos, temario, ¿Dónde aprendo…?, Más herramientas');
  assert.ok(r.slice(lejos, boton).includes('**Agentes en Local**'));
  assert.ok(r.slice(pregunta, mas).includes('Agentes en Local'));
});

test('solo se enlazan este repo y las herramientas de la escuela ya públicas', () => {
  for (const f of PUBLICOS) {
    for (const m of rd(f).match(/github\.com\/[\w.-]+\/[\w.-]+/g) || []) {
      const url = `https://${m.replace(/\.git$/, '')}`;
      assert.ok(url === REPO || PUBLICAS.includes(url), `${f}: ${url}`);
    }
  }
  const mas = rd('README.md').split('## Más herramientas de Cardan School')[1];
  for (const p of PUBLICAS) assert.ok(mas.includes(p), p);
});

test('lo interno no se sube, la licencia es MIT y no hay código que se ejecute en su equipo', () => {
  assert.ok(rd('.gitignore').split('\n').map((l) => l.trim()).includes('CLAUDE.md'));
  assert.equal(JSON.parse(rd('package.json')).license, 'MIT');
  assert.match(rd('LICENSE'), /^MIT License\n\nCopyright \(c\) 2026 Cardan School/);
  const scripts = archivos().filter((f) => !f.startsWith('test/') && /\.(m?js|cjs|ts|sh|ps1|py|bat|cmd)$/.test(f));
  assert.deepEqual(scripts, []);
  assert.ok(!archivos().some((f) => f.startsWith('.github/workflows/')), 'los tests se pasan en local');
  for (const m of rd('LICENSE').match(/\b[\w-]+\/[\w./-]+\.\w+/g) || []) assert.ok(fs.existsSync(path.join(root, m)), `LICENSE nombra ${m}, que no existe`);
  const pkg = JSON.parse(rd('package.json'));
  assert.equal(pkg.dependencies, undefined);
  assert.equal(pkg.devDependencies, undefined);
});

// Nombres que no salen en una pieza de la escuela: otra marca y un dominio antiguo. Van codificados para que este
// archivo, que es público, tampoco los escriba.
const NO_SE_NOMBRAN = ['Y2FyZGFuIGhvdXNl', 'Zm91bmRpbmdwcm9kdWN0ZW5naW5lZXI='].map((b) => Buffer.from(b, 'base64').toString());
const VETADAS = /(?<![\p{L}])(fácil(es|mente)?|facilísim[oa]s?|trucos?|hacks?|secretos?|democratiz\p{L}*|disruptiv[oa]s?|revolucionari[oa]s?|atelier|oficios?)(?![\p{L}])/giu;

test('marca: se ve Cardan School y su web, sin palabras vetadas ni venta por precio', () => {
  assert.ok(rd('README.md').includes('https://www.cardanschool.com/') && rd('README.md').includes('YOUR AI-NATIVE SCHOOL'));
  for (const f of PUBLICOS) {
    const t = rd(f);
    for (const n of NO_SE_NOMBRAN) assert.ok(!t.toLowerCase().includes(n), `${f}: nombra algo que la marca no nombra`);
    const m = t.match(VETADAS);
    assert.equal(m, null, `${f}: ${m && [...new Set(m)].join(', ')}`);
    assert.doesNotMatch(t, /descuento|cuenta atrás|plazas limitadas|últimas plazas|€|\bgratis\b/i, f);
    assert.doesNotMatch(t, /cardanschool\.com(?![/\w])/, `${f}: la web siempre con /es o /adviento`);
  }
});
