# Rules for this website

Read this before you change a page, a style or the copy. The rules are for people and for AI agents, including the daily job that commits to `main`. A push to `main` goes live in about one minute.

## What the site must do

1. A maintenance planner or buyer understands in five seconds what we sell and sends one part number.
2. A sceptical engineer finds something to check, not something to believe.
3. Google and AI assistants can read every page, and every page answers one real question.

## What we sell

Spare parts and equipment for mines, oil and gas plants, data centres and industry. There are four ranges, in `src/data/products.ts`: mining and mechanical; oil, gas and process; data centres; HVAC and refrigeration. HVAC is one range, not the whole business. When you add a page or an article, take the ranges in turn, and start with the one that has the fewest pages.

A free tool (flanges, threads, bearings, IP ratings, critical spares) has its numbers or its formula in its own file in `src/data/`, its page in `src/pages/guides/` and its tests in `tests/tools.test.mjs`. Every number that a visitor sees must be easy to check by hand. List every tool in `src/data/tools.ts`: the home page, the guides page, the part families and `llms.txt` read that list.

A page for one part type goes into `src/data/topics.ts`. It needs tables or steps that an engineer can check, and every number must be right. If you are not sure of a value, a code or a standard, look it up or leave it out.

## Copy

- Plain words, active verbs, sentence case. One idea in a sentence. Australian English.
- Say what the part, service or page does. If a sentence could be on any other website, delete it.
- Never invent. No made-up customers, reviews, order numbers, statistics, certificates, stock, delivery times, staff or years of experience. If a fact is missing, leave it out or ask.
- Say our limits: independent supplier, not an agent for any maker unless we say so in writing.
- Promises are in `src/config/site.ts` (`quoteResponse`). Do not add a new promise without the owner.
- Do not use: slogans, groups of three adjectives, "not just X but Y", "seamless", "solutions", "trusted partner", "one-stop shop", exclamation marks, em dashes, emoji.

## Design

- One strong element on a page: the realistic image. Everything around it stays quiet.
- Colours: ink, greys, white. Orange is only for actions and the one thing that is selected. Blue is only for data.
- Type: Archivo only. Use the classes `t-display`, `t-h1`, `t-h2`, `t-h3`, `t-lead`, `t-small`. Tokens are in `src/styles/global.css`.
- Use rows with a thin line (`.rows`, `.linkrows`, `DataTable`), not grids of equal cards with icons.
- Numbers only where the order matters or where they point to a place on an image.
- Do not add: gradients or glow as decoration, glass or blur, big rounded corners, grid or blueprint backgrounds, small labels in capitals above headings, dots between words, arrows on links, badges, counters, fade-in on scroll, carousels, stock photos, AI-generated photos of people or of our "team", "warehouse" or "customers".
- Motion must explain something: the unit opens so that you can choose a part, a marking splits into its meanings, the map filters the mines. It must work with the keyboard and stop for `prefers-reduced-motion`.

## Images

- All product images are computer models, made with the tools in `tools/render/`. The footer says so. Keep that line.
- When the business has real photos of parts, orders and people, use them. Real photos are worth more than any render.
- `Stage` is the large scene on the home page (ten machines) and on `/products/hvac-refrigeration/` (one unit that opens). Its text is in `src/data/lineup.ts` and `src/data/unit.ts`. The positions in the two `*-points.json` files come from the 3D models: do not type them by hand.
- Files in `public/img` stay in caches for 7 days. Give a changed picture a new name, or visitors keep the old one. The films have a version in their address that changes by itself.
- `ShotHero` is the page header with an image. Its background colours come from `src/data/backdrops.json`.

## Search

- One page for one search. Before you add a page, check that no other page answers the same question. Improve the old page instead.
- Every page needs a unique title (under 60 characters before the brand), a description that says what the reader gets, one H1, and links from at least two other pages.
- Tables, steps and short answers first. Then the explanation.
- Structured data must describe what is visible on the page. No `Product`, `Review` or `AggregateRating` without real prices and real reviews.
- `npm run check:seo` must pass.

## Before you push

```bash
npm ci && npm test && npm run build && npm run check:seo
```

Look at the changed page at 390 px and at 1440 px.
