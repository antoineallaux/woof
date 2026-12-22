import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import {
  dateDuJour,
  filtrerArticlesDuJour,
  publierDuJour,
  construireRequeteClaude,
  validerEtFormaterMdx,
  inventions,
  statutErreur,
  controlerImage,
  requeteControleImage,
  propositionImage,
  IMAGES_AVEC_AGRES,
  type EntreePlanning,
} from '../src/lib/blog-cron.ts';

const ligne = (o: Partial<EntreePlanning>): EntreePlanning => ({ date: '', titre: '', categorie: '', statut: '', ...o });

// Article valide : 750 mots, lien autorisé, lien inventé, lien externe
const corps = (extra = '') =>
  `Introduction du caniparc.\n\n## À retenir\n\n- point\n\n${'mot '.repeat(740)}\n\nVoir [Slalom](/produits/slalom) et [Truc](/produits/invente/) et [Accueil](/produits/) et [Légifrance](https://www.legifrance.gouv.fr/).${extra}`;
const reponse = (o: { titre?: string; desc?: string; article?: string } = {}) => ({
  content: [
    {
      type: 'text',
      text: `SEO_TITLE: ${o.titre ?? 'Clôture parc canin : hauteur et sas'}\nSEO_DESCRIPTION: ${o.desc ?? 'Hauteur de clôture, sas d’entrée, réglementation : le guide pour équiper le parc canin de votre commune. Devis gratuit.'}\nIMAGE_ALT: Clôture d'un parc canin municipal avec sas d'entrée\n---ARTICLE---\n${o.article ?? corps()}`,
    },
  ],
});
const sheet = ligne({ date: '01/10/2026', titre: "Clôture de parc canin : hauteur, sas d'entrée et réglementation.", categorie: 'Équipements', image: '/assets/blog/48-cloture/image.webp', statut: 'À publier' });

test('dateDuJour : format jj/mm/aaaa à l’heure de Paris', () => {
  // 30/09 22h30 UTC = 01/10 00h30 à Paris
  assert.equal(dateDuJour(new Date('2026-09-30T22:30:00Z')), '01/10/2026');
  assert.equal(dateDuJour(new Date('2026-10-01T08:00:00Z')), '01/10/2026');
});

test('filtre : date échue ET statut « À publier » ou « En attente » (espaces tolérés)', () => {
  const items = [
    ligne({ date: '01/10/2026', statut: 'À publier', titre: 'a' }),
    ligne({ date: ' 01/10/2026 ', statut: 'À publier ', titre: 'b' }),
    ligne({ date: '01/10/2026', statut: 'Publié', titre: 'c' }),
    ligne({ date: '08/10/2026', statut: 'À publier', titre: 'd' }),
    ligne({ date: '01/10/2026', statut: 'a publier', titre: 'e' }),
    ligne({ titre: 'f' }),
    ligne({ date: '28/09/2026', statut: 'À publier', titre: 'g' }),
    ligne({ date: '28/09/2026', statut: 'En attente : contrôle d\'image en panne (x)', titre: 'h' }),
    ligne({ date: '28/09/2026', statut: 'Erreur : x', titre: 'i' }),
    ligne({ statut: 'À publier', titre: 'j' }),
  ];
  assert.deepEqual(filtrerArticlesDuJour(items, '01/10/2026').map((i) => i.titre), ['a', 'b', 'g', 'h']);
});

// Génération simulée : la réponse Claude est fabriquée, le commit est un faux qui enregistre le slug
const publieur = () => {
  const publies: string[] = [];
  const publier = async (e: EntreePlanning) => {
    const a = validerEtFormaterMdx(reponse(), e);
    publies.push(a.slug);
    return { slug: a.slug };
  };
  return { publies, publier };
};

test('planning : le sujet du jour est publié et son entrée marquée « Publié »', async () => {
  const planning = [ligne({ ...sheet }), ligne({ ...sheet, date: '08/10/2026', titre: 'Plus tard' })];
  const { publies, publier } = publieur();
  const r = await publierDuJour(planning, '01/10/2026', publier);
  assert.deepEqual(publies, ['cloture-de-parc-canin-hauteur-sas-dentree-et-reglementation']);
  assert.equal(r.trouves, 1);
  assert.equal(r.resultats[0].statut, 'Publié');
  assert.deepEqual(planning.map((e) => e.statut), ['Publié', 'À publier']);
});

test('planning : rien à publier ce jour -> aucun appel, planning inchangé', async () => {
  const planning = [ligne({ ...sheet, date: '08/10/2026' })];
  const { publies, publier } = publieur();
  const r = await publierDuJour(planning, '01/10/2026', publier);
  assert.deepEqual(publies, []);
  assert.deepEqual(r, { trouves: 0, resultats: [] });
  assert.equal(planning[0].statut, 'À publier');
});

test('planning : entrée du jour déjà publiée ignorée', async () => {
  const planning = [ligne({ ...sheet, statut: 'Publié' })];
  const { publies, publier } = publieur();
  const r = await publierDuJour(planning, '01/10/2026', publier);
  assert.deepEqual(publies, []);
  assert.equal(r.trouves, 0);
});

test('planning : échec de génération -> entrée marquée « Erreur : … »', async () => {
  const planning = [ligne({ ...sheet })];
  const r = await publierDuJour(planning, '01/10/2026', async () => {
    throw new Error('Claude API 529');
  });
  assert.equal(planning[0].statut, 'Erreur : Claude API 529');
  assert.equal(r.resultats[0].statut, 'Erreur : Claude API 529');
});

test('planning du dépôt : entrées complètes, plus aucun appel Google Sheets', () => {
  const planning: EntreePlanning[] = JSON.parse(readFileSync('src/content/planning-blog.json', 'utf8'));
  assert.ok(planning.length > 0);
  for (const e of planning) {
    assert.match(e.date, /^\d{2}\/\d{2}\/\d{4}$/, e.titre);
    assert.ok(e.titre && e.categorie && e.statut, e.titre);
  }
  assert.equal(existsSync('src/lib/google-sheets.ts'), false);
  for (const f of ['src/lib/blog-cron.ts', 'src/pages/api/cron/publish-blog.ts']) {
    assert.doesNotMatch(readFileSync(f, 'utf8'), /googleapis|google-sheets|SHEET_ID/, f);
  }
});

test('prompt : modèle, année et titre injectés', () => {
  const b = construireRequeteClaude(sheet, 2026);
  assert.equal(b.model, 'claude-sonnet-5');
  assert.equal(b.max_tokens, 8000);
  assert.match(b.system, /INTERDICTION ABSOLUE : ne mentionne JAMAIS la norme EN 16630/);
  assert.match(b.system, /nous sommes en 2026/);
  assert.match(b.messages[0].content, /^Rédige un article de blog SEO complet sur : Clôture de parc canin/);
  assert.doesNotMatch(b.messages[0].content, /Mot-clé principal/);
  assert.match(construireRequeteClaude({ ...sheet, motCle: 'parc canin bailleur' }, 2026).messages[0].content, /\nMot-clé principal : parc canin bailleur\n/);
});

test('validateur : article conforme -> MDX, slug et dé-linkage hors liste blanche', () => {
  const r = validerEtFormaterMdx(reponse(), sheet);
  assert.equal(r.slug, 'cloture-de-parc-canin-hauteur-sas-dentree-et-reglementation');
  assert.equal(r.isoDate, '2026-10-01');
  assert.equal(r.unlinked, 1);
  assert.equal(r.extLinks, 1);
  assert.match(r.mdx, /\[Slalom\]\(\/produits\/slalom\/\)/);
  assert.match(r.mdx, / et Truc et /);
  assert.match(r.mdx, /^---\ntitle: "Clôture de parc canin : hauteur, sas d'entrée et réglementation."\n/);
  assert.match(r.mdx, /\npubDate: 2026-10-01\nimage: "\/assets\/blog\/48-cloture\/image.webp"\n/);
});

test('validateur : moins de 700 mots refusé', () => {
  assert.throws(() => validerEtFormaterMdx(reponse({ article: 'mot '.repeat(600) }), sheet), /Article trop court : 600 mots/);
});

test('validateur : « fabricant français » refusé, consigne « fabricant européen »', () => {
  assert.match(construireRequeteClaude(sheet, 2026).system, /fabricant européen d'équipements[^.]*depuis 2007\. Origine : toujours « fabricant européen », jamais « fabricant français »/);
  assert.throws(() => validerEtFormaterMdx(reponse({ article: corps(' Woof!, fabricant français de parcs canins.') }), sheet), /fabricant européen/);
  assert.throws(() => validerEtFormaterMdx(reponse({ titre: 'Caniparc : un fabricant français pour votre commune' }), sheet), /fabricant européen/);
});

test('validateur : mention EN 16630 refusée (corps, titre ou description)', () => {
  assert.throws(() => validerEtFormaterMdx(reponse({ article: corps(' Conforme à la norme EN16630.') }), sheet), /EN 16630/);
  assert.throws(() => validerEtFormaterMdx(reponse({ titre: 'Parc canin et norme EN 16630 : le guide' }), sheet), /EN 16630/);
});

// D-20261201-27 : phrases relevées dans les articles inventés retirés le 01/12/2026
test('validateur : personne, témoignage, citation, étude ou « certifié » inventés refusés', () => {
  assert.match(construireRequeteClaude(sheet, 2026).system, /INVENTIONS INTERDITES[^\n]*n'invente JAMAIS de personne[^\n]*témoignage[^\n]*citation[^\n]*étude/);
  for (const phrase of [
    "l'avis du Dr. Sophie Dubois, vétérinaire comportementaliste.",
    'Madame Dubois, retraitée, partage son enthousiasme.',
    'Jean-Luc Dubois, éducateur canin, nous répond.',
    '— Sophie Dupont, membre fondatrice de l’association.',
    'Le témoignage poignant de Laura.',
    '« Un chien est fait pour bouger », explique-t-elle.',
    "Une recherche de l'Université de British Columbia l'a montré.",
    'Selon une étude, les propriétaires marchent plus.',
    'Des équipements certifiés conformes aux normes.',
    'Chaque livraison est accompagnée du certificat de conformité.',
    'comme en témoignent les paroles de riverains.',
    "Lisez l'avis d'un éducateur canin.",
    "L’avis d’une vétérinaire compte.",
    "Selon l'étude de l'Université de Lyon.",
  ]) {
    assert.throws(() => validerEtFormaterMdx(reponse({ article: corps(` ${phrase}`) }), sheet), /Invention détectée/, phrase);
  }
  assert.throws(() => validerEtFormaterMdx(reponse({ titre: 'Parc canin : le témoignage de Laura' }), sheet), /Invention détectée/);
  assert.equal(inventions("Une étude de sol et une enquête publique s'imposent. Y a-t-il un sas ? Le maître et son chien."), null);
});

test('dépôt : aucun article du blog avec personne, témoignage, étude ou « certifié » inventés', () => {
  const trouves = readdirSync('src/content/blog').filter((f) => f.endsWith('.mdx'))
    .flatMap((f) => { const r = inventions(readFileSync(`src/content/blog/${f}`, 'utf8')); return r ? [`${f} : ${r}`] : []; });
  assert.deepEqual(trouves, []);
});

// Articles retitrés par le lot 027 : un lien interne vers eux reprend leur titre actuel, jamais l'ancien
test('dépôt : tout lien interne vers un article retitré porte son titre actuel', () => {
  // Les articles éducateur, riverains et terrain vague sont regroupés en 301 depuis le lot 029 (test dates.test.ts)
  const retitres = ['lavis-dun-veterinaire-sur-les-structures-dagility-du-parc-canin',
    'temoignage-mon-chien-sest-metamorphose-grace-au-parc-canin', 'etude-les-benefices-du-parc-canin-sur-la-sante-des-proprietaires'];
  const titre = (slug: string) => readFileSync(`src/content/blog/${slug}.mdx`, 'utf8').match(/^title: "(.*)"$/m)![1].replace(/\\"/g, '"').replace(/\.$/, '');
  const fichiers = ['src/content/blog', 'src/pages', 'src/components'].flatMap((d) => readdirSync(d, { recursive: true, encoding: 'utf8' }).map((f) => `${d}/${f}`)).filter((f) => /\.(mdx?|astro)$/.test(f));
  const ecarts: string[] = [];
  for (const f of fichiers) {
    for (const [, texte, slug] of readFileSync(f, 'utf8').matchAll(/\[([^\]]+)\]\((?:https:\/\/www\.woof-parcs\.fr)?\/blog\/([^/)#]+)\/?[^)]*\)/g)) {
      if (!retitres.includes(slug)) continue;
      if (texte !== titre(slug)) ecarts.push(`${f} : « ${texte} » ≠ « ${titre(slug)} »`);
    }
  }
  assert.deepEqual(ecarts, []);
});

test('validateur : titre SEO 20-65 caractères', () => {
  assert.throws(() => validerEtFormaterMdx(reponse({ titre: 'Trop court' }), sheet), /seoTitle : 10 caractères/);
  assert.throws(() => validerEtFormaterMdx(reponse({ titre: 'x'.repeat(66) }), sheet), /seoTitle : 66 caractères/);
  assert.doesNotThrow(() => validerEtFormaterMdx(reponse({ titre: 'x'.repeat(65) }), sheet));
});

test('validateur : description SEO 80-165 caractères', () => {
  assert.throws(() => validerEtFormaterMdx(reponse({ desc: 'x'.repeat(79) }), sheet), /seoDescription : 79 caractères/);
  assert.throws(() => validerEtFormaterMdx(reponse({ desc: 'x'.repeat(166) }), sheet), /seoDescription : 166 caractères/);
  assert.doesNotThrow(() => validerEtFormaterMdx(reponse({ desc: 'x'.repeat(80) }), sheet));
});

test('validateur : format sans marqueurs, H1 et phrase méta refusés', () => {
  assert.throws(() => validerEtFormaterMdx({ content: [{ type: 'text', text: 'Voici un article' }] }, sheet), /Format de sortie invalide/);
  assert.throws(() => validerEtFormaterMdx({ content: [] }, sheet), /Réponse Claude vide/);
  assert.throws(() => validerEtFormaterMdx(reponse({ article: '# Titre\n' + corps() }), sheet), /Titre H1/);
  assert.throws(() => validerEtFormaterMdx(reponse({ article: "Voici l'article. " + corps() }), sheet), /Phrase interdite/);
});

test('statut d’erreur tronqué à 180 caractères', () => {
  assert.equal(statutErreur(new Error('x'.repeat(300))), 'Erreur : ' + 'x'.repeat(180));
  assert.equal(statutErreur({}), 'Erreur : inconnue');
});

test('liste blanche : /caniparc/, /agility/ et /prix-parc-canin/ gardés et cités dans la consigne', () => {
  const pages = ['/caniparc/', '/agility/', '/prix-parc-canin/'];
  const r = validerEtFormaterMdx(reponse({ article: corps(pages.map((p) => ` [page](${p})`).join('')) }), sheet);
  assert.equal(r.unlinked, 1);
  for (const p of pages) {
    assert.ok(r.mdx.includes(`[page](${p})`), p);
    assert.ok(construireRequeteClaude(sheet, 2026).system.includes(p), p);
  }
});

// --- Contrôle de l'image (lot 016) : modèle de vision et Discord factices, vraies images du dépôt lues sur disque

const lireImage = async (chemin: string) => new Uint8Array(readFileSync('public' + chemin));
const verdict = (agres: boolean, raison: string) => async () => ({ content: [{ type: 'thinking' }, { type: 'text', text: JSON.stringify({ agres, raison }) }] });
const article12_11 = ligne({ date: '12/11/2026', titre: "Bailleurs sociaux : un espace canin en pied d'immeuble, bonne idée ?", categorie: 'Actualités', image: '/assets/blog/54-bailleurs/image.webp', statut: 'À publier' });

test('essai image du 12/11 (54-bailleurs, sans agrès) : publication bloquée, alerte #woof avec image refusée et proposition', async () => {
  const requetes: ReturnType<typeof requeteControleImage>[] = [];
  const alertes: { content: string; embeds: { title: string; description: string; image: { url: string } }[] }[] = [];
  const planning = [{ ...article12_11 }];
  let redige = 0;
  const { resultats } = await publierDuJour(planning, '12/11/2026', async (e) => {
    await controlerImage(e, {
      lireImage,
      appelModele: async (r) => (requetes.push(r), verdict(false, 'un homme devant une résidence, pelouse vide')()),
      alerter: async (m) => void alertes.push(m),
    });
    redige++;
    return {};
  });
  assert.equal(redige, 0, 'aucune rédaction ni publication');
  assert.match(planning[0].statut, /^Erreur : image sans agrès Woof, publication bloquée \(\/assets\/blog\/54-bailleurs\/image\.webp/);
  assert.equal(resultats[0].statut, planning[0].statut);
  // l'image réellement envoyée au modèle est celle du planning
  const bloc = requetes[0].messages[0].content[0] as { source: { media_type: string; data: string } };
  assert.equal(bloc.source.media_type, 'image/webp');
  assert.equal(bloc.source.data, readFileSync('public/assets/blog/54-bailleurs/image.webp').toString('base64'));
  // message #woof : texte, image refusée, proposition prise dans la bibliothèque
  assert.equal(alertes.length, 1);
  const m = alertes[0];
  assert.match(m.content, /publication du 12\/11\/2026 bloquée, « Bailleurs sociaux/);
  assert.match(m.content, /un homme devant une résidence/);
  assert.equal(m.embeds[0].image.url, 'https://www.woof-parcs.fr/assets/blog/54-bailleurs/image.webp');
  assert.ok(IMAGES_AVEC_AGRES.includes(m.embeds[1].description));
  assert.match(m.content, new RegExp('Proposition : ' + m.embeds[1].description.replace(/[.]/g, '\\.')));
  console.log('Message #woof factice :\n' + JSON.stringify(m, null, 2));
});

test('essai image avec agrès (52-drainage) : acceptée, l\'article est rédigé et publié, aucune alerte', async () => {
  const planning = [{ ...article12_11, image: '/assets/blog/52-drainage/image.webp' }];
  let alertes = 0;
  const { resultats } = await publierDuJour(planning, '12/11/2026', async (e) => {
    const c = await controlerImage(e, { lireImage, appelModele: verdict(true, 'tunnel niche, rampe et barre os'), alerter: async () => void alertes++ });
    return { controle: c };
  });
  assert.equal(planning[0].statut, 'Publié');
  assert.equal(alertes, 0);
  assert.deepEqual(resultats[0].controle, { image: '/assets/blog/52-drainage/image.webp', agres: true, raison: 'tunnel niche, rampe et barre os' });
});

// --- Panne du contrôle (lot 031, D-20261215-2) : panne ≠ refus, l'article attend et repart seul

const panne401 = async () => { throw new Error('Claude API 401: invalid x-api-key'); };

test('panne du contrôle (401, 529, délai, verdict illisible, image absente) : « contrôle d\'image en panne », jamais « aucun agrès »', async () => {
  for (const [nom, outils, cause] of [
    ['401', { lireImage, appelModele: panne401 }, /clé API Claude refusée, code 401/],
    ['403', { lireImage, appelModele: async () => { throw new Error('Claude API 403: forbidden'); } }, /clé API Claude refusée, code 403/],
    ['529', { lireImage, appelModele: async () => { throw new Error('Claude API 529: overloaded'); } }, /Claude API 529/],
    ['délai', { lireImage, appelModele: async () => { throw new DOMException('timeout', 'TimeoutError'); } }, /délai dépassé/],
    ['illisible', { lireImage, appelModele: async () => ({ content: [{ type: 'text', text: 'oui' }] }) }, /réponse illisible/],
    ['absente', { lireImage: async () => { throw new Error('GitHub lecture 404'); }, appelModele: verdict(true, 'x') }, /GitHub lecture 404/],
  ] as const) {
    const alertes: { content: string }[] = [];
    await assert.rejects(
      controlerImage(article12_11, { ...outils, alerter: async (m: { content: string }) => void alertes.push(m) } as Parameters<typeof controlerImage>[1]),
      /contrôle d'image en panne/,
      nom,
    );
    assert.equal(alertes.length, 1, nom);
    assert.match(alertes[0].content, /contrôle d'image en panne \(.+\) : publication du 12\/11\/2026 reportée/, nom);
    assert.match(alertes[0].content, cause, nom);
    assert.doesNotMatch(alertes[0].content, /aucun agrès/, nom);
    if (nom === '401') console.log('Message #woof factice (panne) :\n' + JSON.stringify(alertes[0], null, 2));
  }
});

test('refus réel (verdict agres=false) : message de refus, pas de panne, statut « Erreur » définitif', async () => {
  const alertes: { content: string }[] = [];
  const planning = [{ ...article12_11 }];
  await publierDuJour(planning, '12/11/2026', (e) => controlerImage(e, { lireImage, appelModele: verdict(false, 'pelouse vide'), alerter: async (m) => void alertes.push(m) }));
  assert.match(alertes[0].content, /L'image prévue ne montre aucun agrès Woof \(pelouse vide\)/);
  assert.doesNotMatch(alertes[0].content, /en panne/);
  assert.match(planning[0].statut, /^Erreur : image sans agrès Woof/);
  assert.equal((await publierDuJour(planning, '13/11/2026', async () => ({}))).trouves, 0, 'un vrai refus ne repart pas seul');
});

test('19/12 et 26/12 : une panne ne les marque pas « Erreur », elles repartent au passage suivant, publiées une seule fois', async () => {
  const planning = [
    ligne({ date: '19/12/2026', titre: 'Caniparc ou parc canin : quelle différence ?', categorie: 'Conseils', statut: 'À publier' }),
    ligne({ date: '26/12/2026', titre: 'Faire connaître son parc canin : cartes en ligne et signalétique', categorie: 'Conseils', statut: 'À publier' }),
  ];
  const publies: string[] = [];
  let enPanne = true;
  const passage = (jour: string) =>
    publierDuJour(planning, jour, async (e) => {
      await controlerImage(e, { lireImage, appelModele: enPanne ? panne401 : verdict(true, 'tunnel niche'), alerter: async () => {} });
      publies.push(e.titre);
      return {};
    });

  for (const [panne, repare] of [['19/12/2026', '20/12/2026'], ['26/12/2026', '27/12/2026']]) {
    const i = panne.startsWith('19') ? 0 : 1;
    enPanne = true;
    await passage(panne);
    assert.match(planning[i].statut, /^En attente : contrôle d'image en panne \(clé API Claude refusée, code 401\)/, panne);
    assert.doesNotMatch(planning[i].statut, /^Erreur/);
    enPanne = false;
    await passage(repare);
    assert.equal(planning[i].statut, 'Publié', repare);
    await passage(repare);
  }
  await passage('03/01/2027');
  assert.deepEqual(publies, [planning[0].titre, planning[1].titre], 'chacune publiée une seule fois');
});

test('planning du dépôt : article copropriété replanifié au plus tard le 17/12/2026, « Publié » depuis, image prévue gardée', () => {
  const planning: EntreePlanning[] = JSON.parse(readFileSync('src/content/planning-blog.json', 'utf8'));
  const e = planning.find((x) => x.titre === "Parc canin en copropriété ou résidence : ce qu'il faut savoir")!;
  const [j, m, a] = e.date.split('/');
  assert.ok(`${a}-${m}-${j}` >= '2026-12-15' && `${a}-${m}-${j}` <= '2026-12-17', e.date);
  assert.equal(e.statut, 'Publié');
  assert.equal(e.image, undefined, 'image par défaut du planning, inchangée');
});

test('contrôle : sans image au planning, l\'image par défaut est contrôlée ; alerte en échec ne débloque rien', async () => {
  let vue = '';
  await assert.rejects(
    controlerImage(ligne({ titre: 't' }), {
      lireImage: async (c) => ((vue = c), lireImage(c)),
      appelModele: verdict(false, 'r'),
      alerter: async () => { throw new Error('discord 500'); },
    }),
    /publication bloquée/,
  );
  assert.equal(vue, '/assets/13-PqParcChienCollectivite.jpg');
});

test('requête de contrôle : modèle de vision, format JSON imposé, formats d\'image reconnus', () => {
  const r = requeteControleImage(new Uint8Array([1, 2]), '/a/b.JPG');
  assert.equal(r.model, 'claude-opus-5-5');
  assert.deepEqual(r.output_config.format.schema.required, ['agres', 'raison']);
  assert.equal((r.messages[0].content[0] as { source: { media_type: string } }).source.media_type, 'image/jpeg');
  assert.throws(() => requeteControleImage(new Uint8Array(), '/a/b.svg'), /non contrôlable/);
});

test('bibliothèque : images présentes dans public/, proposition jamais égale à l\'image refusée', () => {
  for (const i of IMAGES_AVEC_AGRES) assert.ok(existsSync('public' + i), i);
  for (const i of IMAGES_AVEC_AGRES) assert.notEqual(propositionImage(i, 'titre quelconque'), i);
});

test('chemin réel du cron (vercel.json -> /api/cron/publish-blog/) : image contrôlée avant toute rédaction', () => {
  assert.match(readFileSync('vercel.json', 'utf-8'), /"path": "\/api\/cron\/publish-blog\/"/);
  const route = readFileSync('src/pages/api/cron/publish-blog.ts', 'utf-8');
  const controle = route.indexOf('await controlerImage(e,');
  assert.ok(controle > 0, 'controlerImage appelé dans la route');
  assert.ok(controle < route.indexOf('appelClaude(construireRequeteClaude(e))'), 'contrôle avant la rédaction');
  assert.match(route, /alerter: dry \? undefined : alerterWoof/);
});
