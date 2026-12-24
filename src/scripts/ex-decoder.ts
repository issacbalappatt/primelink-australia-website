/** Reads an Ex marking and explains each part. A reading aid, not a suitability decision. */
export interface Line { code: string; name: string; text: string }
export interface Area { zone: string; group: string; temp: string }
export interface Check { label: string; ok: boolean | null; text: string }
export interface Reading {
  lines: Line[];
  unknown: string[];
  level?: string;
  assumed?: boolean;
  zones?: string;
  groups: string[];
  temp?: number;
}

const types: Record<string, [string, string, string]> = {
  // code: name, meaning, protection level when the marking does not state one
  da: ['Flameproof', 'A small flameproof enclosure with the highest level of protection.', 'Ga'],
  db: ['Flameproof', 'The enclosure contains an explosion and stops the flame from getting out.', 'Gb'],
  dc: ['Flameproof', 'The enclosure contains an explosion. Lower level, for Zone 2.', 'Gc'],
  d: ['Flameproof', 'The enclosure contains an explosion and stops the flame from getting out. Older marking.', 'Gb'],
  eb: ['Increased safety', 'No arcs, sparks or hot surfaces in normal use or in expected faults.', 'Gb'],
  ec: ['Increased safety', 'No arcs, sparks or hot surfaces in normal use. For Zone 2.', 'Gc'],
  e: ['Increased safety', 'No arcs, sparks or hot surfaces in normal use. Older marking.', 'Gb'],
  ia: ['Intrinsic safety', 'So little energy that it cannot ignite gas, even with two faults.', 'Ga'],
  ib: ['Intrinsic safety', 'So little energy that it cannot ignite gas, even with one fault.', 'Gb'],
  ic: ['Intrinsic safety', 'So little energy that it cannot ignite gas in normal use.', 'Gc'],
  ma: ['Encapsulation', 'Parts that could ignite gas are sealed in resin. Highest level.', 'Ga'],
  mb: ['Encapsulation', 'Parts that could ignite gas are sealed in resin.', 'Gb'],
  mc: ['Encapsulation', 'Parts that could ignite gas are sealed in resin. For Zone 2.', 'Gc'],
  m: ['Encapsulation', 'Parts that could ignite gas are sealed in resin. Older marking.', 'Gb'],
  na: ['Non-sparking', 'No arcs or sparks in normal use. Newer markings use ec.', 'Gc'],
  nc: ['Protected sparking contacts', 'Contacts that spark are enclosed. For Zone 2.', 'Gc'],
  nr: ['Restricted breathing', 'The enclosure lets almost no gas in. For Zone 2.', 'Gc'],
  n: ['Zone 2 protection', 'General code for equipment that is safe in normal use.', 'Gc'],
  ob: ['Oil immersion', 'Parts that could ignite gas are covered in oil.', 'Gb'],
  oc: ['Oil immersion', 'Parts that could ignite gas are covered in oil. For Zone 2.', 'Gc'],
  o: ['Oil immersion', 'Parts that could ignite gas are covered in oil. Older marking.', 'Gb'],
  pxb: ['Pressurised enclosure', 'Clean gas under pressure keeps explosive gas out. The unit switches off if pressure is lost.', 'Gb'],
  pyb: ['Pressurised enclosure', 'Clean gas under pressure keeps explosive gas out of an enclosure that holds Gc equipment.', 'Gb'],
  pzc: ['Pressurised enclosure', 'Clean gas under pressure keeps explosive gas out. For Zone 2.', 'Gc'],
  px: ['Pressurised enclosure', 'Clean gas under pressure keeps explosive gas out. Older marking.', 'Gb'],
  py: ['Pressurised enclosure', 'Clean gas under pressure keeps explosive gas out. Older marking.', 'Gb'],
  pz: ['Pressurised enclosure', 'Clean gas under pressure keeps explosive gas out. Older marking.', 'Gc'],
  p: ['Pressurised enclosure', 'Clean gas under pressure keeps explosive gas out. Older marking.', 'Gb'],
  qb: ['Powder filling', 'Parts that could ignite gas are covered in fine sand or glass beads.', 'Gb'],
  q: ['Powder filling', 'Parts that could ignite gas are covered in fine sand or glass beads. Older marking.', 'Gb'],
  sa: ['Special protection', 'Assessed as safe by a method outside the standard types. Highest level.', 'Ga'],
  sb: ['Special protection', 'Assessed as safe by a method outside the standard types.', 'Gb'],
  sc: ['Special protection', 'Assessed as safe by a method outside the standard types. For Zone 2.', 'Gc'],
  ta: ['Dust protection by enclosure', 'The enclosure keeps dust out and limits the surface temperature. Highest level.', 'Da'],
  tb: ['Dust protection by enclosure', 'The enclosure keeps dust out and limits the surface temperature.', 'Db'],
  tc: ['Dust protection by enclosure', 'The enclosure keeps dust out and limits the surface temperature. For Zone 22.', 'Dc'],
  h: ['Equipment that is not electrical', 'For example a fan, gearbox or coupling, assessed to ISO 80079-36.', ''],
};
const levels: Record<string, [string, string]> = {
  Ga: ['Zone 0, Zone 1 and Zone 2', 'Very high protection in gas areas'],
  Gb: ['Zone 1 and Zone 2', 'High protection in gas areas'],
  Gc: ['Zone 2', 'Protection in gas areas during normal use'],
  Da: ['Zone 20, Zone 21 and Zone 22', 'Very high protection in dust areas'],
  Db: ['Zone 21 and Zone 22', 'High protection in dust areas'],
  Dc: ['Zone 22', 'Protection in dust areas during normal use'],
  Ma: ['mines where methane can be present, also when gas is detected', 'Very high protection in mines'],
  Mb: ['mines, but switched off when gas is detected', 'High protection in mines'],
};
const groupText: Record<string, string> = {
  I: 'Underground mines with methane.',
  II: 'All surface gases. Older marking.',
  IIA: 'Gases such as propane and natural gas on the surface.',
  IIB: 'Gases such as ethylene and hydrogen sulphide. Also covers IIA.',
  'IIB+H2': 'IIB gases and hydrogen. Also covers IIA.',
  IIC: 'Hydrogen and acetylene. Also covers IIB and IIA.',
  IIIA: 'Combustible fibres and flyings.',
  IIIB: 'Dust that does not conduct electricity. Also covers IIIA.',
  IIIC: 'Dust that conducts electricity, such as metal dust. Also covers IIIB and IIIA.',
};
const temps: Record<string, number> = { T1: 450, T2: 300, T3: 200, T4: 135, T5: 100, T6: 85 };

export function decode(input: string): Reading {
  const r: Reading = { lines: [], unknown: [], groups: [] };
  let s = ` ${input.replace(/[\[\]()]/g, ' ').replace(/[,;/|]/g, ' ').replace(/–|−/g, '-').replace(/\s+/g, ' ')} `;
  const take = (re: RegExp, fn: (m: RegExpExecArray) => void) => {
    let m: RegExpExecArray | null;
    while ((m = re.exec(s))) {
      fn(m);
      s = `${s.slice(0, m.index)} ${s.slice(m.index + m[0].length)}`;
    }
  };
  // Certificate number, ambient range, surface temperature and IP code first: they contain spaces or symbols.
  take(/\bIECEx\s+[A-Z]{2,5}\s+\d{2}\.\d{4}(X|U)?/i, (m) => r.lines.push({ code: m[0].trim(), name: 'Certificate number', text: m[1]?.toUpperCase() === 'X' ? 'The X means that special conditions of use apply. Read them on the certificate.' : m[1]?.toUpperCase() === 'U' ? 'The U means a component. It needs further certification before use.' : 'You can look it up on the IECEx website.' }));
  take(/-?\+?\d+\s*°?\s*C?\s*(?:<=|≤|<)\s*T\s*a(?:mb)?\s*(?:<=|≤|<)\s*\+?-?\d+\s*°?\s*C?/i, (m) => r.lines.push({ code: m[0].trim(), name: 'Air temperature range', text: 'The equipment is certified only within this range. If no range is marked, it is -20 to +40 °C.' }));
  take(/\sIP\s?(\d\d)\b/i, (m) => r.lines.push({ code: `IP${m[1]}`, name: 'Ingress protection', text: 'First figure: solids and dust. Second figure: water. Higher is better.' }));
  take(/\sT\s?(\d{2,3})\s?°?\s?C\b/i, (m) => { r.lines.push({ code: `T${m[1]} °C`, name: 'Surface temperature', text: `The surface does not get hotter than ${m[1]} °C. Used for dust.` }); });
  take(/\s(I{1,2})\s?([123]|M[12])\s?(GD|G|D)?(?=\s)/, (m) => {
    const cat = m[2];
    const where = cat.startsWith('M') ? 'for mines' : `category ${cat}, for ${cat === '1' ? 'Zone 0 or 20' : cat === '2' ? 'Zone 1 or 21' : 'Zone 2 or 22'}`;
    r.lines.push({ code: m[0].trim(), name: 'ATEX group and category', text: `European marking: ${where}${m[3] ? `, ${m[3] === 'G' ? 'gas' : m[3] === 'D' ? 'dust' : 'gas and dust'}` : ''}. For Australia, also look for an IECEx or ANZEx certificate.` });
  });

  let level = '';
  let fallback = '';
  const rank = ['Ga', 'Gb', 'Gc', 'Da', 'Db', 'Dc'];
  let seenEx = false;
  let seenGroup = false;
  for (const word of s.trim().split(' ').filter(Boolean)) {
    const low = word.toLowerCase();
    const up = word.toUpperCase();
    if (/^(ex|eex|aex)$/.test(low)) seenEx = true;
    if (/^(I|II|II[ABC]|IIB\+H2|III[ABC]|T[1-6])$/.test(up)) seenGroup = true;
    if (/^(ex|eex|aex)$/i.test(word)) r.lines.push({ code: word, name: 'Explosion protected', text: low === 'eex' ? 'Older European marking. Check that the certificate is still valid.' : low === 'aex' ? 'Marking for the United States.' : 'Built and tested to the IEC 60079 standards.' });
    else if (/^ce$/i.test(word)) r.lines.push({ code: 'CE', name: 'European conformity', text: 'Declares that the product meets European rules.' });
    // db, dc, da, ma and mb are types before the group, and protection levels after it.
    else if (/^[GDM][abc]$/i.test(word) && levels[up[0] + low[1]] && (up[0] === 'G' || seenGroup || !seenEx)) {
      const key = up[0] + low[1];
      level = level || key;
      r.lines.push({ code: key, name: 'Equipment protection level', text: `${levels[key][1]}. For ${levels[key][0]}.` });
    } else if (types[low]) {
      const [name, text, lv] = types[low];
      // With several types, the lowest level decides.
      if (lv && (!fallback || rank.indexOf(lv) > rank.indexOf(fallback))) fallback = lv;
      r.lines.push({ code: low === 'na' ? 'nA' : low === 'nc' ? 'nC' : low === 'nr' ? 'nR' : low, name, text });
    } else if (/^(I|II|II[ABC]|IIB\+H2|III[ABC])$/.test(up)) {
      r.groups.push(up);
      r.lines.push({ code: up, name: up.startsWith('III') ? 'Dust group' : 'Gas group', text: groupText[up] });
    } else if (/^T[1-6]$/.test(up)) {
      r.temp = temps[up];
      r.lines.push({ code: up, name: 'Temperature class', text: `No surface gets hotter than ${temps[up]} °C.` });
    } else if (/^[XU]$/.test(up)) r.lines.push({ code: up, name: up === 'X' ? 'Special conditions' : 'Component', text: up === 'X' ? 'Read the special conditions of use on the certificate.' : 'A part of a larger unit. It needs further certification.' });
    else r.unknown.push(word);
  }
  const use = level || fallback;
  if (use && levels[use]) {
    r.level = use;
    r.assumed = !level;
    r.zones = levels[use][0];
  }
  // Keep the order of the marking.
  const at = (c: string) => { const i = input.toLowerCase().replace(/\s+/g, ' ').indexOf(c.toLowerCase().replace(' °c', '')); return i < 0 ? 999 : i; };
  r.lines.sort((a, b) => at(a.code) - at(b.code));
  return r;
}

export function compare(r: Reading, a: Area): Check[] {
  const out: Check[] = [];
  const zoneLevels: Record<string, string[]> = { '0': ['Ga'], '1': ['Ga', 'Gb'], '2': ['Ga', 'Gb', 'Gc'], '20': ['Da'], '21': ['Da', 'Db'], '22': ['Da', 'Db', 'Dc'] };
  if (a.zone) {
    const ok = r.level ? zoneLevels[a.zone].includes(r.level) : null;
    out.push({ label: `Zone ${a.zone}`, ok, text: ok === null ? 'The marking does not show a protection level.' : ok ? `${r.level} covers Zone ${a.zone}.` : `${r.level} does not cover Zone ${a.zone}.` });
  }
  if (a.group) {
    const order: Record<string, string[]> = { IIA: ['IIA', 'IIB', 'IIB+H2', 'IIC', 'II'], IIB: ['IIB', 'IIB+H2', 'IIC', 'II'], IIC: ['IIC', 'II'], IIIA: ['IIIA', 'IIIB', 'IIIC'], IIIB: ['IIIB', 'IIIC'], IIIC: ['IIIC'] };
    const g = r.groups.filter((x) => x !== 'I');
    const ok = g.length ? g.some((x) => order[a.group].includes(x)) : null;
    out.push({ label: `Group ${a.group}`, ok, text: ok === null ? 'The marking does not show a group.' : ok ? `${g.join(' and ')} covers ${a.group}.` : `${g.join(' and ')} does not cover ${a.group}.` });
  }
  if (a.temp) {
    const need = temps[a.temp];
    const ok = r.temp ? r.temp <= need : null;
    out.push({ label: a.temp, ok, text: ok === null ? 'The marking does not show a temperature class.' : ok ? `The surface limit of ${r.temp} °C is within ${a.temp}.` : `The surface can reach ${r.temp} °C, which is above the ${need} °C limit of ${a.temp}.` });
  }
  return out;
}
