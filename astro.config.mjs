// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import { readFileSync, readdirSync } from 'node:fs';
import dates from './src/lib/dates.json' with { type: 'json' };

// lastmod par page (D-20261201-50) : article = updatedDate ou pubDate ; autre page = src/lib/dates.json (npm run dates)
const dateArticle = (slug) => {
  const fm = readFileSync(`src/content/blog/${slug}.mdx`, 'utf8').split('---')[1];
  return (fm.match(/^updatedDate:\s*['"]?([\d-]{10})/m) ?? fm.match(/^pubDate:\s*['"]?([\d-]{10})/m))[1];
};
// Article pour particuliers (noindex: true) : hors du plan du site, D-20261216-8
const horsIndex = (slug) => /^noindex:\s*true\s*$/m.test(readFileSync(`src/content/blog/${slug}.mdx`, 'utf8').split('---')[1]);
const dernierArticle = () => readdirSync('src/content/blog').map((f) => dateArticle(f.replace(/\.mdx$/, ''))).sort().at(-1);
const lastmod = (chemin) => {
  if (chemin === '/blog/') return dernierArticle();
  const article = chemin.match(/^\/blog\/([^/]+)\/$/);
  return article ? dateArticle(article[1]) : dates[chemin]?.maj;
};

export default defineConfig({
  site: 'https://www.woof-parcs.fr',
  // 'ignore' (et non 'always') : requis pour les routes API Keystatic ;
  // la canonicalisation avec slash reste assurée par Vercel (308) et le sitemap
  trailingSlash: 'ignore',
  // 300 s : la génération d'un article par le cron blog prend 1 à 2 min
  adapter: vercel({ maxDuration: 300 }),
  integrations: [
    react(),
    keystatic(),
    mdx(),
    // pages légales exclues : bloquées par robots.txt, incohérent de les déclarer ; pages en noindex exclues
    sitemap({
      filter: (page) => {
        const chemin = new URL(page).pathname;
        const article = chemin.match(/^\/blog\/([^/]+)\/$/);
        return !['/cgv/', '/confidentialite/', '/mentions-legales/', '/devis/'].includes(chemin) && !(article && horsIndex(article[1]));
      },
      serialize: (item) => ({ ...item, lastmod: lastmod(new URL(item.url).pathname) }),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
