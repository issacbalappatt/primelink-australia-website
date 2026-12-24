// Social share images, 1200 x 630, made from the rendered images. usage: node og.cjs <repo folder>
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const fs = require('fs'), path = require('path');
const repo = path.resolve(process.argv[2] || '.');
const b64 = (f) => fs.readFileSync(f).toString('base64');
const back = JSON.parse(fs.readFileSync(path.join(repo, 'src/data/backdrops.json')));
const font = b64(path.join(repo, 'node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2'));
const T = {
  home: ['unit/closed', 'HVAC spare parts for mines, gas plants and industry'],
  compressors: ['parts/compressors', 'Compressors and compressor parts'],
  'coils-heat-exchangers': ['parts/coils-heat-exchangers', 'Coils and heat exchangers'],
  'fans-motors': ['parts/fans-motors', 'Fans, motors and drives'],
  'controls-instrumentation': ['parts/controls-instrumentation', 'HVAC controls and instrumentation'],
  'refrigeration-components': ['parts/refrigeration-components', 'Valves and refrigeration components'],
  'dampers-airflow': ['parts/dampers-airflow', 'Dampers and air distribution'],
  'filters-air-quality': ['parts/filters-air-quality', 'Filters and air treatment'],
  'heaters-electrical': ['parts/heaters-electrical', 'Heaters and electrical parts'],
  'tx-valves': ['parts/tx-valves', 'TX valves'],
  'damper-actuators': ['parts/damper-actuators', 'Damper actuators'],
  guides: ['scenes/exbox', 'Hazardous area guides and Ex marking decoder'],
};
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
  fs.mkdirSync(path.join(repo, 'public/og'), { recursive: true });
  for (const [name, [key, title]] of Object.entries(T)) {
    const part = key.startsWith('parts/'); const wide = key === 'unit/closed'; const src = path.join(repo, 'public/img', `${key}-${part ? 1800 : wide ? 2880 : 2000}.webp`);
    if (!fs.existsSync(src)) { console.log('no image yet for', name); continue; }
    const g = back[key] || { left: ['#b7babc', '#d2d4d5'] };
    await pg.setContent(`<style>@font-face{font-family:A;src:url(data:font/woff2;base64,${font});font-weight:100 900;font-stretch:62% 125%}
      *{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;font-family:A;color:#0c1e2b;background:linear-gradient(to bottom,${g.left.join(',')});position:relative}
      img{position:absolute;${wide ? 'right:0;top:-22px;width:1200px' : `right:${part ? -30 : 0}px;bottom:0;height:630px;mask-image:linear-gradient(to right,transparent,#000 10%)`}}
      .t{position:absolute;left:64px;bottom:64px;width:${part ? 470 : 440}px}h1{font-size:${title.length > 40 ? 46 : 54}px;line-height:1.08;font-weight:620;font-stretch:108%;letter-spacing:-.018em;text-wrap:balance}
      p{margin-top:22px;font-size:23px;font-weight:500;color:#1d3140}.l{position:absolute;left:64px;top:56px;display:flex;gap:14px;align-items:center}
      .l b{display:block;font-size:25px;font-weight:650;font-stretch:118%;letter-spacing:-.01em;line-height:1}.l i{display:block;margin-top:5px;font-style:normal;font-size:14.5px;letter-spacing:.32em;font-stretch:110%;opacity:.75;line-height:1}</style>
      <img src="data:image/webp;base64,${b64(src)}"><div class="l"><svg width="44" height="44" viewBox="0 0 32 32"><rect width="32" height="32" rx="5" fill="#0c1e2b"/><path d="M8 22.5V9.5h8.2a4.6 4.6 0 0 1 0 9.2H12" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="square"/><rect x="18.5" y="19.6" width="6" height="2.9" fill="#ff5a1f"/></svg><span><b>PRIMELINK</b><i>AUSTRALIA</i></span></div>
      <div class="t"><h1>${title}</h1><p>primelinkaustralia.com.au</p></div>`);
    await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(120);
    await pg.screenshot({ path: path.join(repo, 'public/og', name + '.jpg'), type: 'jpeg', quality: 84 }); console.log(name);
  }
  await b.close();
})();
