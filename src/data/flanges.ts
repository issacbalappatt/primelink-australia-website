/**
 * Flange dimensions in millimetres. Tables D, E and F follow AS 2129, PN16 follows EN 1092-1 and the
 * classes follow ASME B16.5. Checked against two published Australian flange guides on 24 December 2026.
 * A row is: nominal size, outside diameter, bolt circle, number of holes, hole diameter, bolt.
 */
export type FlangeRow = [dn: number, od: number, pcd: number, holes: number, hole: number, bolt: string];
export interface FlangeStandard { id: string; name: string; full: string; pressure: string; note: string; rows: FlangeRow[] }

const small: FlangeRow[] = [
  [15, 95, 67, 4, 14, 'M12'], [20, 100, 73, 4, 14, 'M12'], [25, 115, 83, 4, 14, 'M12'], [32, 120, 87, 4, 14, 'M12'],
  [40, 135, 98, 4, 14, 'M12'], [50, 150, 114, 4, 18, 'M16'], [65, 165, 127, 4, 18, 'M16'], [80, 185, 146, 4, 18, 'M16'],
];

export const flangeStandards: FlangeStandard[] = [
  {
    id: 'table-d', name: 'Table D', full: 'AS 2129 Table D', pressure: '0.7 MPa',
    note: 'AS 4087 PN16 has the same drilling from DN50 to DN400. You find it on water mains, valves and pumps.',
    rows: [...small, [100, 215, 178, 4, 18, 'M16'], [125, 255, 210, 8, 18, 'M16'], [150, 280, 235, 8, 18, 'M16'], [200, 335, 292, 8, 18, 'M16'], [250, 405, 356, 8, 22, 'M20'], [300, 455, 406, 12, 22, 'M20'], [350, 525, 470, 12, 26, 'M24'], [400, 580, 521, 12, 26, 'M24'], [450, 640, 584, 12, 26, 'M24'], [500, 705, 641, 16, 26, 'M24'], [600, 825, 756, 16, 30, 'M27']],
  },
  {
    id: 'table-e', name: 'Table E', full: 'AS 2129 Table E', pressure: '1.4 MPa',
    note: 'Same outside diameter and bolt circle as Table D. From DN100, most sizes have more holes or larger holes.',
    rows: [...small, [100, 215, 178, 8, 18, 'M16'], [125, 255, 210, 8, 18, 'M16'], [150, 280, 235, 8, 22, 'M20'], [200, 335, 292, 8, 22, 'M20'], [250, 405, 356, 12, 22, 'M20'], [300, 455, 406, 12, 26, 'M24'], [350, 525, 470, 12, 26, 'M24'], [400, 580, 521, 12, 26, 'M24'], [450, 640, 584, 16, 26, 'M24'], [500, 705, 641, 16, 26, 'M24'], [600, 825, 756, 16, 33, 'M30']],
  },
  {
    id: 'table-f', name: 'Table F', full: 'AS 2129 Table F', pressure: '2.1 MPa',
    note: 'Table H, AS 4087 PN21 and AS 4087 PN35 have the same drilling from DN50 to DN400, but thicker flanges.',
    rows: [[15, 95, 67, 4, 14, 'M12'], [20, 100, 73, 4, 14, 'M12'], [25, 120, 87, 4, 18, 'M16'], [32, 135, 98, 4, 18, 'M16'], [40, 140, 105, 4, 18, 'M16'], [50, 165, 127, 4, 18, 'M16'], [65, 185, 146, 8, 18, 'M16'], [80, 205, 165, 8, 18, 'M16'], [100, 230, 191, 8, 18, 'M16'], [125, 280, 235, 8, 22, 'M20'], [150, 305, 260, 12, 22, 'M20'], [200, 370, 324, 12, 22, 'M20'], [250, 430, 381, 12, 26, 'M24'], [300, 490, 438, 16, 26, 'M24'], [350, 550, 495, 16, 30, 'M27'], [400, 610, 552, 20, 30, 'M27']],
  },
  {
    id: 'pn16', name: 'PN16', full: 'EN 1092-1 PN16', pressure: '1.6 MPa',
    note: 'The metric flange on pumps, valves and chillers from Europe and Asia. Do not mix it up with AS 4087 PN16, which has the drilling of Table D. At DN65, older flanges have four holes.',
    rows: [[15, 95, 65, 4, 14, 'M12'], [20, 105, 75, 4, 14, 'M12'], [25, 115, 85, 4, 14, 'M12'], [32, 140, 100, 4, 18, 'M16'], [40, 150, 110, 4, 18, 'M16'], [50, 165, 125, 4, 18, 'M16'], [65, 185, 145, 8, 18, 'M16'], [80, 200, 160, 8, 18, 'M16'], [100, 220, 180, 8, 18, 'M16'], [125, 250, 210, 8, 18, 'M16'], [150, 285, 240, 8, 22, 'M20'], [200, 340, 295, 12, 22, 'M20'], [250, 405, 355, 12, 26, 'M24'], [300, 460, 410, 12, 26, 'M24'], [350, 520, 470, 16, 26, 'M24'], [400, 580, 525, 16, 30, 'M27'], [450, 640, 585, 20, 30, 'M27'], [500, 715, 650, 20, 33, 'M30'], [600, 840, 770, 20, 36, 'M33']],
  },
  {
    id: 'class-150', name: 'Class 150', full: 'ASME B16.5 Class 150', pressure: 'About 2.0 MPa in carbon steel',
    note: 'The usual flange on oil, gas and chemical plants. Stud bolts are in inches.',
    rows: [[15, 90, 60.3, 4, 16, '1/2 in'], [20, 100, 69.9, 4, 16, '1/2 in'], [25, 110, 79.4, 4, 16, '1/2 in'], [32, 115, 88.9, 4, 16, '1/2 in'], [40, 125, 98.4, 4, 16, '1/2 in'], [50, 150, 120.7, 4, 19, '5/8 in'], [65, 180, 139.7, 4, 19, '5/8 in'], [80, 190, 152.4, 4, 19, '5/8 in'], [100, 230, 190.5, 8, 19, '5/8 in'], [125, 255, 215.9, 8, 22, '3/4 in'], [150, 280, 241.3, 8, 22, '3/4 in'], [200, 345, 298.5, 8, 22, '3/4 in'], [250, 405, 362, 12, 25, '7/8 in'], [300, 485, 431.8, 12, 25, '7/8 in'], [350, 535, 476.3, 12, 29, '1 in'], [400, 595, 539.8, 16, 29, '1 in'], [450, 635, 577.9, 16, 32, '1 1/8 in'], [500, 700, 635, 20, 32, '1 1/8 in'], [600, 815, 749.3, 20, 35, '1 1/4 in']],
  },
  {
    id: 'class-300', name: 'Class 300', full: 'ASME B16.5 Class 300', pressure: 'About 5.1 MPa in carbon steel',
    note: 'Larger and thicker than Class 150, with more or larger bolts in most sizes.',
    rows: [[15, 95, 66.7, 4, 16, '1/2 in'], [20, 115, 82.6, 4, 19, '5/8 in'], [25, 125, 88.9, 4, 19, '5/8 in'], [32, 135, 98.4, 4, 19, '5/8 in'], [40, 155, 114.3, 4, 22, '3/4 in'], [50, 165, 127, 8, 19, '5/8 in'], [65, 190, 149.2, 8, 22, '3/4 in'], [80, 210, 168.3, 8, 22, '3/4 in'], [100, 255, 200, 8, 22, '3/4 in'], [125, 280, 235, 8, 22, '3/4 in'], [150, 320, 269.9, 12, 22, '3/4 in'], [200, 380, 330.2, 12, 25, '7/8 in'], [250, 445, 387.4, 16, 29, '1 in'], [300, 520, 450.8, 16, 32, '1 1/8 in'], [350, 585, 514.4, 20, 32, '1 1/8 in'], [400, 650, 571.5, 20, 35, '1 1/4 in'], [450, 710, 628.6, 24, 35, '1 1/4 in'], [500, 775, 685.8, 24, 35, '1 1/4 in'], [600, 915, 812.8, 24, 41, '1 1/2 in']],
  },
];

export const inches: Record<number, string> = { 15: '1/2', 20: '3/4', 25: '1', 32: '1 1/4', 40: '1 1/2', 50: '2', 65: '2 1/2', 80: '3', 100: '4', 125: '5', 150: '6', 200: '8', 250: '10', 300: '12', 350: '14', 400: '16', 450: '18', 500: '20', 600: '24' };

export interface FlangeMatch { std: FlangeStandard; row: FlangeRow; diff: number; close: boolean }

/** Bolt circle from the distance between the centres of two neighbouring holes. */
export const boltCircle = (chord: number, holes: number) => chord / Math.sin(Math.PI / holes);

/** Flanges that fit the measured values, best first. The outside diameter and the hole diameter are optional. */
export function findFlange(m: { holes: number; pcd: number; od?: number; hole?: number }): FlangeMatch[] {
  const limit = Math.max(4, m.pcd * 0.015);
  const all = flangeStandards.flatMap((std) => std.rows
    .filter((r) => r[3] === m.holes || (std.id === 'pn16' && r[0] === 65 && m.holes === 4))
    .map((row) => {
      const diff = Math.abs(row[2] - m.pcd);
      const od = m.od ? Math.abs(row[1] - m.od) : 0;
      const hole = m.hole ? Math.abs(row[4] - m.hole) : 0;
      return { std, row, diff, score: diff + od * 0.25 + hole * 0.6, close: diff <= 1.5 && od <= 8 && hole <= 2 };
    })
    .filter((x) => x.diff <= limit));
  return all.sort((a, b) => a.score - b.score).slice(0, 5).map(({ std, row, diff, close }) => ({ std, row, diff, close }));
}
