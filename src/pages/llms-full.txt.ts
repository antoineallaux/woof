import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const site = 'https://www.woof-parcs.fr';

export const GET: APIRoute = async () => {
  const products = (await getCollection('products')).sort((a, b) => a.data.name.localeCompare(b.data.name, 'fr'));
  const gamme = products.filter((p) => p.data.gamme === 'Agility Sport').sort((a, b) => a.data.ref.localeCompare(b.data.ref, 'fr', { numeric: true }));
  const posts = (await getCollection('blog')).sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

  const lines = [
    '# Woof! — Catalogue et contenus complets',
    '',
    "> Woof! est un fabricant européen d'équipements d'agility canine pour collectivités (mairies, communes, bailleurs, entreprises). Parcours canins garantis 5 ans, installation possible sur devis. Marque du groupe Herkules Fitness.",
    '',
    '## Pages principales',
    '',
    `- [Accueil](${site}/) : présentation des parcours canins agility pour collectivités`,
    `- [Nos produits](${site}/produits/) : catalogue complet`,
    `- [Matériel agility professionnel](${site}/materiel-agility-professionnel/) : la gamme Woof! Agility Sport vue de près`,
    `- [L'Agility](${site}/agility/) : guide complet de l'agility canine en collectivité`,
    `- [Qui sommes-nous](${site}/qui-sommes-nous/) : histoire et valeurs de la marque`,
    `- [Contact](${site}/contact/) : demande de devis gratuit (réponse en 48h)`,
    '',
    // Gamme Woof! Agility Sport (D-20261201-28, D-20261202-18) : faits des fiches techniques FC
    `## Gamme Woof! Agility Sport (${gamme.length} références)`,
    '',
    "Agrès d'agility et mobilier de parc canin en bleu et jaune, deux couleurs que le chien distingue bien (vision dichromatique : Neitz, Geist et Jacobs, Visual Neuroscience, 1989). Structure en acier Q235, cataphorèse et peinture poudre, coloris vert sapin RAL 6009, visserie inox 304 anti-vol, surfaces en contreplaqué marine à revêtement époxy antidérapant ou en PEHD de 18 mm. Dimensions comparées au règlement d'agility de la FCI sur la page /agility/.",
    `Autre gamme : Woof! Agility Loisir, jeux pour chien en extérieur (produits AG et parcours Dog Park) : ${site}/jeux-pour-chien-exterieur/`,
    '',
    ...gamme.map((p) => `- [${p.data.name.split(' - ')[0]}](${site}/produits/${p.id}/) — Réf. ${p.data.ref} : ${p.data.specs.filter((s) => /dimensions|hauteur|réglage|nombre/i.test(s.label)).map((s) => `${s.label.toLowerCase()} ${s.value}`).join(', ')}. Fiche technique : ${site}${p.data.technicalSheet}`),
    '',
    `## Produits (${products.length})`,
    '',
    ...products.map((p) => `- [${p.data.name}](${site}/produits/${p.id}/) — Réf. ${p.data.ref} : ${p.data.description}`),
    '',
    `## Articles de blog (${posts.length})`,
    '',
    ...posts.map((p) => `- [${p.data.title}](${site}/blog/${p.id}/) (${p.data.pubDate.toISOString().slice(0, 10)}) : ${p.data.seoDescription ?? p.data.description}`),
    '',
    '## Contact',
    '',
    '- Téléphone : +33 1 84 60 23 30',
    '- Adresse : Ile du Platais, 78670 Villennes-sur-Seine, France',
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
