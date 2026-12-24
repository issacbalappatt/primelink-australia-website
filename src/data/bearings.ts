/**
 * Bearing sizes in millimetres and the meaning of bearing numbers.
 * Outside diameters and widths follow the ISO 15 dimension series, which all makers use.
 * A row is: bore code, bore, then outside diameter and width for series 60, 62, 63, then the width of series 222 and 223.
 */
type Row = [code: number, d: number, D0: number, B0: number, D2: number, B2: number, D3: number, B3: number, B22: number | null, B23: number | null];
export const bearingRows: Row[] = [
  [0, 10, 26, 8, 30, 9, 35, 11, null, null], [1, 12, 28, 8, 32, 10, 37, 12, null, null], [2, 15, 32, 9, 35, 11, 42, 13, null, null], [3, 17, 35, 10, 40, 12, 47, 14, null, null],
  [4, 20, 42, 12, 47, 14, 52, 15, null, null], [5, 25, 47, 12, 52, 15, 62, 17, 18, null], [6, 30, 55, 13, 62, 16, 72, 19, 20, null], [7, 35, 62, 14, 72, 17, 80, 21, 23, null],
  [8, 40, 68, 15, 80, 18, 90, 23, 23, 33], [9, 45, 75, 16, 85, 19, 100, 25, 23, 36], [10, 50, 80, 16, 90, 20, 110, 27, 23, 40], [11, 55, 90, 18, 100, 21, 120, 29, 25, 43],
  [12, 60, 95, 18, 110, 22, 130, 31, 28, 46], [13, 65, 100, 18, 120, 23, 140, 33, 31, 48], [14, 70, 110, 20, 125, 24, 150, 35, 31, 51], [15, 75, 115, 20, 130, 25, 160, 37, 31, 55],
  [16, 80, 125, 22, 140, 26, 170, 39, 33, 58], [17, 85, 130, 22, 150, 28, 180, 41, 36, 60], [18, 90, 140, 24, 160, 30, 190, 43, 40, 64], [19, 95, 145, 24, 170, 32, 200, 45, 43, 67],
  [20, 100, 150, 24, 180, 34, 215, 47, 46, 73], [22, 110, 170, 28, 200, 38, 240, 50, 53, 80], [24, 120, 180, 28, 215, 40, 260, 55, 58, 86], [26, 130, 200, 33, 230, 40, 280, 58, 64, 93],
  [28, 140, 210, 33, 250, 42, 300, 62, 68, 102], [30, 150, 225, 35, 270, 45, 320, 65, 73, 108],
];

export interface BearingLine { code: string; name: string; text: string }
export interface BearingSize { d: number; D?: number; B?: number }
export interface BearingResult { lines: BearingLine[]; size?: BearingSize; type?: string; unknown: string[]; advice: string[] }

type Dim = '10' | '02' | '03' | '22' | '23';
interface Kind { name: string; text: string; dim?: Dim; outer?: '02' | '03'; bore?: boolean }
const deep = { name: 'Deep groove ball bearing', text: 'The common bearing for motors, rollers and gearboxes. It takes radial load and some thrust.' };
const self = { name: 'Self-aligning ball bearing', text: 'Two rows of balls. It accepts a shaft that is not straight.' };
const ang = { name: 'Angular contact ball bearing', text: 'Takes thrust from one side. Two are often fitted as a pair, so check for a second one.' };
const sph = { name: 'Spherical roller bearing', text: 'Two rows of barrel rollers for heavy loads and shafts that bend, as in conveyor pulleys, screens and crushers.' };
const tap = { name: 'Tapered roller bearing', text: 'Takes radial load and thrust. The inner part and the outer ring come apart, so order both.' };
const cyl = { name: 'Cylindrical roller bearing', text: 'For high radial load, as in large motors and gearboxes.' };

/** First part of the number: what kind of bearing it is, and which dimension series it follows. */
const kinds: [RegExp, Kind][] = [
  [/^(60)(\d\d)$/, { ...deep, dim: '10' }], [/^(62)(\d\d)$/, { ...deep, dim: '02' }], [/^(63)(\d\d)$/, { ...deep, dim: '03' }], [/^(6[489]|61[89]|622|623|630|160)(\d\d)$/, deep],
  [/^(12)(\d\d)$/, { ...self, dim: '02' }], [/^(13)(\d\d)$/, { ...self, dim: '03' }], [/^(22)(\d\d)$/, { ...self, dim: '22' }], [/^(23)(\d\d)$/, { ...self, dim: '23' }],
  [/^(70)(\d\d)$/, { ...ang, dim: '10' }], [/^(72)(\d\d)$/, { ...ang, dim: '02' }], [/^(73)(\d\d)$/, { ...ang, dim: '03' }],
  [/^(32|33)(\d\d)$/, { name: 'Double row angular contact ball bearing', text: 'Takes thrust from both sides, as in pumps.' }],
  [/^(213)(\d\d)$/, { ...sph, dim: '03' }], [/^(222)(\d\d)$/, { ...sph, dim: '22' }], [/^(223)(\d\d)$/, { ...sph, dim: '23' }], [/^(230|231|232|238|239|240|241|248|249)(\d\d)$/, sph],
  [/^(302|322|332)(\d\d)$/, { ...tap, outer: '02' }], [/^(303|313|323)(\d\d)$/, { ...tap, outer: '03' }], [/^(320|329|330|331)(\d\d)$/, tap],
  [/^(511|512|513|514)(\d\d)$/, { name: 'Thrust ball bearing', text: 'Takes load along the shaft only.' }],
  [/^(292|293|294)(\d\d)$/, { name: 'Spherical roller thrust bearing', text: 'Heavy load along the shaft, with some radial load.' }],
  [/^(811|812|893|894)(\d\d)$/, { name: 'Cylindrical roller thrust bearing', text: 'Heavy load along the shaft only.' }],
  [/^(QJ2)(\d\d)$/, { name: 'Four point contact ball bearing', text: 'Takes thrust from both sides in one row.', dim: '02' }], [/^(QJ3)(\d\d)$/, { name: 'Four point contact ball bearing', text: 'Takes thrust from both sides in one row.', dim: '03' }],
];
const rings: Record<string, string> = {
  NU: 'No rib on the inner ring, so the shaft can move along.', NJ: 'One rib on the inner ring: takes a little thrust from one side.',
  NUP: 'Ribs and a loose ring: holds the shaft from both sides.', N: 'No rib on the outer ring, so the shaft can move along.',
};
const housings: Record<string, string> = {
  P: 'pillow block with a foot', PA: 'pillow block with tapped holes', F: 'square flange with four bolts', FL: 'oval flange with two bolts', FC: 'round flange', T: 'take-up unit that slides in a frame', PH: 'high pillow block',
};

/** Suffixes, longest first. */
const suffixes: [RegExp, string, string][] = [
  [/^VA40[1-9]/, 'For vibrating machines', 'Special cage and clearance for screens. Do not replace it with a standard bearing.'],
  [/^T41[AB]?/, 'For vibrating machines', 'Special cage and tighter tolerances for screens. Do not replace it with a standard bearing.'],
  [/^VL0?\d{3,4}/, 'Electrically insulated', 'A coating keeps current from the drive out of the bearing. Order the same suffix.'],
  [/^(2RSH|2RS1|2RSR|2HRS|2RSL|2RS|LLU|DDU|2NSE|2NSL)/, 'Rubber seal on both sides', 'Greased for life. Keeps out dust and water better than a shield.'],
  [/^(2RZ|2RU|LLB|VV)/, 'Low-friction seal on both sides', 'The seal does not touch the ring, so it runs cooler and faster. It keeps out less water.'],
  [/^(RSH|RS1|RSR|RS|LU|DU)/, 'Rubber seal on one side', 'The other side is open, so it needs grease or oil from the machine.'],
  [/^(2ZR|2Z|ZZ)/, 'Metal shield on both sides', 'Greased for life. Keeps out coarse dirt, not water.'],
  [/^(ZNR)/, 'Shield on one side, groove with snap ring', 'The ring holds the bearing in the housing.'],
  [/^(ZR|Z)(?=C\d|CM|$|[^A-Z0-9])/, 'Metal shield on one side', 'The other side is open.'],
  [/^W800/, 'For vibrating machines', 'Special cage and clearance for screens. Do not replace it with a standard bearing.'],
  [/^(W33|E4)/, 'Groove and three oil holes in the outer ring', 'For grease or oil through the housing.'],
  [/^W64/, 'Solid oil filling', 'The space in the bearing is filled with an oil-filled plastic.'],
  [/^K30/, 'Tapered bore, 1:30', 'It sits on a sleeve or a tapered shaft. The bore is measured at the small end.'],
  [/^K(?!\d)/, 'Tapered bore, 1:12', 'It sits on an adapter sleeve or a tapered shaft. Order the sleeve and nut too.'],
  [/^C1(?!\d)/, 'Clearance C1', 'Less play inside than C2. For machine tools.'],
  [/^C2(?!\d)/, 'Clearance C2', 'Less play inside than normal.'],
  [/^CN/, 'Normal clearance', 'The standard play inside. Most makers leave it out of the number.'],
  [/^C3/, 'Clearance C3', 'More play inside than normal. Common in electric motors, because the inner ring gets hot and grows.'],
  [/^C4/, 'Clearance C4', 'More play inside than C3. For hot machines and vibrating screens.'],
  [/^C5/, 'Clearance C5', 'More play inside than C4.'],
  [/^CM/, 'Clearance for electric motors', 'A narrow range that keeps a motor quiet.'],
  [/^(TN9|TNH|TNG|TN|TVPB|TVP2?|TVH|T2X?)/, 'Plastic cage', 'Light and quiet. Check the temperature limit, often 120 °C.'],
  [/^(ECML|ECMA|ECM)/, 'Reinforced rollers, brass cage', 'Carries more load than the old design with the same size.'],
  [/^(ECPH|ECP)/, 'Reinforced rollers, plastic cage', 'Carries more load than the old design with the same size.'],
  [/^(ECJ)/, 'Reinforced rollers, steel cage', 'Carries more load than the old design with the same size.'],
  [/^(CAC|CAM|CAF|CA)/, 'Machined cage in one piece', 'Brass or steel. Often in larger spherical roller bearings.'],
  [/^(CCJA|CCJ|CC|CJ)/, 'Two pressed steel cages', 'The usual cage in smaller spherical roller bearings.'],
  [/^(MB1?|MA|M)(?=K|C\d|P\d|E4|W33|$|[^A-Z0-9])/, 'Brass cage', 'Strong and safe at high temperature and with vibration.'],
  [/^(BECB[PMJY]|BEG[AB][PMJY]|BEP|BEM|BE|BG|BM|B)(?![A-Z0-9])/, 'Contact angle of 40 degrees', 'For high thrust. The letters after it show the cage.'],
  [/^(AC)(?![A-Z0-9])/, 'Contact angle of 25 degrees', 'Less thrust than type B.'],
  [/^(E1A|E1|EA|E)(?=K|M|XL|C\d|E4|W33|$|[^A-Z0-9])/, 'Reinforced design', 'Carries more load than the old design with the same size.'],
  [/^XL/, 'High-capacity version', 'Better steel and surfaces than the standard version. The size is the same.'],
  [/^(J2\/Q|J2)(?![A-Z0-9])/, 'Steel cage, improved contact', 'A design code of the maker. The size is the same.'],
  [/^(NR)(?![A-Z0-9])/, 'Groove with snap ring', 'The ring holds the bearing in the housing.'],
  [/^(N)(?![A-Z0-9])/, 'Groove for a snap ring', 'The snap ring is a separate part.'],
  [/^(J)(?![A-Z0-9])/, 'Pressed steel cage', 'The standard cage in many bearings.'],
  [/^P[456](?![0-9])/, 'Higher precision', 'Tighter tolerances than a standard bearing.'],
  [/^S[0-4](?![0-9])/, 'Rings for high temperature', 'The steel keeps its size when it is hot.'],
  [/^(HT|LHT|GJN|MT)\d*/, 'Special grease', 'Copy it into your order, because the grease decides the temperature range.'],
];

const boreOf = (code: string): number | undefined => { const n = Number(code); return n < 4 ? [10, 12, 15, 17][n] : n <= 96 ? n * 5 : undefined; };
const lookup = (code: string, dim?: Dim, outer?: '02' | '03'): Partial<BearingSize> => {
  const r = bearingRows.find((x) => x[0] === Number(code));
  if (!r) return {};
  if (dim === '10') return { D: r[2], B: r[3] };
  if (dim === '02') return { D: r[4], B: r[5] };
  if (dim === '03') return { D: r[6], B: r[7] };
  if (dim === '22') return { D: r[4], B: r[8] ?? undefined };
  if (dim === '23') return { D: r[6], B: r[9] ?? undefined };
  return outer === '02' ? { D: r[4] } : outer === '03' ? { D: r[6] } : {};
};

export function decodeBearing(input: string): BearingResult {
  const res: BearingResult = { lines: [], unknown: [], advice: [] };
  let s = input.toUpperCase().replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim();
  s = s.replace(/^(SKF|FAG|INA|NSK|NTN|KOYO|NACHI|TIMKEN|SNR|ZKL|URB)\s+/, '');
  if (!s) return res;
  const size = (code: string, k: Partial<Kind>, mark = code) => {
    const d = boreOf(code);
    if (!d) return;
    res.size = { d, ...lookup(code, k.dim, k.outer) };
    res.lines.push({ code: mark, name: `Bore of ${d} mm`, text: Number(code) < 4 ? 'The codes 00, 01, 02 and 03 mean 10, 12, 15 and 17 mm.' : `From 04 on, multiply the last two digits by five: ${Number(code)} x 5 = ${d} mm.` });
  };
  let rest = '';
  let m = s.match(/^(UC|UK|SB|SA|YAR|YET|GYE|UEL|HC)(PA|PH|FL|FC|P|F|T)?\s?-?(2|3)(\d\d)(.*)$/);
  const c = s.match(/^(NUP|NU|NJ|N)\s?(10|22|23|2|3|4)(\d\d)(.*)$/);
  if (m) {
    const [, a, h, ser, code, r] = m;
    res.type = h ? 'Bearing unit' : 'Insert bearing';
    res.lines.push({ code: a, name: 'Insert bearing', text: a === 'UK' ? 'With a tapered bore for an adapter sleeve.' : a === 'UC' || a === 'YAR' ? 'With a wide inner ring and two set screws that hold the shaft.' : 'With a wide inner ring that locks on the shaft.' });
    if (h) res.lines.push({ code: h, name: 'Housing', text: `A ${housings[h]}.` });
    res.lines.push({ code: ser, name: ser === '2' ? 'Light series' : 'Heavy series', text: ser === '2' ? 'The usual series.' : 'Larger outside than the light series, for more load.' });
    size(code, { outer: ser === '2' ? '02' : '03' });
    if (a === 'UK' && res.size) { res.advice.push('The shaft is smaller than the bore, because the sleeve sits between them. Measure the shaft.'); }
    rest = r;
  } else if (c) {
    const [, a, ser, code, r] = c;
    const dim = ({ 10: '10', 2: '02', 3: '03', 22: '22', 23: '23' } as Record<string, Dim>)[ser];
    res.type = cyl.name;
    res.lines.push({ code: a, name: cyl.name, text: `${cyl.text} ${rings[a]}` });
    res.lines.push({ code: ser, name: 'Dimension series', text: 'Sets the outside diameter and the width for each bore.' });
    size(code, { dim });
    rest = r;
  } else {
    m = s.match(/^(QJ)?(\d+)(?:\/(\d{2,3})(?!\d))?(.*)$/);
    const digits = m ? (m[1] ?? '') + m[2] : '';
    if (m && /^6[0-3]\d$/.test(digits)) {
      res.type = deep.name;
      const d = Number(digits[2]);
      res.lines.push({ code: digits.slice(0, 2), name: deep.name, text: 'A small bearing with three digits.' }, { code: digits[2], name: `Bore of ${d} mm`, text: 'With three digits, the last digit is the bore in millimetres.' });
      res.size = { d };
      rest = m[4];
    } else if (m && m[3] && /^(6[0-3]|61[89]|62[23]|2[2-4][0-9]|32[0-9]|30[23])$/.test(digits)) {
      const k = kinds.find(([re]) => re.test(`${digits}00`))?.[1];
      if (k) {
        res.type = k.name;
        res.lines.push({ code: digits, name: k.name, text: k.text }, { code: `/${m[3]}`, name: `Bore of ${Number(m[3])} mm`, text: 'A number after a slash is the bore in millimetres.' });
        res.size = { d: Number(m[3]) };
        rest = m[4];
      } else return { ...res, unknown: [s] };
    } else {
      const hit = kinds.map(([re, k]) => [digits.match(re), k] as const).find(([x]) => x);
      if (!hit || !m) return { ...res, unknown: [s] };
      const [x, k] = hit;
      res.type = k.name;
      res.lines.push({ code: x![1], name: k.name, text: k.text });
      size(x![2], k);
      rest = (m[3] ? `/${m[3]}` : '') + m[4];
    }
  }
  // suffixes
  rest = rest.replace(/^[\s\-/.,]+/, '');
  while (rest) {
    const hit = suffixes.map(([re, n, t]) => [rest.match(re), n, t] as const).find(([x]) => x);
    if (hit) {
      const [x, name, text] = hit;
      res.lines.push({ code: x![0], name, text });
      rest = rest.slice(x![0].length);
    } else {
      const x = rest.match(/^[A-Z0-9]+/)?.[0] ?? rest[0];
      if (/[A-Z0-9]/.test(x)) res.unknown.push(x);
      rest = rest.slice(x.length);
    }
    rest = rest.replace(/^[\s\-/.,]+/, '');
  }
  if (!res.lines.some((l) => l.name.startsWith('Clearance') || l.name.includes('clearance')) && res.type === deep.name) res.advice.push('No clearance code: this bearing has normal play. If the old one had C3, order C3 again.');
  return res;
}

/** Bearings with these sizes, for a bearing without a readable number. Allows half a millimetre for wear and for the calliper. */
export function findBearing(d: number, D: number, B: number): { size: BearingSize; numbers: string[] }[] {
  const near = (a: number, b: number | null) => b !== null && Math.abs(a - b) <= 0.6;
  return bearingRows.filter((r) => near(d, r[1])).flatMap((r) => {
    const c = String(r[0]).padStart(2, '0');
    const out: { size: BearingSize; numbers: string[] }[] = [];
    const add = (D1: number, B1: number | null, numbers: string[]) => { if (near(D, D1) && near(B, B1)) out.push({ size: { d: r[1], D: D1, B: B1! }, numbers }); };
    add(r[2], r[3], [`60${c}`, `70${c}`]);
    add(r[4], r[5], [`62${c}`, `72${c}`, `NU 2${c}`]);
    add(r[6], r[7], [`63${c}`, `73${c}`, `NU 3${c}`, ...(r[0] >= 4 ? [`213${c}`] : [])]);
    add(r[4], r[8], [`222${c}`, `22${c}`, `NU 22${c}`]);
    add(r[6], r[9], [`223${c}`, `23${c}`, `NU 23${c}`]);
    return out;
  });
}
