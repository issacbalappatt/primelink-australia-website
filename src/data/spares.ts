/** How many spare parts to keep on the shelf.
 *  Model: parts fail at random. The part from the shelf goes in, and a new one is ordered the same day. When the shelf is empty,
 *  a quick way (air freight, repair, hired unit) gets the machine running after `days`. The chance that the shelf is empty at a
 *  failure is then the Erlang B formula with load = failures a year x order time in years. It holds for any spread of order times. */
export interface SpareCase {
  installed: number;
  /** Average years between two failures of the part in one machine. */
  years: number;
  /** Weeks for a normal order. */
  weeks: number;
  /** Days until the machine runs again when the shelf is empty. */
  days: number;
  /** Cost of one day of standing still, A$. */
  dayCost: number;
  price: number;
  /** Cost of holding stock for a year, as a share of the price. */
  holding: number;
}
export interface SpareRow {
  keep: number;
  /** Chance that the shelf is empty when a part fails. */
  empty: number;
  /** Failures in a year that find the shelf empty. */
  waits: number;
  waitCost: number;
  holdCost: number;
  total: number;
}
export const WEEKS = 52;
export const failures = (c: SpareCase) => c.installed / c.years;
/** Average number of parts on order. */
export const onOrder = (c: SpareCase) => (failures(c) * c.weeks) / WEEKS;

export const spareRow = (c: SpareCase, keep: number): SpareRow => {
  let empty = 1;
  for (let k = 1; k <= keep; k++) empty = (onOrder(c) * empty) / (k + onOrder(c) * empty);
  const waits = failures(c) * empty;
  const waitCost = waits * c.days * c.dayCost;
  const holdCost = keep * c.price * c.holding;
  return { keep, empty, waits, waitCost, holdCost, total: waitCost + holdCost };
};

/** The number of parts with the lowest total cost, and the rows to show around it. */
export const sparePlan = (c: SpareCase): { best: SpareRow; none: SpareRow; rows: SpareRow[]; close?: SpareRow } => {
  const all = [spareRow(c, 0)];
  let best = 0;
  for (let s = 1; s <= best + 8 && s <= 400; s++) {
    all.push(spareRow(c, s));
    if (all[s].total < all[best].total - 0.5) best = s;
  }
  // Up to five parts show every step. A longer list shows none, then the rows around the best one.
  const rows = best < 6 ? all.slice(0, Math.max(4, best + 2)) : [all[0], ...all.slice(best - 2, best + 3)];
  // A smaller number that costs almost the same is worth a mention: it ties up less money.
  const close = all.slice(1, best).find((r) => r.total < all[best].total * 1.2 && r.total < all[0].total / 2);
  return { best: all[best], none: all[0], rows, close };
};

const group = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
/** A number that is not more exact than the input: two digits, then zeros. */
export const about = (v: number): string => {
  if (v < 0.5) return v > 0 ? 'under 1' : '0';
  const step = 10 ** Math.max(0, Math.floor(Math.log10(v)) - 1);
  return group(Math.round(v / step) * step);
};
export const chance = (v: number): string => {
  const x = v * 100;
  return x >= 99.95 ? '100%' : x >= 10 ? `${Math.round(x)}%` : x >= 0.1 ? `${x.toFixed(1)}%` : x > 0 ? 'under 0.1%' : '0%';
};
/** 2.7 a year, or once in 14 years. */
export const often = (perYear: number): string => {
  if (perYear <= 0) return 'never';
  if (perYear >= 1.95 && perYear < 2.05) return 'twice a year';
  if (perYear >= 1.95) return `${perYear < 10 ? perYear.toFixed(1).replace('.0', '') : Math.round(perYear)} times a year`;
  if (perYear >= 0.75) return 'once a year';
  const y = 1 / perYear;
  return y > 200 ? 'once in 200+ years' : y < 10 ? `once in ${y.toFixed(1).replace('.0', '')} years` : `once in ${about(y)} years`;
};

/** Example numbers for the page. They are not statistics. */
export const examples: { name: string; part: string; c: SpareCase }[] = [
  { name: 'Slurry pump seal', part: 'Mechanical seal, slurry pump', c: { installed: 4, years: 1.5, weeks: 6, days: 4, dayCost: 12000, price: 1400, holding: 0.2 } },
  { name: 'Conveyor gearbox', part: 'Gearbox, conveyor drive', c: { installed: 1, years: 8, weeks: 16, days: 21, dayCost: 40000, price: 38000, holding: 0.2 } },
  { name: 'Room cooler fan', part: 'Fan motor, data centre room cooler', c: { installed: 12, years: 6, weeks: 5, days: 5, dayCost: 900, price: 1900, holding: 0.2 } },
  { name: 'Gas detector head', part: 'Sensor head, gas detector', c: { installed: 20, years: 4, weeks: 4, days: 3, dayCost: 2500, price: 850, holding: 0.2 } },
];

export const verdict = (c: SpareCase): { title: string; text: string } => {
  const { best, none, close } = sparePlan(c);
  if (!best.keep) return { title: 'Do not stock it', text: `Waiting costs about A$${about(none.waitCost)} a year. That is less than the cost of holding one.` };
  const n = best.keep;
  if (best.total > none.total * 0.8) return { title: `Keep ${n} on the shelf`, text: `But the shelf saves little here. Waiting costs about A$${about(none.waitCost)} a year with nothing on the shelf. With ${n}, waiting and holding together cost about A$${about(best.total)}. A shorter order time helps more.` };
  return {
    title: `Keep ${n} on the shelf`,
    text: `With nothing on the shelf you wait ${often(none.waits)}, and it costs about A$${about(none.waitCost)} a year. With ${n}, waiting and holding together cost about A$${about(best.total)} a year.${close ? ` With ${close.keep} the cost is about A$${about(close.total)}, so ${close.keep} is also a fair choice.` : ''}`,
  };
};
export const tableRow = (r: SpareRow): string[] => [String(r.keep), chance(r.empty), often(r.waits), about(r.waitCost), about(r.holdCost), about(r.total)];

/** Failures and orders on a time line, at even intervals. Positions and widths are shares of the line. */
export const timeline = (c: SpareCase) => {
  const gap = WEEKS / failures(c);
  const span = gap * 2 <= WEEKS ? WEEKS : Math.min(2.4 * gap, 2600);
  const lanes = Math.min(6, Math.max(1, Math.ceil(c.weeks / gap)));
  const step = gap * Math.max(1, Math.ceil(span / gap / 60));
  const at: { x: number; w: number; lane: number }[] = [];
  for (let i = 0, t = step * 0.4; t < span; i++, t += step) at.push({ x: t / span, w: Math.min(c.weeks, span - t) / span, lane: i % lanes });
  const years = span / WEEKS;
  return { at, lanes, label: years < 1.05 ? '1 year' : `${years < 10 ? years.toFixed(1).replace('.0', '') : Math.round(years)} years` };
};
