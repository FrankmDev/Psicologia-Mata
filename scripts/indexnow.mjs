// Avisa a Bing y a los buscadores compatibles con IndexNow de las URLs del sitemap.
// Uso: tras desplegar en producción, ejecutar  npm run indexnow
// (el archivo de clave /81a3be056c59fedc4e25f2a0d8fcab1d.txt debe estar ya publicado).
import { readFileSync } from 'node:fs';

const HOST = 'matacalapsicologia.es';
const KEY = '81a3be056c59fedc4e25f2a0d8fcab1d';
const sitemap = readFileSync(new URL('../dist/sitemap-0.xml', import.meta.url), 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});

console.log(`IndexNow: ${urlList.length} URL enviadas, respuesta ${response.status} ${response.statusText}`);
if (!response.ok && response.status !== 202) process.exit(1);
