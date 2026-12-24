import points from './unit-points.json';

/**
 * Parts shown on the home page model of a packaged HVAC unit.
 * Positions come from unit-points.json, exported from the 3D model, so the
 * labels stay on the parts. `to` is where a label sits: a share of the full
 * frame for the group label, a share of the close-up for the items.
 */
type Pt = [number, number];

export interface UnitItem {
  name: string;
  /** Label position in the close-up. Without it, the item is listed but not marked. */
  to?: Pt;
}
export interface UnitGroup {
  slug: string;
  no: number;
  name: string;
  text: string;
  to: Pt;
  items: UnitItem[];
}

export const unitGroups: UnitGroup[] = [
  {
    slug: 'dampers-airflow', no: 1, name: 'Dampers', to: [0.89, 0.395],
    text: 'Let outside air in, and shut the duct on a fire or gas alarm. The damper and its actuator carry separate part numbers.',
    items: [
      { name: 'Damper blades and frame', to: [0.86, 0.17] },
      { name: 'Damper actuator', to: [0.36, 0.86] },
      { name: 'Bearings and linkage', to: [0.4, 0.3] },
    ],
  },
  {
    slug: 'filters-air-quality', no: 2, name: 'Filters', to: [0.822, 0.35],
    text: 'Keep dust and salt off the coil. List every stage, because each stage has its own frame size and grade.',
    items: [
      { name: 'Pleated panel filter', to: [0.72, 0.14] },
      { name: 'Holding frame and clips', to: [0.3, 0.9] },
    ],
  },
  {
    slug: 'coils-heat-exchangers', no: 3, name: 'Coils', to: [0.742, 0.395],
    text: 'Move heat between the air and the refrigerant. We quote from a drawing, or from the size, row count and connection side.',
    items: [
      { name: 'Evaporator coil', to: [0.72, 0.08] },
      { name: 'Return bends and headers', to: [0.2, 0.36] },
      { name: 'Condenser coil' },
    ],
  },
  {
    slug: 'heaters-electrical', no: 4, name: 'Heaters', to: [0.668, 0.35],
    text: 'Dry and warm the air. In a hazardous area, the heater needs a certificate for the zone and the temperature class.',
    items: [
      { name: 'Heating elements', to: [0.78, 0.14] },
      { name: 'Ex terminal box', to: [0.2, 0.4] },
      { name: 'Cable glands', to: [0.22, 0.9] },
    ],
  },
  {
    slug: 'fans-motors', no: 5, name: 'Fans and motors', to: [0.7, 0.15],
    text: 'Move the air. The motor and the fan each have a label with its own part number. Send both.',
    items: [
      { name: 'Fan impeller', to: [0.64, 0.1] },
      { name: 'Fan motor', to: [0.44, 0.72] },
      { name: 'Inlet cone', to: [0.93, 0.84] },
      { name: 'Condenser fan and guard', to: [0.2, 0.56] },
    ],
  },
  {
    slug: 'compressors', no: 6, name: 'Compressor', to: [0.185, 0.885],
    text: 'Pumps the refrigerant. Send the compressor model and the unit model, because one unit can be built with several compressors.',
    items: [
      { name: 'Complete compressor', to: [0.12, 0.56] },
      { name: 'Valve plate and gasket set', to: [0.17, 0.27] },
      { name: 'Motor protection module', to: [0.6, 0.18] },
      { name: 'Oil sight glass', to: [0.13, 0.86] },
    ],
  },
  {
    slug: 'refrigeration-components', no: 7, name: 'Valves and line parts', to: [0.5, 0.9],
    text: 'Meter and clean the refrigerant. A solenoid valve body and its electrical coil are sold separately.',
    items: [
      { name: 'Filter drier', to: [0.3, 0.16] },
      { name: 'Sight glass', to: [0.5, 0.7] },
      { name: 'Solenoid valve and coil', to: [0.52, 0.08] },
      { name: 'Expansion valve (TX valve)', to: [0.8, 0.66] },
      { name: 'Liquid receiver', to: [0.13, 0.93] },
    ],
  },
  {
    slug: 'controls-instrumentation', no: 8, name: 'Controls', to: [0.15, 0.29],
    text: 'Start, stop and protect the unit. Include the order code and the hardware revision from the label.',
    items: [
      { name: 'Controller and I/O modules', to: [0.86, 0.6] },
      { name: 'Contactors and overloads', to: [0.86, 0.44] },
      { name: 'Circuit breakers', to: [0.86, 0.28] },
      { name: 'Cable glands', to: [0.8, 0.86] },
    ],
  },
];

export const unitPoints = points as unknown as Record<string, { crop: [number, number, number, number]; label: Pt; items: Pt[] }>;

/** Frames in the opening sequence (public/img/unit/seq). */
export const frameCount = 56;
