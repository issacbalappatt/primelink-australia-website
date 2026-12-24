# Primelink Australia website

Website and quote form for Primelink Australia, an independent supplier of spare parts and equipment for mines, oil and gas plants, data centres and industry.

Built with [Astro](https://astro.build) and [Tailwind CSS v4](https://tailwindcss.com). The output is static. The quote and contact forms use one Cloudflare Pages Function that sends the enquiry by email.

**Read [AGENTS.md](AGENTS.md) before you change a page.** It holds the rules for copy, design, images and search.

## Quick start

```bash
npm ci
npm run dev        # http://localhost:4321
npm test           # unit tests
npm run build      # build into ./dist
npm run check:seo  # titles, descriptions, headings, structured data, sitemap
```

Requires Node.js 22 or later.

## Go live

Cloudflare Pages builds and publishes every push to `main`. Build command `npm run build`, output folder `dist`.

GitHub Actions runs the tests and the SEO check on every push. After a push to `main`, it also tells Bing and other IndexNow search engines about the pages. Google does not use IndexNow, so use Search Console for Google.

## Company details

Everything about the company is in `src/config/site.ts`. Empty values stay hidden.

| Setting | What it does |
| --- | --- |
| `abn` | Shows in the footer, on About, in the home page checks and in the structured data |
| `contact.phone` | Shows in the header, footer, contact page and structured data |
| `contact.addressLines` | Street address |
| `people` | Name, role, photo and email. Shows "The people you deal with" on About |
| `certifications` | Only certificates the company holds |
| `quoteResponse` | The reply time promised on the website |
| `verification` | Codes that prove to Google Search Console and Bing that you own the site |

## Where things are

| Content | File |
| --- | --- |
| Home page: ten machines. HVAC page: one unit that opens | `src/components/Stage.astro`, `src/scripts/stage.ts`, `src/data/lineup.ts`, `src/data/unit.ts` |
| Part families | `src/data/products.ts`, `src/data/product-extra.ts` |
| Pages for one part or one type of equipment | `src/data/topics.ts` |
| Industries and services | `src/data/industries.ts`, `src/data/services.ts` |
| Guides and tools | `src/pages/guides/`, `src/content/insights/*.md` |
| What to send for a quote, for each industry | `src/data/send-lists.ts` |
| List of free tools, and their numbers | `src/data/tools.ts`, `flanges.ts`, `threads.ts`, `bearings.ts`, `ip.ts`, `spares.ts` |
| Ex marking decoder | `src/scripts/ex-decoder.ts` (tested in `tests/ex-decoder.test.mjs`) |
| Delivery by state and the mine map | `src/data/states.ts`, `src/data/australia-map.json` |
| Forms | `src/scripts/forms.ts`, `functions/api/enquiry.js` |
| One address for the site | `functions/_middleware.js` sends the bare domain and pages.dev to www |
| Images and how to make them | `tools/render/` |

## Add a page for a part or a type of equipment

1. Add an entry to `src/data/topics.ts`. The page, sitemap, image sitemap, `llms.txt` and structured data follow from it.
2. Link to it from the part family and from one more page.
3. Run the checks and look at the page on a phone.

## Data

The mine map uses *Operating mines* data from Geoscience Australia, December 2025, CC BY 4.0. LNG plants are from the WA Government and Geoscience Australia, 2026.

## Credits

[Archivo](https://fonts.google.com/specimen/Archivo) (OFL), [Tabler Icons](https://tabler.io/icons) (MIT). Images made with [Blender](https://www.blender.org).
