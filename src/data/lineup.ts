import points from './lineup-points.json';
import type { Outline, StageGroup, StagePoints } from './unit';

/**
 * The machines on the home page, one for every range of parts.
 * Positions come from lineup-points.json, exported from the 3D model (tools/render/lineup.py).
 */
export const lineupGroups: StageGroup[] = [
  {
    slug: 'conveyor-parts', no: 1, name: 'Conveyors', to: [0.098, 0.335],
    text: 'Carry ore, coal and grain. One seized roller can cut the belt, so order rollers before the next stop.',
    items: [{ name: 'Rollers', to: [0.7, 0.8] }, { name: 'Idler frames', to: [0.15, 0.8] }, { name: 'Conveyor belt', to: [0.45, 0.1] }, { name: 'Belt cleaner blades' }, { name: 'Skirting' }],
    link: 'All conveyor parts',
  },
  {
    slug: 'hvac-refrigeration', no: 2, name: 'Air conditioning', to: [0.335, 0.165],
    text: 'Cools switchrooms, control rooms and shelters. On the HVAC page, you can open this unit and choose a part inside it.',
    items: [{ name: 'Compressor' }, { name: 'Fan motor', to: [0.3, 0.07] }, { name: 'Condenser coil', to: [0.5, 0.93] }, { name: 'Controller', to: [0.78, 0.08] }, { name: 'Air filters', to: [0.9, 0.62] }],
    sendUs: ['Unit model and serial number from the nameplate', 'Part number from the label on the part', 'Refrigerant, voltage and frequency'],
    link: 'Open the unit and see all HVAC parts',
  },
  {
    slug: 'data-centre-equipment', no: 3, name: 'Data centres', to: [0.625, 0.105],
    text: 'Servers stop when the cooling or the power stops. Send the unit model and the alarm code.',
    items: [{ name: 'UPS battery or power module', to: [0.66, 0.9] }, { name: 'Rack PDU', to: [0.3, 0.12] }, { name: 'Rack door and blanking panels', to: [0.76, 0.12] }, { name: 'CRAC unit fan' }, { name: 'Leak and temperature sensors' }],
    link: 'All data centre parts',
  },
  {
    slug: 'valves-flanges-gaskets', no: 4, name: 'Valves and flanges', to: [0.755, 0.24],
    text: 'Open, close and seal the line. Send the size, the pressure class, the material and the medium.',
    items: [{ name: 'Gate valve', to: [0.66, 0.2] }, { name: 'Flange', to: [0.52, 0.95], at: [0.53, 0.815] }, { name: 'Spiral wound gasket' }, { name: 'Stud bolts and nuts', to: [0.24, 0.93] }, { name: 'Valve actuator' }],
    link: 'All valves, flanges and gaskets',
  },
  {
    slug: 'process-instruments', no: 5, name: 'Instruments', to: [0.905, 0.42],
    text: 'Measure pressure, level, flow and temperature. Copy the complete model code from the tag plate.',
    items: [{ name: 'Pressure transmitter', to: [0.86, 0.1] }, { name: 'Valve manifold', to: [0.85, 0.92] }, { name: 'Tube fittings', to: [0.36, 0.93] }, { name: 'Gas detector' }, { name: 'Thermocouple or RTD' }],
    link: 'All process instruments',
  },
  {
    slug: 'electrical-ex-equipment', no: 6, name: 'Ex electrical', to: [0.85, 0.785],
    text: 'Keeps sparks away from gas and dust. Send the zone, the gas group and the temperature class with the part number.',
    items: [{ name: 'Ex junction box', to: [0.42, 0.06] }, { name: 'Cable glands', to: [0.17, 0.66] }, { name: 'Terminals' }, { name: 'Hazardous area light' }, { name: 'Ex motor' }],
    link: 'All electrical and Ex equipment',
  },
  {
    slug: 'hydraulics-pneumatics', no: 7, name: 'Hydraulics', to: [0.69, 0.865],
    text: 'Lift, push and steer. Measure the bore, the rod, the stroke, the closed length and the pins.',
    items: [{ name: 'Hydraulic cylinder', to: [0.3, 0.76] }, { name: 'Rod and seal kit', to: [0.8, 0.28] }, { name: 'Hoses and fittings', to: [0.5, 0.12] }, { name: 'Hydraulic pump' }, { name: 'Valve and coil' }],
    link: 'All hydraulic and pneumatic parts',
  },
  {
    slug: 'pumps', no: 8, name: 'Pumps', to: [0.455, 0.815],
    text: 'Move slurry, water and process liquids. Send the pump model, the serial number and the impeller diameter.',
    items: [{ name: 'Impeller and casing', to: [0.15, 0.9] }, { name: 'Mechanical seal', to: [0.5, 0.08] }, { name: 'Coupling', to: [0.63, 0.88] }, { name: 'Motor', to: [0.93, 0.42] }, { name: 'Bearing assembly', to: [0.43, 0.93] }],
    link: 'All pumps and pump parts',
  },
  {
    slug: 'bearings-drives', no: 9, name: 'Bearings and drives', to: [0.225, 0.8],
    text: 'Carry the shafts in conveyors, fans and mills. Send the complete number, with every letter at the end.',
    items: [{ name: 'Spherical roller bearing', to: [0.17, 0.8] }, { name: 'Plummer block housing', to: [0.2, 0.17] }, { name: 'Shaft seals', to: [0.78, 0.7] }, { name: 'Coupling', to: [0.91, 0.12] }, { name: 'Gearbox part' }],
    link: 'All bearings and drive parts',
  },
  {
    slug: 'crusher-screen-earthmoving-parts', no: 10, name: 'Wear parts', to: [0.06, 0.79],
    text: 'Dig, crush and screen. They wear out on a schedule, so send the date of your next stop.',
    items: [{ name: 'Bucket teeth and adapters', to: [0.3, 0.92] }, { name: 'Track roller', to: [0.85, 0.2] }, { name: 'Screen panels', to: [0.12, 0.13] }, { name: 'Crusher liners' }, { name: 'Wear plate' }],
    link: 'All crusher, screen and earthmoving parts',
  },
];

export const lineupPoints = points.groups as unknown as Record<string, StagePoints>;
export const lineupOutline = points.outline as unknown as Outline;
