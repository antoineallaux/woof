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
  5) Couleurs : structure vert sapin RAL 6009 et cataphorèse confirmées par Antoine le 02/12 (D-20261202-15), sauf FC-108 Slalom, piquets seuls bleus et jaunes ; bas de rampe jaunes lus sur les rendus 3D (planche-fc.png) ; « couleurs choisies pour la vision du chien » = consigne de D-28, sourcée Neitz et al. 1989.
  6) Structure de la skill adaptée au gabarit du site : 5 fonctions, 4 étapes d'utilisation + astuce, tableau de caractéristiques (conception et matériaux), 5 arguments, 5 questions. La question « normes » de la skill est remplacée par la comparaison au règlement FCI (ou par les couleurs quand l'obstacle n'a pas d'équivalent FCI) : jamais « homologué » ni « conforme ».
  7) Prix : champ `prixHT` (null) dans chaque fiche ; rempli, il affiche « Prix indicatif : N € HT » sur la page et ajoute `price` à l'offre des données structurées.
  8) Articles datés du 01/12/2026 (date d'écriture), inscrits au planning avec un statut autre que « À publier » : le générateur ne les reprend pas.
  9) Lint : le dépôt n'a pas de script lint ; lint = build Astro + tests (comme les lots 024 à 026). Préprod : locale (aperçus Vercel coupés pour les branches de lot, lot 104).
Porte         : mise en ligne client (publication retenue : prix de Wiktoria et date d'Antoine)
Ticket        : aucun
Demande       : D-20261201-28, D-20261202-15 (structure vert sapin RAL 6009)
Branche       : lot/028-gamme-agility-line
Tentatives    : 1/3

## Ce qui est fait

- **16 pages remplacées, adresses gardées** : FC-101 petite-plateforme, FC-102 grande-plateforme, FC-103 petite-palissade, FC-104 grande-palissade, FC-105 grande-passerelle, FC-106 passerelle, FC-107 barre-saut (Haie de Saut Réglable), FC-108 slalom, FC-109 champignons, FC-110 petite-balance, FC-111 grande-balance, FC-113 tunnel-maison, FC-113-2 tunnel-maison-xl, FC-114 cerceau, FC-115 3-cercles, FC-117 panneau-info.
- **3 pages neuves** : FC-112 /produits/haie-de-saut/, FC-116 /produits/banc/, FC-118 /produits/borne-urinoir/.
- **Chaque page** : rendu 3/4 et vue de face, description, 5 fonctions, utilisation en 4 étapes, caractéristiques (dimensions hors sol, hauteur, réglages, structure acier Q235 cataphorèse et peinture poudre, matériaux de la nomenclature, visserie inox 304 anti-vol), 5 arguments, 5 questions, bouton et lien « télécharger la fiche technique (PDF) » vers public/fiches/FC-xxx.pdf. Produits complémentaires pris dans la gamme.
- **Comparaison FCI** (règlement d'agility en vigueur au 01/07/2025) : palissade, passerelle, balance, haie, pneu, slalom, chiffres des deux côtés.
- **4 articles** (src/content/blog/agility-line-*.mdx), sources citées en fin d'article : couleurs et vision du chien (Neitz et al. 1989, Kennel Club 2019, FCI) ; dimensions comparées au règlement FCI ; surfaces antidérapantes (FCI, fiches) ; matériaux, visserie anti-vol et entretien (OQLF, Techniques de l'Ingénieur, Éduscol). Inscrits au planning du blog.
- **/agility/** : section « Woof! Agility Line : 19 agrès en bleu et jaune sur structure vert sapin » (19 cartes, tableau FCI, lien vers l'article). **/produits/** : gamme en tête, encart et filtre « Gamme Agility Line ». **Accueil** : cartes Grande Balance et Haie de Saut Réglable avec les images FC. **llms-full.txt** : section gamme avec cotes et lien PDF. **Plan du site** : les 3 pages neuves et les 4 articles y sont (sitemap généré).
- **Test** tests/agility-line.test.ts : 19 références et adresses, image, vue de face et PDF présents, prix vide et absent des données structurées, PDF lié sur chaque page, 4 à 6 articles sourcés et au planning, et 16 motifs interdits sur les données, les articles, les pages construites, la section /agility/, l'encart /produits/ et llms-full.txt.

- **Reprise D-20261202-15 (02/12)** : 38 images et 19 fiches PDF remplacées par celles du commit ffa4c1b de fiches-woof (branche fiches-fc, structure verte), identiques octet pour octet aux fichiers de build/ ; structure « Acier Q235, cataphorèse et peinture poudre, coloris vert sapin RAL 6009 » sur 18 références (caractéristiques, description, arguments, question matériaux), FC-108 Slalom sans couleur de structure ; articles couleurs et matériaux, /agility/, /produits/ et llms-full.txt à jour ; test : « anthracite » toujours interdit, RAL autre que 6009 interdit, coloris contrôlé par référence ; main repris (lot 029 : dates des pages régénérées par `npm run dates`). FC-117 garde « Tôle d'acier 3 mm » sur la page (exact, et sans « galvanisé ») ; la fiche PDF dit « Tôle galvanisée 3 mm ».

## Pour Alfred

Gamme Woof! Agility Line prête en PR, **publication retenue** : rien en ligne avant les prix de Wiktoria et la date d'Antoine. Ne pas fusionner avant.
Le jour de la publication, un lot court : remplir `prixHT` dans les 19 fiches (src/content/products/*.json, champ prévu), adapter le test du prix vide, mettre la date de publication dans les 4 articles et le planning, reprendre main, puis `npm run build && npm run dates && npm run build` (dates des pages du lot 029, posées au 02/12 par cette reprise).
À montrer à Antoine avant publication : les fiches PDF publiques portent les massifs 400 × 400 × 400 non confirmés et « Tôle galvanisée » (FC-117) ; le panneau en tôle du FC-117 est rendu vert, couleur réelle à confirmer ; le Slalom FC-108 n'a pas de couleur de structure écrite (manques-fc.md) ; les pages FC n'affichent ni garantie ni délai (hypothèse 1).
Non touché : src/lib/blog-cron.ts (liste des liens du générateur, sans les 3 pages neuves) à cause du lot 027 ouvert ; /caniparc/ garde le libellé « Barre de saut » vers /produits/barre-saut/.
Suite : aucune

## Preuve
Lot en cours : reprise D-20261202-15 terminée, vérification à lancer par le chef ; publication toujours retenue (prix de Wiktoria, date d'Antoine).
Fait : main repris (merge --no-ff, sans conflit) ; 38 images et 19 PDF FC en structure vert sapin ; textes « acier Q235, cataphorèse et peinture poudre, coloris vert sapin RAL 6009 » (FC-108 sans couleur) ; test du coloris ; captures avant/après.
Reste : rien dans ce lot ; publication retenue (prix et date d'Antoine).
Dernière preuve : preuve.py code 0, 129 tests verts, build vert, diff de la PR sans « anthracite » ni « galvanisé » côté site, captures docs/chantier/lots/028-captures/vert-sapin/.

Demande de fusion : PR #33 https://github.com/antoineallaux/woof/pull/33 (ouverte, NON fusionnée : publication retenue). Preuves de la première livraison (codes HTTP des 19 pages, PDF, images, articles ; plan du site) : version 4d3c304 de cette fiche.

Sources lues : dépôt fiches-woof, branche fiches-fc, HEAD = ffa4c1b85b7058d22b953c37cd49225496b2626c (« structure acier vert sapin RAL 6009 »), copie de travail propre ; build/ est ignoré par git, fichiers générés à 08:11-08:12, avant le commit (08:12:40). Copies comparées octet pour octet (`cmp`) :
```
identiques aux sources : 19 PDF, 38 images
```
code 0

Recherche dans le diff de la PR, partie site (src et public) :
```
$ git diff origin/main...HEAD -- src public | grep "^+" | grep -i -n -E "anthracite|galvanis"
```
code 1 (1 = aucune ligne trouvée)

Recherche dans tout le diff de la PR (fiche et tests compris) : seules restent la liste des mots interdits du test (`['galvanisé', /galvanis/i]`, `['anthracite', /anthracite/i]`), les hypothèses 2 et 3 et « Pour Alfred » de cette fiche, qui parlent de la tôle du FC-117. Texte des 19 PDF :
```
$ for f in public/fiches/FC-*.pdf; do pdftotext "$f" - | grep -i -E "anthracite|galvanis"; done
public/fiches/FC-117.pdf : Tôle galvanisée 3 mm
```
code 0 (une ligne : la tôle du FC-117, permise)

Test neuf rouge : coloris du Cerceau passé à « coloris anthracite » dans src/content/products/cerceau.json, `node --test tests/agility-line.test.ts`, puis fichier remis à l'identique, test de nouveau vert :
```
✖ Agility Line : structure vert sapin RAL 6009, sauf le Slalom (0.422541ms)
✖ Agility Line : aucun mot interdit, anthracite (16.918375ms)
  + 'Acier Q235, cataphorèse et peinture poudre, coloris anthracite'
  - 'Acier Q235, cataphorèse et peinture poudre, coloris vert sapin RAL 6009'
```
code 1

Captures avant (HEAD~1 de bbc1313, build servi en local) / après (preprod-locale.sh, http://127.0.0.1:54419/), Playwright, fenêtres 1440 × 1100 et 390 × 1500, largeur de page égale à la fenêtre (pas de défilement horizontal) : `docs/chantier/lots/028-captures/vert-sapin/` : petite-palissade, cerceau, 3-cercles (structure verte après, noire avant) et slalom (inchangé, piquets seuls), chacune `-1440-avant`, `-1440-apres`, `-390-avant`, `-390-apres`.

Build (npm run build, après `npm run dates`), fin de sortie :
```
08:16:28 [build] Server built in 6.44s
08:16:28 [build] Complete!
IndexNow : pas un déploiement de production, rien envoyé
```
code 0

Tests (npm test, dont tests/agility-line.test.ts et tests/strategie-ia.test.ts du lot 029) :
```
✔ Agility Line : structure vert sapin RAL 6009, sauf le Slalom (1.015708ms)
ℹ tests 129
ℹ pass 129
ℹ fail 0
```
code 0

Lint : le dépôt n'a pas de script lint (hypothèse 9) ; lint = build + tests ci-dessus.

gitleaks git --log-opts="origin/main..HEAD" . :
```
8:18AM INF 5 commits scanned.
8:18AM INF scanned ~147574 bytes (147.57 KB) in 225ms
8:18AM INF no leaks found
```
code 0

~/Projects/atelier/livre.sh
