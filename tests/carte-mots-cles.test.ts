import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

// Carte des mots-clés (D-20261216-8) : une requête, une page. Les tests « build » lisent la sortie de `npm run build`.
const carte = readFileSync('docs/seo/carte-mots-cles.md', 'utf8');
const section = (titre: string) => carte.split(`## ${titre}`)[1].split('\n## ')[0];

const PETITS_MOTS = new Set(['de', 'du', 'des', 'd', 'l', 'la', 'le', 'les', 'un', 'une', 'pour', 'en', 'a', 'au', 'aux', 'et', 'sa', 'son', 'sur', 'dans']);
// Minuscules, sans accents ni petits mots, sans « s » de pluriel : « parcs agility pour chien » = « parc agility chien »
const mots = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z0-9]+/)
    .filter((m) => m && !PETITS_MOTS.has(m)).map((m) => (m.length > 3 ? m.replace(/s$/, '') : m));
const norm = (s: string) => mots(s).join(' ');
const contient = (texte: string, requete: string) => { const t = new Set(mots(texte)); return mots(requete).every((m) => t.has(m)); };

const lignes = section('Pages indexables').split('\n').filter((l) => l.startsWith('| /')).map((l) => {
  const [page, principal, secondaires, role] = l.split('|').slice(1, 5).map((c) => c.trim());
  return { page, principal, secondaires: secondaires.split(';').map((s) => s.trim()), cible: role === 'cible', appui: role.match(/→ (\S+)/)?.[1] };
});
const horsIndex = [...section('Pages hors index').matchAll(/^- (\/\S+) :/gm)].map((m) => m[1]);
const fusions = section('Fusions').split('\n').filter((l) => l.startsWith('| /')).map((l) => l.split('|').slice(1, 3).map((c) => c.trim()));

test('carte : aucune requête visée par deux pages', () => {
  const vues = new Map<string, string>();
  const doublons: string[] = [];
  for (const l of lignes) {
    assert.ok(l.secondaires.length >= 2 && l.secondaires.length <= 3, `${l.page} : 2 ou 3 secondaires`);
    for (const q of [l.principal, ...l.secondaires]) {
      const n = norm(q);
      if (vues.has(n)) doublons.push(`« ${q} » : ${vues.get(n)} et ${l.page}`);
      vues.set(n, l.page);
    }
  }
  assert.deepEqual(doublons, []);
});

test('carte : chaque page une seule fois, pages d\'appui rattachées à une page cible', () => {
  const pages = lignes.map((l) => l.page);
  assert.equal(new Set(pages).size, pages.length);
  const cibles = new Set(lignes.filter((l) => l.cible).map((l) => l.page));
  for (const l of lignes) assert.ok(l.cible || cibles.has(l.appui!) || l.appui === '/', `${l.page} → ${l.appui}`);
  for (const p of [...horsIndex, ...fusions.map(([a]) => a)]) assert.ok(!pages.includes(p), `${p} hors index mais dans la carte`);
});

test('carte : le contrôle attrape bien un doublon (garde-fou du test)', () => {
  assert.equal(norm('Parcs agility pour chiens'), norm('parc agility chien'));
  assert.equal(norm('Matériel d\'agility'), norm('materiel agility'));
  assert.notEqual(norm('caniparc'), norm('parc canin'));
});

// Le reste lit la sortie du build
const html = (page: string) => readFileSync(`dist/client${page}index.html`, 'utf8');
const decode = (s: string) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/<[^>]+>/g, ' ');
const titre = (h: string) => decode(h.match(/<title>(.*?)<\/title>/s)?.[1] ?? '');
const h1 = (h: string) => decode(h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '');
const sitemap = () => new Set([...readFileSync('dist/client/sitemap-0.xml', 'utf8').matchAll(/<loc>https:\/\/www\.woof-parcs\.fr([^<]+)<\/loc>/g)].map((m) => m[1]));

test('build : le plan du site contient exactement les pages indexables de la carte', () => {
  const plan = sitemap();
  assert.deepEqual([...plan].filter((p) => !lignes.some((l) => l.page === p)), [], 'dans le plan, absentes de la carte');
  assert.deepEqual(lignes.map((l) => l.page).filter((p) => !plan.has(p)), [], 'dans la carte, absentes du plan');
});

test('build : les pages hors index portent noindex et restent en ligne', () => {
  for (const p of horsIndex) assert.match(html(p), /<meta name="robots" content="noindex, follow">/, p);
  for (const l of lignes) assert.ok(!html(l.page).includes('name="robots"'), `${l.page} ne doit pas être en noindex`);
});

test('build : le title ou le H1 de chaque page porte son mot-clé principal', () => {
  const manquants = lignes.filter((l) => { const h = html(l.page); return !contient(titre(h), l.principal) && !contient(h1(h), l.principal); });
  assert.deepEqual(manquants.map((l) => `${l.page} : ${l.principal}`), []);
});

test('build : aucune page ne met le principal d\'une page cible dans son title ou son H1', () => {
  const exclusifs = lignes.filter((l) => l.cible && mots(l.principal).length >= 3);
  const fautes: string[] = [];
  for (const l of lignes) {
    const h = html(l.page);
    const texte = ` ${norm(titre(h))} | ${norm(h1(h))} `;
    for (const c of exclusifs) if (c.page !== l.page && texte.includes(` ${norm(c.principal)} `)) fautes.push(`${l.page} : « ${c.principal} »`);
  }
  assert.deepEqual(fautes, []);
});

test('build : dans le texte des articles, un lien vers une page cible a pour texte un de ses mots-clés', () => {
  const cibles = new Map(lignes.filter((l) => l.cible).map((l) => [l.page, [l.principal, ...l.secondaires]]));
  const fautes: string[] = [];
  for (const p of [...sitemap(), ...horsIndex].filter((p) => p.startsWith('/blog/') && p !== '/blog/')) {
    const corps = html(p).split('<div class="prose')[1]?.split('<aside class="mt-12')[0] ?? '';
    for (const [, href, texte] of corps.matchAll(/<a href="([^"#]+)"[^>]*>(.*?)<\/a>/gs)) {
      const kw = cibles.get(href);
      if (kw && !kw.some((k) => contient(decode(texte), k))) fautes.push(`${p} → ${href} : « ${decode(texte).trim()} »`);
    }
  }
  assert.deepEqual(fautes, []);
});

test('Herkules et Woof : aucun lien ajouté vers herkules-fitness.com (décision du 16/12, Q-20261216-33)', () => {
  assert.match(section('Herkules et Woof'), /aucun renvoi ni lien ajouté/i);
  const liens = [...sitemap(), ...horsIndex].flatMap((p) => [...html(p).matchAll(/href="(https?:\/\/(?:www\.)?herkules-fitness\.com[^"]*)"/g)].map((m) => `${p} → ${m[1]}`));
  assert.deepEqual(liens, ['/qui-sommes-nous/ → https://www.herkules-fitness.com']);
});

test('fusions : redirection 301 vers l\'article gardé, ancien article retiré', () => {
  const redirections = JSON.parse(readFileSync('vercel.json', 'utf8')).redirects as { source: string; destination: string; permanent: boolean }[];
  for (const [ancienne, nouvelle] of fusions) {
    for (const source of [ancienne, ancienne.replace(/\/$/, '')]) {
      const r = redirections.find((x) => x.source === source);
      assert.ok(r && r.permanent && r.destination === nouvelle, source);
    }
    assert.ok(!existsSync(`src/content/blog${ancienne.replace(/^\/blog/, '').replace(/\/$/, '')}.mdx`), `${ancienne} encore dans le blog`);
    assert.ok(existsSync(`dist/client${nouvelle}index.html`), nouvelle);
  }
});
