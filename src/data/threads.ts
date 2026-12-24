/**
 * Thread sizes for pipes, hoses and tube fittings. Outside diameters in millimetres.
 * BSP follows ISO 228-1, NPT follows ASME B1.20.1, JIC follows SAE J514, ORFS follows SAE J1453,
 * and the metric list is for 24 degree compression fittings to ISO 8434-1.
 * A row is: size, outside diameter of the male thread, pitch in millimetres, threads per inch (none for metric), extra.
 */
export type ThreadRow = [size: string, od: number, pitch: number, tpi: number | null, extra: string];
export interface ThreadFamily { id: string; name: string; full: string; angle: 55 | 60; seal: string; note: string; extra: string; rows: ThreadRow[] }

const t = (size: string, od: number, tpi: number, extra = ''): ThreadRow => [size, od, 25.4 / tpi, tpi, extra];
const m = (size: string, od: number, pitch: number, extra = ''): ThreadRow => [size, od, pitch, null, extra];

export const threadFamilies: ThreadFamily[] = [
  {
    id: 'bsp', name: 'BSP', full: 'BSP, British Standard Pipe', angle: 55, extra: 'Inside of the female thread',
    seal: 'A parallel thread (G, BSPP) seals on a bonded seal or a washer. A tapered thread (R, BSPT) seals on the thread, with sealant.',
    note: 'The usual pipe thread in Australia, on water, air and most local hydraulic equipment.',
    rows: [t('1/8', 9.73, 28, '8.6'), t('1/4', 13.16, 19, '11.4'), t('3/8', 16.66, 19, '15.0'), t('1/2', 20.96, 14, '18.6'), t('5/8', 22.91, 14, '20.6'), t('3/4', 26.44, 14, '24.1'), t('1', 33.25, 11, '30.3'), t('1 1/4', 41.91, 11, '39.0'), t('1 1/2', 47.8, 11, '44.8'), t('2', 59.61, 11, '56.7')],
  },
  {
    id: 'npt', name: 'NPT', full: 'NPT, American tapered pipe thread', angle: 60, extra: '',
    seal: 'It seals on the tapered thread, with sealant.',
    note: 'On instruments, valves and compressors made in or for the United States, and on many cable entries.',
    rows: [t('1/8', 10.29, 27), t('1/4', 13.72, 18), t('3/8', 17.15, 18), t('1/2', 21.34, 14), t('3/4', 26.67, 14), t('1', 33.4, 11.5), t('1 1/4', 42.16, 11.5), t('1 1/2', 48.26, 11.5), t('2', 60.33, 11.5)],
  },
  {
    id: 'jic', name: 'JIC', full: 'JIC 37 degree, UNF threads', angle: 60, extra: 'Thread name',
    seal: 'It seals on the 37 degree cone at the end, metal on metal.',
    note: 'On hydraulic hoses for earthmoving and mining machines. The dash size is the tube size in sixteenths of an inch.',
    rows: [t('-4', 11.11, 20, '7/16-20'), t('-5', 12.7, 20, '1/2-20'), t('-6', 14.29, 18, '9/16-18'), t('-8', 19.05, 16, '3/4-16'), t('-10', 22.23, 14, '7/8-14'), t('-12', 26.99, 12, '1 1/16-12'), t('-14', 30.16, 12, '1 3/16-12'), t('-16', 33.34, 12, '1 5/16-12'), t('-20', 41.28, 12, '1 5/8-12'), t('-24', 47.63, 12, '1 7/8-12'), t('-32', 63.5, 12, '2 1/2-12')],
  },
  {
    id: 'orfs', name: 'ORFS', full: 'ORFS, O-ring face seal', angle: 60, extra: 'Thread name',
    seal: 'It seals on an O-ring in the flat face of the male end.',
    note: 'On newer high-pressure hydraulics, because it does not leak from vibration.',
    rows: [t('-4', 14.29, 18, '9/16-18'), t('-6', 17.46, 16, '11/16-16'), t('-8', 20.64, 16, '13/16-16'), t('-10', 25.4, 14, '1-14'), t('-12', 30.16, 12, '1 3/16-12'), t('-16', 36.51, 12, '1 7/16-12'), t('-20', 42.86, 12, '1 11/16-12'), t('-24', 50.8, 12, '2-12')],
  },
  {
    id: 'metric', name: 'Metric', full: 'Metric, 24 degree compression fittings', angle: 60, extra: 'Tube and series',
    seal: 'It seals on a cutting ring or an O-ring in a 24 degree cone.',
    note: 'On machines from Europe. L is the light series and S is the heavy series. The tube size decides the ring.',
    rows: [m('M12 x 1.5', 12, 1.5, '6L'), m('M14 x 1.5', 14, 1.5, '8L or 6S'), m('M16 x 1.5', 16, 1.5, '10L or 8S'), m('M18 x 1.5', 18, 1.5, '12L or 10S'), m('M20 x 1.5', 20, 1.5, '12S'), m('M22 x 1.5', 22, 1.5, '15L or 14S'), m('M24 x 1.5', 24, 1.5, '16S'), m('M26 x 1.5', 26, 1.5, '18L'), m('M30 x 2', 30, 2, '22L or 20S'), m('M36 x 2', 36, 2, '28L or 25S'), m('M42 x 2', 42, 2, '30S'), m('M45 x 2', 45, 2, '35L'), m('M52 x 2', 52, 2, '42L or 38S')],
  },
];

export interface ThreadMatch { family: ThreadFamily; row: ThreadRow; diff: number; close: boolean }

/** Depth of the thread on both sides: 1.28 x pitch for 55 degree threads, 1.08 x pitch for 60 degree threads. */
export const insideOf = (f: ThreadFamily, r: ThreadRow) => r[1] - (f.angle === 55 ? 1.2807 : 1.0825) * r[2];

/**
 * Threads that fit the measured diameter and pitch, best first.
 * A calliper on a worn thread reads a little less than the full diameter, so the search allows more on that side.
 */
export function findThread(q: { size: number; inside?: boolean; tpi?: number; pitch?: number }): ThreadMatch[] {
  const pitch = q.pitch ?? (q.tpi ? 25.4 / q.tpi : undefined);
  const all = threadFamilies.flatMap((family) => family.rows.map((row) => {
    const real = q.inside ? insideOf(family, row) : row[1];
    const d = real - q.size;
    const dp = pitch ? Math.abs(row[2] - pitch) / pitch : 0;
    return { family, row, diff: d, ok: d > -0.6 && d < 1.1 && dp < 0.09, score: Math.abs(d - 0.12) + dp * 6, close: Math.abs(d) <= 0.5 && dp < 0.03 };
  }));
  return all.filter((x) => x.ok).sort((a, b) => a.score - b.score).slice(0, 5).map(({ family, row, diff, close }) => ({ family, row, diff, close }));
}
