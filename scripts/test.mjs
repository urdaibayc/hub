import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const pub = (p) => resolve('public', p);

const indexHtml = await readFile(pub('index.html'), 'utf8');
const clientsHtml = await readFile(pub('clients.html'), 'utf8');
const notFoundHtml = await readFile(pub('404.html'), 'utf8');
const robots = await readFile(pub('robots.txt'), 'utf8');
const sitemap = await readFile(pub('sitemap.xml'), 'utf8');

assert.match(indexHtml, /<title>urdaibayc<\/title>/);
assert.match(indexHtml, /I help develop spaces where people and\s+systems meet\./);
assert.match(indexHtml, /Choose where you want to go:/);
assert.match(indexHtml, /https:\/\/me\.urdaibayc\.com\//);
assert.match(indexHtml, /href="\/clients"/);
assert.match(indexHtml, /<link rel="canonical" href="https:\/\/urdaibayc\.com\/" \/>/);

assert.match(clientsHtml, /<meta name="robots" content="noindex, nofollow" \/>/);
assert.match(clientsHtml, /Delivering change through human comprehension and engineered results\./);
assert.match(clientsHtml, /https:\/\/coyoacan\.urdaibayc\.com\//);
assert.match(clientsHtml, /https:\/\/migracion\.urdaibayc\.com\//);

assert.match(notFoundHtml, /<title>Page not found — urdaibayc<\/title>/);
assert.match(robots, /https:\/\/urdaibayc\.com\/sitemap\.xml/);
assert.match(sitemap, /<loc>https:\/\/urdaibayc\.com\/<\/loc>/);

for (const html of [indexHtml, clientsHtml, notFoundHtml]) {
  for (const match of html.matchAll(/(?:src|href)="(\/[^"#?]+)"/g)) {
    const asset = match[1].slice(1);
    if (asset === 'clients') {
      await access(pub('clients.html'));
    } else {
      await access(pub(asset));
    }
  }
}

const wrangler = await readFile(resolve('wrangler.jsonc'), 'utf8');
assert.match(wrangler, /"MATRIX_HOMESERVER":\s*"matrix\.urdaibayc\.com"/);

console.log('All hub site checks passed.');
