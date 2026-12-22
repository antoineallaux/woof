import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Lit la sortie de `npm run build` : lancer le build avant ce test
const decode = (s: string) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');

const pages = {
  '': {
    title: 'Fabricant de parcs canins pour collectivités | Woof! Parcs',
    description: 'Parcs canins et agility pour collectivités : fabricant depuis 2007, garantie 5 ans, devis gratuit sous 48h.',
  },
  'blog/combien-coute-un-parc-canin-pour-une-commune-budget-detaille': {
    title: 'Combien coûte un parc canin ? 8 000 à 45 000 € | Woof!',
    description: 'Petit caniparc 8 000 à 15 000 €, parc moyen 18 000 à 30 000 €, aire premium 30 000 à 45 000 € : le budget poste par poste et les aides possibles.',
  },
  'blog/comparatif-des-revetements-de-sol-pour-un-parc-chien-collectivite-durable': {
    title: 'Revêtement de parc canin : 6 sols comparés | Woof!',
    description: 'Gazon naturel ou synthétique, copeaux, sable, dalles caoutchouc, béton : 6 revêtements de parc canin comparés (sécurité, entretien, drainage, coût).',
  },
  'blog/entretien-dun-parc-canin-la-checklist-annuelle-des-services-techniques': {
    title: "Entretien d'un parc canin : checklist et fréquences | Woof!",
    description: "Quoi contrôler et quand : la checklist d'entretien d'un parc canin (agrès, sol, clôture), semaine, mois, trimestre et année, plus le registre et le budget.",
  },
  'blog/campings-et-hotellerie-de-plein-air-le-parc-canin-qui-fidelise': {
    title: 'Parc canin en camping : quel prix, quelle surface ? | Woof!',
    description: "Enclos de 300 à 500 m² : 8 000 à 15 000 €. Agrès dès 2,58 × 2,51 m, clôture, sas, règlement, délais avant la saison : le guide du gérant de camping.",
  },
  produits: {
    title: 'Matériel agility chien et équipement de parc canin | Woof!',
    description: 'Matériel agility chien pour collectivités : sauts, tunnels, passerelles, balances, mobilier et parcours complets, gammes Agility Sport et Loisir.',
  },
  agility: {
    title: 'Parcours agility chien pour collectivités | Woof!',
    description: "Parcours agility chien pour votre commune : 3 parcours Dog Park prêts à installer et des agrès à l'unité, gammes Loisir et Sport. Devis en 48 h.",
  },
};

for (const [chemin, attendu] of Object.entries(pages)) {
  test(`/${chemin} : title et description`, () => {
    const page = readFileSync(`dist/client/${chemin ? chemin + '/' : ''}index.html`, 'utf8');
    const title = decode(page.match(/<title>(.*?)<\/title>/s)?.[1] ?? '');
    const description = decode(page.match(/<meta name="description" content="(.*?)"/s)?.[1] ?? '');
    assert.equal(title, attendu.title);
    assert.equal(description, attendu.description);
    assert.ok(title.length <= 60, `title ${title.length}`);
    assert.ok(description.length <= 155, `description ${description.length}`);
    assert.match(title, chemin ? /\| Woof!$/ : /\| Woof! Parcs$/);
  });
}
