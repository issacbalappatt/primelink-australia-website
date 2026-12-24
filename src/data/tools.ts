/** Free tools on the website, and the part families where each one helps. */
export interface Tool { href: string; name: string; text: string; families: string[] }
export const tools: Tool[] = [
  { href: '/guides/flange-table/', name: 'Flange finder and flange table', text: 'Count the holes and measure the bolt circle. You see if it is Table D, Table E, PN16 or Class 150.', families: ['valves-flanges-gaskets', 'pumps'] },
  { href: '/guides/thread-chart/', name: 'Thread finder', text: 'BSP, NPT, JIC, ORFS or metric: find it with a calliper and a thread gauge.', families: ['hydraulics-pneumatics', 'process-instruments'] },
  { href: '/guides/bearing-number-decoder/', name: 'Bearing number decoder', text: 'Type a number and see the size, the seal and the clearance. Or enter three sizes and get the number.', families: ['bearings-drives', 'conveyor-parts', 'fans-motors'] },
  { href: '/guides/ex-marking-decoder/', name: 'Ex marking decoder', text: 'Type a marking and see what each part means, and whether it covers your zone.', families: ['electrical-ex-equipment', 'fans-motors', 'controls-instrumentation'] },
  { href: '/guides/critical-spares-calculator/', name: 'Critical spares calculator', text: 'See how many of a part to keep on the shelf, and build a critical spares list.', families: ['pumps', 'conveyor-parts', 'crusher-screen-earthmoving-parts', 'data-centre-equipment', 'compressors'] },
  { href: '/guides/ip-ratings/', name: 'IP rating chart', text: 'Read both digits, and see why IP67 does not replace IP66.', families: ['electrical-ex-equipment', 'process-instruments', 'heaters-electrical'] },
  { href: '/products/heaters-electrical/electric-duct-heaters/', name: 'Duct heater calculator', text: 'Airflow and temperature rise in, kilowatts out.', families: ['heaters-electrical'] },
  { href: '/equipment/cabinet-air-conditioners/', name: 'Cabinet cooling calculator', text: 'How many watts of cooling a control panel needs.', families: ['data-centre-equipment'] },
];
