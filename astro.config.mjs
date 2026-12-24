import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import { readFileSync } from 'node:fs';

/** Date of an article, from its front matter. Other pages carry no date rather than a wrong one. */
const articleDate = (url) => {
  const id = url.match(/\/insights\/([^/]+)\/$/)?.[1];
  if (!id) return undefined;
  const front = readFileSync(`./src/content/insights/${id}.md`, 'utf8');
  return new Date(front.match(/^date:\s*(.+)$/m)[1]).toISOString();
};

// Change `site` to the live domain before launch. It is used for the sitemap,
// canonical URLs and Open Graph tags.
export default defineConfig({
  site: 'https://www.primelinkaustralia.com.au',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
      serialize: (item) => ({ ...item, lastmod: articleDate(item.url) }),
    }),
    icon({
      include: { tabler: ['*'] },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
