import { readdir, readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import path from 'node:path';
const host = 'https://www.primelinkaustralia.com.au';
async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory() ? walk(path.join(directory, entry.name)) : path.join(directory, entry.name)))).flat();
}
const files = await walk('dist');
const htmlFiles = files.filter(file => file.endsWith('.html') && !file.endsWith('404.html') && !file.includes(path.sep + '404' + path.sep));
// Every file that a page can point to, as an address on the website.
const served = new Set(files.map(file => '/' + path.relative('dist', file).split(path.sep).join('/').replace(/(^|\/)index\.html$/, '$1')));
const linksTo = new Map();
const pageImages = new Map();
const titles = new Set();
const canonicals = new Set();
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), 'Missing or duplicate title: ' + file);
  titles.add(title);
  assert.ok(canonical?.startsWith(host + '/') && canonical.endsWith('/') && !canonicals.has(canonical), 'Invalid or duplicate canonical: ' + file);
  canonicals.add(canonical);
  assert.match(html, /<meta[^>]*name="description"[^>]*content="[^"]+"/);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, 'Expected one H1: ' + file);
  assert.ok(!html.includes('content="noindex'), 'Unexpected noindex: ' + file);
  const scripts = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  assert.ok(scripts.length > 0, 'Missing structured data: ' + file);
  for (const script of scripts) JSON.parse(script[1]);

  // Links, images and share images must exist.
  const page = new URL(canonical).pathname;
  const share = html.match(/<meta[^>]*property="og:image"[^>]*content="([^"]+)"/)?.[1];
  assert.ok(share && served.has(new URL(share).pathname), 'Share image is missing: ' + share + ' on ' + page);
  const images = [...html.matchAll(/\s(?:src|srcset|imagesrcset)="([^"]+)"/g)].flatMap(m => m[1].split(',').map(part => part.trim().split(/\s+/)[0])).filter(url => url.startsWith('/'));
  for (const url of images) assert.ok(served.has(url.split('?')[0]), 'File is missing: ' + url + ' on ' + page);
  const visibleImages = new Set(
    [...html.matchAll(/<(?:img|source)\s[^>]*>/g)].flatMap(([tag]) =>
      [...tag.matchAll(/\s(?:src|srcset)="([^"]+)"/g)].flatMap(([, value]) => value.split(',').map(part => part.trim().split(/\s+/)[0]))
    )
  );
  for (const [, data] of html.matchAll(/\sdata-stage="([^"]+)"/g)) {
    const { dir, groups } = JSON.parse(data.replaceAll('&quot;', '"'));
    for (const way of ['open', 'close']) for (const width of [1120, 1600]) for (const codec of ['av1', 'hevc', 'h264']) {
      const film = `${dir}/film/${way}-${width}-${codec}.mp4`;
      assert.ok(served.has(film), 'Film is missing: ' + film);
    }
    for (const { slug } of groups) {
      const crop = `${dir}/close/${slug}`;
      for (const suffix of ['.webp', '-1200.webp']) assert.ok(served.has(crop + suffix), 'Missing close-up: ' + crop + suffix);
      visibleImages.add(crop + '.webp');
    }
  }
  pageImages.set(canonical, visibleImages);
  for (const [, href] of html.matchAll(/<a\s[^>]*?href="(\/[^"/][^"]*|\/)"/g)) {
    const target = href.split(/[?#]/)[0];
    assert.ok(served.has(target), 'Broken link: ' + href + ' on ' + page);
    if (target !== page && target.endsWith('/')) linksTo.set(target, (linksTo.get(target) ?? new Set()).add(page));
  }
}
for (const canonical of canonicals) {
  const page = new URL(canonical).pathname;
  assert.ok((linksTo.get(page)?.size ?? 0) >= 2, 'Fewer than two pages link to ' + page);
}
// Only sitemaps linked from the page index count towards page coverage.
const index = await readFile('dist/sitemap-index.xml', 'utf8');
const listed = new Set();
for (const [, url] of index.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  assert.ok(url.startsWith(host + '/sitemap-') && served.has(new URL(url).pathname), 'Invalid page sitemap: ' + url);
  const sitemap = await readFile(path.join('dist', new URL(url).pathname), 'utf8');
  for (const [, page] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    assert.ok(canonicals.has(page), 'Unknown page in sitemap: ' + page);
    listed.add(page);
  }
}
for (const page of canonicals) assert.ok(listed.has(page), 'Page absent from page sitemap: ' + page);

const imageSitemap = await readFile('dist/image-sitemap.xml', 'utf8');
const entries = [...imageSitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)];
assert.ok(entries.length, 'Empty image sitemap');
for (const [, entry] of entries) {
  const page = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
  const images = [...entry.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)];
  assert.ok(pageImages.has(page) && images.length, 'Invalid image sitemap entry: ' + page);
  for (const [, url] of images) {
    const image = new URL(url);
    assert.ok(image.origin === host && pageImages.get(page).has(image.pathname), 'Image not on page: ' + url + ' on ' + page);
  }
}
const robots = await readFile('dist/robots.txt', 'utf8');
assert.ok(robots.includes('Allow: /') && robots.includes(host + '/sitemap-index.xml'));
assert.ok(robots.includes(host + '/image-sitemap.xml'), 'Missing image sitemap in robots.txt');
console.log('SEO checks passed for ' + htmlFiles.length + ' pages: unique titles/canonicals, descriptions, H1, structured data, links, images and sitemap coverage.');
