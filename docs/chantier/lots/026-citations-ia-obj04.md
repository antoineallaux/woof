# Lot 026-citations-ia-obj04              Estimation : 2 € · 1 session
Objectif      : woof-parcs.fr est cité plus souvent par les moteurs IA sur les questions du panel du pilote SEO Woof (OBJ-04 : 17 sur 40 au 01/12, 18 au 29/10, cible 26 au 31/01/2027) : diagnostic, puis une correction ciblée sur le site.
Contexte      : ~/Projects/.cerveau/woof-seo/objectifs/OBJ-04.md ; ~/Projects/.cerveau/travaux/woof-seo/hebdo/2026-12-01.json (panel_ia) ; ~/Projects/.cerveau/travaux/woof-seo/audit-geo-2026-10-29.md (réponses détaillées du 29/10) ; ~/Projects/atelier/woof-seo-mesures.py (questions, règle « cité ») ; ~/Projects/docs/chantier/woof/DECISIONS.md ; lots 020 et 024.
Taille        : quatre articles du blog et un test (critère de fin : tests et build du dépôt).
Hors périmètre: herkules-fitness.com ; /agility/ (OBJ-02, lot 024 en cours de mesure) ; /prix-parc-canin/ (fichier « argent » pour sensible.py) ; tout prix nouveau ; rien qui sorte au nom de Woof! ; aucun appel payant (DataForSEO et panel IA compris).
Contraintes   : branche lot/026-citations-ia-obj04 ; aucun secret lu ni collé ; textes sans chiffre inventé ; ne pas défaire le lot 024 (encart /agility/ des articles agility). Interdits de l'atelier : `atelier/gabarits/interdits-lot.md`.
Fini quand    :
  diagnostic court dans la fiche
  test neuf rouge avant, vert après : sorties collées
  tests, lint et build verts : sorties collées suivies de « code N » ; gitleaks 0 fuite ; PR ouverte
  contrôle de la version construite, captures ordinateur (1440) et téléphone (390), données structurées valides
  « Pour Alfred » avec « Suite : aucune »
  ~/Projects/atelier/livre.sh
Hypothèses    : 1) Pas de script lint dans le dépôt : « lint » = build Astro + tests (comme lots 020 et 024). 2) Préprod Vercel non construite pour les branches de lot (« Ignored Build Step ») : contrôle sur la version construite en local, comme aux lots 020 et 024. 3) Les textes des réponses du 01/12 ne sont pas gardés par woof-seo-mesures.py (seulement cité oui/non) ; relancer le panel est payant, donc exclu : « qui est cité à la place » vient de l'audit GEO du 29/10, mêmes questions, mêmes modèles.
Porte         : rien
Ticket        : aucun
Demande       : D-20261201-24
Branche       : lot/026-citations-ia-obj04
Tentatives    : 1/3

## Diagnostic (01/12/2026)

Règle de mesure (woof-seo-mesures.py, `cite_woof`) : Woof! est « cité » si le mot « woof » est dans le texte de la réponse ; les sources listées à côté ne comptent pas.

| Question du panel | 29/10 | 01/12 | Qui à la place (29/10) |
|---|---|---|---|
| 1 Quel fabricant choisir (commune) | 2 | 1 | Claude : Proludic, Kompan, Husson ; ChatGPT : aucune marque |
| 2 Combien coûte un parc canin | 1 | 1 | aucune marque, sources Woof! (article coût) |
| 3 Équipements agility collectivité | 0 | 0 | aucune marque, sources Woof! |
| 4 Qui fabrique des agrès (mairies) | 4 | 4 | — |
| 5 Créer un caniparc, fournisseur | 2 | 3 | — |
| 6 Agility en camping | 0 | 0 | aucune marque |
| 7 Woof ou Freetness | 4 | 4 | — |
| 8 Fournisseurs agility collectivités | 4 | 4 | — |
| 9 Prix d'un tunnel acier | 1 | 0 | Herkules (ChatGPT, Gemini), Manutan |
| 10 Réglementation et équipement | 0 | 0 | aucune marque, sources Woof! (article loi) |
| **Total** | **18** | **17** | |

- **Les questions « qui fabrique / quel fournisseur » sont gagnées** (4, 7, 8 : 12 sur 12). La réponse y est une marque.
- **Les questions pratiques sont perdues** (2, 3, 6, 9, 10 : 1 sur 20). Le 29/10, les IA y répondaient avec nos articles en source, mais sans aucune marque nommée : elles reprennent le résumé, pas le nom.
- **Pourquoi** : dans les articles qui répondent à ces questions, le bloc « À retenir » (la réponse directe que les IA reprennent) ne nomme jamais Woof! ; le nom n'apparaît que plus bas dans le texte. Articles coût (Q2), camping (Q6), loi (Q10), « cinq obstacles » (Q3, Q9 : tunnel) : 0 « Woof! » dans « À retenir » (test rouge ci-dessous).
- **Données structurées** : BlogPosting, Organization et fil d'Ariane déjà en place et valides ; pas de FAQ sur les articles. Ce n'est pas le manque : l'audit GEO du 29/10 classe les données structurées « utile mais pas décisif ».
- **Contenu manquant** : aucune question sans page. L'article camping est « découverte, non indexée » par Google (indexation du 01/12) : non corrigeable dans le dépôt.
- **Non mesuré** : qui est cité à la place le 01/12 (textes non gardés, nouveau panel payant exclu) ; Search Console non relue (l'indexation du 01/12 suffit pour ces pages).

Correction retenue (une seule) : nommer Woof! dans la réponse directe (« À retenir ») des quatre articles qui répondent aux questions perdues, avec des faits déjà sur le site (fabricant européen, depuis 2007, garantie 5 ans, Dog Park 1, 2 et 3 et leurs emprises, pose sur devis). Écarté : /agility/ (Q3) pour ne pas brouiller la mesure d'OBJ-02 après le lot 024 ; un prix de tunnel dans l'article (les prix sont en reprise, Antoine 23/11 : « on va le faire bientôt ») : lien vers /prix-parc-canin/ à la place.

## Correction

- `combien-coute-un-parc-canin-pour-une-commune-budget-detaille.mdx` (Q2) : la puce anonyme « Choisir un fabricant proposant garantie… » devient « … Woof!, fabricant européen de parcs canins pour collectivités depuis 2007, garantit ses agrès 5 ans, et la pose est possible sur devis. »
- `campings-et-hotellerie-de-plein-air-le-parc-canin-qui-fidelise.mdx` (Q6) : « Trois formats de Dog Park existent… » devient « Quel matériel installer ? Woof!, fabricant européen de parcs canins, propose trois parcours prêts à installer… Dog Park 1 (5,48 × 4,11 m), Dog Park 2 (4,96 × 3,20 m) ou Dog Park 3 (2,58 × 2,51 m)… » (emprises déjà dans l'article).
- `creation-dun-parc-chien-collectivite-ce-que-dit-la-loi.mdx` (Q10) : puce ajoutée « Côté équipement, prévoir une clôture, des agrès d'agility solides et un panneau de règlement : Woof!, fabricant européen de parcs canins pour collectivités depuis 2007, fournit agrès et mobilier, garantis 5 ans. » (lien vers /produits/panneau-info/).
- `quels-sont-les-cinq-obstacles-incontournables-dans-un-parc-agility-canin.mdx` (Q3, Q9) : puce ajoutée « Pour un parc public, Woof!, fabricant européen depuis 2007, fabrique ces obstacles pour les collectivités, à l'unité ou réunis en parcours prêts à installer ; le prix d'un tunnel ou d'une passerelle est sur nos repères de prix. » (lien /prix-parc-canin/). Pas de lien /agility/ ajouté : l'encart du lot 024 reste affiché.
- `tests/citations-ia.test.ts` : le bloc « À retenir » de ces quatre articles contient « Woof!, fabricant européen ».

Aucun chiffre neuf : 2007 (test existant « depuis 2007 »), garantie 5 ans (45 fiches produit sur 45), emprises Dog Park (déjà dans l'article camping).

## Pour Alfred
Textes seulement, blog Woof : quatre articles (coût, camping, loi, cinq obstacles) nomment maintenant Woof! dans leur résumé « À retenir ». Raison : sur les questions pratiques du panel IA (coût, camping, réglementation, équipements, prix d'un tunnel), les IA reprennent nos articles sans dire qui nous sommes (1 citation sur 20). Remesure par le pilote SEO (panel du 08/12, remesure demandée le 22/12).
Suite : aucune

## Preuve
Lot en cours : terminé, vérification à lancer par le chef.
Fait : diagnostic (panel 29/10 et 01/12, code de mesure, articles), « Woof! » dans « À retenir » de 4 articles, test neuf, tests et build verts, JSON-LD valides, captures 1440 et 390.
Reste : rien.
Dernière preuve : 87 tests verts, captures docs/chantier/lots/026-captures/.
Demande de fusion : PR #31 https://github.com/antoineallaux/woof/pull/31

Test neuf rouge avant la correction (articles d'origin/main) :
```
✖ « À retenir » nomme Woof! : Combien coûte un parc canin pour une commune ? (0.644583ms)
✖ « À retenir » nomme Woof! : Quel matériel d'agility pour chiens installer dans un camping ? (0.081833ms)
✖ « À retenir » nomme Woof! : Quelle est la réglementation pour un parc canin public et quel équipement prévoir ? (0.066041ms)
✖ « À retenir » nomme Woof! : Quels équipements d'agility installer dans un parc canin pour une collectivité ? / prix d'un tunnel (0.063167ms)
ℹ pass 0
ℹ fail 4
```
vert après :
```
✔ « À retenir » nomme Woof! : Combien coûte un parc canin pour une commune ? (0.345417ms)
✔ « À retenir » nomme Woof! : Quel matériel d'agility pour chiens installer dans un camping ? (0.068875ms)
✔ « À retenir » nomme Woof! : Quelle est la réglementation pour un parc canin public et quel équipement prévoir ? (0.061166ms)
✔ « À retenir » nomme Woof! : Quels équipements d'agility installer dans un parc canin pour une collectivité ? / prix d'un tunnel (0.065667ms)
ℹ pass 4
ℹ fail 0
```

Build (npm run build), fin de sortie :
```
13:44:37 [@astrojs/sitemap] `sitemap-index.xml` created at `dist/client`
13:44:37 [@astrojs/vercel] Copying static files to .vercel/output/static
13:44:37 [build] Server built in 7.93s
13:44:37 [build] Complete!
```
code 0

Tests (npm test) :
```
✔ /agility : title et description (0.101875ms)
ℹ tests 87
ℹ suites 0
ℹ pass 87
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1448.790167
```
code 0

Pages construites (phrase présente ; encart /agility/ du lot 024 gardé là où il était) :
```
combien-coute-un-parc-canin-pour-une-commune-budget-detaille woof_fabricant=1 encart_agility=0
campings-et-hotellerie-de-plein-air-le-parc-canin-qui-fidelise woof_fabricant=1 encart_agility=0
creation-dun-parc-chien-collectivite-ce-que-dit-la-loi woof_fabricant=1 encart_agility=0
quels-sont-les-cinq-obstacles-incontournables-dans-un-parc-agility-canin woof_fabricant=1 encart_agility=1
```

Données structurées (JSON-LD des 4 pages construites, lus par json.loads) :
```
combien-coute-un-parc-canin-pour-une-com 3 blocs JSON-LD valides ['Organization', 'BlogPosting', 'BreadcrumbList']
campings-et-hotellerie-de-plein-air-le-p 3 blocs JSON-LD valides ['Organization', 'BlogPosting', 'BreadcrumbList']
creation-dun-parc-chien-collectivite-ce- 3 blocs JSON-LD valides ['Organization', 'BlogPosting', 'BreadcrumbList']
quels-sont-les-cinq-obstacles-incontourn 3 blocs JSON-LD valides ['Organization', 'BlogPosting', 'BreadcrumbList']
```

Captures (version construite en local, cadre rouge ajouté pour la capture seulement) : `docs/chantier/lots/026-captures/loi-1440.jpg` (article loi, ordinateur) et `camping-390.jpg` (article camping, téléphone) ; largeur de page 1440 pour 1440 et 390 pour 390 (pas de défilement horizontal).

gitleaks protect --staged :
```
1:45PM INF 0 commits scanned.
1:45PM INF scanned ~2295 bytes (2.30 KB) in 35.8ms
1:45PM INF no leaks found
```
code 0
~/Projects/atelier/livre.sh
