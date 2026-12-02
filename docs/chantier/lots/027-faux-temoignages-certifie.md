# Lot 027-faux-temoignages-certifie              Estimation : 2 € · 1 session
Objectif      : woof-parcs.fr ne contient plus aucune personne, citation ou étude inventée, ni aucune mention « certifié », et une seule version des chiffres de marque ; le générateur d'articles ne peut plus en inventer.
Contexte      : ~/Projects/.cerveau/travaux/woof-seo/contre-verification-2026-12-01.md (G2, G4, C4) ; diagnostic-ia-2026-12-01.md § 3 (points 3, 5, 7, 8) ; ligne D-20261201-27 de ~/Projects/atelier/a-lancer.md ; lots 024 et 026 (non défaits).
Taille        : textes du site, un contrôle dans le générateur, des tests (critère de fin : tests et build du dépôt).
Hors périmètre: herkules-fitness.com ; garantie 5 ans, installation sur devis, depuis 2007 (décisions d'Antoine) ; autres incohérences du diagnostic (prix, durée de vie, origine) ; rien qui sorte au nom de Woof! ; aucun appel payant.
Contraintes   : branche lot/027-faux-temoignages-certifie ; aucun chiffre ni nom nouveau ; pas de refonte. Interdits de l'atelier : `atelier/gabarits/interdits-lot.md`.
Fini quand    :
  test neuf rouge avant, vert après : sorties collées
  tests, lint et build verts : sorties collées suivies de « code N » ; gitleaks 0 fuite ; PR ouverte
  recherche dans le dépôt sans aucune des mentions : sortie collée
  captures des 4 articles et de /agility/ (version construite), données structurées valides
  « Pour Alfred » avec « Suite : mise en service »
  ~/Projects/atelier/livre.sh
Hypothèses    : 1) « Aucune personne inventée sur le site » : 6 articles traités, pas 4 ; le scan du dépôt a trouvé les mêmes inventions dans « Témoignage : mon chien s'est métamorphosé » (Laura, Fido) et « Étude : les bénéfices du parc canin » (Université de British Columbia, étude dans *Environmental Health Perspectives*), cité par la contre-vérification (G4). Adresses gardées, titres changés (ils annonçaient un vétérinaire, un éducateur, un témoignage, une étude). 2) « Aucune mention certifié » : retirée partout, y compris « équipes certifiées » (pose) et « équipements ergonomiques certifiés » (Herkules), CGV comprises (un mot). 3) Les conseils au lecteur qui parlent d'exigences de sécurité (« vérifier la conformité des équipements », « attestation de conformité » dans le cahier des charges) restent : ce ne sont pas des allégations de Woof!. 4) Les citations non attribuées en exergue (« > « Un chien bien dépensé… » ») restent : aucune personne derrière. 5) Pas de script lint dans le dépôt : « lint » = build Astro + tests (lots 020 à 026) ; `astro check` donne 95 erreurs, les mêmes sur main (fichiers devis.astro, contact.astro, mesure.test.ts). 6) Préprod Vercel non construite pour les branches de lot : captures sur la version construite en local, comme aux lots 024 et 026.
Porte         : rien
Ticket        : aucun
Demande       : D-20261201-27
Branche       : lot/027-faux-temoignages-certifie
Tentatives    : 2/3

## Ce qui change

**1. Personnes, témoignages et études inventés** (réécrits en conseils factuels, liens internes gardés, `updatedDate: 2026-12-01`, catégorie « Témoignage » → « Conseils » ou « Guide Pratique ») :

| Adresse (inchangée) | Retiré | Nouveau titre |
|---|---|---|
| /blog/lavis-dun-veterinaire-sur-les-structures-dagility-du-parc-canin/ | « Dr. Sophie Dubois, vétérinaire comportementaliste », 14 citations | Structures d'agility du parc canin : quels bienfaits pour la santé du chien ? |
| /blog/un-educateur-donne-son-avis-sur-les-modules-dagility-en-libre-acces/ | « Jean-Luc Dubois, éducateur canin certifié avec plus de 15 ans d'expérience », 17 citations | Modules d'agility en libre accès : atouts, limites et bonnes pratiques. |
| /blog/paroles-de-riverains-limpact-positif-du-parc-canin-sur-le-quartier/ | Madame Dubois, Monsieur Martin, Madame Moreau, Monsieur Lefebvre | L'impact du parc canin sur le quartier : ce que les riverains peuvent en attendre. |
| /blog/succes-damenagement-du-terrain-vague-au-parc-chien-collectivite/ | ville « Saint-Martin-les-Chiens », « Sophie Dupont, association Les Amis des Pattes » | Du terrain vague au parc canin : les étapes d'un aménagement réussi. |
| /blog/temoignage-mon-chien-sest-metamorphose-grace-au-parc-canin/ | Laura et Fido, 15 citations | Chien timide ou craintif : comment le parc canin l'aide à prendre confiance. |
| /blog/etude-les-benefices-du-parc-canin-sur-la-sante-des-proprietaires/ | « Université de British Columbia », étude *Environmental Health Perspectives*, « des études récentes » | Les bénéfices du parc canin pour la santé des propriétaires. |

Aussi : « selon plusieurs études, plus de la moitié des foyers français possèdent un chien » (financer un caniparc) → « de nombreux foyers français possèdent un chien » ; « Selon les études sur la possession animale… » (bailleurs sociaux) → « De nombreux foyers… ».

**2. « Certifié » et « conforme aux normes »**, sans norme à la place :
- accueil (WhyWoof) : « Sécurité Certifiée » → « Sécurité des chiens » ; « Fabrication européenne certifiée » → « Fabrication européenne » ;
- FAQ : « Les équipements sont-ils conformes aux normes de sécurité ? Oui, … Chaque livraison est accompagnée du certificat de conformité. » → « Les équipements sont-ils sûrs pour les chiens ? » (même réponse, sans le certificat) ; « équipes certifiées » → « équipes » ;
- contact : « certificats de conformité » retiré de la liste marchés publics ; « Installation par équipes certifiées » → « Installation sur devis » ;
- qui-sommes-nous, Herkules, Accompagnement, CGV : « certifiés / certifiées » retirés ; carte « Qualité & Normes » → « Qualité & Durabilité » ;
- 11 articles : « fabricant certifié », « matériel certifié », « équipements certifiés conformes aux normes », « conformes aux normes de sécurité », « conformité aux normes », titre « Normes de sécurité et certifications » → formulations sans conformité (robustes, bien ancrés, antidérapants, sans angle vif).

**3. Chiffres de marque** : qui-sommes-nous « Depuis notre création, nous avons équipé des milliers d'espaces publics » → « Depuis 2007, nous équipons les espaces publics des communes » ; /agility/ tuile « 100% · Acier galvanisé » → « 5 ans · Garantie » (chiffre déjà décidé). « 500+ » reste où il était.

**4. Générateur** (`src/lib/blog-cron.ts`) :
- prompt : paragraphe « INVENTIONS INTERDITES (D-20261201-27) » (aucune personne, témoignage, citation attribuée, client, commune équipée ni étude ; jamais « certifié », « conforme aux normes », « certificat de conformité ») ;
- contrôle avant publication : `inventions()` (personne nommée, personne présentée par son métier, témoignage, « explique-t-elle », université / étude / enquête / sondage, allégation de conformité) ; un article qui en contient est refusé (« Invention détectée (…) »), son entrée du planning passe en « Erreur : … », rien n'est publié. Limite : ce sont des motifs, pas une lecture du texte (commentaire `ponytail:` dans le code).

**4 bis. Liens internes vers les articles retitrés** (tentative 2, verdict REFUS t1) : les 6 liens qui annonçaient encore les anciens titres reprennent le titre actuel de l'article visé : « comme en témoignent les paroles de riverains » (loi), « Paroles de riverains : L'impact positif… » (attractivité, revêtements), « l'avis d'un éducateur canin » (lien maître-chien), « L'avis d'un éducateur » (inclusion), « bien-être des propriétaires » (terrain vague). Rien d'autre ne renvoyait aux anciens titres : `llms-full.txt` et le plan du site sont tirés des titres et adresses (adresses gardées), `vercel.json` ne redirige que l'adresse de l'article étude.

**5. Tests** : `tests/blog-cron.test.ts` (consigne présente, 10 phrases relevées refusées + titre, faux positifs « étude de sol », « enquête publique », « Y a-t-il » acceptés ; scan des 47 articles du dépôt, motifs élargis en tentative 2 : « témoign… » sous toutes ses formes, « paroles de riverains », « avis d'un/d'une vétérinaire, éducateur, comportementaliste, expert », université ; nouveau test « tout lien interne vers un article retitré porte son titre actuel » qui lit les liens de src/content/blog, src/pages et src/components et compare leur texte au titre de l'article visé) ; `tests/chiffres.test.ts` (site construit, texte + JSON-LD + llms-full.txt : « certifié / conforme aux normes », « des milliers d'espaces publics », « 100 % acier »).

## Pour Alfred
Textes du site Woof seulement : plus aucune vétérinaire, éducateur, riverain, association ni étude inventés (6 articles réécrits, mêmes adresses), plus de « certifié » ni de « conforme aux normes » nulle part, plus de « des milliers d'espaces publics » ni de « 100 % acier galvanisé ». Le générateur d'articles refuse désormais tout article qui invente une personne, une citation, une étude ou un « certifié ».
Non traité (hors demande, à signaler au pilote SEO) : article « financer un caniparc » : « l'AFNOR publie les référentiels applicables… à exiger auprès du fabricant » laisse croire qu'une norme s'applique ; article « tendances 2026 » : « normes renforcées », « de plus en plus strictes » (prévision sans source) ; FAQ « 15 à 20 ans » contre /agility/ « 20 ans » (diagnostic § 3 point 4) ; article « budget participatif » l. 33 : « un foyer français sur deux possède un chien ou un chat, selon les données publiées par des organismes comme la Société Centrale Canine » (chiffre attribué sans source précise, remarque du verdict t1).
Suite : mise en service : Alfred cherche sur woof-parcs.fr en ligne (accueil, /agility/, /qui-sommes-nous/, /contact/, /cgv/, les 6 articles) « certifi », « conforme aux normes », « certificat de conformité », « milliers d'espaces », « 100% », « Dubois », « Jean-Luc », « Laura », « British Columbia », « témoign », « paroles de riverains », « avis d'un éducateur » : aucun résultat attendu.

## Preuve
Lot en cours : tentative 2 terminée, vérification à lancer par le chef.
Fait : tentative 2 : 6 liens internes alignés sur les titres actuels, scan du dépôt élargi aux formes fléchies et comparaison texte de lien / titre, 93 tests et build verts ; tentative 1 : 6 articles réécrits sans personne ni étude inventée, « certifié » et « conforme aux normes » retirés du site, deux chiffres de marque retirés, consigne et contrôle du générateur, tests neufs (rouges sur main, verts), build et 92 tests verts, JSON-LD valides, captures.
Reste : rien.
Dernière preuve : 93 tests verts (t2), captures docs/chantier/lots/027-captures/.
Demande de fusion : PR #32 https://github.com/antoineallaux/woof/pull/32

### Tentative 2

Tests neufs rouges sur la version refusée (worktree jetable à 333f6e0, test et générateur de la t2 copiés) : `node --test tests/blog-cron.test.ts`, extrait :
```
✖ dépôt : aucun article du blog avec personne, témoignage, étude ou « certifié » inventés (4.130417ms)
✖ dépôt : tout lien interne vers un article retitré porte son titre actuel (3.347125ms)
ℹ pass 25
ℹ fail 2
  +   'comparatif-des-revetements-de-sol-pour-un-parc-chien-collectivite-durable.mdx : témoignage : « Paroles de riverains »',
  +   'creation-dun-parc-chien-collectivite-ce-que-dit-la-loi.mdx : témoignage : « témoign »',
  +   "inclusion-comment-les-nouveaux-modeles-de-parc-pour-chien-sadaptent-desormais-aux-maitres-a-mobilite-reduite.mdx : avis d'expert inventé : « avis d'un éducat »",
  +   "pourquoi-lagility-en-parc-canin-renforce-le-lien-maitre-chien.mdx : avis d'expert inventé : « avis d'un éducat »",
  +   'pourquoi-le-parc-chien-collectivite-devient-un-critere-dattractivite.mdx : témoignage : « Paroles de riverains »'
  +   "src/content/blog/creation-dun-parc-chien-collectivite-ce-que-dit-la-loi.mdx : « paroles de riverains » ≠ « L'impact du parc canin sur le quartier : ce que les riverains peuvent en attendre »",
  +   "src/content/blog/pourquoi-lagility-en-parc-canin-renforce-le-lien-maitre-chien.mdx : « l'avis d'un éducateur canin » ≠ « Modules d'agility en libre accès : atouts, limites et bonnes pratiques »",
  +   'src/content/blog/succes-damenagement-du-terrain-vague-au-parc-chien-collectivite.mdx : « bien-être des propriétaires » ≠ « Les bénéfices du parc canin pour la santé des propriétaires »'
```
code 1

Build (`npm run build`), fin de sortie :
```
14:40:57 [@astrojs/vercel] Copying static files to .vercel/output/static
14:40:57 [build] Server built in 4.23s
14:40:57 [build] Complete!
```
code 0

Tests (`npm test`) :
```
✔ validateur : personne, témoignage, citation, étude ou « certifié » inventés refusés (3.187417ms)
✔ dépôt : aucun article du blog avec personne, témoignage, étude ou « certifié » inventés (10.52875ms)
✔ dépôt : tout lien interne vers un article retitré porte son titre actuel (6.799333ms)
ℹ tests 93
ℹ pass 93
ℹ fail 0
```
code 0

Recherche des formes fléchies et anciens titres (sources, fichiers publics, vercel.json, site construit) :
```
$ P="témoign[a-zé]*|avis d['’]une? (vétérinaire|éducat|comportementaliste|expert)|paroles de riverains|étude de l['’]université|un éducateur donne|succès d'aménagement|métamorphos"
$ git grep -nliE "$P" -- src public vercel.json ':!src/lib/blog-cron.ts'
code 1
$ grep -rliE "$P" dist/client --include='*.html' --include='*.txt' --include='*.xml'
code 1
```
Aucun résultat (code 1 = rien trouvé). `dist/client/llms-full.txt` liste les 6 articles sous leurs nouveaux titres.

### Tentative 1

Tests neufs rouges avant (contenu de `origin/main` pour src/content/blog, src/pages, src/components ; tests et générateur du lot) : `node --test tests/chiffres.test.ts tests/blog-cron.test.ts`, extrait :
```
✖ aucun ancien chiffre : 100 % acier (93.95625ms)
✖ aucun ancien chiffre : certifié / conforme aux normes (91.832459ms)
✖ aucun ancien chiffre : des milliers d'espaces publics (93.39525ms)
✖ dépôt : aucun article du blog avec personne, témoignage, étude ou « certifié » inventés (6.447458ms)
ℹ pass 42
ℹ fail 4
  +   "qui-sommes-nous/index.html : « milliers d'espaces »"
  +   'agility/index.html : « 100% Acier »'
  +   'index.html : « Certifi »',
  +   'contact/index.html : « certifi »',
  +   'cgv/index.html : « certifi »',
  +   'lavis-dun-veterinaire-sur-les-structures-dagility-du-parc-canin.mdx : personne nommée : « Dr. Sophie »',
  +   'paroles-de-riverains-limpact-positif-du-parc-canin-sur-le-quartier.mdx : personne nommée : « Madame Dubois »',
  +   'etude-les-benefices-du-parc-canin-sur-la-sante-des-proprietaires.mdx : étude : « Des études récente »',
  +   'financer-un-caniparc-subventions-et-aides-pour-les-collectivites.mdx : étude : « selon plusieurs étude »',
```
code 1

Verts après (extrait de `npm test`) :
```
✔ validateur : personne, témoignage, citation, étude ou « certifié » inventés refusés (38.63475ms)
✔ dépôt : aucun article du blog avec personne, témoignage, étude ou « certifié » inventés (6.556958ms)
✔ aucun ancien chiffre : certifié / conforme aux normes (131.271ms)
✔ aucun ancien chiffre : des milliers d'espaces publics (113.231667ms)
✔ aucun ancien chiffre : 100 % acier (126.835958ms)
```

Build (`npm run build`), fin de sortie :
```
14:20:13 [@astrojs/sitemap] `sitemap-index.xml` created at `dist/client`
14:20:13 [@astrojs/vercel] Copying static files to .vercel/output/static
14:20:13 [build] Server built in 12.09s
14:20:13 [build] Complete!
```
code 0

Tests (`npm test`) :
```
✔ /agility : title et description (0.239083ms)
ℹ tests 92
ℹ suites 0
ℹ pass 92
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1786.293875
```
code 0

Recherche dans le dépôt (sources, fichiers publics et site construit) :
```
$ grep -rlnEI "certifi|conformes? aux normes|conformité aux normes|certificat de conformité|milliers d.espaces|100 ?% ?(d.)?acier|Dr\.? Sophie|Sophie Du|Jean-Luc|Madame (Dubois|Moreau)|Monsieur (Martin|Lefebvre)|Laura|Fido|British Columbia|Université|Amis des Pattes|Saint-Martin-les-Chiens" src public dist/client
src/lib/blog-cron.ts
```
code 0 — seul résultat : le générateur, qui contient ces mots dans son interdiction et son contrôle (lignes 45 et 76).

Tuile /agility/ et données structurées (version construite, JSON-LD lus par json.loads) :
```
[('2', 'Catégories de taille'), ('3', 'Niveaux par obstacle'), ('5 ans', 'Garantie'), ('30 m²', 'Surface, à partir de')]
lavis-dun-veterinaire-sur-les-structures 3 JSON-LD valides ['Organization', 'BlogPosting', 'BreadcrumbList'] | Structures d&#39;agility : bienfaits pour la santé du chien
paroles-de-riverains-limpact-positif-du- 3 JSON-LD valides ['Organization', 'BlogPosting', 'BreadcrumbList'] | Parc canin : quel impact sur la vie du quartier ?
un-educateur-donne-son-avis-sur-les-modu 3 JSON-LD valides ['Organization', 'BlogPosting', 'BreadcrumbList'] | Modules d&#39;agility en libre accès : atouts et bonnes pratiques
succes-damenagement-du-terrain-vague-au- 3 JSON-LD valides ['Organization', 'BlogPosting', 'BreadcrumbList'] | Du terrain vague au caniparc : les étapes du projet
temoignage-mon-chien-sest-metamorphose-g 3 JSON-LD valides ['Organization', 'BlogPosting', 'BreadcrumbList'] | Chien craintif : prendre confiance au parc canin
etude-les-benefices-du-parc-canin-sur-la 3 JSON-LD valides ['Organization', 'BlogPosting', 'BreadcrumbList'] | Parc canin : quels bienfaits pour la santé des maîtres ?
```

Contrôle de types (`npx astro check`) : 95 erreurs, 0 avertissement, identique avec la version main de contact.astro (erreurs préexistantes dans devis.astro, contact.astro, tests/mesure.test.ts) ; aucune dans les fichiers du lot.

Captures (version construite servie en local, Chrome sans interface) : `docs/chantier/lots/027-captures/` : veterinaire-1440.jpg, riverains-1440.jpg, terrain-vague-1440.jpg, educateur-390.jpg, agility-1440.jpg, agility-390.jpg ; largeur de page égale à la fenêtre (1440 et 390), pas de défilement horizontal. Encart /agility/ du lot 024 visible en bas des articles agility (vu sur veterinaire-1440). L'image de l'article vétérinaire montre une personne en blouse : photo d'illustration, sans nom, gardée.

gitleaks protect --staged (fiche) :
```
2:22PM INF 0 commits scanned.
2:22PM INF scanned ~14299 bytes (14.30 KB) in 58.4ms
2:22PM INF no leaks found
```
code 0

gitleaks detect --log-opts="origin/main..HEAD" (commits du lot) :
```
2:22PM INF 1 commits scanned.
2:22PM INF scanned ~47566 bytes (47.57 KB) in 92.4ms
2:22PM INF no leaks found
```
code 0
~/Projects/atelier/livre.sh
