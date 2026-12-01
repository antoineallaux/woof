import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// OBJ-04 (D-20261201-24) : les IA reprennent le bloc « À retenir » de ces articles sans nommer Woof!
// question du panel IA → article qui y répond
const articles = {
  'Combien coûte un parc canin pour une commune ?': 'combien-coute-un-parc-canin-pour-une-commune-budget-detaille',
  "Quel matériel d'agility pour chiens installer dans un camping ?": 'campings-et-hotellerie-de-plein-air-le-parc-canin-qui-fidelise',
  'Quelle est la réglementation pour un parc canin public et quel équipement prévoir ?': 'creation-dun-parc-chien-collectivite-ce-que-dit-la-loi',
  "Quels équipements d'agility installer dans un parc canin pour une collectivité ? / prix d'un tunnel": 'quels-sont-les-cinq-obstacles-incontournables-dans-un-parc-agility-canin',
};

for (const [question, slug] of Object.entries(articles)) {
  test(`« À retenir » nomme Woof! : ${question}`, () => {
    const mdx = readFileSync(`src/content/blog/${slug}.mdx`, 'utf8');
    const bloc = mdx.split('À retenir')[1]?.split('\n## ')[0] ?? '';
    assert.ok(bloc, `${slug} : bloc « À retenir » absent`);
    assert.match(bloc, /Woof!, fabricant européen/, slug);
  });
}
