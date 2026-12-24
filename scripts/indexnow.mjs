// Tells Bing and the other IndexNow search engines about the pages after a deployment.
// Google does not use IndexNow: use Search Console for Google.
import { readFile, readdir } from 'node:fs/promises';
const host = 'www.primelinkaustralia.com.au';
const key = (await readdir('public')).find((f) => /^[0-9a-f]{32}\.txt$/.test(f)).slice(0, -4);
const xml = await readFile('dist/sitemap-0.xml', 'utf8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const live = await fetch(`https://${host}/${key}.txt`);
if (!live.ok || (await live.text()).trim() !== key) {
  console.log('The key file is not live yet. Skipped.');
  process.exit(0);
}
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(`IndexNow: ${response.status} for ${urlList.length} pages.`);
