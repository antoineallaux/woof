import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Lit la sortie de `npm run build` : lancer le build avant ce test
const page = readFileSync('dist/client/caniparc/index.html', 'utf8');
const sitemap = readFileSync('dist/client/sitemap-0.xml', 'utf8');

test('/caniparc/ : title, un seul H1, canonique, FAQPage, plan du site', () => {
  assert.match(page, /<title>Caniparc : comment créer et équiper un parc canin \| Woof!<\/title>/);
  assert.equal(page.match(/<h1[\s>]/g)?.length, 1);
  assert.match(page, /<link rel="canonical" href="https:\/\/www\.woof-parcs\.fr\/caniparc\/">/);
  const ldjson = [...page.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));
  const faq = ldjson.find((s) => s['@type'] === 'FAQPage');
  assert.ok(faq && faq.mainEntity.length >= 5);
  assert.match(sitemap, /<loc>https:\/\/www\.woof-parcs\.fr\/caniparc\/<\/loc>/);
});

test('/caniparc/ : maillage vers agility, produits, devis et article des 7 étapes', () => {
  for (const href of ['/agility/', '/produits/', '/devis/', '/contact/', '/blog/de-lidee-a-linauguration-les-7-etapes-dun-projet-de-caniparc/']) {
    assert.ok(page.includes(`href="${href}"`), href);
  }
});

// Lot 020 (audit acheteurs du 23/11) : public, packs, achat public ; jamais l'UGAP
const texte = page.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#39;/g, "'").replace(/\s+/g, ' ');
const faq = [...page.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]))
  .find((s) => s['@type'] === 'FAQPage');
const reponses = faq.mainEntity.map((q: { acceptedAnswer: { text: string } }) => q.acceptedAnswer.text).join(' ');

test('/caniparc/ : section « Pour qui » avec les six publics', () => {
  assert.match(texte, /Pour qui \?/);
  for (const qui of ['Communes et intercommunalités', 'Campings et hôtellerie de plein air', 'Garderies et éducateurs canins', 'Refuges', 'Bailleurs sociaux et promoteurs', 'Hôtels']) {
    assert.ok(texte.includes(qui), qui);
  }
});

test('/caniparc/ : packs petit, moyen et grand caniparc, par surface et modules', () => {
  for (const [pack, surface] of [['Petit caniparc', '300 à 500 m²'], ['Moyen caniparc', '800 à 1 500 m²'], ['Grand caniparc', 'plus de 1 500 m²']]) {
    assert.match(texte, new RegExp(`${pack}[^]{0,400}${surface}`, 'i'), pack);
  }
});

test('/caniparc/ : FAQ achat public (mandat administratif, Chorus Pro, délais, pose sur devis), jamais l\'UGAP', () => {
  assert.match(reponses, /mandat administratif/);
  assert.match(reponses, /Chorus Pro/);
  assert.ok(reponses.includes('3 à 4 semaines en coloris standard, 12 à 15 en coloris spécial'));
  assert.match(reponses, /transport et (la )?pose[^.]*sur devis/i);
  assert.doesNotMatch(page, /UGAP/i);
});

test('/caniparc/ : liens vers /devis/ et /prix-parc-canin/ dans le corps de la page', () => {
  const corps = page.split('<main')[1]?.split('</main>')[0] ?? '';
  for (const href of ['/devis/', '/prix-parc-canin/']) assert.ok(corps.includes(`href="${href}"`), href);
});

test('bloc « Ils nous ont fait confiance » prêt mais masqué tant qu\'aucune référence n\'est validée', () => {
  assert.match(readFileSync('src/components/sections/References.astro', 'utf8'), /Ils nous ont fait confiance/);
  for (const f of ['src/pages/caniparc.astro', 'src/pages/index.astro']) assert.match(readFileSync(f, 'utf8'), /<References \/>/, f);
  for (const f of ['caniparc/index.html', 'index.html']) assert.doesNotMatch(readFileSync(`dist/client/${f}`, 'utf8'), /Ils nous ont fait confiance/, f);
});

// Lot 032 (OBJ-03, D-20261215-7 et -8) : /caniparc/ cible « caniparc », l'article drainage-éclairage la sert sans la concurrencer
const ARTICLE = '/blog/un-caniparc-ouvert-toute-lannee-drainage-eclairage-et-revetements/';
const article = readFileSync(`dist/client${ARTICLE}index.html`, 'utf8');
const decode = (s: string) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const meta = (html: string) => ({
  title: decode(html.match(/<title>(.*?)<\/title>/s)?.[1] ?? ''),
  h1: decode(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]+>/g, '').trim() ?? ''),
  description: decode(html.match(/<meta name="description" content="(.*?)"/s)?.[1] ?? ''),
});
const visible = (html: string) => decode(html.replace(/<[^>]*\scontent="([^"]*)"[^>]*>|<[^>]+>/g, (_, c) => ` ${c ?? ''} `)).replace(/\s+/g, ' ');

test('/caniparc/ : title, H1 et méta du lot 032', () => {
  assert.deepEqual(meta(page), {
    title: 'Caniparc : comment créer et équiper un parc canin | Woof!',
    h1: 'Caniparc : créer et équiper un parc canin',
    description: 'Caniparc ou parc canin : définition, règles d\'usage, 300 à 1 500 m², modules d\'agility, budget de 8 000 à 45 000 € et étapes du projet. Devis sous 48 h.',
  });
  assert.ok(meta(page).description.length <= 155);
});

test('/caniparc/ : section des règles d\'usage, données Service et fil d\'Ariane, lien vers l\'article drainage', () => {
  assert.match(texte, /Les règles d'usage d'un parc canin/);
  assert.match(texte, /première catégorie/);
  const ld = [...page.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));
  assert.ok(ld.find((s) => s['@type'] === 'Service' && s.name === 'Caniparc'));
  assert.ok(ld.find((s) => s['@type'] === 'BreadcrumbList'));
  assert.match(reponses, /règlement/i);
  assert.ok(page.includes(`href="${ARTICLE}"`));
});

test('article drainage-éclairage : title, H1, méta, date de mise à jour', () => {
  assert.deepEqual(meta(article), {
    title: 'Drainage et éclairage d\'un parc canin en hiver | Woof!',
    h1: 'Drainage et éclairage d\'un parc canin : rester ouvert tout l\'hiver',
    description: 'Drainage et éclairage d\'un parc canin : pente, drains, sol, règles d\'éclairage (arrêté de 2018) et place des agrès pour l\'ouvrir toute l\'année.',
  });
  assert.ok(meta(article).title.length <= 60 && meta(article).description.length <= 155);
  assert.match(article, /"dateModified":"2026-12-15/);
});

test('article drainage-éclairage : lie /caniparc/ une fois dans le texte, plus le comparatif des sols et le devis', () => {
  const corps = article.split('<div class="prose')[1].split('<aside class="mt-12')[0];
  assert.equal(corps.split('href="/caniparc/"').length - 1, 1);
  for (const href of ['/blog/comparatif-des-revetements-de-sol-pour-un-parc-chien-collectivite-durable/', '/devis/']) assert.ok(corps.includes(`href="${href}"`), href);
});

test('article drainage-éclairage : l\'arrêté de 2018 distingue mise en lumière (b, horaires) et éclairage pour se déplacer (a)', () => {
  const t = visible(article);
  assert.match(t, /article 1er, a\)/);
  assert.match(t, /Mise en lumière du parc \(b\)/);
  assert.match(t, /article 2, II/);
  for (const faux of [/plutôt qu'un niveau de lumière/, /oblige donc/, /fixe donc des horaires/, /Non, s'il relève/]) assert.doesNotMatch(t, faux);
});

test('/caniparc/ et article drainage-éclairage : aucun mot interdit du site', () => {
  const interdits = /homologu|conforme|certifi|\bnormes?\b|fabricants? fran[cç]ais|galvanis|anthracite/i;
  for (const [nom, html] of [['/caniparc/', page], [ARTICLE, article]]) assert.doesNotMatch(visible(html), interdits, nom);
});
