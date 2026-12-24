import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../config/site';
import { categories } from '../data/products';
import { services } from '../data/services';
import { industries } from '../data/industries';
import { topics } from '../data/topics';
import { tools } from '../data/tools';

/** Plain summary of the site for AI assistants. */
export const GET: APIRoute = async () => {
  const posts = await getCollection('insights');
  const link = (name: string, path: string, text: string) => `- [${name}](${new URL(path, site.url).href}): ${text}`;
  const body = [
    `# ${site.name}`, '',
    `> ${site.description}`, '',
    `${site.name} is an independent supplier. It is not a manufacturer and not an authorised agent for any maker unless stated in writing. Quotes are free. The target reply time is ${site.quoteResponse}. Contact: ${site.contact.salesEmail}.`, '',
    '## Products', link('HVAC and refrigeration parts', '/products/hvac-refrigeration/', 'All HVAC part families, with a table from the fault to the part.'), ...categories.map((c) => link(c.name, `/products/${c.slug}/`, c.short)),
    ...topics.map((t) => link(t.name, t.parent === 'equipment' ? `/equipment/${t.slug}/` : `/products/${t.parent}/${t.slug}/`, t.description)), '',
    '## Guides and tools',
    ...tools.map((t) => link(t.name, t.href, t.text)),
    link('Hazardous area zones', '/guides/hazardous-area-zones/', 'Zones, gas groups, temperature classes and the dossier in Australia.'),
    link('IECEx or ATEX in Australia', '/guides/iecex-or-atex-australia/', 'Which certificate is accepted and how to check it.'),
    ...posts.map((p) => link(p.data.title, `/insights/${p.id}/`, p.data.description)), '',
    '## Services', ...services.map((s) => link(s.name, `/services/${s.slug}/`, s.short)), '',
    '## Industries', ...industries.map((i) => link(i.name, `/industries/${i.slug}/`, i.short)), '',
    '## Company',
    link('Request a quote', '/request-a-quote/', 'Send part numbers, photos or a list.'),
    link('Delivery in Australia', '/australia/', 'Every state and territory.'),
    link('About', '/about/', 'Who we are and how we work.'),
    link('Quality', '/quality/', 'Checks on sources, parts, certificates and documents.'), '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
