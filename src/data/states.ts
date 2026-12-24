import map from './australia-map.json';

/** Delivery notes by state. Mine counts come from the same data set as the map. */
export interface StateInfo {
  id: string;
  code: string;
  name: string;
  sites: string;
  points: string[];
  plan: string;
}
export const states: StateInfo[] = [
  {
    id: 'wa', code: 'WA', name: 'Western Australia',
    sites: 'Iron ore in the Pilbara, gold in the Goldfields, and five LNG plants on the north-west coast and offshore.',
    points: ['Perth', 'Karratha and Dampier', 'Port Hedland', 'Newman', 'Kalgoorlie', 'Onslow'],
    plan: 'Pilbara summers put the most load on switchroom cooling. Cyclones can close roads and ports from November to April, so plan filters, fan motors and compressors for delivery before then.',
  },
  {
    id: 'qld', code: 'QLD', name: 'Queensland',
    sites: 'Coal in the Bowen Basin, base metals around Mount Isa, and three LNG plants on Curtis Island.',
    points: ['Brisbane', 'Gladstone', 'Mackay', 'Moranbah', 'Emerald', 'Townsville', 'Mount Isa'],
    plan: 'Coal dust loads intake filters quickly. For Curtis Island, state the barge or logistics contact, because goods cross from the mainland. The wet season can close inland roads.',
  },
  {
    id: 'nsw', code: 'NSW', name: 'New South Wales',
    sites: 'Coal in the Hunter Valley and the Illawarra, gold and copper in the Central West, and most of the country’s data centres.',
    points: ['Sydney', 'Newcastle', 'Muswellbrook and Singleton', 'Wollongong', 'Orange', 'Cobar', 'Broken Hill'],
    plan: 'Data centres often accept deliveries only in a booked time slot. Give the site access rules with your request.',
  },
  {
    id: 'vic', code: 'VIC', name: 'Victoria',
    sites: 'Gas processing in Gippsland, gold around Bendigo, and data centres and manufacturing in Melbourne.',
    points: ['Melbourne', 'Geelong', 'Sale and Longford', 'Bendigo', 'Latrobe Valley'],
    plan: 'Offshore Gippsland work goes through a supply base. Send the base address, the vessel date and the packing rules.',
  },
  {
    id: 'sa', code: 'SA', name: 'South Australia',
    sites: 'Copper and uranium at Olympic Dam and other mines in the north, and steel, gas and defence sites.',
    points: ['Adelaide', 'Port Augusta', 'Whyalla', 'Roxby Downs', 'Moomba'],
    plan: 'Dust storms and high temperatures are hard on condensers. Ask for coil coatings and spare filters together.',
  },
  {
    id: 'nt', code: 'NT', name: 'Northern Territory',
    sites: 'LNG in Darwin, manganese on Groote Eylandt, bauxite at Gove and gold in the Tanami.',
    points: ['Darwin', 'Katherine', 'Tennant Creek', 'Alice Springs', 'Nhulunbuy'],
    plan: 'High humidity all year makes corrosion the main problem in Darwin. Some sites depend on barges in the wet season, so allow extra time from November to April.',
  },
  {
    id: 'tas', code: 'TAS', name: 'Tasmania',
    sites: 'Base metals and iron ore on the west coast, smelting and hydro power.',
    points: ['Burnie', 'Devonport', 'Launceston', 'Hobart', 'Rosebery'],
    plan: 'Road freight crosses Bass Strait by ship. Add that crossing when you plan a shutdown date.',
  },
  {
    id: 'act', code: 'ACT', name: 'Australian Capital Territory',
    sites: 'Data centres, laboratories and government buildings.',
    points: ['Canberra', 'Queanbeyan'],
    plan: 'Secure sites need names and vehicle details before delivery. Send the access form with the order.',
  },
];
const byState = map.byState as Record<string, number>;
const lng: Record<string, number> = { WA: 5, QLD: 3, NT: 2 };
export const mines = (code: string) => byState[code] ?? 0;
export const lngPlants = (code: string) => lng[code] ?? 0;
