import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

// Vitrine Agility Sport (D-20261215-1, piste 3). Lit la sortie de `npm run build` : lancer le build avant.
const PAGE = '/materiel-agility-professionnel/';
const html = (chemin: string) => readFileSync(`dist/client/${chemin}index.html`, 'utf8');
const nettoie = (brut: string) => brut
  .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ')
  .replace(/<[^>]*\s(?:content|alt)="([^"]*)"[^>]*>|<[^>]+>/g, (_, c) => ` ${c ?? ''} `)
  .replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&nbsp;| | /g, ' ')
  .replace(/\s+/g, ' ');
const principal = (brut: string) => brut.slice(brut.indexOf('<main'), brut.lastIndexOf('</main>'));
const sport = readdirSync('src/content/products')
  .map((f) => ({ slug: f.replace(/\.json$/, ''), data: JSON.parse(readFileSync(`src/content/products/${f}`, 'utf8')) }))
  .filter((p) => p.data.gamme === 'Agility Sport');

test('vitrine : page construite, title et H1 sur « matériel agility professionnel », mots-clés dans le texte', () => {
  const page = html(PAGE.slice(1));
  const title = page.match(/<title>(.*?)<\/title>/)?.[1] ?? '';
  assert.match(title, /^Matériel agility professionnel/);
  assert.ok(title.length <= 60, title);
  assert.match(page.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '', /Matériel agility professionnel/);
  const texte = nettoie(principal(page)).toLowerCase();
  assert.ok(texte.includes('matériel agility chien'));
  assert.ok(texte.includes('agility collectivité'));
  assert.ok(readFileSync('dist/client/sitemap-0.xml', 'utf8').includes(`https://www.woof-parcs.fr${PAGE}`));
});

test('vitrine : image de tête Grande Palissade, 3 repères sur l\'image et en liste, images présentes', () => {
  const page = html(PAGE.slice(1));
  assert.ok(page.includes('src="/assets/products/FC-104.webp"'));
  assert.equal(page.match(/<a href="#plan-\d"/g)?.length, 3);
  const liste = page.match(/<ol[^>]*data-reperes[\s\S]*?<\/ol>/)?.[0] ?? '';
  assert.equal(liste.match(/<li/g)?.length, 3);
  assert.match(nettoie(liste), /hauteur, longueur et largeur proches de l'agility de compétition.*antidérapant.*bleu et.*jaune/i);
  for (const src of page.matchAll(/src="(\/assets\/[^"]+)"/g)) assert.ok(existsSync(`public${src[1]}`), src[1]);
  assert.ok(page.includes('"@type":"ItemList"'));
});

test('vitrine : liens du menu, de l\'accueil, de /agility/, de /produits/ et des 19 pages -agility', () => {
  const lien = `href="${PAGE}"`;
  assert.ok(html('').match(/<nav[^>]*Navigation principale[\s\S]*?<\/nav>/)?.[0].includes(lien), 'menu');
  assert.ok(principal(html('')).includes(lien), 'accueil');
  assert.ok(html('agility/').includes(lien), '/agility/');
  assert.equal(sport.length, 19);
  for (const { slug } of sport) assert.ok(principal(html(`produits/${slug}/`)).includes(lien), slug);
  // et la vitrine lie les 19 agrès
  for (const { slug } of sport) assert.ok(html(PAGE.slice(1)).includes(`href="/produits/${slug}/"`), slug);
});

test('/produits/ : « Quel parc voulez-vous créer ? », Agility Sport et Agility Loisir face à face', () => {
  const page = html('produits/');
  const haut = page.match(/<section[^>]*data-fourche[\s\S]*?<\/section>/)?.[0] ?? '';
  assert.match(nettoie(haut), /Matériel agility chien et équipement de parc canin.*Quel parc voulez-vous créer \?.*Agility Sport.*Agility Loisir/);
  assert.ok(haut.includes(`href="${PAGE}"`) && haut.includes('href="/jeux-pour-chien-exterieur/"'));
  assert.ok(!/<title>[^<]*professionnel/i.test(page), '/produits/ ne vise pas « professionnel »');
});

// Mots et contenus interdits (fiche du lot 030) : vitrine entière, haut de /produits/
const interdits: [string, RegExp][] = [
  ['homologué', /homologu/i], ['conforme', /conform/i], ['certifié', /certifi/i],
  ['norme', /\bnormes?\b|normati|\b(EN|ISO|NF) ?\d{3,}/i],
  ['fabricant français', /fabricants? fran[cç]ais|fabrication fran[cç]aise|made in france/i],
  ['galvanisé', /galvanis/i], ['anthracite', /anthracite/i],
  ['prix', /€|euros?\b/i], ['cote', /\d ?(mm|cm|m)\b/i], ['règlement', /règlement|\bFCI\b/i],
  ['réalisation', /réalisé|installé à|installée à/i], ['témoignage', /témoign|« [^»]*» —/i],
];
for (const [nom, motif] of interdits) {
  test(`vitrine et haut de /produits/ : aucun mot interdit, ${nom}`, () => {
    const pages: [string, string][] = [
      [PAGE, nettoie(principal(html(PAGE.slice(1))))],
      ['haut de /produits/', nettoie(html('produits/').match(/<section[^>]*data-fourche[\s\S]*?<\/section>/)?.[0] ?? '')],
    ];
    assert.deepEqual(pages.flatMap(([ou, t]) => (t.match(motif) ? [`${ou} : « ${t.match(motif)![0]} »`] : [])), []);
  });
}
