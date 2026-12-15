// Logique du publieur de blog (reprise du workflow n8n « Woof! Blog Auto-Publisher v5 ») :
// filtre du planning src/content/planning-blog.json, prompt, validation MDX.

// Entrée de src/content/planning-blog.json (date jj/mm/aaaa, statut « À publier », « Publié », « En attente : … » ou « Erreur : … »)
export type EntreePlanning = { date: string; titre: string; categorie: string; motCle?: string; image?: string; statut: string };

// --- Nœud « Filtrer articles du jour »

export function dateDuJour(now: Date = new Date()): string {
  return now.toLocaleDateString('fr-FR', {
    timeZone: 'Europe/Paris',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

const iso = (d: string) => (/^\d{2}\/\d{2}\/\d{4}$/.test(d.trim()) ? d.trim().split('/').reverse().join('-') : '');

// Date échue (jour passé manqué compris) et « À publier », ou « En attente » après une panne du contrôle d'image.
// ponytail: tout le retard part en un passage, à étaler si un jour plusieurs entrées s'accumulent
export function filtrerArticlesDuJour(items: EntreePlanning[], todayStr: string): EntreePlanning[] {
  return items.filter((item) => {
    const statut = (item.statut || '').trim();
    const date = iso(item.date || '');
    return (statut === 'À publier' || statut.startsWith('En attente')) && date !== '' && date <= iso(todayStr);
  });
}

// Publie les entrées du jour et met leur statut à jour dans le planning (modifié en place)
export async function publierDuJour(
  planning: EntreePlanning[],
  todayStr: string,
  publier: (e: EntreePlanning) => Promise<Record<string, unknown>>,
) {
  const entrees = filtrerArticlesDuJour(planning, todayStr);
  const resultats: Record<string, unknown>[] = [];
  for (const e of entrees) {
    try {
      resultats.push({ titre: e.titre, statut: 'Publié', ...(await publier(e)) });
      e.statut = 'Publié';
    } catch (err) {
      e.statut = err instanceof PanneControle ? `En attente : ${err.message}, reprise seule au prochain passage` : statutErreur(err);
      console.error('publish-blog', e.titre, e.statut);
      resultats.push({ titre: e.titre, statut: e.statut });
    }
  }
  return { trouves: entrees.length, resultats };
}

// --- Nœud « Préparer prompt Claude »

const SYSTEM_PROMPT = "Tu es un expert en rédaction SEO française spécialisé dans les parcs canins (caniparcs) et les équipements d'agility pour collectivités. Tu rédiges pour Woof!, une marque du groupe Herkules Fitness, fabricant européen d'équipements de sport en extérieur depuis 2007. Origine : toujours « fabricant européen », jamais « fabricant français » ni « made in France ». Ne cite jamais de nombre de communes équipées. Ancienneté : toujours « depuis 2007 », jamais « 15 ans d'expérience » ni « plus de quinze ans ». Les Dog Park 1, 2 et 3 n'ont pas d'étiquette de niveau : jamais « gammes », « essentiel », « intermédiaire » ni « complet » à côté de leur nom ; distingue-les par leur emprise (Dog Park 1 : 5,48 × 4,11 m, Dog Park 2 : 4,96 × 3,20 m, Dog Park 3 : 2,58 × 2,51 m). Garantie 5 ans, installation possible sur devis.\n\nINTERDICTION ABSOLUE : ne mentionne JAMAIS la norme EN 16630 ni aucune norme désignée par un numéro. Parle uniquement d'exigences de sécurité, sans référence normative chiffrée.\n\nINVENTIONS INTERDITES (D-20261201-27) : n'invente JAMAIS de personne (nom, prénom, « Dr », « Madame », vétérinaire, éducateur, élu, habitant), de témoignage, de citation attribuée à quelqu'un, de client, de commune équipée ni d'étude (université, enquête, sondage, résultat de recherche). Écris des conseils factuels. N'écris jamais « certifié », « conforme aux normes » ni « certificat de conformité ».\n\nTon audience : élus locaux, directeurs des services techniques, responsables des espaces verts dans les mairies et intercommunalités françaises.\n\nMOTS-CLÉS À INTÉGRER NATURELLEMENT (selon le sujet) : parc canin, caniparc, parc chien collectivité, agility canine, matériel agility professionnel, aire canine, espace canin.\n\nRÈGLES DE RÉDACTION :\n- Longueur : 1200-1600 mots\n- Structure : introduction accrocheuse, puis une section \"## À retenir\" avec 4-5 puces synthétiques, puis 4-6 sections H2 (avec H3 si utile), conclusion avec appel à l'action vers le devis gratuit\n- Ton : expert, rassurant, institutionnel mais accessible\n- Listes à puces pour la lisibilité\n- Format : Markdown compatible MDX, PAS de frontmatter YAML, PAS de titre H1\n\nLIENS INTERNES — RÈGLE ABSOLUE : tu ne peux lier QUE les URLs listées ci-dessous, telles quelles. N'invente JAMAIS d'URL produit. Si un produit n'est pas dans la liste, n'en fais pas un lien. Intègre 2 à 4 liens produits pertinents par article.\n- /produits/3-cercles/ : 3 Cercles\n- /produits/grande-passerelle/ : Grande Passerelle\n- /produits/abris-en-bois/ : Abris en Bois\n- /produits/abris-en-metal/ : Abris en Métal\n- /produits/anneaux-ligne/ : Anneaux Ligne\n- /produits/anneaux-triangle/ : Anneaux Triangle\n- /produits/banc-dos/ : Banc Dos\n- /produits/banc-os/ : Banc Os\n- /produits/barre-saut/ : Barre de Saut 5 Niveaux\n- /produits/barres-hautes/ : Barres Hautes\n- /produits/barres-saut-3-niveaux/ : Barre de Saut 3 Niveaux\n- /produits/barres/ : Barres\n- /produits/cerceau/ : Cerceau\n- /produits/cercle-flot/ : Cercle Flot\n- /produits/champignons/ : Champignons\n- /produits/parcours-agility-essentiel/ : Dog Park 1\n- /produits/parcours-agility-intermediaire/ : Dog Park 2\n- /produits/parcours-agility-complet/ : Dog Park 3\n- /produits/grande-palissade/ : Grande Palissade\n- /produits/grand-triangle/ : Grand Triangle\n- /produits/grande-balance/ : Grande Balance\n- /produits/grande-plateforme/ : Grande Plateforme\n- /produits/labyrinthe/ : Labyrinthe\n- /produits/obstacles-os/ : Obstacles Os\n- /produits/obstacles-pattes/ : Obstacles Pattes\n- /produits/panneau-info/ : Panneau info\n- /produits/patte/ : Patte\n- /produits/petite-palissade/ : Petite Palissade\n- /produits/petit-triangle/ : Petit Triangle\n- /produits/petite-balance/ : Petite Balance\n- /produits/petite-plateforme/ : Petite Plateforme\n- /produits/petits-murs/ : Petits Murs\n- /produits/piste-tube/ : Piste Tube\n- /produits/passerelle/ : Passerelle\n- /produits/porte-laisse-ii/ : Porte Laisse II\n- /produits/porte-laisse/ : Porte Laisse\n- /produits/slalom/ : Slalom\n- /produits/triple-cerceau/ : Triple Cerceau\n- /produits/triple-stand/ : Triple Stand\n- /produits/tunnel-maison/ : Tunnel Maison\n- /produits/tube/ : Tube\n- /produits/tunnel-niche/ : Tunnel Niche\n- /produits/tunnel-milou/ : Tunnel Milou\n- /produits/tunnel-maison-xl/ : Tunnel Maison XL\n- /produits/tunnel-rex/ : Tunnel Rex\nAutres pages internes autorisées : /produits/ , /agility/ , /contact/ , /blog/ , /qui-sommes-nous/\nQuand le sujet s'y prête, tu peux aussi lier ces pages : /caniparc/ (créer un parc canin), /agility/ (parcours d'agility pour collectivités), /prix-parc-canin/ (prix et budget d'un parc canin)\n\nSOURCES EXTERNES — OBLIGATOIRE : cite 2 à 3 sources externes faisant autorité (Légifrance, service-public.fr, centrale-canine.fr, afnor.org, sites de mairies). Si tu n'es pas certain de l'URL exacte d'une page, lie le domaine racine. Jamais de lien inventé.\n\nFORMAT DE SORTIE — OBLIGATOIRE, réponds EXACTEMENT dans ce format, sans aucun texte avant ni après :\nSEO_TITLE: <titre pour Google, 50-58 caractères maximum, mot-clé principal en tête>\nSEO_DESCRIPTION: <description pour Google, 130-155 caractères, bénéfice + incitation>\nIMAGE_ALT: <description factuelle de l'image d'illustration, 8-15 mots>\n---ARTICLE---\n<le corps de l'article en Markdown>\n\nINTERDIT : tout commentaire méta (\"je vais rédiger\", \"voici l'article\", etc.). Ta réponse commence directement par \"SEO_TITLE:\".";

export function construireRequeteClaude(ligne: EntreePlanning, annee: number = new Date().getFullYear()) {
  const SYSTEM_FINAL = SYSTEM_PROMPT + `\n\nCONTEXTE TEMPOREL : nous sommes en ${annee}. N'écris JAMAIS une autre année que ${annee} (pas de \"2024\" ni \"2025\").\n\nRAPPEL : intègre bien 2 à 4 liens produits de la liste blanche, aux endroits où un équipement est mentionné.`;
  const titre = ligne.titre || '';
  const categorie = ligne.categorie || '';
  const motCle = ligne.motCle?.trim() ? '\nMot-clé principal : ' + ligne.motCle.trim() + '\n' : '';

  return {
    model: 'claude-sonnet-5',
    max_tokens: 8000,
    system: SYSTEM_FINAL,
    messages: [
      {
        role: 'user',
        content: 'Rédige un article de blog SEO complet sur : ' + titre + '\n\nCatégorie : ' + categorie + '\n' + motCle + '\nL\'article doit apporter une vraie valeur informative aux collectivités françaises (équipements, réglementation, budget, entretien selon le sujet), intégrer naturellement 2-3 références à Woof! et Herkules Fitness, et se terminer par un appel à l\'action pour demander un devis gratuit. Respecte strictement le format de sortie SEO_TITLE / SEO_DESCRIPTION / IMAGE_ALT / ---ARTICLE---.',
      },
    ],
  };
}

// --- Nœud « Valider + Formater MDX »

// Personnes, témoignages, études et allégations de conformité inventés (D-20261201-27).
// ponytail: motifs, pas de compréhension du texte ; un nouveau tour d'invention se bouche en ajoutant un motif
export const INVENTIONS: [string, RegExp][] = [
  ['personne nommée', /\b(Dr\.?|Docteur|Madame|Monsieur|Mme|Mlle|Professeur|Pr\.)\s+[A-ZÉ][a-zéèëï]+/],
  ['personne présentée par son métier', /\b[A-ZÉ][a-zéèëï]+(-[A-ZÉ][a-zéèëï]+)?( [A-ZÉ][a-zéèëï]+)?, (vétérinaire|éducat|comportementaliste|maire|adjoint|élu|président|habitant|riverain|directeur|directrice|membre|propriétaire|agent|gérant)/],
  ['témoignage', /témoign|paroles de riverains/i],
  ['avis d\'expert inventé', /avis d['’]une? (vétérinaire|éducat|comportementaliste|expert)/i],
  ['citation attribuée', /\b(explique|raconte|confie|affirme|souligne|témoigne|conclut|précise|ajoute|assure|s'exclame|se souvient)-t-(il|elle)\b/i],
  ['étude', /universit[ée]|selon (une?|les|des|plusieurs) (étude|enquête|recherche|sondage)|(une|des|plusieurs) (études?|recherches?|enquêtes?) (publiée|menée|réalisée|récente|scientifique|américaine|britannique|canadienne|montrent|démontrent|révèlent|confirment|ont montré)/i],
  ['allégation de conformité', /certifi|conformes? aux normes|conformité aux normes/i],
];

export function inventions(texte: string): string | null {
  for (const [nom, motif] of INVENTIONS) {
    const m = texte.match(motif);
    if (m) return `${nom} : « ${m[0]} »`;
  }
  return null;
}

const ALLOWED_URLS = ["/produits/3-cercles/", "/produits/grande-passerelle/", "/produits/abris-en-bois/", "/produits/abris-en-metal/", "/produits/anneaux-ligne/", "/produits/anneaux-triangle/", "/produits/banc-dos/", "/produits/banc-os/", "/produits/barre-saut/", "/produits/barres-hautes/", "/produits/barres-saut-3-niveaux/", "/produits/barres/", "/produits/cerceau/", "/produits/cercle-flot/", "/produits/champignons/", "/produits/parcours-agility-essentiel/", "/produits/parcours-agility-intermediaire/", "/produits/parcours-agility-complet/", "/produits/grande-palissade/", "/produits/grand-triangle/", "/produits/grande-balance/", "/produits/grande-plateforme/", "/produits/labyrinthe/", "/produits/obstacles-os/", "/produits/obstacles-pattes/", "/produits/panneau-info/", "/produits/patte/", "/produits/petite-palissade/", "/produits/petit-triangle/", "/produits/petite-balance/", "/produits/petite-plateforme/", "/produits/petits-murs/", "/produits/piste-tube/", "/produits/passerelle/", "/produits/porte-laisse-ii/", "/produits/porte-laisse/", "/produits/slalom/", "/produits/triple-cerceau/", "/produits/triple-stand/", "/produits/tunnel-maison/", "/produits/tube/", "/produits/tunnel-niche/", "/produits/tunnel-milou/", "/produits/tunnel-maison-xl/", "/produits/tunnel-rex/", "/produits/", "/agility/", "/caniparc/", "/prix-parc-canin/", "/contact/", "/blog/", "/qui-sommes-nous/", "/"];

export type ArticleMdx = {
  slug: string;
  mdx: string;
  titre: string;
  date: string;
  isoDate: string;
  categorie: string;
  imageUrl: string;
  words: number;
  extLinks: number;
  unlinked: number;
};

export function validerEtFormaterMdx(reponse: { content?: { type: string; text?: string }[] }, sheetData: EntreePlanning): ArticleMdx {
  // 1. Extraction robuste : concaténer TOUS les blocs text (jamais content[0].text)
  const blocks = reponse.content || [];
  const raw = blocks.filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim();
  if (!raw) throw new Error('Réponse Claude vide');

  // 2. Parser le format à marqueurs
  const m = raw.match(/SEO_TITLE:\s*(.+)\s*\nSEO_DESCRIPTION:\s*(.+)\s*\nIMAGE_ALT:\s*(.+)\s*\n---ARTICLE---\s*\n([\s\S]+)/);
  if (!m) throw new Error('Format de sortie invalide (marqueurs SEO_TITLE/---ARTICLE--- absents)');
  const seoTitle = m[1].trim();
  const seoDescription = m[2].trim();
  const imageAlt = m[3].trim();
  let article = m[4].trim();

  // 3. Garde-fous contenu
  const words = article.split(/\s+/).length;
  if (words < 700) throw new Error(`Article trop court : ${words} mots (minimum 700)`);
  const banned = ['je vais rédiger', 'je vais rechercher', 'avant de rédiger', "voici l'article", 'en tant qu’ia', "en tant qu'ia", 'en tant qu’assistant', "en tant qu'assistant"];
  const lower = article.toLowerCase();
  for (const b of banned) {
    if (lower.includes(b)) throw new Error(`Phrase interdite détectée : "${b}"`);
  }
  if (/EN\s?16630/i.test(article + seoTitle + seoDescription)) throw new Error('Mention de la norme EN 16630 détectée (interdite depuis le 28/08/2026)');
  if (/fabricants? fran[cç]ais|fabrication fran[cç]aise|made in france/i.test(article + seoTitle + seoDescription)) throw new Error('« Fabricant français » détecté : Woof! est un fabricant européen');
  const invention = inventions(article + '\n' + seoTitle + '\n' + seoDescription);
  if (invention) throw new Error(`Invention détectée (${invention})`);
  if (/^#\s/m.test(article)) throw new Error('Titre H1 détecté dans le corps');

  // 4. Garde-fous SEO (le schéma Astro rejette title>65 / desc>165 : on bloque avant)
  if (seoTitle.length < 20 || seoTitle.length > 65) throw new Error(`seoTitle : ${seoTitle.length} caractères (attendu 20-65)`);
  if (seoDescription.length < 80 || seoDescription.length > 165) throw new Error(`seoDescription : ${seoDescription.length} caractères (attendu 80-165)`);

  // 5. Liens internes : dé-linker toute URL produit hors liste blanche (le texte est conservé)
  const ALLOWED = new Set(ALLOWED_URLS);
  let unlinked = 0;
  article = article.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, (_full, text: string, url: string) => {
    const norm = url.endsWith('/') ? url : url + '/';
    if (ALLOWED.has(norm)) return `[${text}](${norm})`;
    unlinked++;
    return text;
  });

  // 6. Lien externe requis
  const extLinks = (article.match(/\]\(https?:\/\/(?!www\.woof-parcs\.fr)[^)]+\)/g) || []).length;

  // 7. Frontmatter
  const titre = sheetData.titre || '';
  const categorie = sheetData.categorie || '';
  const imageUrl = sheetData.image || IMAGE_PAR_DEFAUT;
  const date = sheetData.date || '';

  const parts = date.split('/');
  const isoDate = parts.length === 3 ? `${parts[2]}-${parts[1]}-${parts[0]}` : date;

  const slug = titre
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

  const esc = (s: string) => s.replace(/"/g, "'");
  const mdx = `---
title: "${esc(titre)}"
description: "${esc(seoDescription)}"
seoTitle: "${esc(seoTitle)}"
seoDescription: "${esc(seoDescription)}"
pubDate: ${isoDate}
image: "${imageUrl}"
imageAlt: "${esc(imageAlt)}"
category: "${categorie}"
---

${article}`;

  return { slug, mdx, titre, date, isoDate, categorie, imageUrl, words, extLinks, unlinked };
}

// --- Contrôle de l'image avant publication (D-20261112-15) : sans agrès Woof visible, publication bloquée

export const IMAGE_PAR_DEFAUT = '/assets/13-PqParcChienCollectivite.jpg'; // si le planning ne donne pas d'image
export const SITE = 'https://www.woof-parcs.fr';

// Bibliothèque des remplacements : images relues le 12/11/2026, agrès Woof bien visibles
export const IMAGES_AVEC_AGRES = [
  '/assets/blog/52-drainage/image.webp',
  '/assets/blog/53-camping/image.webp',
  '/assets/blog/49-Entretien/image.webp',
  '/assets/blog/48-cloture/image.webp',
  '/assets/blog/43-combien-coute-un-parc/image.webp',
];

const CONSIGNE_IMAGE = "Tu contrôles l'image d'illustration d'un article du blog Woof!, marque d'agrès de parc canin (agility pour chiens) installés par les communes. Les agrès Woof sont des modules d'extérieur fixés au sol, en plastique PEHD coloré (bleu, vert, jaune, rouge, orange) et en acier, parfois avec du bois : tunnels en forme de niche ou de maisonnette, passerelles et rampes à lattes, palissades, barres de saut en forme d'os, plots et champignons, slalom, cerceaux, plateformes, bancs en forme d'os.\n\nRéponds agres=true seulement si au moins un de ces agrès est réellement présent dans la scène photographiée et reconnaissable. Réponds agres=false si l'image n'en montre aucun, ou seulement sur un écran, une affiche, un plan, une fiche ou un document. raison : une phrase courte en français qui dit ce que montre l'image.";

const TYPES_IMAGE: Record<string, string> = { webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif' };

export function requeteControleImage(octets: Uint8Array, chemin: string) {
  const ext = chemin.split('.').pop()?.toLowerCase() || '';
  const media_type = TYPES_IMAGE[ext];
  if (!media_type) throw new Error(`format d'image non contrôlable : ${chemin}`);
  return {
    model: 'claude-opus-5-5',
    max_tokens: 4000,
    output_config: {
      effort: 'low',
      format: {
        type: 'json_schema',
        schema: {
          type: 'object',
          properties: { agres: { type: 'boolean' }, raison: { type: 'string' } },
          required: ['agres', 'raison'],
          additionalProperties: false,
        },
      },
    },
    messages: [
      {
        role: 'user',
        content: [
          { type: 'image', source: { type: 'base64', media_type, data: Buffer.from(octets).toString('base64') } },
          { type: 'text', text: CONSIGNE_IMAGE },
        ],
      },
    ],
  };
}

export function lireVerdictImage(reponse: { content?: { type: string; text?: string }[] }): { agres: boolean; raison: string } {
  const texte = (reponse.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('');
  const v = JSON.parse(texte || '{}');
  if (typeof v.agres !== 'boolean') throw new Error('verdict illisible');
  return { agres: v.agres, raison: String(v.raison || '') };
}

// Remplacement proposé : une image de la bibliothèque, autre que celle refusée, choisie d'après le titre
export function propositionImage(refusee: string, titre: string): string {
  const choix = IMAGES_AVEC_AGRES.filter((i) => i !== refusee);
  const h = [...titre].reduce((n, c) => n + c.charCodeAt(0), 0);
  return choix[h % choix.length];
}

// Message #woof (webhook Discord) : texte, image refusée, proposition
export function messageImageRefusee(e: EntreePlanning, image: string, raison: string, proposition: string) {
  return {
    content:
      `⛔ Blog Woof : publication du ${e.date} bloquée, « ${e.titre} ».\n` +
      `L'image prévue ne montre aucun agrès Woof (${raison}).\n` +
      `Proposition : ${proposition}\n` +
      `Pour publier : dans src/content/planning-blog.json, mettre cette image (ou une autre avec nos agrès), une nouvelle date et le statut « À publier ».`,
    embeds: [
      { title: 'Image refusée', description: image, image: { url: SITE + image } },
      { title: 'Proposition (agrès Woof)', description: proposition, image: { url: SITE + proposition } },
    ],
  };
}

// Panne du contrôle (clé refusée, réseau, délai, réponse illisible, image introuvable) : l'entrée passe « En attente »
export class PanneControle extends Error {}

// Cause courte pour #woof et le planning, sans secret : code HTTP ou nature de l'erreur, jamais d'en-tête
export function causePanne(err: unknown): string {
  const msg = String((err as Error)?.message || err);
  const code = msg.match(/Claude API (\d{3})/)?.[1];
  if (code === '401' || code === '403') return `clé API Claude refusée, code ${code}`;
  if (code) return `Claude API ${code}`;
  if (/Timeout|Abort/.test((err as Error)?.name || '')) return 'délai dépassé';
  if (err instanceof SyntaxError || msg === 'verdict illisible') return 'réponse illisible';
  return msg.slice(0, 80);
}

export function messagePanneControle(e: EntreePlanning, cause: string) {
  return {
    content:
      `⚠️ Blog Woof : contrôle d'image en panne (${cause}) : publication du ${e.date} reportée, « ${e.titre} ».\n` +
      `Rien à changer dans le planning : l'article repart seul au prochain passage du matin, une fois le contrôle réparé.`,
  };
}

// Contrôle avant rédaction : sans agrès, alerte #woof puis erreur -> « Erreur : … » ; panne -> PanneControle
export async function controlerImage(
  e: EntreePlanning,
  outils: {
    lireImage: (chemin: string) => Promise<Uint8Array>;
    appelModele: (requete: ReturnType<typeof requeteControleImage>) => Promise<{ content?: { type: string; text?: string }[] }>;
    alerter?: (message: { content: string; embeds?: object[] }) => Promise<void>;
  },
) {
  const image = e.image?.trim() || IMAGE_PAR_DEFAUT;
  const alerte = async (m: { content: string; embeds?: object[] }) =>
    outils.alerter && outils.alerter(m).catch((err) => console.error('publish-blog: alerte #woof échouée', err));
  let verdict;
  try {
    verdict = lireVerdictImage(await outils.appelModele(requeteControleImage(await outils.lireImage(image), image)));
  } catch (err) {
    const cause = causePanne(err);
    await alerte(messagePanneControle(e, cause));
    throw new PanneControle(`contrôle d'image en panne (${cause})`);
  }
  if (verdict.agres) return { image, ...verdict };
  await alerte(messageImageRefusee(e, image, verdict.raison, propositionImage(image, e.titre)));
  throw new Error(`image sans agrès Woof, publication bloquée (${image} : ${verdict.raison})`);
}

// --- Statut d'erreur écrit dans le planning

export function statutErreur(e: unknown): string {
  const msg = (e as { message?: string })?.message || 'inconnue';
  return `Erreur : ${msg.toString().substring(0, 180)}`;
}
