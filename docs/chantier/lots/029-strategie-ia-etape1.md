# Lot 029-strategie-ia-etape1              Estimation : 5 € · 1 session
Objectif      : sur woof-parcs.fr, une IA ou un acheteur qui croise les pages lit un seul prix de parcours (HT), une seule version de la pose et aucune durée de vie non prouvée ; les dates de mise à jour et le plan du site disent vrai ; l'article campings répond dès sa première phrase ; les pages minces sont regroupées ; Bing et Yandex sont prévenus par IndexNow à chaque mise en ligne.
Contexte      : ligne D-20261201-50 de ~/Projects/atelier/a-lancer.md (sept points, fait foi) ; ~/Projects/.cerveau/travaux/woof-seo/strategie-ia-2026-12-01.md § 4 ; preuves : diagnostic-ia-2026-12-01.md § 1 et 3, contre-verification-2026-12-01.md (C1, C2, C5) ; prix : /prix-parc-canin/ et ~/Projects/.cerveau/travaux/tarifs-pdf-woof/tarifs-woof.html (catalogue 2026, prix public HT) ; pages non indexées : ~/Projects/.cerveau/travaux/woof-seo/hebdo/2026-12-01.json (champ indexation, 40 sur 101). Réutilisé : tests du site construit (chiffres.test.ts), consigne « installation possible sur devis » (lot 018), redirections de vercel.json.
Taille        : fonctionnalité complète (critère de fin = tests, build et contrôle de types du dépôt).
Hors périmètre: fiches de la nouvelle gamme (lot 028, PR #33 retenue) ; herkules-fitness.com ; tout envoi au nom de Woof! ; toute dépense ; témoignages et « certifié » (lot 027) ; prix par produit (étape 2 de la stratégie).
Contraintes   : branche lot/029-strategie-ia-etape1 ; pas de nouvelle dépendance ; aucun appel réel à IndexNow pendant le lot (testé contre un faux serveur) ; rien supprimé sans redirection 301 ; captures avant/après 1440 et 390 des zones modifiées. Fiche ajoutée de force (`git add -f`, docs/ est ignoré). Interdits de l'atelier : `atelier/gabarits/interdits-lot.md`.
Fini quand    :
  recherche dans le dépôt et le site construit sans deuxième fourchette ni deuxième version de la pose : commande et sortie collées
  plan du site aux dates par page : extrait collé
  IndexNow appelé au déploiement de production, prouvé par test contre un faux serveur
  liste des 40 pages non indexées : enrichies, regroupées (301) ou laissées, avec la raison
  tests, build, contrôle de types et gitleaks : sorties collées suivies de « code N » ; captures dans docs/chantier/lots/029-captures/
  `preuve.py` code 0 collé ; « Pour Alfred » avec sa ligne « Suite : »
  Lot en cours : vérification à lancer par le chef — 029-strategie-ia-etape1, PR #N
  ~/Projects/atelier/livre.sh
Hypothèses    : 1) Fourchette du parcours complet calculée sur le catalogue 2026 (33 agrès des familles Saut, Tunnels, Contact & Équilibre, Dressage, Agilité ; ensembles Dog Park et mobilier exclus), « 8 à 12 agrès » comme l'écrivait l'accueil : bas = 8 agrès les moins chers avec un slalom et un tunnel (260 + 350 + 350 + 560 + 620 + 620 + 730 + 1 300 = 4 790 € HT, écrit « 5 000 ») ; haut = 12 agrès les plus chers (23 970 € HT, écrit « 24 000 »). Agrès à l'unité : 260 à 2 750 € HT (bornes du catalogue), à la place de « 400 à 1 500 € » qui contredisait le catalogue. 2) Les budgets de parc entier (8 000 à 45 000 €, clôture et sol compris) viennent de l'article budget, pas du catalogue : gardés, sans « HT » ajouté (HT ou TTC inconnu) ; seule la variante « 8 000 à 40 000 € » du cahier des charges est alignée. 3) Pose : « de la conception à l'installation », « transport et pose en plus, sur devis » et « vos services techniques peuvent aussi poser » restent (compatibles avec « possible sur devis ») ; CGV précisées en une proposition (« possible sur devis ; lorsqu'elle est commandée… »). 4) Durée de vie : « conçus pour durer en usage public intensif, en extérieur, avec une garantie de 5 ans » ; « pièces détachées 10 ans » gardé (engagement écrit des CGV). 5) Dates : un lien interne changé compte comme contenu changé ; dates de départ tirées de l'historique git (texte seul, adresses de liens et images ignorées). 6) Regroupement : article de moins de 700 mots dont le sujet est couvert par un article plus complet ; la cible reprend le passage utile. 7) « lint » : pas de script dans le dépôt ; build, tests et `astro check` (95 erreurs, les mêmes que main). 8) Captures sur la version construite servie en local (préprod non construite pour les branches de lot), version main en « avant ».
Porte         : rien
Ticket        : aucun
Demande       : D-20261201-50
Branche       : lot/029-strategie-ia-etape1
Tentatives    : 1/3

## Ce qui change

**1. Un seul prix** (catalogue 2026, HT) : « un parcours d'agility complet de 8 à 12 agrès (slalom, sauts, tunnel…) coûte de 5 000 à 24 000 € HT en équipements », « un agrès à l'unité de 260 à 2 750 € HT ». Remplace « 8 000 € et 25 000 € HT » (FAQ de l'accueil), « 5 000 à 15 000 € » et « 400 à 1 500 € » (/agility/ FAQ et repère, /prix-parc-canin/ tableau et FAQ, articles budget et « créer un parcours », description de ce dernier), « 8 000 à 40 000 € » et ses trois paliers (article cahier des charges, aligné sur les paliers 8–15, 18–30, 30–45 k€ de /prix-parc-canin/).

**2. Une seule pose**, « installation possible sur devis » : FAQ /agility/ (« prestation complète d'installation par des équipes qualifiées dans toute la France » retirée), FAQ accueil (« réalisée par nos équipes ou nos partenaires »), sections Accompagnement et Herkules (« pose professionnelle par nos équipes »), WhyWoof et llms.txt (« livraison et installation sur site »), /contact/ (« nos équipes installent »), /qui-sommes-nous/ (« installation par des professionnels qualifiés »), /caniparc/ (« elle est séparée de la fourniture »), CGV art. 4, fiche Dog Park 1 (« pose professionnelle… sécurité absolue »), articles financer (×2), cahier des charges (« installation clé en main »), 7 étapes (« le fournisseur assure la pose »), caniparc ouvert toute l'année (« installé par Woof! »), campings (« clé en main », « jusqu'à la pose »).

**3. Durée de vie sans chiffre** : FAQ accueil « 15 à 20 ans », /agility/ « 20 ans sans maintenance complexe », /qui-sommes-nous/ « 20 ans sans maintenance complexe » et « durer des décennies » → « conçus pour durer en usage public intensif, en extérieur, avec une garantie de 5 ans ».

**4. Dates vraies** :
- `scripts/dates.mjs` (`npm run dates`, après un build) : empreinte du texte et des liens de chaque page (sans les dates affichées, ni les « derniers articles » de l'accueil, ni les « produits complémentaires » tirés au hasard à chaque build) comparée à `src/lib/dates.json` ; texte changé → page datée du jour, article → `updatedDate` écrit dans son fichier.
- Plan du site (`astro.config.mjs`) : lastmod par page (article = updatedDate ou pubDate ; /blog/ = dernier article ; autre page = dates.json), au lieu de l'heure de construction identique pour 101 pages. 98 adresses, 22 dates différentes.
- Articles : dateModified et « Mis à jour le » = updatedDate, seulement si le texte a changé (40 articles datés depuis l'historique git, dont l'article budget au 01/12 après le lot 026 ; 14 articles modifiés par ce lot au 02/12).
- Keystatic : champ « Date de mise à jour du contenu » (sinon une modification dans le back-office effaçait updatedDate).
- Test : un texte changé sans sa date fait échouer `npm test` (« npm run build, npm run dates, npm run build »).

**5. Article campings** : première phrase « Pour installer de l'agility canine dans un camping, Woof!, fabricant européen de parcs canins, propose trois parcours prêts à installer selon la place disponible, du Dog Park 3 (2,58 × 2,51 m) au Dog Park 1 (5,48 × 4,11 m), et des agrès à l'unité, garantis 5 ans, installation possible sur devis. » (le chiffre non sourcé « près d'un foyer sur deux » part) ; titre SEO « Agility en camping : le parc canin qui fidélise | Woof! » ; lien depuis /agility/ (section « Qu'est-ce que l'agility canine ? ») ; /caniparc/ le liait déjà (carte « Le parc canin en camping »).

**6. Les 40 pages non indexées** (hebdo/2026-12-01.json) :

| Page | Mots | Décision | Raison |
|---|---|---|---|
| succes-damenagement-du-terrain-vague… | 697 | **regroupée, 301** → /blog/de-lidee-a-linauguration-les-7-etapes-dun-projet-de-caniparc/ | mince, même sujet (étapes du projet) ; la cible (indexée) reprend « friche ou terrain vague » (étape 2) et le découpage en zones (étape 5) |
| paroles-de-riverains-limpact-positif… | 664 | **regroupée, 301** → /blog/urbanisme-implanter-un-parc-chien-collectivite-sans-gener-le-voisinage/ | mince, même sujet (voisinage) ; la cible (indexée) reprend « Ce que le quartier y gagne » |
| un-educateur-donne-son-avis-sur-les-modules… | 674 | **regroupée, 301** → /blog/comment-debuter-avec-son-chien-dans-un-parc-canin-dagility/ | mince, même sujet (bonnes pratiques en libre accès) ; la cible reprend « Les limites du libre accès » |
| comment-debuter-avec-son-chien… | 1 106 | **enrichie** | 13 titres contenaient leur paragraphe entier (titres de plusieurs phrases) : séparés ; section « Les limites du libre accès » ajoutée |
| campings-et-hotellerie-de-plein-air… | 1 383 | **enrichie** | point 5 ci-dessus |
| pourquoi-lagility-en-parc-canin-renforce-le-lien… | 929 | laissée (lien interne repointé) | « doublon, Google a choisi une autre canonique » ; laquelle n'est pas dans le relevé ; aucun article proche (proximité de texte ≤ 0,15) : à lire dans l'inspection d'URL de Search Console avant de regrouper |
| lavis-dun-veterinaire-sur-les-structures… | 747 | laissée | sujet propre (santé du chien), réécrit le 01/12 (lot 027), au-dessus du seuil de 700 mots |
| bailleurs-sociaux (1 593), budget-participatif (1 582), guide-initier-son-chiot (1 393), surveiller-la-fatigue (1 309), quels-sont-les-cinq-obstacles (1 245), echauffement-canin (1 200), focus-sur-la-plateforme (1 166), programme-dentrainement-20-min (1 129), equipements-pehd-acier (1 106), pourquoi-le-parc-chien-attractivite (1 059), prevention-nuisances-sonores (1 040), inclusion-mobilite-reduite (1 027), comment-utiliser-le-cerceau (1 011), nouvelles-disciplines (1 003), bien-etre-animal-lessor (946), optimiser-lespace-petit-parc (960) | | laissées | 946 à 1 593 mots, sujet propre (proximité de texte avec tout autre article ≤ 0,23, TF-IDF sur les 47 articles) ; statut « inconnue » ou « découverte, non indexée » : Google ne les a pas encore explorées ; leviers de ce lot : plan du site daté, IndexNow ; puis demande manuelle (Suite) |
| 17 fiches produit : abris-en-bois, anneaux-ligne, anneaux-triangle, banc-dos, barre-saut, champignons, grand-triangle, grande-balance, grande-passerelle, grande-plateforme, panneau-info, patte, petit-triangle, piste-tube, porte-laisse, slalom, triple-stand | | laissées | fiches de la gamme : contenu réécrit ou remplacé par le lot 028 (PR #33, hors périmètre) ; ce sont des produits distincts, rien à regrouper |

Liens internes vers les 3 articles regroupés : 5 repointés vers leur cible (articles comparatif des sols, loi, inclusion, lien maître-chien, attractivité). Test du lot 027 « lien vers un article retitré » réduit aux 3 articles retitrés qui restent.

**7. IndexNow** : `scripts/indexnow.mjs`, lancé par `npm run build` (et `"buildCommand": "npm run build"` dans vercel.json, pour que Vercel ne lance pas `astro build` seul). Seulement si `VERCEL_ENV=production` : lit le plan du site construit, le compare à celui en ligne (encore l'ancien pendant le build), envoie à api.indexnow.org (Bing, Yandex et les autres membres) les adresses nouvelles, modifiées (lastmod différent) ou retirées ; écrit dans le journal du build « IndexNow : N adresse(s) envoyée(s), réponse NNN » et la liste. Un échec n'arrête jamais la mise en ligne. Clé : `public/566c22e0cfca83c34d841715e0116afe.txt` (publique par protocole, gitleaks : 0 fuite).

## Pour Alfred
Woof! seulement, rien envoyé, rien dépensé. Un prix de parcours (5 000 à 24 000 € HT, 8 à 12 agrès, catalogue 2026) et d'agrès (260 à 2 750 € HT) partout ; « installation possible sur devis » partout ; plus de durée de vie chiffrée ; dates vraies (plan du site, « Mis à jour le ») ; article campings qui répond dès la première phrase ; 3 articles minces regroupés en 301 ; IndexNow à chaque mise en ligne de production.
Au premier déploiement, tous les lastmod changent (fin de l'heure de construction) : IndexNow annoncera environ 98 adresses et les 3 retirées, une fois ; ensuite seulement ce qui change.
À savoir pour les lots suivants : après un changement de texte, `npm run build`, `npm run dates`, `npm run build`, sinon `npm test` échoue (test « empreintes »). La PR #33 (lot 028) modifie `src/pages/agility.astro` et `src/pages/produits/[slug].astro` comme ce lot (une ligne ici chacun) et changera le texte de 17 fiches : à sa remise sur main, conflit possible et `npm run dates` à lancer.
IndexNow part pendant le build, avant la bascule de la nouvelle version (quelques dizaines de secondes) : si Bing passe tout de suite, il peut lire l'ancienne page ; il repasse ensuite.
Non traité (hors demande) : les Dog Park 1, 2, 3 restent « sur devis » sur le site alors que le catalogue 2026 les chiffre (2 860 à 7 060 € HT, étape 2) ; FAQ de l'accueil « l'expérience de centaines de marchés publics » (chiffre non prouvé) ; budgets de parc entier sans HT ni TTC (origine : article budget) ; « Mobilier 1 000 à 3 000 € » non recalculé.
Suite : mise en service : Alfred cherche sur woof-parcs.fr en ligne (accueil, /agility/, /prix-parc-canin/, /caniparc/, /contact/, /qui-sommes-nous/, articles budget, « créer un parcours », cahier des charges) « 5 000 à 15 000 », « 8 000 € et 25 000 », « 400 à 1 500 », « prestation complète », « nos équipes installent », « 20 ans » : aucun résultat ; « 5 000 à 24 000 € HT » présent ; ouvre /sitemap-0.xml (dates par page) ; lit dans le journal du build Vercel de production la ligne « IndexNow : … réponse 200 ou 202 » ; vérifie les 3 redirections 301 ; demande l'indexation manuelle dans Search Console de l'article campings et de /blog/comment-debuter-avec-son-chien-dans-un-parc-canin-dagility/.

## Preuve
Lot en cours : vérification à lancer par le chef — 029-strategie-ia-etape1, PR #34
Fait : prix unique HT, pose unique, durée de vie sans chiffre, dates par page (empreintes, lastmod, updatedDate), article campings, 3 regroupements 301 et 2 articles enrichis, IndexNow au build de production ; 13 tests neufs, 106 tests verts, build vert, astro check identique à main, gitleaks 0 fuite, captures avant/après.
Reste : rien.
Dernière preuve : 106 tests verts, PR #34 https://github.com/antoineallaux/woof/pull/34, captures docs/chantier/lots/029-captures/.
Demande de fusion : PR #34 https://github.com/antoineallaux/woof/pull/34

Recherche dans le dépôt, deuxième fourchette (sources et fichiers publics) :
```
$ git grep -nE "5 000 ?€? (et|à) 15 000|8 000 ?€? (et|à) 25 000|400 ?€? (et|à) 1 500|8 000 ?€? à 40 000|25 000 ?€? à 40 000|15 000 ?€? à 25 000" -- src public
```
code 1 (aucun résultat)

La fourchette unique, là où elle est écrite :
```
$ git grep -nc "5 000 à 24 000 € HT" -- src public
src/components/sections/FAQSection.astro:1
src/content/blog/combien-coute-un-parc-canin-pour-une-commune-budget-detaille.mdx:1
src/content/blog/creer-un-parcours-agility-chien-dans-sa-commune.mdx:3
src/content/blog/rediger-le-cahier-des-charges-dun-parc-canin-le-guide-des-communes.mdx:2
src/pages/agility.astro:2
src/pages/prix-parc-canin.astro:2
```
code 0

Deuxième version de la pose et durée de vie chiffrée, dépôt puis site construit :
```
$ git grep -niE "prestation complète d.installation|par (nos|des) équipes (qualifiées|certifiées)|nos équipes installent|pose professionnelle|installation par des professionnels|installés? par (des professionnels|Woof)|livraison et installation sur site|installation clé en main|le fournisseur assure la pose|elle est séparée de la fourniture|l.installation est réalisée par nos équipes|durer [0-9]+|[0-9]+ à [0-9]+ ans en usage|[0-9]+ ans sans maintenance|durer des décennies" -- src public ':!tests'
```
code 1 (aucun résultat)
```
$ grep -rliE "<même motif + anciennes fourchettes>" dist/client --include='*.html' --include='*.txt'
```
code 1 (aucun résultat)

Plan du site construit (dist/client/sitemap-0.xml), extrait :
```
98 adresses, 22 dates différentes
<url><loc>https://www.woof-parcs.fr/</loc><lastmod>2026-12-02T00:00:00.000Z</lastmod></url>
<url><loc>https://www.woof-parcs.fr/agility/</loc><lastmod>2026-12-02T00:00:00.000Z</lastmod></url>
<url><loc>https://www.woof-parcs.fr/blog/</loc><lastmod>2026-12-02T00:00:00.000Z</lastmod></url>
<url><loc>https://www.woof-parcs.fr/blog/apprendre-les-zones-de-contact-en-agility-au-sein-du-parc-canin/</loc><lastmod>2026-02-08T00:00:00.000Z</lastmod></url>
<url><loc>https://www.woof-parcs.fr/blog/campings-et-hotellerie-de-plein-air-le-parc-canin-qui-fidelise/</loc><lastmod>2026-12-02T00:00:00.000Z</lastmod></url>
<url><loc>https://www.woof-parcs.fr/blog/combien-coute-un-parc-canin-pour-une-commune-budget-detaille/</loc><lastmod>2026-12-02T00:00:00.000Z</lastmod></url>
<url><loc>https://www.woof-parcs.fr/prix-parc-canin/</loc><lastmod>2026-12-02T00:00:00.000Z</lastmod></url>
<url><loc>https://www.woof-parcs.fr/produits/slalom/</loc><lastmod>2026-11-23T00:00:00.000Z</lastmod></url>
<url><loc>https://www.woof-parcs.fr/qui-sommes-nous/</loc><lastmod>2026-12-02T00:00:00.000Z</lastmod></url>
```

Dates : base des empreintes faite sur la version main construite (worktree jetable), puis `npm run dates` sur la version du lot : seules les pages modifiées par ce lot changent de date ; un second build ne change plus rien :
```
modifié : / (2026-12-02)
modifié : /agility/ (2026-12-02)
modifié : /blog/campings-et-hotellerie-de-plein-air-le-parc-canin-qui-fidelise/ (updatedDate 2026-12-02)
modifié : /blog/combien-coute-un-parc-canin-pour-une-commune-budget-detaille/ (updatedDate 2026-12-02)
modifié : /blog/comment-debuter-avec-son-chien-dans-un-parc-canin-dagility/ (updatedDate 2026-12-02)
modifié : /blog/comparatif-des-revetements-de-sol-pour-un-parc-chien-collectivite-durable/ (updatedDate 2026-12-02)
modifié : /blog/creation-dun-parc-chien-collectivite-ce-que-dit-la-loi/ (updatedDate 2026-12-02)
modifié : /blog/creer-un-parcours-agility-chien-dans-sa-commune/ (updatedDate 2026-12-02)
modifié : /blog/de-lidee-a-linauguration-les-7-etapes-dun-projet-de-caniparc/ (updatedDate 2026-12-02)
modifié : /blog/financer-un-caniparc-subventions-et-aides-pour-les-collectivites/ (updatedDate 2026-12-02)
modifié : /blog/inclusion-comment-les-nouveaux-modeles-de-parc-pour-chien-sadaptent-desormais-aux-maitres-a-mobilite-reduite/ (updatedDate 2026-12-02)
modifié : /blog/pourquoi-lagility-en-parc-canin-renforce-le-lien-maitre-chien/ (updatedDate 2026-12-02)
modifié : /blog/pourquoi-le-parc-chien-collectivite-devient-un-critere-dattractivite/ (updatedDate 2026-12-02)
modifié : /blog/rediger-le-cahier-des-charges-dun-parc-canin-le-guide-des-communes/ (updatedDate 2026-12-02)
modifié : /blog/un-caniparc-ouvert-toute-lannee-drainage-eclairage-et-revetements/ (updatedDate 2026-12-02)
modifié : /blog/urbanisme-implanter-un-parc-chien-collectivite-sans-gener-le-voisinage/ (updatedDate 2026-12-02)
modifié : /caniparc/ (2026-12-02)
modifié : /contact/ (2026-12-02)
modifié : /prix-parc-canin/ (2026-12-02)
modifié : /produits/parcours-agility-essentiel/ (2026-12-02)
modifié : /qui-sommes-nous/ (2026-12-02)
```

Build (`npm run build`, avec `set -o pipefail`), fin de sortie :
```
00:08:03 [@astrojs/vercel] Copying static files to .vercel/output/static
00:08:03 [build] Server built in 6.33s
00:08:03 [build] Complete!
IndexNow : pas un déploiement de production, rien envoyé
```
code 0

Tests (`npm test`) :
```
✔ /agility : title et description (0.082917ms)
ℹ tests 106
ℹ suites 0
ℹ pass 106
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1112.047625
```
code 0

Tests neufs du lot (`tests/strategie-ia.test.ts`), IndexNow compris (faux serveur local : aucun POST en préproduction ; en production, un POST avec host, key, keyLocation et urlList, réponse 202) :
```
✔ prix : aucune autre fourchette pour un parcours ou un agrès (27.865542ms)
✔ prix : la fourchette du parcours est toujours écrite en entier, en HT (33.825834ms)
✔ pose : une seule version, « installation possible sur devis » (36.992875ms)
✔ durée de vie : aucune durée chiffrée (30.370334ms)
✔ article campings : la première phrase répond et nomme Woof!, liens depuis /agility/ et /caniparc/ (0.395042ms)
✔ regroupements : 301 vers un article existant, aucun lien restant vers l'ancienne adresse (6.228417ms)
✔ plan du site : une date par page, pas la même pour toutes (0.166208ms)
✔ articles : lastmod, dateModified et « Mis à jour le » = updatedDate, sinon pubDate et rien d'affiché (5.226792ms)
✔ empreintes : tout texte changé a sa date (sinon : npm run build, npm run dates, npm run build) (17.567334ms)
✔ empreinte : ignore les dates affichées et le bloc « derniers articles », voit le texte et les liens (0.358666ms)
✔ IndexNow : clé publiée à /<clé>.txt, appelée par le build (0.218334ms)
✔ IndexNow : annonce les pages nouvelles, modifiées et retirées, pas les autres (0.211708ms)
✔ IndexNow : en production, POST au protocole vers le (faux) IndexNow ; en préproduction, aucun appel (77.108041ms)
```

Tests rouges avant le geste (même build, avant `npm run dates` et avant les dernières corrections), extrait :
```
✖ pose : une seule version, « installation possible sur devis » (31.312292ms)
✖ empreintes : tout texte changé a sa date (sinon lancer `npm run dates` après le build) (14.665709ms)
  +   'blog/financer-un-caniparc-subventions-et-aides-pour-les-collectivites/index.html : « par des équipes qualifiées »',
  +   'produits/parcours-agility-essentiel/index.html : « pose professionnelle »'
ℹ pass 10
ℹ fail 3
```

Contrôle de types (`npx astro check`) :
```
- 95 errors
- 0 warnings
- 38 hints
```
code 1
Identique à main : `npx astro check` relancé sur une copie détachée de origin/main (98e5d72) donne aussi 95 erreurs (branche : 95, main : 95). Erreurs préexistantes (devis.astro, contact.astro, tests/mesure.test.ts, lot 027) ; aucune dans les fichiers du lot.

gitleaks protect --staged (code du lot) :
```
12:04AM INF 0 commits scanned.
12:04AM INF scanned ~48287 bytes (48.29 KB) in 26.8ms
12:04AM INF no leaks found
```
gitleaks detect --log-opts="origin/main..HEAD" :
```
12:09AM INF 1 commits scanned.
12:09AM INF scanned ~48287 bytes (48.29 KB) in 44.5ms
12:09AM INF no leaks found
```
code 0

Captures (version main « avant », version du lot « après », servies en local, Chromium par Playwright ; réponses des FAQ dépliées), `docs/chantier/lots/029-captures/` : accueil-faq, agility-faq, agility-campings, prix-modules, caniparc-pose, campings-debut, qui-sommes-nous, chacune en -avant- et -apres-, 1440 et 390 (28 images). Largeur de page égale à la fenêtre (1440 et 390) sur toutes : pas de défilement horizontal.

`python3 ~/Projects/atelier/preuve.py docs/chantier/lots/029-strategie-ia-etape1.md` (aucune ligne « PREUVE REFUSÉE ») :
```
$ python3 ~/Projects/atelier/preuve.py docs/chantier/lots/029-strategie-ia-etape1.md
```
code 0
