/** Machines and plant that we quote parts for, over all ranges. */
export const plant = [
  { name: 'Conveyors', text: 'Fixed, mobile and shiploading conveyors in mines, ports, quarries and grain terminals.' },
  { name: 'Crushers and screens', text: 'Jaw, cone and impact crushers, vibrating screens and feeders.' },
  { name: 'Earthmoving machines', text: 'Excavators, loaders, dozers, graders and haul trucks, including cab air conditioning.' },
  { name: 'Pumps and pipework', text: 'Slurry, process, water and dosing pumps, with their valves, flanges and gaskets.' },
  { name: 'Hydraulic and air systems', text: 'Power packs, cylinders, hoses, air compressors and dryers.' },
  { name: 'Motors, drives and switchrooms', text: 'Motors, gearboxes, starters, drives, breakers and control panels, for safe areas and Ex zones.' },
  { name: 'Data halls and telecom rooms', text: 'CRAC units, UPS systems, racks, power distribution and leak detection.' },
  { name: 'Air conditioning and refrigeration', text: 'Packaged units, chillers, split systems, cabinet coolers and cold rooms.' },
];

/** HVAC equipment types we supply spare parts for. */
export const equipment = [
  {
    name: 'Packaged HVAC units',
    text: 'Wall-mounted and vertical packaged units for analyser houses, E-houses, battery rooms and shelters.',
    icon: 'tabler:box',
  },
  {
    name: 'Chillers and air handling units',
    text: 'Air-cooled and water-cooled chillers, AHUs and fan coil units for process and comfort cooling.',
    icon: 'tabler:snowflake',
  },
  {
    name: 'Cabinet and enclosure coolers',
    text: 'Close-control cooling for field cabinets, instrument cabinets and control panels.',
    icon: 'tabler:server-2',
  },
  {
    name: 'Sample chillers',
    text: 'Closed-loop sample coolers that keep analyser samples at a stable temperature.',
    icon: 'tabler:test-pipe',
  },
  {
    name: 'Drinking water coolers',
    text: 'Chilled drinking water units for crews on FPSOs, rigs, plants and mine sites.',
    icon: 'tabler:droplet',
  },
  {
    name: 'Mobile and standby cooling',
    text: 'Portable and trailer-mounted units for shutdowns, emergency standby and spot cooling.',
    icon: 'tabler:truck',
  },
  {
    name: 'Split systems and VRF',
    text: 'Commercial split systems and VRF for offices, workshops, camps and accommodation.',
    icon: 'tabler:air-conditioning',
  },
  {
    name: 'Cold rooms and refrigeration',
    text: 'Condensing units, evaporators and controls for cold rooms, freezers and provision stores.',
    icon: 'tabler:fridge',
  },
  {
    name: 'Ventilation and pressurisation',
    text: 'Supply and extract fans, pressurisation units and smoke extract for safe areas and control rooms.',
    icon: 'tabler:wind',
  },
];

/** Buildings and spaces the equipment serves. */
export const applications = [
  'Analyser houses',
  'CEMS shelters',
  'E-houses and switch rooms',
  'Electrical control rooms',
  'Battery rooms and BESS',
  'Dangerous goods stores',
  'Munitions storage',
  'Offshore buildings and modules',
  'Accommodation modules',
  'Field and control cabinets',
  'Process sample systems',
  'Communications rooms',
  'Satellite and telecom shelters',
  'Data halls and server rooms',
  'Laboratories',
  'Cold rooms and provision stores',
  'Workshops and warehouses',
  'Underground mine refuges',
];
