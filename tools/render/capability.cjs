// One-page capability statement (A4 PDF). usage: node capability.cjs <repo folder>
// Reads the company details from src/config/site.ts, so run it again when the ABN, phone or address changes.
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const fs = require('fs'), path = require('path');
const repo = path.resolve(process.argv[2] || '.');
const b64 = (f) => fs.readFileSync(path.join(repo, f)).toString('base64');
const cfg = fs.readFileSync(path.join(repo, 'src/config/site.ts'), 'utf8');
const get = (k) => (cfg.match(new RegExp(`\\b${k}: '([^']*)'`)) || [])[1] || '';
const address = (cfg.match(/addressLines: \[([^\]]*)\]/) || [])[1]?.replace(/'/g, '') || 'Australia';
const qr = fs.readFileSync(path.join(__dirname, 'qr.svg'), 'utf8');
const families = [
  ['Conveyors', 'Rollers, idler frames, pulleys, belt cleaners, skirting and belt'],
  ['Crushing and digging', 'Crusher liners, screen panels, bucket teeth, undercarriage, wear plate'],
  ['Bearings and drives', 'Roller bearings, housings, couplings, gearboxes, chain and belts'],
  ['Hydraulics and air', 'Cylinders, seal kits, pumps, valves, hoses and air compressor parts'],
  ['Pumps', 'Mechanical seals, impellers, liners, bearing assemblies, complete pumps'],
  ['Valves and flanges', 'Valves, actuators, flanges, gaskets, stud bolts and fittings'],
  ['Electrical and Ex', 'Ex boxes, glands, lighting, motors, starters, drives and switchgear'],
  ['Instruments', 'Pressure, level, flow and temperature instruments, gas detectors'],
  ['Data centres', 'CRAC unit parts, UPS batteries, rack PDUs, containment and sensors'],
  ['HVAC and refrigeration', 'Compressors, coils, fans, valves, dampers, filters, heaters, controls'],
];
const quote = [['Source', 'Original maker, authorised distributor or equivalent'], ['Price', 'For each item, with freight on its own line'], ['Lead time', 'Dispatch and delivery date'], ['Documents', 'Each certificate and report, listed by name'], ['Options', 'Original, equivalent and fastest, side by side']];
const more = [['Obsolete parts', 'We search remaining stock and compare equivalents line by line for your engineering review.'], ['Shutdown lists', 'One quote for a mixed list. Parts packed and labelled by work order.'], ['Hazardous areas', 'Ex marking compared with your zone, gas group and temperature class before we quote.'], ['Testing and certification', 'IECEx and ATEX testing and certification support in association with Karandikar Laboratories.']];
const facts = [['Company', `${get('legalName')}, trading as Primelink Australia`], ...(get('abn') ? [['ABN', get('abn')]] : []), ['Location', address], ['Hours', get('hours').replace('Monday to Friday', 'Mon to Fri')], ...(get('phone') ? [['Phone', get('phone')]] : []), ['Email', get('salesEmail')]];
const html = `<!doctype html><html lang="en-AU"><head><meta charset="utf-8"><title>Primelink Australia capability statement</title><style>
@font-face{font-family:A;src:url(data:font/woff2;base64,${b64('node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2')});font-weight:100 900;font-stretch:62% 125%}
@page{size:A4;margin:0}*{margin:0;padding:0;box-sizing:border-box}
body{width:210mm;height:297mm;font:400 8.7pt/1.42 A;color:#22303a;-webkit-print-color-adjust:exact;display:flex;flex-direction:column}
.top{position:relative;flex:none;height:86mm;overflow:hidden;background:#c6c9cb}.top img{position:absolute;right:0;top:-19mm;width:210mm}
.logo{position:absolute;left:15mm;top:12mm;display:flex;gap:3mm;align-items:center;color:#0c1e2b}.logo b{display:block;font-size:13pt;font-weight:650;font-stretch:118%;line-height:1}.logo i{display:block;margin-top:1.1mm;font-style:normal;font-size:7.6pt;letter-spacing:.32em;font-stretch:110%;line-height:1;opacity:.75}
h1{position:absolute;left:15mm;bottom:13mm;width:74mm;font-size:21pt;line-height:1.08;font-weight:620;font-stretch:108%;letter-spacing:-.018em;color:#0c1e2b;text-wrap:balance}
main{flex:1;padding:8.5mm 15mm 0;display:flex;flex-direction:column}
.lead{font-size:11.2pt;line-height:1.45;color:#0c1e2b;max-width:165mm}
h2{font-size:11.5pt;font-weight:600;font-stretch:104%;color:#0c1e2b;margin-bottom:2mm}
.cols{display:grid;grid-template-columns:1.12fr 1fr;gap:11mm;margin-top:7mm}
dl div{border-top:.25mm solid #d6dee3;padding:1.35mm 0;display:grid;gap:4mm}dl{border-bottom:.25mm solid #d6dee3}
.f div{grid-template-columns:30mm 1fr}.q div{grid-template-columns:19mm 1fr}.m div{gap:.4mm;padding:1.7mm 0}dt{font-weight:600;color:#0c1e2b}
section+section{margin-top:6mm}
footer{margin-top:auto;background:#0c1e2b;color:#fff;padding:7mm 15mm;display:grid;grid-template-columns:1fr auto;gap:10mm;align-items:center}
footer dl{border:0;display:grid;grid-template-columns:repeat(2,auto);gap:2.6mm 10mm;justify-content:start;white-space:nowrap}footer dl div{border:0;padding:0;gap:.3mm;align-content:start}footer .wide{grid-column:1/-1}footer dt{font-weight:400;color:#b9c6cf;font-size:7.8pt}footer dd{font-weight:560}
.qr{display:flex;gap:4mm;align-items:center;text-align:right;font-size:8.4pt;line-height:1.35}.qr svg{width:21mm;height:21mm;background:#fff;padding:1.2mm}
small{display:block;font-size:7.2pt;color:#4c5c68;margin:3mm 0 0}
</style></head><body>
<div class="top"><img src="data:image/webp;base64,${b64('public/img/range/closed-1600.webp')}"><div class="logo"><svg width="9.6mm" height="9.6mm" viewBox="0 0 32 32"><rect width="32" height="32" rx="5" fill="#0c1e2b"/><path d="M8 22.5V9.5h8.2a4.6 4.6 0 0 1 0 9.2H12" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="square"/><rect x="18.5" y="19.6" width="6" height="2.9" fill="#ff5a1f"/></svg><span><b>PRIMELINK</b><i>AUSTRALIA</i></span></div><h1>Spare parts and equipment for mines, gas plants and data centres</h1></div>
<main><p class="lead">Send one part number, a photo of a nameplate or a complete list. You get one quote that shows the source, the price, the lead time and the documents for every line.</p>
<div class="cols"><section><h2>Parts we supply</h2><dl class="f">${families.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><small>We are independent, not an agent for any maker unless we say so in writing. We quote alternatives only with your approval. The image is a computer model.</small></section>
<div><section><h2>What every quote states</h2><dl class="q">${quote.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section><section><h2>More than one part</h2><dl class="m">${more.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section></div></div>
</main>
<footer><dl>${facts.map(([k, v]) => `<div${k === 'Company' ? ' class="wide"' : ''}><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><div class="qr"><span>Request a quote<br>primelinkaustralia.com.au</span>${qr}</div></footer></body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.pdf({ path: path.join(repo, 'public/PrimeLink-Capability.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true }); await b.close(); })();
