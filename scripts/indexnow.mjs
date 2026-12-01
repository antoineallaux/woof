// IndexNow (Bing, Yandex, Seznam…) au déploiement de production (D-20261201-50) : compare le plan du site
// construit à celui en ligne (encore l'ancien pendant le build) et annonce les pages nouvelles, modifiées ou retirées.
// La clé est publique par protocole : servie à /<clé>.txt (public/).
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const CLE = '566c22e0cfca83c34d841715e0116afe';
const HOTE = 'www.woof-parcs.fr';

const lastmods = (xml) => new Map([...xml.matchAll(/<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => [m[1], m[2] ?? '']));

export function aAnnoncer(ancien, nouveau) {
  const a = lastmods(ancien), n = lastmods(nouveau);
  return [...[...n].filter(([u, d]) => a.get(u) !== d).map(([u]) => u), ...[...a.keys()].filter((u) => !n.has(u))];
}

async function main() {
  if (process.env.VERCEL_ENV !== 'production') return console.log('IndexNow : pas un déploiement de production, rien envoyé');
  // Variables de test seulement (tests/indexnow.test.ts) : un faux site et un faux IndexNow
  const site = process.env.INDEXNOW_SITE ?? `https://${HOTE}`;
  const point = process.env.INDEXNOW_ENDPOINT ?? 'https://api.indexnow.org/indexnow';
  try {
    const nouveau = readFileSync('dist/client/sitemap-0.xml', 'utf8');
    const r = await fetch(`${site}/sitemap-0.xml`, { signal: AbortSignal.timeout(10_000) });
    const urls = aAnnoncer(r.ok ? await r.text() : '', nouveau);
    if (!urls.length) return console.log('IndexNow : aucune page nouvelle ou modifiée');
    const rep = await fetch(point, {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOTE, key: CLE, keyLocation: `https://${HOTE}/${CLE}.txt`, urlList: urls.slice(0, 10_000) }),
      signal: AbortSignal.timeout(10_000),
    });
    console.log(`IndexNow : ${urls.length} adresse(s) envoyée(s), réponse ${rep.status}`);
    for (const u of urls) console.log(`  ${u}`);
  } catch (e) {
    // Un échec d'IndexNow ne bloque jamais la mise en ligne
    console.log(`IndexNow : échec, rien envoyé (${e.message})`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await main();
