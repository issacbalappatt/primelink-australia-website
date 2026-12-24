import points from './unit-points.json';

/**
 * Parts shown on the model of a packaged HVAC unit, on the HVAC page.
 * Positions come from unit-points.json, exported from the 3D model, so the
 * labels stay on the parts. `to` is where a label sits: a share of the full
 * frame for the group label, a share of the close-up for the items.
 */
type Pt = [number, number];

export interface StageItem {
  name: string;
  /** Label position in the close-up. Without it, the item is listed but not marked. */
  to?: Pt;
  /** Mark position in the close-up, when another part hides the point from the 3D model. */
  at?: Pt;
}
export interface StageGroup {
  /** Last part of the address under /products/. */
  slug: string;
  no: number;
  name: string;
  text: string;
  to: Pt;
  items: StageItem[];
  /** What to send for a quote. Without it, the list of the product family is used. */
  sendUs?: string[];
  link?: string;
}
export interface StagePoints { crop: [number, number, number, number]; label: Pt; items: Pt[] }
/**
 * Outline of everything in the picture at evenly spaced moments of the film, from the 3D model:
 * centre x, centre y, width and height, as shares of the picture. The first is the closed picture
 * and the last is the open picture. The view follows it, so nothing leaves the window.
 */
export type Outline = [number, number, number, number][];

/** Width of the closed picture for the browser: the machines fill 49% of a wide window and 92% of a phone. */
export const closedSizes = ([[, , w]]: Outline) => `(max-width: 899px) ${Math.round(92 / w)}vw, ${Math.round(49 / w)}vw`;

export const unitGroups: StageGroup[] = [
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

export const unitPoints = points as unknown as Record<string, StagePoints>;
export const unitOutline: Outline = [
  [0.7075, 0.5275, 0.515, 0.605], [0.7025, 0.529, 0.5116, 0.6022], [0.6948, 0.5304, 0.5097, 0.599], [0.6888, 0.5281, 0.5186, 0.6023],
  [0.6846, 0.5205, 0.5424, 0.6145], [0.6769, 0.5089, 0.5837, 0.6323], [0.6613, 0.4964, 0.6401, 0.6503], [0.6339, 0.4847, 0.7113, 0.6653],
  [0.6009, 0.4758, 0.7764, 0.6765], [0.57, 0.4733, 0.8149, 0.6961], [0.54, 0.4811, 0.8344, 0.7333], [0.5144, 0.4942, 0.8497, 0.7623],
  [0.501, 0.503, 0.858, 0.775],
];
