# Lot 024-agility-obj02              Estimation : 2 € · 1 session
Objectif      : la page /agility/ de woof-parcs.fr remonte vers la position 10 (OBJ-02, cible 10 au 15/12 ; 27,8 au 01/12 contre 14 au 07/11) : diagnostic de la baisse, puis une correction ciblée sur woof-parcs.fr.
Contexte      : demande D-20261201-3 ; ~/Projects/.cerveau/woof-seo/objectifs/OBJ-02.md ; mesures ~/Projects/.cerveau/travaux/woof-seo/hebdo/2026-11-17.json, 2026-11-24.json, 2026-12-01.json ; Search Console en lecture seule (gog --readonly du pilote, gratuit) ; src/pages/agility.astro, src/pages/blog/[...slug].astro, tests/maillage.test.ts.
Taille        : un gabarit et un test (critère de fin : tests et build du dépôt).
Hors périmètre: refonte de /agility/ ; titre et description de /agility/ ; herkules-fitness.com ; rien qui sorte au nom de Woof! ; aucun appel payant (DataForSEO compris).
Contraintes   : branche lot/024-agility-obj02 depuis origin/main (--no-track) ; aucun secret lu ni collé ; textes sans chiffre inventé.
Fini quand    :
  diagnostic court dans la fiche
  test neuf rouge avant, vert après : sorties collées
  tests et build verts : sorties collées suivies de « code N » ; gitleaks 0 fuite ; PR ouverte
  contrôle de la page construite, captures ordinateur (1440) et téléphone (390)
  « Pour Alfred » avec « Suite : aucune »
  ~/Projects/atelier/livre.sh
Hypothèses    : 1) Le dépôt n'a pas de script lint (package.json : dev, build, preview, astro, test) : « lint » = build Astro + tests. 2) La préprod Vercel n'est pas construite pour les branches de lot (« Canceled by Ignored Build Step ») : contrôle sur la version construite en local, comme au lot 020.
Porte         : rien
Ticket        : aucun
Demande       : D-20261201-3
Branche       : lot/024-agility-obj02
Tentatives    : 1/3

## Diagnostic (01/12/2026)

Search Console, rang moyen de /agility/ par jour : ~35 jusqu'au 29/10, 14 du 30/10 au 16/11 (juste après la nouvelle page du lot 005, 28/10), puis 26 dès le 17/11 et 23 à 35 jusqu'au 29/11. Le site entier suit à partir du 19/11 (rang moyen du site 9-12 → 20-28).

- **Changements du site** : aucun sur /agility/ avant la chute (titre et description inchangés depuis le 28/10). Seul commit du 17/11 avant la chute : lot 018, une phrase de la FAQ commune (installation sur devis) : peu probable. Lots 020 (23/11) et 022 (25/11) : après le début de la baisse.
- **Requêtes perdues** (rang de /agility/, 31/10-14/11 → 15/11-29/11) : « parcours canin » 12 → 35 ; « parcours agility complet » 12 → 26 ; « parcours pour chien » 15 → 23 ; « parcours agility chien » 20 → 28 ; « parc agility chien » 27 → 39 ; « parcours agility » 21 → 28. Toutes les requêtes de la page reculent ensemble, ce n'est pas une requête isolée.
- **Cannibalisation par une autre page Woof** : oui, sur les requêtes de tête. « parcours canin » : 6 pages Woof s'affichent (/, /agility/, /blog/, articles « zones de contact » et « créer un parcours agility », petite-plateforme) ; depuis le 15/11, l'article « zones de contact » sort au rang 15 à 20, devant /agility/ (34-35). « agility parcours » : même partage avec cet article. Cause aggravante relevée dans le code : 16 des 20 articles agility du blog ne font aucun lien vers /agility/ (leurs liens vont aux fiches produit) ; « zones de contact » en fait partie.
- **Pages concurrentes** : non mesuré (positions DataForSEO en panne, et appel payant exclu). La baisse simultanée du site entier fait penser à un mouvement côté Google, non vérifié.

Correction retenue (une seule) : relier à /agility/ les articles agility qui ne la lient pas, pour que Google voie /agility/ comme la page de référence du sujet plutôt que les articles.

## Correction

`src/pages/blog/[...slug].astro` : sous le texte d'un article dont l'adresse contient « agility » et qui ne lie pas déjà /agility/, un encart : « Votre commune prépare un parcours canin ? Découvrez nos parcours agility chien pour collectivités : 3 parcours prêts à installer et des agrès à l'unité en acier galvanisé. » (lien sur « parcours agility chien pour collectivités », le titre de la page). Faits repris de /agility/, aucun chiffre neuf. Les futurs articles agility du blog sont couverts. Les 4 articles qui liaient déjà /agility/ ne changent pas (un seul lien par article, test existant).

## Pour Alfred
Textes seulement, blog Woof : les 16 articles agility qui ne citaient pas la page /agility/ ont maintenant un encart qui y renvoie, sous l'article. Raison : depuis le 17/11, des articles du blog passent devant /agility/ sur « parcours canin » ; on désigne /agility/ comme la page de référence. Remesure par le pilote SEO le 22/12.
Suite : aucune

## Preuve
Lot en cours : terminé, vérification à lancer par le chef.
Fait : diagnostic Search Console, encart sur 16 articles agility, test neuf, tests et build verts, captures 1440 et 390.
Reste : rien.
Dernière preuve : 83 tests verts, captures docs/chantier/lots/024-captures/.
Demande de fusion : PR #29 https://github.com/antoineallaux/woof/pull/29 (le premier commit dit « 16 articles agility sur 21 » : c'est 20, erreur de texte non corrigée faute de push forcé).

Test neuf rouge avant la correction (build sur origin/main + test) :
```
✖ maillage : chaque article agility du blog lie /agility/ une fois (OBJ-02, D-20261201-3) (0.779417ms)
  +   'blog/apprendre-les-zones-de-contact-en-agility-au-sein-du-parc-canin/index.html',
  +   'blog/calmer-lexcitation-apres-une-seance-dagility-en-parc-pour-chien/index.html',
  +   'blog/comment-debuter-avec-son-chien-dans-un-parc-canin-dagility/index.html',
  +   'blog/echauffement-canin-les-bons-gestes-avant-lagility-en-parc-canin/index.html',
  +   'blog/guide-initier-son-chiot-a-lagility-dans-un-parc-chien-collectivite/index.html',
  +   'blog/lavis-dun-veterinaire-sur-les-structures-dagility-du-parc-canin/index.html',
  +   'blog/leducation-de-base-necessaire-avant-lagility-en-parc-pour-chien/index.html',
  +   'blog/nouvelles-disciplines-dagility-a-tester-dans-votre-parc-pour-chien/index.html',
  +   'blog/organiser-une-seance-dagility-collective-en-parc-chien-collectivite/index.html',
  +   'blog/pourquoi-lagility-en-parc-canin-renforce-le-lien-maitre-chien/index.html',
  +   'blog/pourquoi-varier-les-obstacles-dagility-en-parc-chien-collectivite/index.html',
  +   'blog/programme-dentrainement-dagility-de-20-min-en-parc-pour-chien/index.html',
  +   'blog/quels-sont-les-cinq-obstacles-incontournables-dans-un-parc-agility-canin/index.html',
  +   'blog/responsabilite-juridique-en-cas-dincident-dagility-en-parc-canin/index.html',
  +   'blog/surveiller-la-fatigue-de-son-chien-pendant-lagility-en-parc-canin/index.html',
  +   'blog/un-educateur-donne-son-avis-sur-les-modules-dagility-en-libre-acces/index.html'
```

Contrôle de la page construite (encart présent sur 16 articles, absent là où /agility/ était déjà lié) :
```
creer-un-parcours-agility-chien-dans-sa-commune encart=0 liens_agility_total=4
apprendre-les-zones-de-contact-en-agility-au-sein-du-parc-canin encart=1 liens_agility_total=4
20
      16
```

Captures (version construite en local, article « zones de contact ») : `docs/chantier/lots/024-captures/zones-de-contact-1440.jpg` et `zones-de-contact-390.jpg` ; largeur de page 390 pour une fenêtre de 390 (pas de défilement horizontal).

Build (npm run build), fin de sortie :
```
08:13:54 [@astrojs/vercel] Copying static files to .vercel/output/static
08:13:54 [build] Server built in 4.24s
08:13:54 [build] Complete!
```
code 0

Tests (npm test) :
```
ℹ tests 83
ℹ suites 0
ℹ pass 83
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 857.808917
```
code 0

gitleaks protect --staged :
```
8:13AM INF 0 commits scanned.
8:13AM INF scanned ~265 bytes (265 bytes) in 22.7ms
8:13AM INF no leaks found
```
code 0
~/Projects/atelier/livre.sh
