import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Title/description dédiés aux SERP (≤60 / ≤160 car.), repli sur title/description
    seoTitle: z.string().max(65).optional(),
    seoDescription: z.string().max(165).optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    image: z.string(),
    imageAlt: z.string(),
    category: z.string().default('Agility canine'),
    // Article pour particuliers : en ligne mais hors index et hors plan du site (D-20261216-8, docs/seo/carte-mots-cles.md)
    noindex: z.boolean().default(false),
  }),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/products' }),
  schema: z.object({
    name: z.string(),
    // le slug canonique est le nom de fichier (entry id) ; ce champ hérité est ignoré
    slug: z.string().optional(),
    category: z.string(),
    description: z.string(),
    longDescription: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    features: z.array(z.string()),
    ref: z.string(),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
    technicalSheet: z.string().nullable().optional(),
    // Caractéristiques de la fiche technique PDF (fiches-woof/data/fiches), jamais un prix
    specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    // Gamme : « Agility Sport » (références FC) ou « Agility Loisir » (produits AG), D-20261202-18
    gamme: z.enum(['Agility Sport', 'Agility Loisir']).optional(),
    // Title dédié aux SERP (≤ 60 car.), repli sur « nom | Woof! »
    seoTitle: z.string().max(60).optional(),
    imageFace: z.string().optional(),
    utilisation: z.array(z.string()).default([]),
    astuce: z.string().optional(),
    arguments: z.array(z.string()).default([]),
    // Prix indicatif HT en euros : null tant que les prix ne sont pas validés ; rempli, il s'affiche et passe dans offers.price
    prixHT: z.number().nullable().optional(),
  }),
});

export const collections = { blog, products };
