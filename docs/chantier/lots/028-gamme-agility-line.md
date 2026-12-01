# Lot 028-gamme-agility-line              Estimation : 6 € · 1 session
Objectif      : la gamme Woof! Agility Line (19 références FC) est prête à mettre en ligne sur woof-parcs.fr (pages produits, fiches PDF, images, 4 articles, /agility/, /produits/, llms-full.txt, plan du site), sans publication avant les prix et la date d'Antoine.
Contexte      : demande D-20261201-28 (~/Projects/atelier/a-lancer.md) ; sources ~/Projects/fiches-woof/build/pdf/FC-*.pdf, build/site-fc/FC-*.webp, data/references-fc.json, relecture/manques-fc.md ; ~/Projects/.cerveau/travaux/woof-ligne/liste.md (« Noms de vente ») ; skill seo-writing-product-page ; règlement d'agility FCI (fci.be, en vigueur au 01/07/2025) ; Neitz, Geist et Jacobs 1989 et note du Kennel Club 2019 (vision du chien) ; lots 024 à 027.
Taille        : fonctionnalité complète (critère de fin = tests et build du dépôt).
Hors périmètre: prix (aucun), /prix-parc-canin/ et /caniparc/, chiffres de marque, herkules-fitness.com, src/lib/blog-cron.ts (modifié par le lot 027 encore ouvert), produits AG sans équivalent, aucune image générée, aucune dépense.
Contraintes   : branche lot/028-gamme-agility-line depuis origin/main ; aucun prix, aucune valeur de manques-fc.md, aucun poids, aucune norme ; aucun nom, témoignage, citation ou étude inventés ; rien qui sorte au nom de Woof! ; JAMAIS de fusion. Interdits de l'atelier : `atelier/gabarits/interdits-lot.md`.
Publication   : date fixée par Antoine (après validation des prix de Wiktoria)
Retenu        : publication retenue jusqu'aux prix et à la date d'Antoine
Fini quand    :
  tests, lint (build + tests) et build verts : sorties collées suivies de « code N »
  test neuf qui échoue sur un mot interdit : sortie rouge collée
  préprod avec les 19 pages, images, PDF et articles ; captures ordinateur (1440) et téléphone (390)
  recherche sans aucun mot interdit : sortie collée avec code
  PR ouverte, non fusionnée ; « Pour Alfred » avec « Suite : aucune »
  ~/Projects/atelier/livre.sh
Hypothèses    :
  1) Pages FC sans « Garantie 5 ans », délai de fabrication ni « Transport et pose » : absents des fiches FC et de la liste des faits permis de D-28 (manques-fc.md : « Garantie et entretien : rien d'écrit »). Le test du lot 020 (tests/chiffres.test.ts) exclut donc la gamme. Si la garantie 5 ans s'applique aux FC, une ligne de gabarit suffit.
  2) Pages FC sans massifs, volume de béton, profondeur enterrée ni hauteur totale (valeurs de manques-fc.md ou dépendant d'elles). Les fiches PDF publiques, elles, les montrent (massifs 400 × 400 × 400, « à faire confirmer par l'usine ») et celle du FC-117 dit « Tôle galvanisée 3 mm » : PDF copiés tels quels, comme demandé.
  3) FC-117 : « Tôle galvanisée 3 mm » de la fiche écrit « Tôle d'acier 3 mm » sur la page (mot « galvanisé » interdit).
  4) Noms et H1 gardent la forme des pages existantes (« Petite Plateforme - Parcours Agility Chien », « Panneau info - Mobilier Parc Canin ») pour garder le référencement des adresses ; la gamme est dans le surtitre « Woof! Agility Line ». Barre de Saut 5 Niveaux devient « Haie de Saut Réglable » sur /produits/barre-saut/.
  5) Couleurs : bas de rampe jaunes lus sur les rendus 3D (planche-fc.png) ; « couleurs choisies pour la vision du chien » = consigne de D-28, sourcée Neitz et al. 1989.
  6) Structure de la skill adaptée au gabarit du site : 5 fonctions, 4 étapes d'utilisation + astuce, tableau de caractéristiques (conception et matériaux), 5 arguments, 5 questions. La question « normes » de la skill est remplacée par la comparaison au règlement FCI (ou par les couleurs quand l'obstacle n'a pas d'équivalent FCI) : jamais « homologué » ni « conforme ».
  7) Prix : champ `prixHT` (null) dans chaque fiche ; rempli, il affiche « Prix indicatif : N € HT » sur la page et ajoute `price` à l'offre des données structurées.
  8) Articles datés du 01/12/2026 (date d'écriture), inscrits au planning avec un statut autre que « À publier » : le générateur ne les reprend pas.
  9) Lint : le dépôt n'a pas de script lint ; lint = build Astro + tests (comme les lots 024 à 026). Préprod : locale (aperçus Vercel coupés pour les branches de lot, lot 104).
Porte         : mise en ligne client (publication retenue : prix de Wiktoria et date d'Antoine)
Ticket        : aucun
Demande       : D-20261201-28
Branche       : lot/028-gamme-agility-line
Tentatives    : 1/3

## Ce qui est fait

- **16 pages remplacées, adresses gardées** : FC-101 petite-plateforme, FC-102 grande-plateforme, FC-103 petite-palissade, FC-104 grande-palissade, FC-105 grande-passerelle, FC-106 passerelle, FC-107 barre-saut (Haie de Saut Réglable), FC-108 slalom, FC-109 champignons, FC-110 petite-balance, FC-111 grande-balance, FC-113 tunnel-maison, FC-113-2 tunnel-maison-xl, FC-114 cerceau, FC-115 3-cercles, FC-117 panneau-info.
- **3 pages neuves** : FC-112 /produits/haie-de-saut/, FC-116 /produits/banc/, FC-118 /produits/borne-urinoir/.
- **Chaque page** : rendu 3/4 et vue de face, description, 5 fonctions, utilisation en 4 étapes, caractéristiques (dimensions hors sol, hauteur, réglages, structure acier Q235 cataphorèse et peinture poudre, matériaux de la nomenclature, visserie inox 304 anti-vol), 5 arguments, 5 questions, bouton et lien « télécharger la fiche technique (PDF) » vers public/fiches/FC-xxx.pdf. Produits complémentaires pris dans la gamme.
- **Comparaison FCI** (règlement d'agility en vigueur au 01/07/2025) : palissade, passerelle, balance, haie, pneu, slalom, chiffres des deux côtés.
- **4 articles** (src/content/blog/agility-line-*.mdx), sources citées en fin d'article : couleurs et vision du chien (Neitz et al. 1989, Kennel Club 2019, FCI) ; dimensions comparées au règlement FCI ; surfaces antidérapantes (FCI, fiches) ; matériaux, visserie anti-vol et entretien (OQLF, Techniques de l'Ingénieur, Éduscol). Inscrits au planning du blog.
- **/agility/** : section « Woof! Agility Line : 19 agrès en bleu et jaune » (19 cartes, tableau FCI, lien vers l'article). **/produits/** : gamme en tête, encart et filtre « Gamme Agility Line ». **Accueil** : cartes Grande Balance et Haie de Saut Réglable avec les images FC. **llms-full.txt** : section gamme avec cotes et lien PDF. **Plan du site** : les 3 pages neuves et les 4 articles y sont (sitemap généré).
- **Test** tests/agility-line.test.ts : 19 références et adresses, image, vue de face et PDF présents, prix vide et absent des données structurées, PDF lié sur chaque page, 4 à 6 articles sourcés et au planning, et 16 motifs interdits sur les données, les articles, les pages construites, la section /agility/, l'encart /produits/ et llms-full.txt.

## Pour Alfred

Gamme Woof! Agility Line prête en PR, **publication retenue** : rien en ligne avant les prix de Wiktoria et la date d'Antoine. Ne pas fusionner avant.
Le jour de la publication, un lot court : remplir `prixHT` dans les 19 fiches (src/content/products/*.json, champ prévu), adapter le test du prix vide, mettre la date de publication dans les 4 articles et le planning, reprendre main.
À montrer à Antoine avant publication : les fiches PDF publiques portent les massifs 400 × 400 × 400 non confirmés et « Tôle galvanisée » (FC-117) ; les pages FC n'affichent ni garantie ni délai (hypothèse 1).
Non touché : src/lib/blog-cron.ts (liste des liens du générateur, sans les 3 pages neuves) à cause du lot 027 ouvert ; /caniparc/ garde le libellé « Barre de saut » vers /produits/barre-saut/.
Suite : aucune

## Preuve
Lot en cours : terminé, vérification à lancer par le chef.
Fait : 19 pages FC (16 adresses gardées, 3 neuves), images, 19 PDF, 4 articles sourcés, /agility/, /produits/, accueil, llms-full.txt, planning, test des mots interdits ; préprod locale contrôlée ; captures 1440 et 390.
Reste : rien dans ce lot ; publication retenue (prix et date d'Antoine).
Dernière preuve : 109 tests verts, recherche des mots interdits sans résultat, captures docs/chantier/lots/028-captures/.

Demande de fusion : PR #33 https://github.com/antoineallaux/woof/pull/33 (ouverte, NON fusionnée : publication retenue).

Préprod locale (atelier/preprod-locale.sh, http://127.0.0.1:50561/), codes HTTP des 19 pages, PDF, images et articles :
```
200 /produits/petite-plateforme/ · 200 /fiches/FC-101.pdf · 200 FC-101.webp · 200 FC-101-face.webp
200 /produits/grande-plateforme/ · 200 /fiches/FC-102.pdf · 200 FC-102.webp · 200 FC-102-face.webp
200 /produits/petite-palissade/ · 200 /fiches/FC-103.pdf · 200 FC-103.webp · 200 FC-103-face.webp
200 /produits/grande-palissade/ · 200 /fiches/FC-104.pdf · 200 FC-104.webp · 200 FC-104-face.webp
200 /produits/grande-passerelle/ · 200 /fiches/FC-105.pdf · 200 FC-105.webp · 200 FC-105-face.webp
200 /produits/passerelle/ · 200 /fiches/FC-106.pdf · 200 FC-106.webp · 200 FC-106-face.webp
200 /produits/barre-saut/ · 200 /fiches/FC-107.pdf · 200 FC-107.webp · 200 FC-107-face.webp
200 /produits/slalom/ · 200 /fiches/FC-108.pdf · 200 FC-108.webp · 200 FC-108-face.webp
200 /produits/champignons/ · 200 /fiches/FC-109.pdf · 200 FC-109.webp · 200 FC-109-face.webp
200 /produits/petite-balance/ · 200 /fiches/FC-110.pdf · 200 FC-110.webp · 200 FC-110-face.webp
200 /produits/grande-balance/ · 200 /fiches/FC-111.pdf · 200 FC-111.webp · 200 FC-111-face.webp
200 /produits/haie-de-saut/ · 200 /fiches/FC-112.pdf · 200 FC-112.webp · 200 FC-112-face.webp
200 /produits/tunnel-maison/ · 200 /fiches/FC-113.pdf · 200 FC-113.webp · 200 FC-113-face.webp
200 /produits/tunnel-maison-xl/ · 200 /fiches/FC-113-2.pdf · 200 FC-113-2.webp · 200 FC-113-2-face.webp
200 /produits/cerceau/ · 200 /fiches/FC-114.pdf · 200 FC-114.webp · 200 FC-114-face.webp
200 /produits/3-cercles/ · 200 /fiches/FC-115.pdf · 200 FC-115.webp · 200 FC-115-face.webp
200 /produits/banc/ · 200 /fiches/FC-116.pdf · 200 FC-116.webp · 200 FC-116-face.webp
200 /produits/panneau-info/ · 200 /fiches/FC-117.pdf · 200 FC-117.webp · 200 FC-117-face.webp
200 /produits/borne-urinoir/ · 200 /fiches/FC-118.pdf · 200 FC-118.webp · 200 FC-118-face.webp
200 /blog/agility-line-bleu-et-jaune-les-couleurs-que-voit-le-chien/
200 /blog/agility-line-dimensions-comparees-au-reglement-fci/
200 /blog/agility-line-materiaux-visserie-anti-vol-et-entretien/
200 /blog/agility-line-surfaces-antiderapantes-epoxy-et-lattes/
```
Plan du site (sitemap-0.xml de la préprod) : /produits/haie-de-saut/, /produits/banc/, /produits/borne-urinoir/ et les 4 articles /blog/agility-line-…/ y figurent.

Captures (préprod locale) : `docs/chantier/lots/028-captures/grande-palissade-1440.jpg`, `borne-urinoir-390.jpg`, `agility-section-1440.jpg`, `agility-section-390.jpg`, `article-couleurs-1440.jpg`, `article-fci-390.jpg`. Largeur de page 390 pour une fenêtre de 390 (borne-urinoir, /agility/, article FCI) : pas de défilement horizontal.

Test neuf rouge : « Acier galvanisé, homologué, 1 200 € HT » glissé dans src/content/products/slalom.json, `node --test tests/agility-line.test.ts`, puis fichier remis à l'identique :
```
✖ Agility Line : aucun mot interdit, galvanisé (8.176084ms)
✖ Agility Line : aucun mot interdit, homologué (7.49825ms)
✖ Agility Line : aucun mot interdit, prix (7.275667ms)
  +   'données slalom.json : « galvanis »'
  +   'données slalom.json : « homologu »'
  +   'données slalom.json : « 1 200 € »'
```
code 1

Recherche des mots interdits (galvanisé, homologué, conforme, certifié, norme, EN 1176, zone de sécurité, gaine, massif, enterré, anthracite, poids, kg, fabricant français, €, garantie) sur les 19 fiches FC (données + pages construites) et les 4 articles (sources + pages construites), `bash recherche.sh` (grep -n -i -E sur 46 fichiers) :
```
46 fichiers
```
code 1 (1 = aucune ligne trouvée)

Build (npm run build), fin de sortie :
```
14:46:30 [@astrojs/vercel] Copying static files to .vercel/output/static
14:46:30 [build] Server built in 7.53s
14:46:30 [build] Complete!
```
code 0

Tests (npm test, comprend tests/agility-line.test.ts) :
```
ℹ tests 109
ℹ suites 0
ℹ pass 109
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 932.72925
```
code 0

gitleaks git --log-opts="origin/main..HEAD" . :
```
2:46PM INF 2 commits scanned.
2:46PM INF scanned ~125354 bytes (125.35 KB) in 106ms
2:46PM INF no leaks found
```
code 0

~/Projects/atelier/livre.sh
