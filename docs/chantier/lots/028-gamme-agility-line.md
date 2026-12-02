# Lot 028-gamme-agility-line              Estimation : 6 € · 1 session
Objectif      : deux gammes sur woof-parcs.fr : Woof! Agility Sport (19 références FC, chacune sur une nouvelle page /produits/<nom de vente>-agility/, textes SEO et GEO, FAQ, fiche PDF, images vertes) et Woof! Agility Loisir (tous les produits AG, à leur adresse), une page ou section par gamme avec liens croisés ; mise en ligne au verdict OK.
Contexte      : demandes D-20261201-28, D-20261202-15 et D-20261202-18 (~/Projects/atelier/a-lancer.md, refonte qui remplace le périmètre) ; sources ~/Projects/fiches-woof (branche fiches-fc, commit 7cfaa88 « Agility Sport ») build/pdf/FC-*.pdf, build/site-fc/FC-*.webp, data/references-fc.json, relecture/manques-fc.md ; ~/Projects/.cerveau/travaux/woof-ligne/liste.md (« Noms de vente ») ; skills seo-writing-product-page et seo-quality-check ; règlement d'agility FCI (en vigueur au 01/07/2025) ; Neitz, Geist et Jacobs 1989 et note du Kennel Club 2019 (vision du chien) ; lots 024 à 027 et 029.
Taille        : fonctionnalité complète (critère de fin = tests et build du dépôt).
Hors périmètre: prix (aucun pour Agility Sport, demande de devis), /prix-parc-canin/ et /caniparc/, chiffres de marque, herkules-fitness.com, textes des pages produit AG (seuls la gamme et les liens croisés s'y ajoutent), src/lib/blog-cron.ts, aucune image générée, aucune dépense.
Contraintes   : branche lot/028-gamme-agility-line, main repris par fusion (jamais de rebase) ; aucun prix, aucune valeur de manques-fc.md, aucun poids, aucune norme, jamais « galvanisé » (sauf la tôle FC-117), « anthracite », « homologué », « conforme », « fabricant français », zone de sécurité, longueur de gaine ; aucun nom, témoignage, citation, étude ou chiffre inventés ; rien qui sorte au nom de Woof! ; aucune fusion par le lot. Interdits de l'atelier : `atelier/gabarits/interdits-lot.md`.
Fini quand    :
  tests, lint (build + tests) et build verts : sorties collées suivies de « code N »
  test neuf qui échoue : sortie rouge collée
  préprod : les 19 pages FC en 200 avec image verte, FAQ et fiche PDF ; les pages AG en 200 à leur adresse ; captures ordinateur (1440) et téléphone (390)
  recherche dans le diff sans « anthracite » ni « galvanisé » : sortie collée avec code
  PR ouverte ; « Pour Alfred » avec « Suite : aucune » ; mise en ligne et contrôle en ligne par livrer.sh au verdict OK
  ~/Projects/atelier/livre.sh
Hypothèses    :
  1) Pages Agility Sport : délai « 3 à 4 semaines en coloris standard » (donné par Antoine dans D-18) et « Prix, transport et pose : sur devis » dans les caractéristiques ; pas de garantie (aucune source pour les FC). Le test du lot 020 (tests/chiffres.test.ts) exclut la gamme Agility Sport.
  2) Pages FC sans dimensions de massifs ni profondeur enterrée (non confirmées, manques-fc.md) ; la FAQ dit « scellement direct dans des massifs en béton, selon le plan coté de la fiche technique PDF », comme les fiches PDF.
  3) FC-117 : la page dit « Tôle d'acier 3 mm » (exact, sans « galvanisé ») ; la fiche PDF dit « Tôle galvanisée 3 mm ».
  4) Noms : « <Nom de vente> Agility Sport » en H1 et nom de produit, comme demandé ; le critère A3 de seo-quality-check (H1 de 40 à 70 caractères) est donc écarté. Haie de Saut Réglable sur /produits/haie-de-saut-reglable-agility/ ; son équivalent Loisir est /produits/barre-saut/ (AG17).
  5) Couleurs : structure vert sapin RAL 6009 et cataphorèse confirmées par Antoine le 02/12, sauf FC-108 Slalom, piquets seuls bleus et jaunes ; couleurs bleu et jaune sourcées Neitz et al. 1989.
  6) Gabarit du site gardé (description, 5 fonctions, 4 étapes et astuce, caractéristiques, 5 arguments, FAQ). FAQ de 6 questions (demande d'Antoine : 4 à 6) : comparaison FCI ou couleurs, accessibilité tous chiens, pose et scellement, entretien, délai, prix sur devis ; pour le mobilier (Banc, Panneau info, Borne urinoir), « À quoi sert » à la place de l'accessibilité. Balisage FAQPage gardé (demande d'Antoine), alors que la skill dit de ne pas en émettre. Pas de question « normes » (interdites).
  7) Titres : « <Nom> Agility Sport » plus une des recherches de Search Console (parcours agility chien, parc agility chien, matériel agility professionnel, parcours agility chien professionnel), 60 caractères au plus ; méta de 140 à 160 caractères, avec Woof!.
  8) Gamme Agility Sport : section /agility/#agility-sport (page existante, adresses gardées) ; gamme Agility Loisir : page neuve /jeux-pour-chien-exterieur/ (recherches « jeux pour chien extérieur », « aire de jeux pour chien »), avec un tableau de ce qui distingue les deux gammes. Les 38 produits AG prennent la ligne `"gamme": "Agility Loisir"`, rien d'autre ne change dans leurs données. Le mobilier sans code AG (abris, bancs, porte-laisse, Panneau info PI) reste hors gamme.
  9) Articles renommés agility-sport-* (jamais publiés) ; datés du 01/12/2026, publiés avec la gamme.
  10) Lint : le dépôt n'a pas de script lint ; lint = build Astro + tests. Préprod : locale (preprod-locale.sh). IndexNow : envoyé par le build de production (lot 029), pas par le lot.
Porte         : rien (publication levée par Antoine, D-20261202-18 : mise en ligne au verdict OK)
Ticket        : aucun
Demande       : D-20261201-28, D-20261202-15 (structure vert sapin RAL 6009), D-20261202-18 (refonte : gammes Agility Sport et Agility Loisir, publication levée)
Branche       : lot/028-gamme-agility-line
Tentatives    : 1/3

## Ce qui est fait

- **Agility Loisir** : les 16 pages AG que la première version remplaçait sont rendues telles que sur main ; les 38 produits AG portent `"gamme": "Agility Loisir"` (seule ligne ajoutée). Page neuve **/jeux-pour-chien-exterieur/** : les 38 produits, tableau « Agility Loisir ou Agility Sport ? », lien vers Agility Sport.
- **Agility Sport** : 19 pages neuves /produits/<nom de vente>-agility/ (petite-plateforme, grande-plateforme, petite-palissade, grande-palissade, grande-passerelle, passerelle, haie-de-saut-reglable, slalom, champignons, petite-balance, grande-balance, haie-de-saut, tunnel-maison, tunnel-maison-xl, cerceau, 3-cercles, banc, panneau-info, borne-urinoir), nom « <Nom> Agility Sport », première phrase « … Agility Sport de Woof! est … », titre et méta SEO, images vertes (fiches-woof ffa4c1b), fiches PDF « Agility Sport » (fiches-woof 7cfaa88), structure « acier Q235, cataphorèse et peinture poudre, coloris vert sapin RAL 6009 » (sauf Slalom), FAQ de 6 questions en FAQPage.
- **Liens croisés** : chaque page de gamme lie sa page de gamme et l'autre gamme, et le modèle équivalent quand il existe (Petite Palissade ↔ Petite Palissade Agility Sport, Barre de Saut 5 Niveaux ↔ Haie de Saut Réglable Agility Sport…). /agility/ : section « Woof! Agility Sport : 19 agrès de parcours agility chien professionnel » (tableau FCI aux nouvelles adresses) et liens vers Agility Loisir ; /produits/ : Agility Sport en tête, filtres des deux gammes, deux encarts ; accueil : cartes Grande Balance et Haie de Saut Réglable Agility Sport, phrase des deux gammes ; llms-full.txt : section Agility Sport et ligne Agility Loisir.
- **Articles** : agility-sport-* (4), liens vers les pages -agility, planning du blog à jour.
- **seo-quality-check** (critères mesurables, script sur les 19 pages construites) : 228/228 hors A3 et D2, écartés par les choix d'Antoine (hypothèses 4 et 6).
- **Tests** tests/agility-sport.test.ts : 19 adresses -agility et noms, H1, titre, méta, Woof! en première phrase, FAQ de 4 à 6 questions = FAQPage, lien vers Agility Loisir ; 38 AG en Agility Loisir et 15 pages AG rendues à leur adresse ; images, PDF, prix vide, coloris, mots interdits.
- Reprises précédentes : D-20261202-15 (vert sapin, captures `028-captures/vert-sapin/`), main repris (lots 027 et 029).

## Pour Alfred

Gamme en deux : **Agility Sport** (19 pages neuves -agility) et **Agility Loisir** (pages AG à leur adresse, page /jeux-pour-chien-exterieur/). Publication levée par Antoine (D-20261202-18) : mise en ligne au verdict OK.
À dire à Antoine, sans bloquer : des textes déjà en ligne disent « tous les équipements Woof! garantis 5 ans » (/caniparc/, FAQ du site, article « créer un parcours agility ») et « fabricant européen » (données de l'organisation) : aucune source ne le dit des références FC ; les pages Agility Sport n'affichent ni garantie ni lieu de fabrication. Les fiches PDF publiques portent les massifs 400 × 400 × 400 non confirmés et « Tôle galvanisée » (FC-117) ; le panneau en tôle du FC-117 est rendu vert, couleur à confirmer.
Le jour où Wiktoria donne les prix : remplir `prixHT` dans les 19 fiches -agility (champ prévu, affiche « Prix indicatif : N € HT » et `price` dans les données structurées), adapter le test du prix vide.
Non touché : src/lib/blog-cron.ts (liens du générateur d'articles, sans les pages -agility) ; titres des pages produit AG (inchangés, la recherche « jeux pour chien extérieur » est portée par la page de gamme).
Suite : aucune

## Preuve
Lot en cours : refonte D-20261202-18 terminée, vérification à lancer par le chef ; publication levée (mise en ligne au verdict OK).
Fait : 19 pages Agility Sport -agility (textes SEO et GEO, FAQ en FAQPage, images vertes, PDF Agility Sport) ; 38 AG en Agility Loisir à leur adresse ; page /jeux-pour-chien-exterieur/ ; liens croisés ; /agility/, /produits/, accueil, llms-full.txt, articles.
Reste : rien dans ce lot ; prix Agility Sport quand Wiktoria les donne (champ prixHT prévu).
Dernière preuve : 131 tests verts, build vert, 19 pages FC et 16 pages AG en 200 sur la préprod locale, diff sans « anthracite » ni « galvanisé », captures docs/chantier/lots/028-captures/deux-gammes/.

Demande de fusion : PR #33 https://github.com/antoineallaux/woof/pull/33 (ouverte, non fusionnée par le lot).

Sources : fiches-woof branche fiches-fc, HEAD 7cfaa881966abb733f80cb0c3d8bcfdf0ce28a77 (« gamme Agility Sport sur les 19 fiches »), PDF de build/pdf régénérés à 08:19 avant ce commit (08:20:17) ; images de build/site-fc inchangées depuis ffa4c1b.

Préprod locale (preprod-locale.sh), 19 pages Agility Sport, image, fiche PDF et FAQ (python, urllib) :
```
200 /produits/3-cercles-agility/ · image 200 FC-115.webp · PDF 200 /fiches/FC-115.pdf · FAQPage oui 6 questions
200 /produits/banc-agility/ · image 200 FC-116.webp · PDF 200 /fiches/FC-116.pdf · FAQPage oui 6 questions
200 /produits/borne-urinoir-agility/ · image 200 FC-118.webp · PDF 200 /fiches/FC-118.pdf · FAQPage oui 6 questions
200 /produits/cerceau-agility/ · image 200 FC-114.webp · PDF 200 /fiches/FC-114.pdf · FAQPage oui 6 questions
200 /produits/champignons-agility/ · image 200 FC-109.webp · PDF 200 /fiches/FC-109.pdf · FAQPage oui 6 questions
200 /produits/grande-balance-agility/ · image 200 FC-111.webp · PDF 200 /fiches/FC-111.pdf · FAQPage oui 6 questions
200 /produits/grande-palissade-agility/ · image 200 FC-104.webp · PDF 200 /fiches/FC-104.pdf · FAQPage oui 6 questions
200 /produits/grande-passerelle-agility/ · image 200 FC-105.webp · PDF 200 /fiches/FC-105.pdf · FAQPage oui 6 questions
200 /produits/grande-plateforme-agility/ · image 200 FC-102.webp · PDF 200 /fiches/FC-102.pdf · FAQPage oui 6 questions
200 /produits/haie-de-saut-agility/ · image 200 FC-112.webp · PDF 200 /fiches/FC-112.pdf · FAQPage oui 6 questions
200 /produits/haie-de-saut-reglable-agility/ · image 200 FC-107.webp · PDF 200 /fiches/FC-107.pdf · FAQPage oui 6 questions
200 /produits/panneau-info-agility/ · image 200 FC-117.webp · PDF 200 /fiches/FC-117.pdf · FAQPage oui 6 questions
200 /produits/passerelle-agility/ · image 200 FC-106.webp · PDF 200 /fiches/FC-106.pdf · FAQPage oui 6 questions
200 /produits/petite-balance-agility/ · image 200 FC-110.webp · PDF 200 /fiches/FC-110.pdf · FAQPage oui 6 questions
200 /produits/petite-palissade-agility/ · image 200 FC-103.webp · PDF 200 /fiches/FC-103.pdf · FAQPage oui 6 questions
200 /produits/petite-plateforme-agility/ · image 200 FC-101.webp · PDF 200 /fiches/FC-101.pdf · FAQPage oui 6 questions
200 /produits/slalom-agility/ · image 200 FC-108.webp · PDF 200 /fiches/FC-108.pdf · FAQPage oui 6 questions
200 /produits/tunnel-maison-agility/ · image 200 FC-113.webp · PDF 200 /fiches/FC-113.pdf · FAQPage oui 6 questions
200 /produits/tunnel-maison-xl-agility/ · image 200 FC-113-2.webp · PDF 200 /fiches/FC-113-2.pdf · FAQPage oui 6 questions
```
code 0

Pages AG, même préprod, `curl` puis référence lue sur la page :
```
200 petite-plateforme · Réf. AG06
200 grande-plateforme · Réf. AG07
200 petite-palissade · Réf. AG01
200 grande-palissade · Réf. AG02
200 grande-passerelle · Réf. AG29
200 passerelle · Réf. AG05
200 barre-saut · Réf. AG17
200 slalom · Réf. AG16/A
200 champignons · Réf. AG11
200 petite-balance · Réf. AG03
200 grande-balance · Réf. AG04
200 tunnel-maison · Réf. AG25
200 tunnel-maison-xl · Réf. AG25/B
200 cerceau · Réf. AG30
200 3-cercles · Réf. AG21
200 panneau-info · Réf. PI
200 /jeux-pour-chien-exterieur/
200 /agility/
200 /produits/
200 /
200 /sitemap-0.xml
```
code 0

Données des pages AG : seule la ligne de gamme change par rapport à main (`git diff origin/main -U0 -- src/content/products`, lignes retirées : aucune ; lignes `"gamme": "Agility Loisir"` ajoutées : 38). Plan du site de la préprod : 24 adresses neuves (19 pages -agility, /jeux-pour-chien-exterieur/, 4 articles agility-sport-).

Recherche dans le diff de la PR, partie site :
```
$ git diff origin/main -- src public | grep "^+" | grep -i -n -E "anthracite|galvanis"
```
code 1 (1 = aucune ligne trouvée ; la tôle du FC-117 n'est écrite « galvanisée » que dans sa fiche PDF)

Test neuf rouge : ligne `"gamme": "Agility Loisir"` retirée de src/content/products/barre-saut.json, `node --test tests/agility-sport.test.ts`, puis fichier remis par git, test de nouveau vert :
```
✖ Agility Loisir : les pages AG restent à leur adresse, produit AG, gamme Agility Loisir (2.678667ms)
  AssertionError [ERR_ASSERTION]: barre-saut
  + actual - expected
  + undefined
```
code 1

seo-quality-check, critères mesurables sur les 19 pages construites (script du scratchpad, qualite.py) :
```
A1 un H1                     19/19 
A3 H1 40-70                   0/19 échec : 3-cercles-agility, banc-agility, borne-urinoir-agility, cerceau-agility, champignons-agility, grande-balance-agility, grande-palissade-agility, grande-passerelle-agility, grande-plateforme-agility, haie-de-saut-agility, haie-de-saut-reglable-agility, panneau-info-agility, passerelle-agility, petite-balance-agility, petite-palissade-agility, petite-plateforme-agility, slalom-agility, tunnel-maison-agility, tunnel-maison-xl-agility
A5 title 50-60               19/19 
A7 méta 140-160              19/19 
A10 canonical                19/19 
B1 450-600 mots (±20 %)      19/19 
D2 FAQ 5                      0/19 échec : 3-cercles-agility, banc-agility, borne-urinoir-agility, cerceau-agility, champignons-agility, grande-balance-agility, grande-palissade-agility, grande-passerelle-agility, grande-plateforme-agility, haie-de-saut-agility, haie-de-saut-reglable-agility, panneau-info-agility, passerelle-agility, petite-balance-agility, petite-palissade-agility, petite-plateforme-agility, slalom-agility, tunnel-maison-agility, tunnel-maison-xl-agility
D4 réponses 20-75 mots       19/19 
E1 liens internes 4-6        19/19 
H4 sans superlatif           19/19 
C8 ≥ 3 chiffres              19/19 
I8 5 arguments               19/19 
I4 4 étapes                  19/19 
I3 5 fonctions               19/19 
score mesuré : 228/266 = 85 %
mots min/max 599 710 | liens min/max 5 6
```
code 0 (A3 et D2 écartés par les hypothèses 4 et 6 : 228/228 sur les autres critères)

Captures (préprod locale, Playwright, 1440 × 1100 et 390 × 1500, largeur de page égale à la fenêtre) : `docs/chantier/lots/028-captures/deux-gammes/` : petite-palissade-agility, cerceau-agility (et sa FAQ dépliée en 390), grande-balance-agility (images vertes), petite-palissade-loisir (page AG à son adresse, liens vers son équivalent Agility Sport), jeux-pour-chien-exterieur, agility-sport (section de /agility/), chacune en 1440 et 390.

Build (npm run build, puis npm run dates, puis npm run build), fin de sortie :
```
08:34:56 [build] Server built in 10.40s
08:34:56 [build] Complete!
IndexNow : pas un déploiement de production, rien envoyé
```
code 0

Tests (npm test) :
```
ℹ tests 131
ℹ pass 131
ℹ fail 0
```
code 0

Lint : pas de script lint dans le dépôt (hypothèse 10) ; lint = build + tests ci-dessus.

gitleaks git --log-opts="origin/main..HEAD" . :
```
8:35AM INF 8 commits scanned.
8:35AM INF scanned ~314521 bytes (314.52 KB) in 516ms
8:35AM INF no leaks found
```
code 0

~/Projects/atelier/livre.sh
