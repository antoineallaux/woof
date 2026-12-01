# Lot 025-planning-janvier              Estimation : 1 € · 1 session
Objectif      : le planning du blog de janvier 2027 (4 sujets, src/content/planning-blog.json) respecte les règles du planning, pour remplacer la PR #28 refusée.
Contexte      : verdict ~/Projects/atelier/verdicts/woof/pr28.verdict.md ; 8 sujets du pilote : ~/Projects/.cerveau/travaux/woof-seo/hebdo/2026-12-01.md ; règles : atelier/woof-seo-hebdo.md point 4 ; consignes du rédacteur : src/lib/blog-cron.ts ; précédent : lot 019.
Taille        : correctif ciblé (critère de fin = tests + build).
Hors périmètre: tout sauf src/content/planning-blog.json ; aucun article écrit ; branche pilote-seo/planning-2027-01 et PR #28 (fermée par le chef après fusion).
Contraintes   : format du planning inchangé ; fiche ajoutée de force (`git add -f`, docs/ ignoré). Interdits de l'atelier : `atelier/gabarits/interdits-lot.md`.
Fini quand    :
  JSON valide, tests et `npm run build` verts : sorties collées suivies de « code N »
  PR ouverte ; « Pour Alfred » avec « Suite : aucune »
  ~/Projects/atelier/livre.sh
Hypothèses    : aucune
Porte         : rien
Ticket        : aucun
Branche       : lot/025-planning-janvier
Tentatives    : 0/3

## Pour Alfred

Planning de janvier 2027 : 4 sujets (mardis 05, 12, 19, 26/01), sans doublon avec le planning de décembre ni avec les 46 articles en ligne, sans étiquette de niveau des Dog Park. Les sujets 05/01 et 26/01 de la PR #28 sont remplacés, le 19/01 aussi (angle déjà couvert). La PR #28 reste à fermer par le chef après fusion.

Suite : aucune

## Preuve

| Date | Sujet | Mot-clé | Raison du choix |
|---|---|---|---|
| 05/01 | Calendrier d'un projet, du vote du budget à la pose (sujet 6) | budget communal parc canin | remplace « Marché public… » (doublon du 05/12). Angle délais et étapes dans le temps ; « 7 étapes » liste des étapes sans calendrier, « Financer » parle d'argent. Mot-clé absent du planning. |
| 12/01 | Questions des élus avant de voter (sujet 3) | parc canin commune | gardé tel que dans la PR (verdict : pas de doublon). Mot-clé générique, aucun doublon dans le planning. |
| 19/01 | Règlement et arrêté municipal : modèle et affichage (sujet 7) | règlement parc canin | remplace « Sécurité des équipements » (recoupe Entretien, Responsabilité, Cahier des charges). Seul « Clôture… » touche l'arrêté en deux puces ; hygiène = obligations des usagers, pas le texte. À surveiller : rester sur le modèle de texte et l'affichage. |
| 26/01 | Bancs, ombrage et point d'eau (sujet 8) | mobilier parc canin | remplace « Parcours essentiel/intermédiaire/complet » (étiquettes interdites). Aucun article dédié au mobilier de confort (mentions en passant). Page banc-os à lier. |

Écartés : sujet 1 (« parcours canin », proche de « Créer un parcours agility… », non retenu dans la PR #28), sujet 2 (doublon 05/12 et cahier des charges), sujet 4 (recoupe trois articles), sujet 5 (étiquettes de niveau interdites).

Dates : toutes des mardis, aucune en double. Mots-clés : 9 entrées, aucun doublon.

Tests :

```
ℹ tests 83
ℹ pass 83
ℹ fail 0
```
code 0

Build (`npm run build`) :

```
[build] Complete!
```
code 0

Lot en cours: vérification à lancer par le chef
Fait: 4 sujets de janvier, tests et build verts
Reste: vérification
Dernière preuve: tests 83/83, build ok
