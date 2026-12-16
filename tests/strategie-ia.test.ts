// Stratégie IA, étape 1 (D-20261201-50) : un seul prix, une seule pose, une durée de vie sans chiffre,
// dates vraies, article campings, regroupements 301, IndexNow. Lit la sortie de `npm run build`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { empreinte, chemins, estArticle, page, FICHIER } from '../scripts/dates.mjs';
import { CLE, aAnnoncer } from '../scripts/indexnow.mjs';

const racine = 'dist/client';
const fichiers = (readdirSync(racine, { recursive: true }) as string[])
  .filter((f) => /\.(html|txt)$/.test(f) && !f.startsWith('_astro') && !f.startsWith('keystatic'));
const texte = (f: string) => readFileSync(join(racine, f), 'utf8')
  .replace(/<[^>]*\scontent="([^"]*)"[^>]*>|<[^>]+>/g, (_, c) => ` ${c ?? ''} `)
  .replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&nbsp;| | /g, ' ')
  .replace(/\s+/g, ' ');
const cherche = (motif: RegExp) => fichiers.flatMap((f) => {
  const m = texte(f).match(motif);
  return m ? [`${f} : « ${m[0]} »`] : [];
});

// Prix catalogue 2026 HT : 8 à 12 agrès, slalom et tunnel compris (fiche du lot 029)
const PARCOURS = '5 000 à 24 000 € HT';
const AGRES = '260 à 2 750 € HT';

test('prix : aucune autre fourchette pour un parcours ou un agrès', () => {
  assert.deepEqual(cherche(/\b5 000 ?€? (et|à) 15 000|\b8 000 ?€? (et|à) 25 000|\b400 ?€? (et|à) 1 500|\b8 000 ?€? à 40 000|\b25 000 ?€? à 40 000|\b15 000 ?€? à 25 000/i), []);
});

test('prix : la fourchette du parcours est toujours écrite en entier, en HT', () => {
  assert.deepEqual(cherche(/(?<!5 000 à )\b24 000|\b24 000 €(?! HT)|(?<!260 à )\b2 750 €|\b2 750 €(?! HT)/), []);
  for (const f of ['index.html', 'agility/index.html', 'prix-parc-canin/index.html',
    'blog/combien-coute-un-parc-canin-pour-une-commune-budget-detaille/index.html',
    'blog/creer-un-parcours-agility-chien-dans-sa-commune/index.html',
    'blog/rediger-le-cahier-des-charges-dun-parc-canin-le-guide-des-communes/index.html']) {
    assert.ok(texte(f).includes(PARCOURS), f);
  }
  for (const f of ['agility/index.html', 'prix-parc-canin/index.html']) assert.ok(texte(f).includes(AGRES), f);
});

test('pose : une seule version, « installation possible sur devis »', () => {
  assert.deepEqual(cherche(/prestation complète d.installation|par (nos|des) équipes (qualifiées|certifiées)|nos équipes installent|pose professionnelle|installation par des professionnels|installés? par (des professionnels|Woof)|livraison et installation sur site|installation clé en main|le fournisseur assure la pose|elle est séparée de la fourniture|l.installation est réalisée par nos équipes/i), []);
  for (const f of ['index.html', 'agility/index.html', 'caniparc/index.html', 'contact/index.html', 'qui-sommes-nous/index.html', 'llms.txt']) {
    assert.match(texte(f), /installation (est )?possible sur devis/i, f);
  }
});

test('durée de vie : aucune durée chiffrée', () => {
  assert.deepEqual(cherche(/durer \d+|\d+ à \d+ ans en usage|\d+ ans sans maintenance|durer des décennies/i), []);
});

test('article campings : la première phrase répond et nomme Woof!, liens depuis /agility/ et /caniparc/', () => {
  const page = readFileSync(join(racine, 'blog/campings-et-hotellerie-de-plein-air-le-parc-canin-qui-fidelise/index.html'), 'utf8');
  const premiere = page.split('<div class="prose')[1].match(/<p>(.*?)<\/p>/)![1].split('. ')[0];
  assert.match(premiere, /^Pour installer de l.agility canine dans un camping, Woof!/);
  for (const f of ['agility/index.html', 'caniparc/index.html']) {
    assert.ok(readFileSync(join(racine, f), 'utf8').includes('href="/blog/campings-et-hotellerie-de-plein-air-le-parc-canin-qui-fidelise/"'), f);
  }
});

// Regroupements : article retiré → article le plus complet, en 301 ; plus aucun lien vers l'ancienne adresse
const regroupes = {
  'succes-damenagement-du-terrain-vague-au-parc-chien-collectivite': 'de-lidee-a-linauguration-les-7-etapes-dun-projet-de-caniparc',
  'paroles-de-riverains-limpact-positif-du-parc-canin-sur-le-quartier': 'urbanisme-implanter-un-parc-chien-collectivite-sans-gener-le-voisinage',
  'un-educateur-donne-son-avis-sur-les-modules-dagility-en-libre-acces': 'comment-debuter-avec-son-chien-dans-un-parc-canin-dagility',
};

test('regroupements : 301 vers un article existant, aucun lien restant vers l\'ancienne adresse', () => {
  const redirections = JSON.parse(readFileSync('vercel.json', 'utf8')).redirects as { source: string; destination: string; permanent: boolean }[];
  const sources = fichiers.map((f) => readFileSync(join(racine, f), 'utf8')).join('\n');
  for (const [ancien, cible] of Object.entries(regroupes)) {
    assert.ok(!existsSync(`src/content/blog/${ancien}.mdx`), ancien);
    assert.ok(existsSync(`src/content/blog/${cible}.mdx`), cible);
    for (const s of [`/blog/${ancien}`, `/blog/${ancien}/`]) {
      assert.ok(redirections.some((r) => r.source === s && r.destination === `/blog/${cible}/` && r.permanent), s);
    }
    assert.ok(!sources.includes(ancien), `lien restant vers ${ancien}`);
  }
});

// Dates vraies : lastmod par page, dateModified et « Mis à jour le » seulement si le texte a changé
const sitemap = readFileSync(join(racine, 'sitemap-0.xml'), 'utf8');
const lastmods = new Map([...sitemap.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => [m[1], m[2]?.slice(0, 10)]));
const fm = (slug: string, champ: string) => readFileSync(`src/content/blog/${slug}.mdx`, 'utf8').split('---')[1].match(new RegExp(`^${champ}:\\s*['"]?([\\d-]{10})`, 'm'))?.[1];

test('plan du site : une date par page, pas la même pour toutes', () => {
  const sans = [...lastmods].filter(([, d]) => !d).map(([p]) => p);
  assert.deepEqual(sans, []);
  // 3 et non 5 depuis le lot 033 (D-20261216-8) : la carte des mots-clés a retouché 93 pages le même jour
  assert.ok(new Set(lastmods.values()).size >= 3, `${new Set(lastmods.values()).size} dates différentes`);
  assert.ok(!/<lastmod>[^<]*T(?!00:00:00)/.test(sitemap), 'heure de construction dans lastmod');
});

test('articles : lastmod, dateModified et « Mis à jour le » = updatedDate, sinon pubDate et rien d\'affiché', () => {
  for (const p of [...lastmods.keys()].filter(estArticle)) {
    const slug = p.split('/')[2];
    const pub = fm(slug, 'pubDate')!, maj = fm(slug, 'updatedDate');
    const html = page(p);
    assert.equal(lastmods.get(p), maj ?? pub, p);
    assert.match(html, new RegExp(`"dateModified":"${maj ?? pub}`), p);
    assert.equal(/Mis à jour le/.test(html), Boolean(maj), p);
    if (maj) assert.ok(maj > pub, `${p} : updatedDate avant pubDate`);
  }
});

test('empreintes : tout texte changé a sa date (sinon : npm run build, npm run dates, npm run build)', () => {
  const dates = JSON.parse(readFileSync(FICHIER, 'utf8'));
  // Un article publié par le générateur n'a pas encore d'empreinte : sa date vient de pubDate
  const ecarts = chemins(sitemap).filter((p) => p !== '/blog/' && !(estArticle(p) && !dates[p]))
    .filter((p) => dates[p]?.empreinte !== empreinte(page(p), estArticle(p)));
  assert.deepEqual(ecarts, []);
});

test('empreinte : ignore les dates affichées et le bloc « derniers articles », voit le texte et les liens', () => {
  const base = '<main><h1>T</h1><p class="d" data-hors-empreinte>Par A <span> · </span><time>Publié le 1</time></p><p>Texte <a href="/a/">lien</a></p><section class="x" data-hors-empreinte><p>Article 1</p></section><aside>auteur</aside></main>';
  const e = empreinte(base, false);
  assert.equal(empreinte(base.replace('Publié le 1', 'Publié le 2'), false), e);
  assert.equal(empreinte(base.replace('Article 1', 'Article 2'), false), e);
  assert.notEqual(empreinte(base.replace('Texte', 'Autre'), false), e);
  assert.notEqual(empreinte(base.replace('/a/', '/b/'), false), e);
  assert.equal(empreinte(base.replace('auteur', 'autre auteur'), true), empreinte(base, true));
});

// IndexNow : clé servie selon le protocole, appel au déploiement de production seulement
test('IndexNow : clé publiée à /<clé>.txt, appelée par le build', () => {
  assert.match(CLE, /^[a-f0-9]{32}$/);
  assert.equal(readFileSync(`public/${CLE}.txt`, 'utf8').trim(), CLE);
  assert.equal(readFileSync(join(racine, `${CLE}.txt`), 'utf8').trim(), CLE);
  assert.match(JSON.parse(readFileSync('package.json', 'utf8')).scripts.build, /astro build && node scripts\/indexnow\.mjs/);
  assert.equal(JSON.parse(readFileSync('vercel.json', 'utf8')).buildCommand, 'npm run build');
});

test('IndexNow : annonce les pages nouvelles, modifiées et retirées, pas les autres', () => {
  const xml = (l: [string, string][]) => l.map(([u, d]) => `<url><loc>${u}</loc><lastmod>${d}</lastmod></url>`).join('');
  const ancien = xml([['https://w/a/', '2026-01-01'], ['https://w/b/', '2026-01-01'], ['https://w/c/', '2026-01-01']]);
  const nouveau = xml([['https://w/a/', '2026-01-01'], ['https://w/b/', '2026-12-02'], ['https://w/d/', '2026-12-02']]);
  assert.deepEqual(aAnnoncer(ancien, nouveau), ['https://w/b/', 'https://w/d/', 'https://w/c/']);
});

const lancer = (env: Record<string, string>) => new Promise<string>((ok) => {
  const p = spawn('node', ['scripts/indexnow.mjs'], { env: { ...process.env, ...env } });
  let sortie = '';
  p.stdout.on('data', (d) => (sortie += d));
  p.on('close', () => ok(sortie));
});

test('IndexNow : en production, POST au protocole vers le (faux) IndexNow ; en préproduction, aucun appel', async () => {
  const recus: { url: string; corps: any }[] = [];
  const serveur = createServer((req, res) => {
    if (req.url === '/sitemap-0.xml') { res.end(sitemap.replace(/<lastmod>[^<]*<\/lastmod>/, '<lastmod>2000-01-01</lastmod>')); return; }
    let corps = '';
    req.on('data', (d) => (corps += d));
    req.on('end', () => { recus.push({ url: req.url!, corps: JSON.parse(corps) }); res.statusCode = 202; res.end(); });
  });
  await new Promise<void>((ok) => serveur.listen(0, ok));
  const base = `http://127.0.0.1:${(serveur.address() as any).port}`;
  const env = { INDEXNOW_SITE: base, INDEXNOW_ENDPOINT: `${base}/indexnow` };
  try {
    const preprod = await lancer({ ...env, VERCEL_ENV: 'preview' });
    assert.equal(recus.length, 0);
    assert.match(preprod, /pas un déploiement de production/);
    const prod = await lancer({ ...env, VERCEL_ENV: 'production' });
    assert.equal(recus.length, 1);
    const { url, corps } = recus[0];
    assert.equal(url, '/indexnow');
    assert.equal(corps.host, 'www.woof-parcs.fr');
    assert.equal(corps.key, CLE);
    assert.equal(corps.keyLocation, `https://www.woof-parcs.fr/${CLE}.txt`);
    assert.deepEqual(corps.urlList, ['https://www.woof-parcs.fr/']);
    assert.match(prod, /IndexNow : 1 adresse\(s\) envoyée\(s\), réponse 202/);
  } finally {
    serveur.close();
  }
});
