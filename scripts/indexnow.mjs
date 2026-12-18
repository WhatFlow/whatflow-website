/**
 * Tell Bing (and other IndexNow engines) that pages changed, so ChatGPT search
 * and Copilot pick them up sooner. Run after a deploy or CMS publish.
 *
 *   node scripts/indexnow.mjs                 # every URL in the live sitemap
 *   node scripts/indexnow.mjs <url> [<url>]   # only these URLs
 */
const host = 'whatflow.io';
const key = 'c28fa0ad999d6683ea8eb0850edf631e'; // served from public/c28fa0ad999d6683ea8eb0850edf631e.txt
let urls = process.argv.slice(2);
if (!urls.length) {
  const xml = await (await fetch(`https://${host}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
if (!urls.length) throw new Error('No URLs to submit');
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: {'Content-Type': 'application/json; charset=utf-8'},
  body: JSON.stringify({host, key, keyLocation: `https://${host}/${key}.txt`, urlList: urls.slice(0, 10000)}),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${Math.min(urls.length, 10000)} URL(s)`);
if (!res.ok && res.status !== 202) process.exit(1);
