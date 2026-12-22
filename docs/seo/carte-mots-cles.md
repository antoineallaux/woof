# Carte des mots-clés de woof-parcs.fr

À quoi elle sert : chaque page indexable vise **un mot-clé principal qu'aucune autre page ne vise**, plus 2 ou 3 secondaires, eux aussi à elle seule. Fini les 4 à 9 pages Woof! qui se disputaient la même requête agility.

## Herkules et Woof

Décision d'Antoine du 16/12/2026 (Q-20261216-33, choix 3 « On garde les deux comme aujourd'hui ») : sur l'agility, rien ne change entre herkules-fitness.com et woof-parcs.fr. Aucun renvoi ni lien ajouté entre les deux sites, aucune page d'un site réorientée à cause de l'autre. La cannibalisation se règle seulement entre les pages de woof-parcs.fr. Seul lien existant, gardé tel quel : la page /qui-sommes-nous/ vers l'accueil d'Herkules (contrôlé par le test).

## Règles

- **Une requête, une page.** Un mot-clé (principal ou secondaire) n'apparaît qu'une fois dans cette carte. Le test `tests/carte-mots-cles.test.ts` échoue sinon. Il compare les requêtes en minuscules, sans accents, sans les petits mots (de, du, pour, un…) et sans le « s » du pluriel : « parc agility pour chien » et « parcs agility chien » sont la même requête.
- **Le titre porte le principal.** Le title ou le H1 de chaque page contient les mots de son mot-clé principal. Une page ne met jamais dans son title ni dans son H1 le principal d'une page cible (contrôlé par le test pour les principaux de 3 mots et plus ; « parc canin » et « caniparc », noms communs du site, en sont exemptés).
- **Pages cibles et pages d'appui.** Les pages cibles portent les requêtes qui font du volume. Les pages d'appui (articles, fiches produit) visent une requête de niche et renvoient vers leur page cible, avec un lien dont le texte contient le mot-clé de la cible (test).
- **Deux gammes, deux familles de requêtes.** Agility Loisir (produits AG) : « parc canin », « jeux pour chien extérieur » ; les fiches renvoient à /jeux-pour-chien-exterieur/. Agility Sport (références FC) : « agility professionnel », « agrès agility » ; les fiches renvoient à /materiel-agility-professionnel/. Aucune fiche produit n'est supprimée ni redirigée (décision du 02/12/2026).
- **Une nouvelle page ou un nouvel article** s'ajoute ici avant d'être mis en ligne, avec un principal libre ; le test refuse une page indexable absente de la carte.

## Sources

- Recherches par mois : Google Ads, France, relevé DataForSEO du 28/10/2026. « < 10 » : trop faible pour être mesuré.
- Requêtes réelles et pages qui se partageaient une requête : Search Console du domaine, 15/09 au 14/12/2026 (détail chiffré hors dépôt).

## Pages indexables

| Page | Mot-clé principal | Secondaires | Rôle | Recherches par mois |
|---|---|---|---|---|
| / | parc canin | fabricant parc canin; équipement parc canin; woof parc | cible | 14 800 (parc canin) ; 90 (woof parc) |
| /caniparc/ | caniparc | espace canin; aménager un parc canin; parc canin commune | cible | 9 900 ; 2 400 (espace canin) |
| /agility/ | parcours agility chien | parc agility chien; agility chien; parcours canin | cible | 720 ; 140 ; 3 600 ; 140 |
| /materiel-agility-professionnel/ | matériel agility professionnel | agrès agility; parcours agility chien professionnel; agrès agility compétition | cible | non mesuré (Search Console : requête affichée) |
| /produits/ | matériel agility chien | matériel agility; équipement agility chien; accessoires agility chien | cible | 260 ; 210 (matériel agility) |
| /jeux-pour-chien-exterieur/ | jeux pour chien extérieur | parcours pour chien; aire de jeux pour chien; jeux agility chien | cible | non mesuré ; 140 (parcours pour chien) |
| /prix-parc-canin/ | prix parc canin | prix parcours agility; tarif caniparc; coût clôture parc canin | cible | < 10 (prix parc canin commune) |
| /qui-sommes-nous/ | woof herkules fitness | woof park; marque woof parcs canins | appui → / | marque |
| /contact/ | devis parc canin | devis caniparc; contact woof parcs | appui → /caniparc/ | < 10 |
| /blog/ | conseils parc canin | guide caniparc commune; blog parc canin | appui → /caniparc/ | < 10 |
| /blog/agility-sport-bleu-et-jaune-les-couleurs-que-voit-le-chien/ | couleurs agility chien | vision des couleurs du chien; agrès bleu et jaune | appui → /materiel-agility-professionnel/ | < 10 ou non mesuré |
| /blog/agility-sport-dimensions-comparees-au-reglement-fci/ | dimensions agility | règlement agility FCI; dimensions agrès agility | appui → /materiel-agility-professionnel/ | < 10 ou non mesuré |
| /blog/agility-sport-materiaux-visserie-anti-vol-et-entretien/ | matériaux agrès agility | visserie anti-vol; entretien agrès agility | appui → /materiel-agility-professionnel/ | < 10 ou non mesuré |
| /blog/agility-sport-surfaces-antiderapantes-epoxy-et-lattes/ | agility antidérapant | époxy antidérapant; lattes antidérapantes palissade | appui → /materiel-agility-professionnel/ | < 10 ou non mesuré |
| /blog/bailleurs-sociaux-un-espace-canin-en-pied-dimmeuble-bonne-idee/ | espace canin pied d'immeuble | bailleur social parc canin; parc canin résidence | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/budget-participatif-faire-elire-un-projet-de-caniparc-dans-sa-ville/ | budget participatif caniparc | faire élire un projet de caniparc; budget participatif parc canin | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/campings-et-hotellerie-de-plein-air-le-parc-canin-qui-fidelise/ | parc canin camping | agility camping; prix parc canin camping; hôtellerie de plein air chien | appui → /agility/ | < 10 ou non mesuré |
| /blog/caniparc-ou-parc-canin-quelle-difference/ | différence caniparc parc canin | aire canine ou caniparc; définition caniparc | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/cloture-de-parc-canin-hauteur-sas-dentree-et-reglementation/ | clôture parc canin | hauteur clôture chien; sas d'entrée parc canin; loi chien clôture | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/combien-coute-un-parc-canin-pour-une-commune-budget-detaille/ | combien coûte un parc canin | budget parc canin; coût d'un caniparc | appui → /prix-parc-canin/ | < 10 ou non mesuré |
| /blog/creation-dun-parc-chien-collectivite-ce-que-dit-la-loi/ | parc canin loi | réglementation parc canin; autorisation ouvrir un parc canin; réglementation parc de loisir pour chien | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/creer-un-parcours-agility-chien-dans-sa-commune/ | créer un parcours agility | aménager un parcours canin; parcours agility commune | appui → /agility/ | < 10 ou non mesuré |
| /blog/de-lidee-a-linauguration-les-7-etapes-dun-projet-de-caniparc/ | projet de caniparc | étapes d'un projet de caniparc; créer un caniparc en commune | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/entretien-dun-parc-canin-la-checklist-annuelle-des-services-techniques/ | entretien parc canin | checklist entretien parc canin; registre d'entretien parc canin | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/etude-les-benefices-du-parc-canin-sur-la-sante-des-proprietaires/ | bienfaits parc canin | parc canin santé; intérêt d'un parc canin | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/financer-un-caniparc-subventions-et-aides-pour-les-collectivites/ | subvention caniparc | financer un parc canin; aides parc canin commune | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/hygiene-et-proprete-obligations-des-usagers-du-parc-chien-collectivite/ | hygiène parc canin | règlement intérieur parc canin; propreté parc canin | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/inclusion-comment-les-nouveaux-modeles-de-parc-pour-chien-sadaptent-desormais-aux-maitres-a-mobilite-reduite/ | caniparc accessible PMR | parc canin PMR; accessibilité parc canin | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/les-tendances-2026-de-lagility-en-parc-chien-collectivite/ | tendances agility | agility collectivité; zones d'agility en collectivité | appui → /agility/ | < 10 ou non mesuré |
| /blog/optimiser-lespace-dun-petit-parc-pour-chien-avec-des-modules-compacts/ | petit parc canin | modules compacts parc canin; aménager un petit parc canin | appui → /jeux-pour-chien-exterieur/ | < 10 ou non mesuré |
| /blog/parc-canin-en-copropriete-ou-residence-ce-quil-faut-savoir/ | parc canin copropriété | règlement de copropriété parc canin; espace canin résidence | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/parc-canin-et-assurance-ce-que-la-commune-doit-prevoir/ | assurance parc canin | responsabilité civile parc canin commune; assurer un parc canin | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/parc-canin-guide-dachat-des-meilleurs-modules-dagility-en-acier/ | modules agility acier | PEHD ou acier parc canin; guide d'achat agrès agility | appui → /produits/ | < 10 ou non mesuré |
| /blog/pourquoi-le-parc-chien-collectivite-devient-un-critere-dattractivite/ | attractivité parc canin | parc canin ville attractive; pourquoi un parc canin en ville | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/quelle-surface-et-quel-emplacement-pour-un-caniparc-reussi/ | surface caniparc | emplacement caniparc; superficie parc canin | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/quels-sont-les-cinq-obstacles-incontournables-dans-un-parc-agility-canin/ | obstacles agility | obstacle agility chien; varier les obstacles d'agility | appui → /agility/ | < 10 ou non mesuré |
| /blog/rediger-le-cahier-des-charges-dun-parc-canin-le-guide-des-communes/ | cahier des charges parc canin | cahier des charges caniparc; marché public parc canin | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/responsabilite-juridique-en-cas-dincident-dagility-en-parc-canin/ | incident parc canin | responsabilité juridique parc canin; accident agility parc canin | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/un-caniparc-ouvert-toute-lannee-drainage-eclairage-et-revetements/ | drainage parc canin | éclairage parc canin; parc canin hiver | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/urbanisme-implanter-un-parc-chien-collectivite-sans-gener-le-voisinage/ | implanter un caniparc | nuisances sonores parc canin; parc canin voisinage | appui → /caniparc/ | < 10 ou non mesuré |
| /blog/comparatif-des-revetements-de-sol-pour-un-parc-chien-collectivite-durable/ | revêtement parc canin | revêtement sol extérieur pour chien; sol parc canin | appui → /caniparc/ | < 10 ou non mesuré |
| /produits/3-cercles-agility/ | 3 cercles agility | 3 cercles agility sport; 3 cercles agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/3-cercles/ | 3 cercles parc canin | 3 cercles agility loisir; 3 cercles woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/abris-en-bois/ | abris en bois parc canin | abris en bois mobilier canin; abris en bois woof | appui → /produits/ | non mesuré |
| /produits/abris-en-metal/ | abris en métal parc canin | abris en métal mobilier canin; abris en métal woof | appui → /produits/ | non mesuré |
| /produits/anneaux-ligne/ | anneaux ligne parc canin | anneaux ligne agility loisir; anneaux ligne woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/anneaux-triangle/ | anneaux triangle parc canin | anneaux triangle agility loisir; anneaux triangle woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/banc-agility/ | banc agility | banc agility sport; banc agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/banc-dos/ | banc dos parc canin | banc dos mobilier canin; banc dos woof | appui → /produits/ | non mesuré |
| /produits/banc-os/ | banc os parc canin | banc os mobilier canin; banc os woof | appui → /produits/ | non mesuré |
| /produits/barre-saut/ | barre de saut 5 niveaux parc canin | barre de saut 5 niveaux agility loisir; barre de saut 5 niveaux woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/barres-hautes/ | barres hautes parc canin | barres hautes agility loisir; barres hautes woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/barres-saut-3-niveaux/ | barre de saut 3 niveaux parc canin | barre de saut 3 niveaux agility loisir; barre de saut 3 niveaux woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/barres/ | barres parc canin | barres agility loisir; barres woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/borne-urinoir-agility/ | borne urinoir agility | borne urinoir agility sport; borne urinoir agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/cerceau-agility/ | cerceau agility | cerceau agility sport; cerceau agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/cerceau/ | cerceau parc canin | cerceau agility loisir; cerceau woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/cercle-flot/ | cercle flot parc canin | cercle flot agility loisir; cercle flot woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/champignons-agility/ | champignons agility | champignons agility sport; champignons agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/champignons/ | champignons parc canin | champignons agility loisir; champignons woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/grand-triangle/ | grand triangle parc canin | grand triangle agility loisir; grand triangle woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/grande-balance-agility/ | grande balance agility | grande balance agility sport; grande balance agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/grande-balance/ | grande balance parc canin | grande balance agility loisir; grande balance woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/grande-palissade-agility/ | grande palissade agility | grande palissade agility sport; grande palissade agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/grande-palissade/ | grande palissade parc canin | grande palissade agility loisir; grande palissade woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/grande-passerelle-agility/ | grande passerelle agility | grande passerelle agility sport; grande passerelle agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/grande-passerelle/ | grande passerelle parc canin | grande passerelle agility loisir; grande passerelle woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/grande-plateforme-agility/ | grande plateforme agility | grande plateforme agility sport; grande plateforme agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/grande-plateforme/ | grande plateforme parc canin | grande plateforme agility loisir; grande plateforme woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/haie-de-saut-agility/ | haie de saut agility | haie de saut agility sport; haie de saut agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/haie-de-saut-reglable-agility/ | haie de saut réglable agility | haie de saut réglable agility sport; haie de saut réglable agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/labyrinthe/ | labyrinthe parc canin | labyrinthe agility loisir; labyrinthe woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/obstacles-os/ | obstacles os parc canin | obstacles os agility loisir; obstacles os woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/obstacles-pattes/ | obstacles pattes parc canin | obstacles pattes agility loisir; obstacles pattes woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/panneau-info-agility/ | panneau info agility | panneau info agility sport; panneau info agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/panneau-info/ | panneau info parc canin | panneau info mobilier canin; panneau info woof | appui → /produits/ | non mesuré |
| /produits/parcours-agility-complet/ | dog park 3 parc canin | dog park 3 agility loisir; dog park 3 woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/parcours-agility-essentiel/ | dog park 1 parc canin | dog park 1 agility loisir; dog park 1 woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/parcours-agility-intermediaire/ | dog park 2 parc canin | dog park 2 agility loisir; dog park 2 woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/passerelle-agility/ | passerelle agility | passerelle agility sport; passerelle agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/passerelle/ | passerelle parc canin | passerelle agility loisir; passerelle woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/patte/ | patte parc canin | patte agility loisir; patte woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/petit-triangle/ | petit triangle parc canin | petit triangle agility loisir; petit triangle woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/petite-balance-agility/ | petite balance agility | petite balance agility sport; petite balance agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/petite-balance/ | petite balance parc canin | petite balance agility loisir; petite balance woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/petite-palissade-agility/ | petite palissade agility | petite palissade agility sport; petite palissade agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/petite-palissade/ | petite palissade parc canin | petite palissade agility loisir; petite palissade woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/petite-plateforme-agility/ | petite plateforme agility | petite plateforme agility sport; petite plateforme agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/petite-plateforme/ | petite plateforme parc canin | petite plateforme agility loisir; petite plateforme woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/petits-murs/ | petits murs parc canin | petits murs agility loisir; petits murs woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/piste-tube/ | piste tube parc canin | piste tube agility loisir; piste tube woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/porte-laisse-ii/ | porte laisse ii parc canin | porte laisse ii mobilier canin; porte laisse ii woof | appui → /produits/ | non mesuré |
| /produits/porte-laisse/ | porte laisse parc canin | porte laisse mobilier canin; porte laisse woof | appui → /produits/ | non mesuré |
| /produits/slalom-agility/ | slalom agility | slalom agility sport; slalom agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/slalom/ | slalom parc canin | slalom agility loisir; slalom woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/triple-cerceau/ | triple cerceau parc canin | triple cerceau agility loisir; triple cerceau woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/triple-stand/ | triple stand parc canin | triple stand agility loisir; triple stand woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/tube/ | tube parc canin | tube agility loisir; tube woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/tunnel-maison-agility/ | tunnel maison agility | tunnel maison agility sport; tunnel maison agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/tunnel-maison-xl-agility/ | tunnel maison xl agility | tunnel maison xl agility sport; tunnel maison xl agility professionnel | appui → /materiel-agility-professionnel/ | non mesuré |
| /produits/tunnel-maison-xl/ | tunnel maison xl parc canin | tunnel maison xl agility loisir; tunnel maison xl woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/tunnel-maison/ | tunnel maison parc canin | tunnel maison agility loisir; tunnel maison woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/tunnel-milou/ | tunnel milou parc canin | tunnel milou agility loisir; tunnel milou woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/tunnel-niche/ | tunnel niche parc canin | niche tunnel; tunnel pour chien | appui → /jeux-pour-chien-exterieur/ | non mesuré |
| /produits/tunnel-rex/ | tunnel rex parc canin | tunnel rex agility loisir; tunnel rex woof | appui → /jeux-pour-chien-exterieur/ | non mesuré |

## Pages hors index (noindex, follow ; retirées du plan du site, gardées en ligne)

Articles écrits pour les particuliers (éducation, entraînement, santé du chien) : sans valeur pour un acheteur public, ils se disputaient les requêtes agility avec /agility/.

- /devis/ : panier de la demande de devis, page sans contenu propre
- /blog/apprendre-les-zones-de-contact-en-agility-au-sein-du-parc-canin/ : article pour particuliers
- /blog/calmer-lexcitation-apres-une-seance-dagility-en-parc-pour-chien/ : article pour particuliers
- /blog/comment-debuter-avec-son-chien-dans-un-parc-canin-dagility/ : article pour particuliers
- /blog/comment-utiliser-le-cerceau-de-saut-en-parc-canin-sans-se-blesser/ : article pour particuliers
- /blog/echauffement-canin-les-bons-gestes-avant-lagility-en-parc-canin/ : article pour particuliers
- /blog/focus-sur-la-plateforme-dequilibre-pour-la-proprioception-en-parc-canin/ : article pour particuliers
- /blog/guide-initier-son-chiot-a-lagility-dans-un-parc-chien-collectivite/ : article pour particuliers
- /blog/lavis-dun-veterinaire-sur-les-structures-dagility-du-parc-canin/ : article pour particuliers
- /blog/leducation-de-base-necessaire-avant-lagility-en-parc-pour-chien/ : article pour particuliers
- /blog/nouvelles-disciplines-dagility-a-tester-dans-votre-parc-pour-chien/ : article pour particuliers
- /blog/organiser-une-seance-dagility-collective-en-parc-chien-collectivite/ : article pour particuliers
- /blog/pourquoi-lagility-en-parc-canin-renforce-le-lien-maitre-chien/ : article pour particuliers
- /blog/programme-dentrainement-dagility-de-20-min-en-parc-pour-chien/ : article pour particuliers
- /blog/surveiller-la-fatigue-de-son-chien-pendant-lagility-en-parc-canin/ : article pour particuliers
- /blog/temoignage-mon-chien-sest-metamorphose-grace-au-parc-canin/ : article pour particuliers

## Fusions (redirection 301)

| Ancienne adresse | Nouvelle adresse | Pourquoi |
|---|---|---|
| /blog/bien-etre-animal-lessor-des-zones-dagility-en-collectivite/ | /blog/les-tendances-2026-de-lagility-en-parc-chien-collectivite/ | même sujet : l'agility en collectivité, état et tendances |
| /blog/equipements-de-parc-pour-chien-pourquoi-choisir-le-pehd-et-lacier-/ | /blog/parc-canin-guide-dachat-des-meilleurs-modules-dagility-en-acier/ | même sujet : matériaux des modules ; section PEHD et acier reprise |
| /blog/pourquoi-varier-les-obstacles-dagility-en-parc-chien-collectivite/ | /blog/quels-sont-les-cinq-obstacles-incontournables-dans-un-parc-agility-canin/ | même sujet : quels obstacles d'agility ; section « varier » reprise |
| /blog/prevention-des-nuisances-sonores-autour-du-parc-canin/ | /blog/urbanisme-implanter-un-parc-chien-collectivite-sans-gener-le-voisinage/ | même sujet : le parc et ses voisins ; règles anti-bruit reprises |

## Indexation

- **Plan du site** : toutes les pages indexables de cette carte, rien d'autre (test). Les pages hors index et les anciennes adresses en sont retirées.
- **IndexNow** : au déploiement de production, `scripts/indexnow.mjs` annonce à Bing et Yandex les adresses nouvelles, modifiées ou retirées du plan du site.
- **Inspection Search Console** (à demander à la main, dans cet ordre) : les pages cibles d'abord, puis les fiches Agility Sport encore hors index.
  1. https://www.woof-parcs.fr/agility/
  2. https://www.woof-parcs.fr/materiel-agility-professionnel/
  3. https://www.woof-parcs.fr/caniparc/
  4. https://www.woof-parcs.fr/jeux-pour-chien-exterieur/
  5. https://www.woof-parcs.fr/produits/
  6. https://www.woof-parcs.fr/
  7. https://www.woof-parcs.fr/prix-parc-canin/
  8. https://www.woof-parcs.fr/blog/creer-un-parcours-agility-chien-dans-sa-commune/
  9. https://www.woof-parcs.fr/blog/quels-sont-les-cinq-obstacles-incontournables-dans-un-parc-agility-canin/
  10. https://www.woof-parcs.fr/blog/parc-canin-guide-dachat-des-meilleurs-modules-dagility-en-acier/
  11. les 19 fiches Agility Sport (/produits/…-agility/), en commençant par celles que l'inspection dit « inconnues de Google ».

## Mesure

Rangs des pages cibles sur leur principal et leurs secondaires, 2 puis 4 semaines après la mise en ligne. Si Search Console montre encore deux pages Woof! sur une même requête, la page d'appui est réorientée ou fusionnée dans la cible.

