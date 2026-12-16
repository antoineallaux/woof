import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

// Gamme Woof! Agility Sport (D-20261201-28, refonte D-20261202-18). Lit les données du dépôt et la sortie de `npm run build` : lancer le build avant.
const attendus: Record<string, string> = {
  'FC-101': 'petite-plateforme', 'FC-102': 'grande-plateforme', 'FC-103': 'petite-palissade', 'FC-104': 'grande-palissade',
  'FC-105': 'grande-passerelle', 'FC-106': 'passerelle', 'FC-107': 'haie-de-saut-reglable', 'FC-108': 'slalom', 'FC-109': 'champignons',
  'FC-110': 'petite-balance', 'FC-111': 'grande-balance', 'FC-112': 'haie-de-saut', 'FC-113': 'tunnel-maison',
  'FC-113-2': 'tunnel-maison-xl', 'FC-114': 'cerceau', 'FC-115': '3-cercles', 'FC-116': 'banc', 'FC-117': 'panneau-info',
  'FC-118': 'borne-urinoir',
};
// Pages AG remplacées par la première version du lot, rendues à leur adresse en gamme Agility Loisir
const pagesAg = ['petite-plateforme', 'grande-plateforme', 'petite-palissade', 'grande-palissade', 'grande-passerelle', 'passerelle',
  'barre-saut', 'slalom', 'champignons', 'petite-balance', 'grande-balance', 'tunnel-maison', 'tunnel-maison-xl', 'cerceau', '3-cercles'];

const fiches = readdirSync('src/content/products')
  .map((f) => ({ slug: f.replace(/\.json$/, ''), brut: readFileSync(`src/content/products/${f}`, 'utf8') }))
  .map((f) => ({ ...f, data: JSON.parse(f.brut) }))
  .filter((f) => f.data.gamme === 'Agility Sport');
const articles = readdirSync('src/content/blog').filter((f) => f.startsWith('agility-sport-')).map((f) => f.replace(/\.mdx$/, ''));

// Texte visible + JSON-LD + attributs content (meta), entités décodées
const nettoie = (brut: string) => brut
  .replace(/<[^>]*\scontent="([^"]*)"[^>]*>|<[^>]+>/g, (_, c) => ` ${c ?? ''} `)
  .replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&nbsp;| | /g, ' ')
  .replace(/\s+/g, ' ');
const html = (chemin: string) => readFileSync(`dist/client/${chemin}/index.html`, 'utf8');

// Mots et valeurs interdits sur la gamme (lignes D-20261201-28 et D-20261202-18, relecture/manques-fc.md de fiches-woof)
const interdits: [string, RegExp][] = [
  ['galvanisé', /galvanis/i],
  ['norme', /\bnormes?\b|normati/i],
  ['désignation de norme', /\b(EN|ISO|NF) ?\d{3,}|1176|16630/],
  ['homologué', /homologu/i],
  ['conforme', /conform/i],
  ['certifié', /certifi/i],
  ['fabricant français', /fabricants? fran[cç]ais|fabrication fran[cç]aise|made in france/i],
  ['poids', /\bpoids\b|\d ?kg\b|\bkilos?\b/i],
  ['zone de sécurité', /zones? de sécurité/i],
  ['gaine', /\bgaines?\b/i],
  ['cotes de massifs et profondeur enterrée non confirmées', /400 ?× ?400|enterr|volume de béton/i],
  ['anthracite', /anthracite/i],
  ['teinte RAL autre que 6009', /\bRAL(?! 6009)/],
  ['épaisseur de lattes non tranchée', /(?<![\d,])8 ?mm\b/i],
  ['cotes du modèle 3D', /5 ?209|2 ?646|\b818 ?mm|3 ?625|1 ?017 ?mm|1 ?569/],
  ['prix', /\d[\d  ]*(,\d+)? ?(€|euros?\b)|€ ?HT/i],
  ['garantie', /garanti/i],
];

const sources: [string, string][] = [
  ...fiches.map((f): [string, string] => [`données ${f.slug}.json`, f.brut]),
  ...articles.map((a): [string, string] => [`article ${a}.mdx`, readFileSync(`src/content/blog/${a}.mdx`, 'utf8')]),
];
const pagesConstruites = (): [string, string][] => [
  ...fiches.map((f): [string, string] => [`page /produits/${f.slug}/`, nettoie(html(`produits/${f.slug}`))]),
  ...articles.map((a): [string, string] => [`page /blog/${a}/`, nettoie(html(`blog/${a}`)).split('Articles similaires')[0]]),
  ['section Agility Sport de /agility/', nettoie(html('agility').match(/<section id="agility-sport"[\s\S]*?<\/section>/)?.[0] ?? '')],
  ['encart Agility Sport de /produits/', nettoie(html('produits').match(/<p[^>]*data-gamme="Agility Sport"[\s\S]*?<\/p>/)?.[0] ?? '')],
  ['llms-full.txt, section gamme', readFileSync('dist/client/llms-full.txt', 'utf8').split('## Gamme Woof! Agility Sport')[1]?.split('\n## ')[0] ?? ''],
];

test('Agility Sport : 19 références, chacune sur sa page <nom de vente>-agility, nom « <nom> Agility Sport »', () => {
  assert.deepEqual(Object.fromEntries(fiches.map((f) => [f.data.ref, f.slug]).sort()),
    Object.fromEntries(Object.entries(attendus).map(([ref, s]) => [ref, `${s}-agility`]).sort()));
  for (const { slug, data } of fiches) {
    assert.match(data.name, / Agility Sport$/, slug);
    assert.ok(html(`produits/${slug}`).includes(`<h1 class="font-display font-extrabold text-4xl text-text leading-tight mb-4">${data.name}</h1>`), slug);
  }
});

test('Agility Loisir : les pages AG restent à leur adresse, produit AG, gamme Agility Loisir', () => {
  const ag = readdirSync('src/content/products').map((f) => [f.replace(/\.json$/, ''), JSON.parse(readFileSync(`src/content/products/${f}`, 'utf8'))])
    .filter(([, d]) => d.ref.startsWith('AG'));
  assert.equal(ag.length, 38);
  for (const [slug, d] of ag) assert.equal(d.gamme, 'Agility Loisir', slug);
  for (const slug of pagesAg) {
    const d = JSON.parse(readFileSync(`src/content/products/${slug}.json`, 'utf8'));
    assert.match(d.ref, /^AG/, slug);
    assert.ok(existsSync(`dist/client/produits/${slug}/index.html`), slug);
  }
  // Les liens vers la gamme Sport mènent à sa vitrine (carte des mots-clés, D-20261216-8)
  assert.ok(html('jeux-pour-chien-exterieur').includes('href="/materiel-agility-professionnel/"'));
  assert.ok(html('agility').includes('href="/jeux-pour-chien-exterieur/"'));
});

test('Agility Sport : titre, méta, première phrase avec Woof!, FAQ de 4 à 6 questions en FAQPage', () => {
  for (const { slug, data } of fiches) {
    const page = html(`produits/${slug}`);
    assert.ok(data.seoTitle.length <= 60 && data.seoTitle.includes('agility'), slug);
    assert.ok(page.includes(`<title>${data.seoTitle.replace(/'/g, '&#39;')}</title>`), slug);
    assert.ok(data.description.length <= 160 && data.description.includes('Woof!'), slug);
    assert.match(data.longDescription.split('. ')[0], /Agility Sport de Woof!/, slug);
    assert.ok(data.faq.length >= 4 && data.faq.length <= 6, slug);
    const faq = [...page.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1])).find((s) => s['@type'] === 'FAQPage');
    assert.equal(faq?.mainEntity.length, data.faq.length, slug);
    assert.ok(page.includes('href="/jeux-pour-chien-exterieur/"'), slug);
  }
});

test('Agility Sport : image, vue de face et fiche PDF présentes pour chaque référence', () => {
  for (const { data } of fiches) {
    assert.equal(data.technicalSheet, `/fiches/${data.ref}.pdf`);
    for (const fichier of [data.technicalSheet, data.image, data.imageFace]) assert.ok(existsSync(`public${fichier}`), fichier);
  }
});

test('Agility Sport : prix prévu mais vide, absent des pages et des données structurées', () => {
  for (const { slug, data } of fiches) {
    assert.ok('prixHT' in data && data.prixHT === null, slug);
    const page = html(`produits/${slug}`);
    assert.ok(!page.includes('data-prix-ht'), slug);
    const produit = [...page.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
      .map((m) => JSON.parse(m[1])).find((s) => s['@type'] === 'Product');
    assert.equal(produit.sku, data.ref);
    assert.ok(!('price' in produit.offers), slug);
  }
});

test('Agility Sport : chaque page lie sa fiche PDF et montre ses images', () => {
  for (const { slug, data } of fiches) {
    const page = html(`produits/${slug}`);
    assert.ok(page.includes(`href="${data.technicalSheet}"`), slug);
    assert.ok(page.includes(`src="${data.image}"`) && page.includes(`src="${data.imageFace}"`), slug);
  }
});

// Coloris confirmé par Antoine le 02/12 (D-20261202-15) ; le Slalom n'a que ses piquets
test('Agility Sport : structure vert sapin RAL 6009, sauf le Slalom', () => {
  for (const { slug, data } of fiches) {
    const structure = data.specs.find((s: { label: string }) => s.label === 'Structure').value;
    const attendu = data.ref === 'FC-108' ? 'Acier Q235, cataphorèse et peinture poudre' : 'Acier Q235, cataphorèse et peinture poudre, coloris vert sapin RAL 6009';
    assert.equal(structure, attendu, slug);
    if (data.ref === 'FC-108') assert.ok(!/vert sapin|RAL/.test(nettoie(html(`produits/${slug}`))), slug);
  }
});

test('Agility Sport : 4 à 6 articles, sources citées, inscrits au planning', () => {
  assert.ok(articles.length >= 4 && articles.length <= 6, `${articles.length} articles`);
  const planning = JSON.parse(readFileSync('src/content/planning-blog.json', 'utf8'));
  for (const a of articles) {
    const mdx = readFileSync(`src/content/blog/${a}.mdx`, 'utf8');
    assert.match(mdx, /\n## Sources\n[\s\S]*\]\(https:\/\//, a);
    const titre = mdx.match(/^title: "(.*)"$/m)?.[1];
    assert.ok(planning.some((e: { titre: string; statut: string }) => e.titre === titre && e.statut !== 'À publier'), a);
  }
});

for (const [nom, motif] of interdits) {
  test(`Agility Sport : aucun mot interdit, ${nom}`, () => {
    const trouves = [...sources, ...pagesConstruites()].flatMap(([ou, texte]) => {
      const m = texte.match(motif);
      return m ? [`${ou} : « ${m[0]} »`] : [];
    });
    assert.deepEqual(trouves, []);
  });
}
