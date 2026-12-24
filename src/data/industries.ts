export type IndustryGroup = 'Oil and gas' | 'Mining and energy' | 'Data centres and industry';
export const industryGroups: IndustryGroup[] = ['Mining and energy', 'Oil and gas', 'Data centres and industry'];

export interface Industry {
  slug: string;
  name: string;
  group: IndustryGroup;
  keywords: string[];
  short: string;
  intro: string;
  conditions: { title: string; text: string }[];
  supply: string[]; // product category slugs
  focus: string[];
}

export const industries: Industry[] = [
  {
    slug: 'mining-minerals',
    group: 'Mining and energy',
    keywords: ['mining spare parts', 'mining equipment parts', 'mine site supplies', 'mining HVAC parts'],
    name: 'Mining and minerals',
    short: 'Parts for conveyors, crushers, screens, pumps, mobile plant and cooling, from pit to port.',
    intro:
      'One stopped conveyor stops the plant behind it. We quote parts for fixed and mobile plant on one list: rollers, wear parts, bearings, pump and hydraulic parts, electrical parts, and cooling for switchrooms, workshops and camps.',
    conditions: [
      { title: 'Dust and abrasion', text: 'Tell us the ore and the duty. It decides the liner material, the seal type and the filter class.' },
      { title: 'Planned stops', text: 'Give the shutdown date and the work order for each line, so that long lead items are ordered first.' },
      { title: 'Mixed fleets', text: 'Most sites run machines from many makers and years. Put them all on one list. You do not have to split it.' },
    ],
    supply: ['conveyor-parts', 'crusher-screen-earthmoving-parts', 'bearings-drives', 'hydraulics-pneumatics', 'pumps', 'electrical-ex-equipment', 'filters-air-quality', 'compressors'],
    focus: ['Conveyor rollers, pulleys and belt cleaners', 'Crusher liners, screen panels and bucket teeth', 'Slurry pump parts and mechanical seals', 'Switchroom and camp cooling parts'],
  },
  {
    slug: 'power-utilities',
    group: 'Mining and energy',
    keywords: ['power station parts', 'power station spares', 'substation spares', 'battery room cooling'],
    name: 'Power and utilities',
    short: 'Parts for power stations, substations and utility plants: pumps, valves, drives, switchgear and cooling.',
    intro:
      'Power stations and substations run for decades, longer than many of their parts stay in production. We look for the original part first and then for an equivalent that your engineer can approve.',
    conditions: [
      { title: 'Long asset life', text: 'Many control, switchgear and valve parts are discontinued. Send the old code, even if the maker no longer lists it.' },
      { title: 'Heat', text: 'Drives, batteries and protection relays fail early in a warm room, so cooling parts belong on the critical list.' },
      { title: 'Fuel gas areas', text: 'Gas turbine enclosures and fuel gas skids have hazardous areas. Send the zone with the part number.' },
    ],
    supply: ['electrical-ex-equipment', 'valves-flanges-gaskets', 'pumps', 'bearings-drives', 'process-instruments', 'controls-instrumentation', 'fans-motors', 'compressors'],
    focus: ['Discontinued control and switchgear parts', 'Valves, gaskets and stud bolts for outages', 'Cooling water and boiler feed pump parts', 'Switchroom and battery room cooling'],
  },
  {
    slug: 'hydrogen-renewables',
    group: 'Mining and energy',
    keywords: ['hydrogen hazardous area equipment', 'IIB+H2 equipment', 'BESS cooling spares', 'wind and solar spares'],
    name: 'Hydrogen and renewables',
    short: 'Parts for hydrogen production and storage, batteries, and wind and solar substations.',
    intro:
      'Hydrogen needs equipment for gas group IIC or IIB+H2, and that rules out many standard parts. Battery and solar sites have no staff nearby, so the right part has to be in the van on the first visit.',
    conditions: [
      { title: 'Hydrogen gas groups', text: 'Motors, heaters, valves and instruments near hydrogen must be certified for IIC or IIB+H2. We check the marking before we quote.' },
      { title: 'Battery cooling', text: 'Battery containers need a stable temperature to protect the cells and the warranty. Send the cooling unit model with the container type.' },
      { title: 'Sites without staff', text: 'List every part for the visit on one request, with the site address and the date of the visit.' },
    ],
    supply: ['electrical-ex-equipment', 'valves-flanges-gaskets', 'process-instruments', 'data-centre-equipment', 'fans-motors', 'heaters-electrical', 'controls-instrumentation'],
    focus: ['Equipment for gas groups IIC and IIB+H2', 'Battery container cooling parts', 'Pressure and gas detection instruments', 'Substation spares'],
  },
  {
    slug: 'offshore-platforms',
    group: 'Oil and gas',
    keywords: ['offshore platform spares', 'offshore equipment parts', 'offshore HVAC spares'],
    name: 'Offshore platforms',
    short: 'Valves, instruments, Ex equipment, pump and ventilation parts for fixed platforms.',
    intro:
      'A part that misses the boat can wait a week. Send the module, the equipment tag and the part code, with the supply base and the freight cut-off, so that you can judge the quote against the next sailing.',
    conditions: [
      { title: 'Hazardous areas', text: 'Include the original marking, the certificate number if you have it, and the site specification. We point out any change that your engineer must review.' },
      { title: 'Salt', text: 'Give the original material and coating. For bolts, valves and enclosures that decides how long the part lasts.' },
      { title: 'Supply base', text: 'Give the date each item is due at the base, the work order number and the packing instructions.' },
    ],
    supply: ['valves-flanges-gaskets', 'electrical-ex-equipment', 'process-instruments', 'pumps', 'dampers-airflow', 'fans-motors', 'heaters-electrical', 'coils-heat-exchangers'],
    focus: ['Valves, gaskets and stud bolts with certificates', 'Ex junction boxes, glands and lighting', 'Fire, gas-tight and shut-off dampers', 'Ex fan motors and duct heaters'],
  },
  {
    slug: 'fpso-marine',
    group: 'Oil and gas',
    keywords: ['FPSO spare parts', 'marine spare parts', 'drilling rig spares', 'marine HVAC spares'],
    name: 'FPSO and marine',
    short: 'Pump, valve, hydraulic, electrical and refrigeration parts for FPSOs, rigs and support vessels.',
    intro:
      'A floating facility follows class rules and process safety rules at the same time. We quote parts with the certificates that both need, and deliver to the port, the supply base or the vessel agent.',
    conditions: [
      { title: 'Class society rules', text: 'Some parts need type approval or a certificate that the class society of the vessel accepts. Tell us which society it is.' },
      { title: 'Motion and vibration', text: 'Mounts, bearings and fixings must suit constant movement.' },
      { title: 'Ports and agents', text: 'Give the port, the agent and the sailing date. Freight and customs papers depend on them.' },
    ],
    supply: ['pumps', 'valves-flanges-gaskets', 'hydraulics-pneumatics', 'electrical-ex-equipment', 'refrigeration-components', 'compressors', 'coils-heat-exchangers', 'fans-motors'],
    focus: ['Seawater pump parts and seals', 'Hydraulic parts for cranes and winches', 'Galley and accommodation refrigeration', 'Delivery to the port or the agent'],
  },
  {
    slug: 'lng-gas-processing',
    group: 'Oil and gas',
    keywords: ['LNG plant spares', 'gas plant spare parts', 'gas processing equipment parts', 'analyser house HVAC'],
    name: 'LNG and gas processing',
    short: 'Valves, instruments, seals, Ex equipment and cooling parts for LNG trains, gas plants and pipelines.',
    intro:
      'Gas plants run for years between shutdowns, so the outage list has to be right the first time. Send it early. We mark the long lead items and the parts that need certificates.',
    conditions: [
      { title: 'Remote sites', text: 'Plants are often far from the nearest city. Give the receiving point, so that the quote includes freight to it.' },
      { title: 'Heat and dust', text: 'Electrical rooms, analyser houses and air intakes work in high temperatures. Their cooling and filter parts wear faster.' },
      { title: 'Shutdown window', text: 'Parts must be on site before the window opens. We quote dispatch and delivery dates for each line.' },
    ],
    supply: ['valves-flanges-gaskets', 'process-instruments', 'electrical-ex-equipment', 'pumps', 'compressors', 'filters-air-quality', 'heaters-electrical', 'controls-instrumentation'],
    focus: ['Valves, gaskets and stud bolts for shutdowns', 'Transmitters, solenoid valves and gas detectors', 'Mechanical seals and pump parts', 'Substation and analyser house cooling'],
  },
  {
    slug: 'refining-petrochemical',
    group: 'Oil and gas',
    keywords: ['refinery spare parts', 'petrochemical plant parts', 'turnaround materials', 'refinery HVAC parts'],
    name: 'Refining and petrochemical',
    short: 'Pump, valve, instrument, Ex and ventilation parts for refineries, chemical plants and terminals.',
    intro:
      'In a refinery, a part without its papers is a part that cannot be fitted. We list each certificate by name in the quote, so that your management of change file is complete before delivery.',
    conditions: [
      { title: 'Corrosive service', text: 'Sulphur compounds and acids attack standard materials. Send the material from the data sheet, not only the size.' },
      { title: 'Toxic gas', text: 'Gas-tight dampers, carbon filters and gas detectors protect occupied buildings. They need regular replacement parts.' },
      { title: 'Records', text: 'Tell us which certificates the site needs: material, pressure test, calibration or Ex.' },
    ],
    supply: ['pumps', 'valves-flanges-gaskets', 'process-instruments', 'electrical-ex-equipment', 'dampers-airflow', 'filters-air-quality', 'fans-motors', 'controls-instrumentation'],
    focus: ['Pump parts and seals to API 610 and API 682', 'Valves and gaskets for turnarounds', 'Gas detection and Ex instruments', 'Control room pressurisation parts'],
  },
  {
    slug: 'data-centres',
    group: 'Data centres and industry',
    keywords: ['data centre equipment suppliers', 'data centre cooling parts', 'CRAC unit parts', 'UPS batteries Australia'],
    name: 'Data centres and telecommunications',
    short: 'Cooling, UPS, power distribution and rack parts for data centres, exchanges and remote shelters.',
    intro:
      'Cooling and power run every hour of the year, so their wear parts can be planned: fans, filters, batteries, belts and sensors. Send your equipment list and we quote the next change, or send one alarm code for a fault today.',
    conditions: [
      { title: 'Redundancy', text: 'An N+1 room with one failed unit has no spare. Tell us how much redundancy is left, so that we know what is urgent.' },
      { title: 'Access rules', text: 'Many sites take deliveries only in a window, with names and vehicle details in advance. Put the rules in the request.' },
      { title: 'Remote shelters', text: 'Exchanges and telecom shelters are often hours away. One visit has to fix the fault, so quote the related parts together.' },
    ],
    supply: ['data-centre-equipment', 'electrical-ex-equipment', 'pumps', 'fans-motors', 'compressors', 'filters-air-quality', 'controls-instrumentation', 'refrigeration-components'],
    focus: ['EC fans, compressors and filters for CRAC units', 'UPS batteries, fans and power modules', 'Rack PDUs, containment and blanking panels', 'Chilled water pumps, seals and valves'],
  },
  {
    slug: 'water-wastewater',
    group: 'Data centres and industry',
    keywords: ['water treatment parts', 'wastewater pump parts', 'pump station spares', 'biogas hazardous area'],
    name: 'Water and wastewater',
    short: 'Pump, valve, instrument, blower and odour control parts for treatment plants and pump stations.',
    intro:
      'Treatment plants and pump stations work with solids, H₂S and biogas. We quote pump and valve parts, instruments, and the ventilation and Ex parts that survive there.',
    conditions: [
      { title: 'Corrosive gas', text: 'H₂S attacks copper, electronics and fins. Material and coating matter as much as the size.' },
      { title: 'Biogas zones', text: 'Digesters and gas holders have hazardous areas. Send the zone and the gas group.' },
      { title: 'Many small sites', text: 'A standard set of spares for all pump stations saves travel. We can build the list from your asset register.' },
    ],
    supply: ['pumps', 'valves-flanges-gaskets', 'process-instruments', 'electrical-ex-equipment', 'bearings-drives', 'fans-motors', 'filters-air-quality', 'dampers-airflow'],
    focus: ['Submersible and progressive cavity pump parts', 'Knife gate, check and butterfly valves', 'Flow, level and gas instruments', 'Odour control fans and carbon filters'],
  },
  {
    slug: 'commercial-industrial',
    group: 'Data centres and industry',
    keywords: ['industrial spare parts', 'factory spare parts', 'machine parts supplier', 'industrial HVAC parts'],
    name: 'Manufacturing and buildings',
    short: 'Machine, drive, hydraulic, electrical and cooling parts for factories, cold stores and large buildings.',
    intro:
      'A factory buys from many suppliers because its machines come from many countries. Send us the list with all of them. You get one quote, with the source and the delivery date of every part.',
    conditions: [
      { title: 'Imported machines', text: 'Send the machine maker, the model and the part number. If the maker does not answer, we look for the part it bought in.' },
      { title: 'Cold chain', text: 'A failed cold room can lose its stock in hours. Tell us that it is refrigeration, and which temperature you need.' },
      { title: 'Energy use', text: 'EC fans, variable speed drives and new motors can use less energy when an old part fails. Ask for both prices.' },
    ],
    supply: ['bearings-drives', 'hydraulics-pneumatics', 'electrical-ex-equipment', 'pumps', 'conveyor-parts', 'compressors', 'refrigeration-components', 'fans-motors'],
    focus: ['Bearings, belts, chain and gearboxes', 'Pneumatic and hydraulic parts', 'Drives, contactors and PLC modules', 'Chiller, cold room and air handling parts'],
  },
  {
    slug: 'chemical-pharmaceutical',
    group: 'Data centres and industry',
    keywords: ['chemical plant spare parts', 'pharmaceutical HVAC spares', 'cleanroom parts', 'solvent area equipment'],
    name: 'Chemical and pharmaceutical',
    short: 'Pump, valve, instrument, Ex and clean air parts for chemical plants, laboratories and production.',
    intro:
      'These sites combine hazardous areas with strict control of temperature, humidity and clean air. A replacement part has to match the original, or the validation starts again. We show every difference before you order.',
    conditions: [
      { title: 'Solvents and powders', text: 'Both create hazardous areas, for gas and for dust. Send the zone, the group and the temperature class.' },
      { title: 'Close control', text: 'Sensors, valves and actuators drift with age. Ask for the calibration certificate in the request.' },
      { title: 'Validated systems', text: 'Tell us if the system is validated. We then quote the same part first, and an equivalent only as an option.' },
    ],
    supply: ['pumps', 'valves-flanges-gaskets', 'process-instruments', 'electrical-ex-equipment', 'filters-air-quality', 'controls-instrumentation', 'fans-motors', 'coils-heat-exchangers'],
    focus: ['Dosing and diaphragm pump parts', 'HEPA and carbon filters', 'Sensors, transmitters and control valves', 'Ex extract fans and motors'],
  },
  {
    slug: 'defence-dangerous-goods',
    group: 'Data centres and industry',
    keywords: ['dangerous goods store equipment', 'munitions storage cooling', 'defence spares', 'temperature-controlled storage'],
    name: 'Defence and dangerous goods',
    short: 'Cooling, ventilation, Ex and electrical parts for dangerous goods stores and defence sites.',
    intro:
      'Dangerous goods and munitions must stay inside a set temperature range, often in a hazardous area. We quote parts for the cooling, the ventilation, the lighting and the controls of these stores.',
    conditions: [
      { title: 'Temperature limits', text: 'Give the limits for the store. They decide which cooling parts belong on the critical list.' },
      { title: 'Hazardous atmospheres', text: 'Flammable liquids and explosives need Ex equipment inside the store. Send the area classification.' },
      { title: 'Secure sites', text: 'Deliveries need advance notice and the right papers. Put the access rules in the request.' },
    ],
    supply: ['electrical-ex-equipment', 'compressors', 'fans-motors', 'heaters-electrical', 'controls-instrumentation', 'refrigeration-components', 'process-instruments'],
    focus: ['Cooling unit compressors and fans', 'Ex lighting, switches and thermostats', 'Ventilation fans and heaters', 'Lists of recommended spares'],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
