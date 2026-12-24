/** What a buyer sends for a first quote, part by part, and the parts that each kind of site asks for most. */
export interface SendLine { part: string; category: string; details: string }
const lines = {
  roller: { part: 'Conveyor roller', category: 'conveyor-parts', details: 'Shell diameter, face length, shaft length, shaft diameter and the distance across the flats.' },
  slurry: { part: 'Slurry pump wet end', category: 'pumps', details: 'Pump code from the nameplate, for example 6/4 D-AH, and the part numbers with the material code at the end.' },
  screen: { part: 'Screen panel', category: 'crusher-screen-earthmoving-parts', details: 'Width, length and thickness, the size and shape of the holes, the material, and how the panel is fixed.' },
  cylinder: { part: 'Hydraulic cylinder', category: 'hydraulics-pneumatics', details: 'Bore, rod, stroke, closed length and pin sizes. A photo of both ends helps.' },
  seal: { part: 'Mechanical seal', category: 'pumps', details: 'Pump model, shaft diameter, liquid, temperature and pressure, and a photo of both faces.' },
  dosing: { part: 'Diaphragm pump kit', category: 'pumps', details: 'Pump model and serial number, the material of the diaphragm and the seats, and the liquid.' },
  gasket: { part: 'Spiral wound gasket', category: 'valves-flanges-gaskets', details: 'Pipe size, pressure class, flange standard and the colours on the edge of the old gasket.' },
  valve: { part: 'Control valve trim', category: 'valves-flanges-gaskets', details: 'Valve tag, maker, serial number, body size, and the trim number from the plate.' },
  isolation: { part: 'Gate or butterfly valve', category: 'valves-flanges-gaskets', details: 'Size, pressure class, flange table, seat material and the liquid.' },
  transmitter: { part: 'Pressure transmitter', category: 'process-instruments', details: 'Complete model code, range, output, process connection and Ex marking.' },
  detector: { part: 'Gas detector sensor', category: 'process-instruments', details: 'Complete code of the detector, the gas, the range and the serial number of the old sensor.' },
  gland: { part: 'Cable gland', category: 'electrical-ex-equipment', details: 'Entry thread, cable type, both cable diameters and the Ex type.' },
  motor: { part: 'Ex motor', category: 'electrical-ex-equipment', details: 'Nameplate with frame size, kilowatts, poles, voltage and mounting, and the complete Ex marking.' },
  breaker: { part: 'Circuit breaker', category: 'electrical-ex-equipment', details: 'Maker, frame size, trip unit, rating, number of poles and breaking capacity.' },
  bearing: { part: 'Bearing and housing', category: 'bearings-drives', details: 'Complete number with every letter, shaft diameter, and fixed end or free end.' },
  gearbox: { part: 'Gearbox or geared motor', category: 'bearings-drives', details: 'Type code, ratio, mounting position, output speed and torque from the plate.' },
  battery: { part: 'UPS battery set', category: 'data-centre-equipment', details: 'UPS model, code on the battery block, number of blocks and terminal type.' },
  pdu: { part: 'Rack PDU', category: 'data-centre-equipment', details: 'Plug, phases, current, and the number and type of outlets.' },
  fan: { part: 'EC fan for a room cooler', category: 'fans-motors', details: 'Unit model, code on the fan, voltage and speed signal.' },
  water: { part: 'Actuator of a water valve', category: 'controls-instrumentation', details: 'Torque, control signal, voltage and shaft size.' },
  compressor: { part: 'Refrigeration compressor', category: 'compressors', details: 'Complete model number, refrigerant, voltage and the unit that it belongs to.' },
  filter: { part: 'HEPA or carbon filter', category: 'filters-air-quality', details: 'Frame width, height and depth, filter class, airflow and the type of gasket.' },
} satisfies Record<string, SendLine>;

const sites: Record<string, (keyof typeof lines)[]> = {
  'mining-minerals': ['roller', 'slurry', 'screen', 'cylinder'],
  'power-utilities': ['breaker', 'bearing', 'valve', 'battery'],
  'hydrogen-renewables': ['detector', 'transmitter', 'gland', 'valve'],
  'offshore-platforms': ['gasket', 'motor', 'gland', 'transmitter'],
  'fpso-marine': ['cylinder', 'seal', 'motor', 'gland'],
  'lng-gas-processing': ['gasket', 'valve', 'detector', 'transmitter'],
  'refining-petrochemical': ['seal', 'gasket', 'valve', 'motor'],
  'data-centres': ['fan', 'battery', 'pdu', 'water'],
  'water-wastewater': ['seal', 'dosing', 'isolation', 'bearing'],
  'commercial-industrial': ['bearing', 'gearbox', 'compressor', 'breaker'],
  'chemical-pharmaceutical': ['seal', 'dosing', 'detector', 'filter'],
  'defence-dangerous-goods': ['motor', 'detector', 'gland', 'filter'],
};
export const sendLines = (industry: string): SendLine[] => sites[industry].map((k) => lines[k]);
