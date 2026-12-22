# Lot 034-article-campings-sans-clic              Estimation : 1 session
Objectif      : l'article campings de woof-parcs.fr répond en tête, avec des chiffres, à ce que cherche un gérant de camping, pour être cliqué dans Google.
Contexte      : mesures ~/Projects/.cerveau/travaux/woof-seo/hebdo/2026-12-22.json (16 affichages sur 49 jours, position 23,7, aucun clic ; le relevé ne donne pas les requêtes par page) ; lots 017, 018, 020, 027, 029, 033 ; docs/seo/carte-mots-cles.md.
Taille        : un article, ses liens, tests et build.
Hors périmètre: autre site que woof-parcs.fr ; autres articles sauf liens entrants (écart justifié sous « Tests de main ») ; soumission Search Console.
Contraintes   : adresse gardée ; chiffres déjà présents sur le site ; règles des tests existants ; updatedDate à jour. Interdits de l'atelier : `atelier/gabarits/interdits-lot.md`.
Fini quand    : PR ouverte (titre, méta, liens) ; tests et build verts ; captures 1440 et 390 avant et après ; JSON-LD valide ; ligne « Suite : ».
Hypothèses    : 1) le repère 8 000 à 15 000 € pour 300 à 500 m² (petites communes) vaut pour un camping à surface égale, et l'article dit d'où il vient. 2) « deux mois » et « quatre mois » avant l'ouverture : conseil déduit des délais de fabrication du site (3 à 4 et 12 à 15 semaines), avec une marge pour transport et pose.
Porte         : rien
Ticket        : aucun
Demande       : D-20261222-2
Branche       : lot/034-article-campings-sans-clic
Tentatives    : 1/3

## Ce qui change
- Titre Google : « Parc canin en camping : quel prix, quelle surface ? | Woof! » (avant : « Agility en camping : le parc canin qui fidélise | Woof! »).
- Méta : « Enclos de 300 à 500 m² : 8 000 à 15 000 €. Agrès dès 2,58 × 2,51 m, clôture, sas, règlement, délais avant la saison : le guide du gérant de camping. »
- H1 : « Parc canin en camping : quelle surface, quel prix, quelles règles ? »
- Angle : une question de gérant par section (prix, surface, emplacement, clôture, règles, calendrier, clients). Affirmations sans source retirées (« part croissante des réservations », « se rentabilise rapidement »).
- Liens entrants ajoutés (5) : articles clôture, combien coûte, surface et emplacement, petit parc, copropriété. /agility/ et /caniparc/ existaient.
- Liens sortants ajoutés : articles clôture et entretien, Dog Park 1, 2 et 3, porte-laisse, panneau info, abri en bois, article L211-23 (Légifrance).
- Carte des mots-clés : « prix parc canin camping » ajouté aux secondaires de l'article.

**Tests de main** : 3 tests échouaient avant ce lot, depuis les publications automatiques des 17 et 19/12. Corrigé ici parce que le lot exige des tests verts : les 2 articles (copropriété, caniparc ou parc canin) ajoutés à la carte, 6 textes de liens alignés sur la règle, test du planning passé à « Publié ».

## Pour Alfred
L'article campings change de titre, de méta et de contenu, à la même adresse. Rien envoyé, rien dépensé.
À savoir : chaque publication automatique du blog refera échouer les tests, car le générateur n'ajoute pas l'article à la carte des mots-clés et ne suit pas la règle des textes de liens. Prochaine publication prévue le 26/12.
À savoir : le site donne deux prix de clôture, 40 à 90 € le mètre (page prix, repris ici) et 80 à 150 € sas inclus (article clôture). Non traité, hors demande.
Suite : mise en service : Alfred soumet https://www.woof-parcs.fr/blog/campings-et-hotellerie-de-plein-air-le-parc-canin-qui-fidelise/ dans Search Console après la mise en ligne, puis mesure les clics et la position à 2 et 4 semaines (départ : 0 clic, 16 affichages, position 23,7)

## Preuve
Lot en cours : vérification à lancer par le chef — 034-article-campings-sans-clic, PR #39
Fait : article réécrit, titre et méta neufs, 5 liens entrants, liens sortants, carte des mots-clés, 167 tests verts, build vert, captures avant et après.
Reste : rien.
Dernière preuve : 167 tests verts, PR #39 https://github.com/antoineallaux/woof/pull/39, captures docs/chantier/lots/034-captures/.
Demande de fusion : PR #39 https://github.com/antoineallaux/woof/pull/39

`npm run build` (fin de la sortie) :
```
08:20:28 [build] Server built in 5.01s
08:20:28 [build] Complete!
IndexNow : pas un déploiement de production, rien envoyé
```
code 0

`npm test` (lignes de bilan) :
```
ℹ tests 167
ℹ suites 0
ℹ pass 167
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1498.962708
```
code 0

JSON-LD de la page construite (chaque bloc lu par un analyseur JSON) et liens, script de contrôle :
```
JSON-LD lisible : Organization |  |  
JSON-LD lisible : BlogPosting | Parc canin en camping : quelle surface, quel prix, quelles règles ? | 2026-11-05 2026-12-22
JSON-LD lisible : BreadcrumbList |  |  
sortants :
  /agility/
  /blog/cloture-de-parc-canin-hauteur-sas-dentree-et-reglementation/
  /blog/entretien-dun-parc-canin-la-checklist-annuelle-des-services-techniques/
  /caniparc/
  /contact/
  /prix-parc-canin/
  /produits/
  /produits/abris-en-bois/
  /produits/barres-saut-3-niveaux/
  /produits/panneau-info/
  /produits/parcours-agility-complet/
  /produits/parcours-agility-essentiel/
  /produits/parcours-agility-intermediaire/
  /produits/porte-laisse/
  /produits/slalom/
  /produits/tunnel-milou/
entrants (texte) :
   /agility/ | l'agility en camping, quel parcours selon la place disponible
   /blog/cloture-de-parc-canin-hauteur-sas-dentree-et-reglementation/ | parc canin dans un camping
   /blog/combien-coute-un-parc-canin-pour-une-commune-budget-detaille/ | budget d’un parc canin en camping
   /blog/ | 
   /blog/ | Parc canin en camping : quelle surface, quel prix, quelles règles ?
   /blog/optimiser-lespace-dun-petit-parc-pour-chien-avec-des-modules-compacts/ | quel parc canin installer dans un camping
   /blog/parc-canin-en-copropriete-ou-residence-ce-quil-faut-savoir/ | parc canin en camping
   /blog/quelle-surface-et-quel-emplacement-pour-un-caniparc-reussi/ | parc canin en camping
   /caniparc/ | Le parc canin en camping →
```
code 0

`npx astro check` (fin de la sortie) :
```
- 96 errors
- 0 warnings
- 48 hints
```
code 1
Erreurs dans contact.astro, devis.astro, tests/mesure.test.ts (non modifiés) et tests/blog-cron.test.ts ligne 251 (ligne non modifiée par le lot).

Captures, Chromium sur le site construit servi en local : campings-haut et campings-page, avant et après, 1440 et 390 (8 images). Largeur de page égale à la fenêtre, pas de débordement.
