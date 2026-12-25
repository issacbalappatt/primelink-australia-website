import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { lineupGroups } from '../data/lineup';
import { unitGroups } from '../data/unit';
import { categories } from '../data/products';
import { topics } from '../data/topics';
import { industries } from '../data/industries';
import { services } from '../data/services';
import { pageImages } from '../data/page-images';

const large = (key: string) => `/img/${key}-${key.startsWith('parts/') ? 1800 : 2000}.webp`;

// Stage loads close-ups on selection. They belong to the interactive diagram.
const closeUps = (dir: string, groups: { slug: string }[]) =>
  groups.map(({ slug }) => `/img/${dir}/close/${slug}.webp`);

/** Tells image search which rendered images belong to which page. */
const pages: [string, string[]][] = [
  ['/', ['/img/range/closed-2880.webp', '/img/range/open-2880.webp', '/img/scenes/nameplate-2000.webp', '/img/scenes/exbox-2000.webp', ...closeUps('range', lineupGroups)]],
  ['/products/hvac-refrigeration/', ['/img/unit/closed-2880.webp', '/img/unit/open-2880.webp', ...closeUps('unit', unitGroups)]],
  ['/products/', categories.map((c) => `/img/parts/${c.slug}-1800.webp`)],
  ...categories.map((c): [string, string[]] => [`/products/${c.slug}/`, [`/img/parts/${c.slug}-1800.webp`]]),
  ...topics.map((t): [string, string[]] => [t.parent === 'equipment' ? `/equipment/${t.slug}/` : `/products/${t.parent}/${t.slug}/`, [`/img/parts/${t.image}-1800.webp`]]),
  ['/guides/hazardous-area-zones/', ['/img/scenes/exbox-2000.webp']],
  ['/quality/', ['/img/scenes/exbox-2000.webp']],
  ['/industries/', ['/img/scenes/unit-2000.webp']],
  ...industries.map((i): [string, string[]] => [`/industries/${i.slug}/`, [large(pageImages[i.slug].image)]]),
  ...services.map((s): [string, string[]] => [`/services/${s.slug}/`, [large(pageImages[s.slug].image)]]),
];

export const GET: APIRoute = () => {
  const abs = (p: string) => new URL(p, site.url).href;
  const body = pages.map(([page, images]) => `<url><loc>${abs(page)}</loc>${images.map((i) => `<image:image><image:loc>${abs(i)}</image:loc></image:image>`).join('')}</url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${body}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
