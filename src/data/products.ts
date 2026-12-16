export interface Part {
  name: string;
  note: string;
}

export interface ProductCategory {
  slug: string;
  name: string;
  short: string;
  pageTitle: string;
  description: string;
  icon: string;
  intro: string;
  parts: Part[];
  sendUs: string[];
  standards: string[];
  makes: string[];
}

export const categories: ProductCategory[] = [
  {
    slug: 'compressors',
    pageTitle: 'Industrial HVAC and refrigeration compressors',
    description: 'Request replacement compressors and service parts for mine switchrooms, LNG plants and analyser shelters. Identify the unit using both equipment labels.',
    name: 'Compressors and compressor parts',
    short: 'Reciprocating, scroll and screw compressors, plus the parts that keep them running.',
    icon: 'tabler:engine',
    intro:
      'For a replacement compressor, send the compressor model as well as the packaged unit model. If you only need a service part, identify the assembly or item number on the parts drawing.',
    parts: [
      { name: 'Semi-hermetic reciprocating compressors', note: 'Include the full compressor model and suffix' },
      { name: 'Hermetic compressors for hazardous areas', note: 'Include the original Ex marking and unit model' },
      { name: 'Scroll and tandem scroll compressors', note: 'Single units and manifolded sets' },
      { name: 'Screw compressors', note: 'Complete units and rotor sets' },
      { name: 'Valve plates and gasket sets', note: 'Overhaul kits by model and serial' },
      { name: 'Oil pumps and oil pressure safety switches', note: 'Mechanical and electronic types' },
      { name: 'Capacity control and unloader assemblies', note: 'Solenoid coils and valve bodies' },
      { name: 'Crankcase heaters', note: 'Belt and insertion types' },
      { name: 'Motor protection modules', note: 'Matched to compressor and supply voltage' },
    ],
    sendUs: [
      'Compressor model, serial number and full suffix',
      'Packaged unit model or equipment tag',
      'Refrigerant, voltage, phase and frequency from the label',
      'Complete compressor or specific service part',
    ],
    standards: ['AS/NZS 5149 (refrigerating systems)', 'EN 378', 'Pressure Equipment Directive (PED) where required'],
    makes: ['Bitzer', 'Copeland', 'Danfoss', 'Carrier', 'Trane', 'York'],
  },
  {
    slug: 'coils-heat-exchangers',
    pageTitle: 'Replacement HVAC coils and heat exchangers',
    description: 'Request a condenser coil, evaporator coil or heat exchanger for industrial HVAC equipment. Include dimensions, connection locations and coating requirements.',
    name: 'Coils and heat exchangers',
    short: 'DX, chilled water and condenser coils, brazed plate and shell-and-tube heat exchangers.',
    icon: 'tabler:temperature',
    intro:
      'For a switchroom condenser coil, a drawing that shows the connections and mounting points is more useful than face dimensions alone. For a plate heat exchanger, start with the manufacturer’s model and serial number.',
    parts: [
      { name: 'Direct expansion (DX) evaporator coils', note: 'Built to original dimensions and circuiting' },
      { name: 'Chilled water and hot water coils', note: 'Copper, cupronickel or SS316 tube' },
      { name: 'Condenser coils', note: 'Air-cooled, with protective coatings' },
      { name: 'Brazed plate heat exchangers', note: 'Refrigerant and water applications' },
      { name: 'Shell-and-tube heat exchangers', note: 'Condensers, evaporators and oil coolers' },
      { name: 'Coil coatings', note: 'Epoxy and polyurethane systems for salt-laden air' },
    ],
    sendUs: [
      'Coil drawing or exchanger nameplate',
      'Overall dimensions in mm, including mounting flanges',
      'Connection sizes and positions with the viewing direction marked',
      'Tube and fin materials, coating or duty if specified',
    ],
    standards: ['NORSOK H-001 (HVAC for offshore)', 'AS/NZS 5149', 'ASME / PED for pressure vessels where required'],
    makes: ['Alfa Laval', 'Danfoss', 'Carrier', 'Trane', 'York', 'Daikin'],
  },
  {
    slug: 'fans-motors',
    pageTitle: 'Industrial HVAC fans, motors and drives',
    description: 'Request fan motors, complete fan assemblies and drives for Australian mine switchrooms and industrial cooling units. See which nameplate details to include.',
    name: 'Fans, motors and drives',
    short: 'Axial and centrifugal fans, EC fans, Ex-rated motors, belts, pulleys and drives.',
    icon: 'tabler:propeller',
    intro:
      'A motor label identifies the motor. For a complete fan assembly, also include the fan model and housing details. For a switchroom with duty and standby units, identify which unit needs the part.',
    parts: [
      { name: 'Axial and centrifugal fans', note: 'Impellers, complete fan sets and housings' },
      { name: 'Non-sparking direct-drive fans', note: 'For hazardous-area condensers and evaporators' },
      { name: 'EC fans and EC motor retrofits', note: 'For energy and control upgrades' },
      { name: 'Ex d, Ex db and Ex eb motors', note: 'Include required gas group and temperature class' },
      { name: 'Safe-area IE3 and IE4 motors', note: 'IEC and NEMA frames' },
      { name: 'Variable speed drives', note: 'Including drives for Ex motors' },
      { name: 'Belts, pulleys and taper-lock bushes', note: 'Matched sets for fan drives' },
      { name: 'Bearings and anti-vibration mounts', note: 'Motor and fan shaft bearings' },
    ],
    sendUs: [
      'Motor, fan assembly or drive required',
      'Fan and motor model numbers or label photos',
      'Frame size, mounting, speed and electrical ratings',
      'Specified airflow, pressure and hazardous area requirements if applicable',
    ],
    standards: ['IECEx and ATEX', 'AS/NZS 60079 series', 'IEC 60034 (rotating machines)'],
    makes: ['ABB', 'WEG', 'Siemens', 'Ziehl-Abegg', 'ebm-papst'],
  },
  {
    slug: 'controls-instrumentation',
    pageTitle: 'HVAC controllers, sensors and instrumentation',
    description: 'Identify HVAC controllers, sensors and switches for analyser shelters and control rooms. Request a quote with the original order code and revision.',
    name: 'Controls and instrumentation',
    short: 'Controllers, sensors, transmitters, switches and thermostats for HVAC systems.',
    icon: 'tabler:gauge',
    intro:
      'For an analyser shelter controller, specify whether you need the display, controller or an input module. If the original code is discontinued, include the revision and tell us whether your site can review an alternative.',
    parts: [
      { name: 'HVAC controllers and I/O modules', note: 'Include order code and hardware revision' },
      { name: 'Cabinet cooler and sample chiller controls', note: 'Thermostats, controllers and Ex switches' },
      { name: 'Temperature and humidity sensors', note: 'Duct, room and immersion types' },
      { name: 'Pressure and differential pressure transmitters', note: 'Including Ex i and Ex d versions' },
      { name: 'Pressure switches and pressostats', note: 'High, low and dual pressure' },
      { name: 'Thermostats and frost protection', note: 'Mechanical and electronic' },
      { name: 'Airflow switches and monitors', note: 'For fan and damper proving' },
      { name: 'Gas detection interface relays', note: 'For HVAC shutdown logic' },
    ],
    sendUs: [
      'Device order code and revision from the label',
      'Equipment model and component required',
      'Signal type, range and process connection where applicable',
      'Site documentation and any restrictions on alternatives',
    ],
    standards: ['IECEx and ATEX for Ex i and Ex d devices', 'IEC 61010 (measurement equipment)'],
    makes: ['Honeywell', 'Siemens', 'Danfoss', 'Johnson Controls', 'Belimo'],
  },
  {
    slug: 'refrigeration-components',
    pageTitle: 'Refrigeration valves, coils and filter driers',
    description: 'Request industrial refrigeration valves, solenoid coils, filter driers and service parts. Identify individual components using labels and connection details.',
    name: 'Valves and refrigeration components',
    short: 'Expansion valves, solenoid valves, filter driers, sight glasses and safety valves.',
    icon: 'tabler:snowflake',
    intro:
      'For a solenoid valve, identify whether the request covers the valve body, the electrical coil or both. A photo of each label helps distinguish the two codes. For a filter drier, specify a complete unit or a replacement core.',
    parts: [
      { name: 'Thermostatic expansion valves and orifices', note: 'Matched to refrigerant and capacity' },
      { name: 'Electronic expansion valves and drivers', note: 'Stepper and pulse-width types' },
      { name: 'Solenoid valves and coils', note: 'Including Ex-rated coils' },
      { name: 'Filter driers and replaceable cores', note: 'Liquid and suction line' },
      { name: 'Sight glasses and moisture indicators', note: 'Flare, solder and weld connections' },
      { name: 'Pressure relief valves', note: 'Include required set-pressure documentation' },
      { name: 'Ball valves and service valves', note: 'Refrigerant-rated' },
      { name: 'Liquid receivers and oil separators', note: 'With pressure equipment documents' },
    ],
    sendUs: [
      'Manufacturer and component code',
      'Valve body, coil, complete unit or service part',
      'Refrigerant and connection size and type',
      'Orifice code, coil voltage or core model as applicable',
    ],
    standards: ['AS/NZS 5149', 'EN 378', 'PED / AS 4343 for pressure equipment'],
    makes: ['Danfoss', 'Copeland', 'Bitzer', 'Carrier'],
  },
  {
    slug: 'dampers-airflow',
    pageTitle: 'Industrial HVAC dampers and actuators',
    description: 'Request HVAC damper assemblies, replacement actuators and intake louvres for industrial facilities. Include the original model and site specification.',
    name: 'Dampers and air distribution',
    short: 'Fire, blast and gas-tight dampers, actuators, louvres and air terminals.',
    icon: 'tabler:wind',
    intro:
      'For a damper actuator enquiry, include the actuator label and the damper tag. For a complete assembly, mark the duct opening, mounting flange and actuator side on the drawing. Identify any project approvals required for a replacement.',
    parts: [
      { name: 'Fire dampers', note: 'Rated to A-60 and H-class divisions where required' },
      { name: 'Blast dampers', note: 'Rated to the specified overpressure' },
      { name: 'Gas-tight and shut-off dampers', note: 'For HVAC isolation on gas detection' },
      { name: 'Damper actuators', note: 'Electric and pneumatic, safe-area and Ex' },
      { name: 'Weather and sand trap louvres', note: 'For air intakes in harsh climates' },
      { name: 'Grilles, diffusers and air valves', note: 'Stainless and aluminium' },
    ],
    sendUs: [
      'Damper tag, model and component required',
      'Opening dimensions in mm and mounting drawing',
      'Actuator code, supply voltage and specified fail position',
      'Required ratings and documentation from the site specification',
    ],
    standards: ['NORSOK H-001', 'IMO FTP Code (marine fire testing)', 'IECEx and ATEX for actuators'],
    makes: ['Belimo', 'Siemens', 'Johnson Controls'],
  },
  {
    slug: 'filters-air-quality',
    pageTitle: 'Switchroom HVAC filters and air treatment',
    description: 'Request replacement filters for mine switchrooms, E-houses and analyser shelters. Specify each filter stage, frame dimensions and quantity per change.',
    name: 'Filters and air treatment',
    short: 'Panel, bag and HEPA filters, salt-air separators and coalescers for air intakes.',
    icon: 'tabler:filter',
    intro:
      'A switchroom intake may have several filter stages. List each stage separately, including its grade and actual frame dimensions. For a shutdown, show the number of filters per bank and how many banks the order covers.',
    parts: [
      { name: 'Panel and pleated filters', note: 'ISO 16890 grades' },
      { name: 'Bag and compact filters', note: 'Including high-temperature media' },
      { name: 'HEPA filters', note: 'For control rooms and laboratories' },
      { name: 'Vane separators and demisters', note: 'For salt-laden marine air' },
      { name: 'Coalescer filters', note: 'For mist and droplet removal' },
      { name: 'Activated carbon filters', note: 'For H₂S and odour control' },
    ],
    sendUs: [
      'Stage and filter code or label photo',
      'Actual width, height and depth in mm',
      'Filter grade, frame and seal type if known',
      'Quantity per bank and number of banks',
    ],
    standards: ['ISO 16890', 'EN 1822 (HEPA)', 'NORSOK H-001'],
    makes: ['Camfil', 'AAF', 'Donaldson'],
  },
  {
    slug: 'heaters-electrical',
    pageTitle: 'HVAC duct heaters and electrical spares',
    description: 'Request HVAC duct heaters, elements and electrical spares. Identify the assembly and individual component using nameplate details and equipment drawings.',
    name: 'Heaters and electrical parts',
    short: 'Ex duct heaters, heating elements, thermal cut-outs, contactors and Ex enclosures.',
    icon: 'tabler:bolt',
    intro:
      'Specify whether you need the full duct heater, an element or an electrical control component. A heater assembly tag and the component reference from the drawing help identify the requested item. Include any original hazardous area marking and site documentation requirements.',
    parts: [
      { name: 'Ex duct heaters', note: 'Provide the original rating and area specification' },
      { name: 'Heating elements', note: 'Replacement elements for existing heater banks' },
      { name: 'Thermal cut-outs and limit thermostats', note: 'Manual and automatic reset' },
      { name: 'Contactors, relays and overloads', note: 'For HVAC motor control centres' },
      { name: 'Ex e and Ex d enclosures', note: 'Junction boxes and control stations, SS304 and SS316 options' },
      { name: 'Cable glands and accessories', note: 'Specify cable type and required Ex marking' },
      { name: 'Isolators and local control stations', note: 'Safe-area and Ex' },
    ],
    sendUs: [
      'Heater assembly model or tag and component reference',
      'Nameplate voltage, power and heating stages if applicable',
      'Duct or bank dimensions and mounting drawing',
      'Required documentation and original Ex marking if applicable',
    ],
    standards: ['IECEx and ATEX', 'AS/NZS 60079 series', 'IEC 60204 / AS/NZS 3000 as applicable'],
    makes: ['ABB', 'Siemens', 'Schneider Electric'],
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
