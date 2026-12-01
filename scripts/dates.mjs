// Dates vraies (D-20261201-50) : après `npm run build`, compare l'empreinte du contenu de chaque page
// à celle de src/lib/dates.json. Contenu changé : la page prend la date du jour (lastmod du plan du site) ;
// pour un article, updatedDate est écrit dans son fichier (« Mis à jour le » et dateModified).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';

export const FICHIER = 'src/lib/dates.json';
const DIST = 'dist/client';

// Texte et liens du contenu, sans les dates affichées ni les blocs « derniers articles » (data-hors-empreinte)
export function empreinte(html, article) {
  let c = html.slice(html.indexOf('<main'), html.lastIndexOf('</main>'));
  // Article : du titre au bloc auteur (fil d'Ariane, auteur et appel final identiques partout)
  if (article) c = c.slice(c.indexOf('<h1'), c.indexOf('<aside'));
  c = c
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<time\b[\s\S]*?<\/time>/g, ' ')
    .replace(/<(section|p)\b[^>]*data-hors-empreinte[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]*\shref="([^"]*)"[^>]*>|<[^>]+>/g, (_, h) => ` ${h ?? ''} `)
    .replace(/\s+/g, ' ').trim();
  return createHash('sha1').update(c).digest('hex').slice(0, 12);
}

export const chemins = (sitemap) => [...sitemap.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
export const estArticle = (p) => /^\/blog\/[^/]+\/$/.test(p);
export const page = (p) => readFileSync(`${DIST}${p}index.html`, 'utf8');

function main() {
  const anciennes = existsSync(FICHIER) ? JSON.parse(readFileSync(FICHIER, 'utf8')) : {};
  const jour = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' });
  const dates = {};
  for (const p of chemins(readFileSync(`${DIST}/sitemap-0.xml`, 'utf8'))) {
    if (p === '/blog/') continue; // lastmod = dernier article (astro.config.mjs)
    const e = empreinte(page(p), estArticle(p));
    const avant = anciennes[p];
    if (estArticle(p)) {
      dates[p] = { empreinte: e };
      if (avant && avant.empreinte !== e) {
        const f = `src/content/blog/${p.split('/')[2]}.mdx`;
        const t = readFileSync(f, 'utf8');
        writeFileSync(f, /^updatedDate:.*$/m.test(t)
          ? t.replace(/^updatedDate:.*$/m, `updatedDate: ${jour}`)
          : t.replace(/^(pubDate:.*)$/m, `$1\nupdatedDate: ${jour}`));
        console.log(`modifié : ${p} (updatedDate ${jour})`);
      }
    } else {
      dates[p] = avant?.empreinte === e ? avant : { maj: jour, empreinte: e };
      if (avant?.empreinte !== e) console.log(`${avant ? 'modifié' : 'nouveau'} : ${p} (${jour})`);
    }
  }
  writeFileSync(FICHIER, JSON.stringify(dates, null, 2) + '\n');
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
