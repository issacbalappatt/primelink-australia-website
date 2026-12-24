// Draws the nameplates and labels used on the 3D model. usage: node labels.cjs [scale] [folder]
// node labels.cjs 2.5 tex   and   node labels.cjs 6 texhi
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const out = path.join(process.env.RENDER_OUT || path.join(__dirname, 'work'), process.argv[3] || 'tex');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1400, height: 1200 }, deviceScaleFactor: +(process.argv[2] || 2.5) });
  await p.goto('file://' + path.join(__dirname, 'labels.html'));
  await p.evaluate(() => document.fonts.ready);
  for (const id of await p.$$eval('.l', (e) => e.map((x) => x.id))) await p.locator('#' + id).screenshot({ path: path.join(out, id + '.png') });
  await b.close();
})();
