/**
 * Detailed pages for single part types, below a product family or an equipment type.
 * Each one answers a question that buyers search for and ends in a quote request.
 */
export interface TopicSection {
  h: string;
  p?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
  /** Interactive calculator shown after the text. */
  tool?: 'heater' | 'enclosure';
}
export interface Topic {
  slug: string;
  /** Product family slug, or 'equipment'. */
  parent: string;
  name: string;
  short: string;
  title: string;
  h1: string;
  description: string;
  keywords: string[];
  intro: string;
  /** Product family whose image is shown. */
  image: string;
  sections: TopicSection[];
  send: string[];
  faq: { q: string; a: string }[];
  part: string;
  related: { label: string; href: string }[];
}

export const topics: Topic[] = [
  {
    slug: 'tx-valves',
    parent: 'refrigeration-components',
    name: 'TX valves',
    short: 'How to read a thermostatic expansion valve and match it.',
    title: 'TX Valves for Air Conditioning and Refrigeration',
    h1: 'TX valves for air conditioning and refrigeration',
    description: 'Match a TX valve by refrigerant, orifice, connections and equaliser. Read the symptoms, find the details on the old valve and request a quote in Australia.',
    keywords: ['TX valve', 'thermostatic expansion valve', 'TX valve air conditioning', 'TXV'],
    intro: 'A TX valve feeds the coil with just enough refrigerant. To match one, you need the refrigerant, the orifice size, the connections and the equaliser type. This page shows where to find each detail.',
    image: 'tx-valves',
    sections: [
      {
        h: 'Read the old valve before you order',
        table: {
          head: ['Detail', 'Where to look', 'Why it matters'],
          rows: [
            ['Refrigerant', 'Label on the power head', 'The charge in the head suits one refrigerant or a small group.'],
            ['Orifice size', 'Stamped on the orifice or its holder', 'It sets the capacity of the valve.'],
            ['Connections', 'Inlet and outlet of the body', 'Flare or solder, and the pipe size in inches or millimetres.'],
            ['Equaliser', 'A third, small connection means external', 'A coil with a liquid distributor needs an external equaliser.'],
            ['MOP charge', 'Letters or a pressure on the power head', 'It limits the suction pressure when the unit starts.'],
            ['Capillary length', 'From the power head to the bulb', 'The bulb must reach the suction line.'],
          ],
        },
      },
      {
        h: 'What the symptoms can mean',
        p: ['A refrigeration mechanic has to measure the superheat to be sure. These are the usual causes to check first.'],
        table: {
          head: ['Symptom', 'Usual causes'],
          rows: [
            ['High superheat, coil only partly cold', 'Low refrigerant charge, blocked filter drier, orifice too small, or a power head that has lost its charge'],
            ['Low superheat, liquid returns to the compressor', 'Bulb loose or not insulated, orifice too large, or a valve that stays open'],
            ['Superheat swings up and down', 'Valve too large for the coil, or the bulb in the wrong place'],
            ['Frost at the valve outlet and low suction pressure', 'Moisture or dirt in the orifice'],
          ],
        },
      },
      {
        h: 'Body, orifice and power head',
        p: [
          'On many ranges, the body, the orifice and the power head have separate codes. You can often keep the brazed body in the pipe and change only the orifice or the head. Send photos of all three and we quote what you need.',
          'If the system moves to another refrigerant, the valve usually has to change as well. The oil, the pressure settings and the safety valves also need a check, so ask your engineer to approve the change first.',
        ],
      },
    ],
    send: ['Full code on the valve body and on the power head', 'Refrigerant and cooling capacity in kW', 'Connection sizes and type: flare or solder', 'Internal or external equaliser', 'Unit model and a photo of the installed valve'],
    faq: [
      { q: 'Are TX valve, TXV and TEV the same thing?', a: 'Yes. All three names mean a thermostatic expansion valve. TX valve is the common name in Australia.' },
      { q: 'Does my coil need an external equaliser?', a: 'If the coil has a liquid distributor, use an external equaliser. The distributor causes a pressure drop, and without the extra connection the valve would read the wrong pressure.' },
      { q: 'What superheat should a TX valve hold?', a: 'Many air conditioning coils run at about 5 to 8 K. Use the figure from the unit maker, because it depends on the coil and the compressor.' },
      { q: 'Do I need a licence to replace a TX valve in Australia?', a: 'Yes. Work on the refrigerant circuit needs a refrigerant handling licence, known as the ARCtick licence.' },
    ],
    part: 'TX valve',
    related: [
      { label: 'Valves and refrigeration components', href: '/products/refrigeration-components/' },
      { label: 'Compressors', href: '/products/compressors/' },
      { label: 'CRAC unit parts', href: '/equipment/crac-unit-parts/' },
    ],
  },
  {
    slug: 'damper-actuators',
    parent: 'dampers-airflow',
    name: 'Damper actuators',
    short: 'Torque, voltage, signal, fail position and shaft.',
    title: 'Damper Actuators: Belimo, Siemens and Ex Types',
    h1: 'Damper actuators: electric, spring return and Ex',
    description: 'Match a damper actuator by torque, voltage, control signal, fail position and shaft. Read a Belimo code, check Ex types and request a quote in Australia.',
    keywords: ['damper actuator', 'Belimo actuator', 'spring return actuator', 'Ex damper actuator'],
    intro: 'The actuator turns the damper blades. Five details decide if a replacement fits: torque, supply voltage, control signal, fail position and shaft size. All of them are on the label or on the damper.',
    image: 'damper-actuators',
    sections: [
      {
        h: 'The five details that must match',
        table: {
          head: ['Detail', 'Examples', 'Where to find it'],
          rows: [
            ['Torque', '5, 10, 20 or 40 Nm', 'Actuator label'],
            ['Supply', '24 V AC/DC or 230 V AC', 'Actuator label or wiring diagram'],
            ['Control signal', 'Open and close, three-point, or 0 to 10 V', 'Order code or wiring diagram'],
            ['Fail position', 'Spring closes, spring opens, or stays in place', 'Site specification'],
            ['Shaft', 'Round or square, size in millimetres, and length', 'Measure on the damper'],
          ],
        },
      },
      {
        h: 'Check the torque against the damper',
        p: [
          'As a first check, allow about 4 to 9 Nm for each square metre of damper. Dampers with tight seals and parallel blades are at the high end. The figure from the damper maker decides.',
          'Before you order, disconnect the old actuator and turn the damper by hand. If the blades are stiff, clean or repair the damper first. A new actuator on a stiff damper fails early.',
        ],
      },
      {
        h: 'How to read a Belimo code',
        p: ['The first letters show the size. The number shows the supply voltage. SR means a modulating signal. Add the full code to your request, because the last letters show switches and other options.'],
        table: {
          head: ['Code starts with', 'Torque', 'Type'],
          rows: [
            ['LM', '5 Nm', 'Stays in place without power'],
            ['NM', '10 Nm', 'Stays in place without power'],
            ['SM', '20 Nm', 'Stays in place without power'],
            ['GM', '40 Nm', 'Stays in place without power'],
            ['LF', '4 Nm', 'Spring return'],
            ['NF', '10 Nm', 'Spring return'],
            ['SF', '20 Nm', 'Spring return'],
          ],
        },
      },
      {
        h: 'Hazardous areas and fire dampers',
        p: [
          'An actuator in a hazardous area needs its own certificate for the zone, gas group and temperature class. Some are flameproof by design. Others are standard actuators in a certified enclosure. Check the running time too, because a shut-off damper may have to close within a few seconds.',
          'On a fire damper, the actuator is part of the tested assembly. Use only the type that the damper maker lists.',
        ],
      },
    ],
    send: ['Full actuator code, or a clear photo of the label', 'Damper size, width by height', 'Shaft shape, size and length', 'Fail position from the site specification', 'Ex marking and area classification, if any'],
    faq: [
      { q: 'Can I replace a Siemens actuator with a Belimo actuator?', a: 'Often, on control dampers, if the torque, shaft, signal and running time match. Not on a fire damper, unless the damper maker lists the new type.' },
      { q: 'Do I need spring return?', a: 'You need it if the damper must move to a safe position when power is lost, for example a fresh air damper or a gas shut-off damper. The site specification states the fail position.' },
      { q: 'The actuator hums but the damper does not move. Is the actuator faulty?', a: 'Not always. Disconnect it and turn the shaft by hand. If the damper is stuck, the actuator may still be good.' },
      { q: 'Are you a Belimo distributor?', a: 'No. We are an independent supplier. We tell you the source of each part before you order.' },
    ],
    part: 'Damper actuator',
    related: [
      { label: 'Dampers and air distribution', href: '/products/dampers-airflow/' },
      { label: 'Fire dampers', href: '/products/dampers-airflow/fire-dampers/' },
      { label: 'Decode an Ex marking', href: '/guides/ex-marking-decoder/' },
    ],
  },
  {
    slug: 'fire-dampers',
    parent: 'dampers-airflow',
    name: 'Fire dampers',
    short: 'Buildings and offshore, complete dampers and spares.',
    title: 'Fire Dampers, Actuators and Fusible Links',
    h1: 'Fire dampers, actuators and fusible links',
    description: 'Request fire dampers and approved spares for buildings, plants and offshore modules. See what differs between AS 1682 and A-60 or H-class dampers.',
    keywords: ['fire dampers', 'fire damper actuator', 'fusible link', 'A-60 fire damper'],
    intro: 'A fire damper closes the duct so that fire cannot pass through a wall, floor or deck. It is a tested and certified product. We quote complete dampers, and the spare parts that the damper maker allows.',
    image: 'dampers-airflow',
    sections: [
      {
        h: 'Buildings and offshore use different ratings',
        table: {
          head: ['', 'Buildings in Australia', 'Offshore and marine'],
          rows: [
            ['Rating', 'Fire resistance level (FRL), for example –/120/–', 'A-60, H-60 or H-120 class'],
            ['Product', 'AS 1682.1', 'IMO FTP Code and project specification'],
            ['Installation', 'AS 1682.2', 'Class rules and project specification'],
            ['Inspection', 'AS 1851 service plan', 'Site maintenance plan and class survey'],
          ],
        },
        p: ['A damper with one rating does not replace a damper with the other, even if the size is the same.'],
      },
      {
        h: 'Common types',
        list: [
          'Curtain dampers: the blades drop when a fusible link melts.',
          'Multi-blade dampers with a spring actuator: close on a fire signal, on loss of power or on high temperature.',
          'Intumescent dampers: a material swells and seals the opening.',
          'Offshore dampers: heavy frame with an electric or pneumatic Ex actuator and position switches.',
        ],
      },
      {
        h: 'What you can replace on its own',
        p: ['These parts can often be replaced, if the damper maker lists the spare for your model:'],
        list: ['Fusible links, with the same temperature rating', 'Actuators and thermal trips', 'Position switches', 'Blade seals'],
      },
      {
        h: 'When to replace the complete damper',
        p: ['Replace the damper if the frame is bent, the blades are corroded or the label with the approval is missing. Without the label, nobody can show what rating it has.'],
      },
    ],
    send: ['Damper tag and a photo of the approval label', 'Opening size, width by height', 'Required rating and test standard', 'Wall, floor or deck type and thickness', 'Actuator voltage, fail position and Ex marking', 'Documents your site needs'],
    faq: [
      { q: 'What does H-120 mean?', a: 'H-class is a rating against a hydrocarbon fire, which gets hot much faster than a normal building fire. H-120 keeps the heat back for 120 minutes. H-60 does so for 60 minutes. Both stop flame and smoke for two hours.' },
      { q: 'How often are fire dampers inspected?', a: 'For buildings, AS 1851 sets the routine service. Your fire service contractor confirms the schedule for your site. Offshore sites follow their own maintenance plan.' },
      { q: 'Can you supply only the fusible link?', a: 'Yes, if we can identify the damper. Send the temperature rating stamped on the link and a photo of the damper label.' },
    ],
    part: 'Fire damper',
    related: [
      { label: 'Damper actuators', href: '/products/dampers-airflow/damper-actuators/' },
      { label: 'Offshore platform spares', href: '/industries/offshore-platforms/' },
      { label: 'Dampers and air distribution', href: '/products/dampers-airflow/' },
    ],
  },
  {
    slug: 'electric-duct-heaters',
    parent: 'heaters-electrical',
    name: 'Electric duct heaters',
    short: 'Size calculator, element types and safety cut-outs.',
    title: 'Electric Duct Heaters and Elements, Australia',
    h1: 'Electric duct heaters and replacement elements',
    description: 'Size an electric duct heater with the calculator, compare element types and check the safety cut-outs. Complete heaters and elements, safe-area and Ex.',
    keywords: ['electric duct heater', 'duct heater', 'duct heater element', 'Ex duct heater'],
    intro: 'An electric duct heater warms or dries the air in a duct. We quote complete heaters, replacement elements and safety cut-outs, for safe areas and for hazardous areas.',
    image: 'heaters-electrical',
    sections: [
      {
        h: 'Work out the output you need',
        p: ['Output in kW is the airflow in litres per second, times the temperature rise in °C, times 1.2, divided by 1,000. The result is for air near sea level at normal room temperature.'],
        tool: 'heater',
      },
      {
        h: 'Open coil or tubular elements',
        table: {
          head: ['', 'Open coil', 'Finned tubular'],
          rows: [
            ['Air', 'Clean and dry', 'Dusty, damp or salty'],
            ['Strength', 'Bare wire on insulators', 'Wire inside a sealed metal tube with fins'],
            ['Reaction', 'Fast', 'Slower to heat and cool'],
            ['Hazardous areas', 'No', 'Yes, as part of a certified heater'],
          ],
        },
      },
      {
        h: 'Safety devices to check',
        list: [
          'Airflow switch: stops the heater when the fan does not move enough air.',
          'First cut-out: switches off on high temperature and resets by itself.',
          'Second cut-out: a safety limit that must be reset by hand.',
          'Fan interlock and run-on: the fan starts first and runs for a short time after the heater stops.',
        ],
      },
      {
        h: 'Duct heaters in hazardous areas',
        p: [
          'The certificate covers the complete heater: the elements, the terminal box, the temperature sensors and the minimum airflow. The temperature class shows the hottest surface. T3 means 200 °C or less, and T4 means 135 °C or less.',
          'If you change one element, use the maker’s part and follow the certificate. If that is not possible, we quote a complete heater.',
        ],
      },
    ],
    send: ['Duct width and height in millimetres', 'Output in kW, voltage and phases', 'Airflow and air temperature before the heater', 'Number of stages or type of control', 'Side for the terminal box', 'Zone, gas group and temperature class, if any'],
    faq: [
      { q: 'What size duct heater do I need?', a: 'Multiply the airflow in L/s by the temperature rise in °C and by 1.2, then divide by 1,000. For example, 1,000 L/s with a rise of 10 °C needs 12 kW.' },
      { q: 'Why does the manual reset cut-out keep tripping?', a: 'Common causes are a blocked filter, a slipping fan belt, a closed damper or a contactor that sticks and keeps the heater on. Find the cause before you reset it.' },
      { q: 'What is the minimum airflow?', a: 'Every heater has a minimum air speed on its data sheet. Below it, the elements overheat. Send the duct size and the lowest airflow, and we check them against the heater.' },
    ],
    part: 'Electric duct heater',
    related: [
      { label: 'Heaters and electrical parts', href: '/products/heaters-electrical/' },
      { label: 'Zones, gas groups and temperature classes', href: '/guides/hazardous-area-zones/' },
      { label: 'Hazardous-area supply', href: '/services/hazardous-area-supply/' },
    ],
  },
  {
    slug: 'explosion-proof-fans',
    parent: 'fans-motors',
    name: 'Explosion-proof fans',
    short: 'Ex exhaust and ventilation fans, matched to the zone.',
    title: 'Explosion-Proof Fans and Ex Exhaust Fans',
    h1: 'Explosion-proof fans and exhaust fans for hazardous areas',
    description: 'Choose an explosion-proof exhaust or ventilation fan for Zone 1, Zone 2 or dust areas in Australia. See which details to send for an Ex fan quote.',
    keywords: ['explosion proof fan', 'explosion proof exhaust fan', 'explosion proof ventilation fan', 'Ex fan'],
    intro: 'In Australia, an explosion-proof fan is marked as an Ex fan. Two things decide if it suits your area: the certificate of the motor, and a fan design that cannot make a spark.',
    image: 'fans-motors',
    sections: [
      {
        h: 'Match the fan to the zone',
        table: {
          head: ['Zone', 'Gas or dust is present', 'Level needed', 'Common motor types'],
          rows: [
            ['Zone 1', 'Now and then in normal operation', 'Gb', 'Ex db, Ex eb'],
            ['Zone 2', 'Not likely, and only for a short time', 'Gc or Gb', 'Ex ec, Ex eb, Ex db'],
            ['Zone 21', 'Dust, now and then in normal operation', 'Db', 'Ex tb'],
            ['Zone 22', 'Dust, not likely, and only for a short time', 'Dc or Db', 'Ex tc, Ex tb'],
          ],
        },
        p: ['A Zone 1 fan can work in Zone 2. A Zone 2 fan cannot work in Zone 1.'],
      },
      {
        h: 'What makes the fan itself safe',
        p: [
          'If a bearing fails, the impeller can touch the housing. To prevent a spark, makers pair materials that do not spark, for example a brass or copper inlet ring with a steel impeller. EN 14986 is the common design standard for these fans, and ISO 80079-36 covers equipment that is not electrical.',
          'Plastic parts must not collect static charge, and the housing needs an earth connection.',
        ],
      },
      {
        h: 'Two areas, one fan',
        p: ['The air inside the duct and the space around the fan can have different zones. A fan that extracts from a Zone 1 room can sit outside in a safe area, but the air in it is still from Zone 1. Tell us both.'],
      },
      {
        h: 'Fan types and spare parts',
        list: [
          'Axial wall and ring fans for exhaust',
          'In-line duct fans',
          'Centrifugal and plug fans for air handling units',
          'Roof extract fans',
          'Spare motors, impellers, inlet rings, guards and vibration mounts',
        ],
      },
    ],
    send: ['Zone, gas group and temperature class, inside and outside the duct', 'Airflow in L/s or m³/h, and pressure in Pa', 'Voltage, phases and frequency', 'Wall, duct or roof mounting, and the opening size', 'If a variable speed drive is used, the speed range'],
    faq: [
      { q: 'Is explosion proof the same as Ex d?', a: 'Nearly. Explosion proof is the American term for an enclosure that contains an explosion. In the IEC system used in Australia, the closest type is Ex d, flameproof. A fan can also use other types, such as Ex e, if the area allows it.' },
      { q: 'Can I put a standard exhaust fan in a battery room or a paint store?', a: 'Only if the space is not a hazardous area, or the fan and the air path are outside it. Ask the person who holds your area classification before you choose a fan.' },
      { q: 'Does an ATEX fan need anything else for use in Australia?', a: 'Usually, yes. IECEx and ANZEx certificates are accepted directly. Equipment with only an ATEX certificate needs a conformity assessment document before it is installed.' },
    ],
    part: 'Explosion-proof fan',
    related: [
      { label: 'Fans, motors and drives', href: '/products/fans-motors/' },
      { label: 'IECEx or ATEX in Australia', href: '/guides/iecex-or-atex-australia/' },
      { label: 'Specify a replacement Ex motor', href: '/insights/replacing-ex-rated-fan-motors/' },
    ],
  },
  {
    slug: 'crac-unit-parts',
    parent: 'equipment',
    name: 'CRAC unit parts',
    short: 'Fans, compressors, humidifier parts and controls for computer rooms.',
    title: 'CRAC Unit Parts for Data Centres in Australia',
    h1: 'CRAC unit parts for data centres and control rooms',
    description: 'Source EC fans, compressors, humidifier cylinders, filters and controls for CRAC units in Australian data centres, control rooms and telecom sites.',
    keywords: ['CRAC unit', 'CRAC unit parts', 'computer room air conditioner parts', 'data centre cooling spares'],
    intro: 'A CRAC unit, or computer room air conditioner, runs all day and all night. We source fans, compressors, humidifier parts, filters and controls, including parts for models that are no longer made.',
    image: 'controls-instrumentation',
    sections: [
      {
        h: 'Parts that need replacing most often',
        table: {
          head: ['Part', 'What you notice', 'What to send'],
          rows: [
            ['EC fan', 'Noise, vibration or a speed alarm', 'Code on the fan label'],
            ['Humidifier cylinder', 'Low steam output or a cylinder alarm', 'Cylinder code and unit voltage'],
            ['Air filters', 'High pressure drop or low airflow', 'Actual size, grade and quantity'],
            ['Compressor', 'High current, low suction pressure or trips', 'Compressor and unit nameplates'],
            ['Condensate pump', 'Water alarm', 'Pump model and lift height'],
            ['Controller or display', 'No display or lost communication', 'Order code, revision and software version'],
          ],
        },
      },
      {
        h: 'CRAC or CRAH',
        p: ['A CRAC unit has its own compressor and refrigerant. A CRAH unit uses chilled water from a central plant, so it has a control valve and no compressor. Tell us which one you have, because the parts are different.'],
      },
      {
        h: 'Plan spares by room',
        p: [
          'Many rooms have one unit more than they need. That spare unit protects you against one fault, not two. Hold the parts with the longest lead time on site, usually fans, compressors and controllers.',
          'Send us the unit list for a room. We come back with a spares list, the lead time of each part and the ones that are close to the end of production.',
        ],
      },
    ],
    send: ['Unit maker, model and serial number', 'Upflow, downflow or in-row', 'Code on the failed part', 'Alarm text or number', 'Access hours for delivery'],
    faq: [
      { q: 'Can an old belt-driven fan be changed to an EC fan?', a: 'Often, yes. The airflow, the pressure, the electrical supply and the control signal have to be checked first. Send the unit model and photos of the fan section.' },
      { q: 'Do you supply parts for CRAC units that are no longer made?', a: 'We look for original stock first and then for an equivalent. You see the differences before you order.' },
    ],
    part: 'CRAC unit part',
    related: [
      { label: 'Data centre cooling', href: '/industries/telecommunications-data-centres/' },
      { label: 'Obsolete parts', href: '/services/obsolete-parts/' },
      { label: 'Fans, motors and drives', href: '/products/fans-motors/' },
    ],
  },
  {
    slug: 'cabinet-air-conditioners',
    parent: 'equipment',
    name: 'Cabinet air conditioners',
    short: 'Heat load calculator, and coolers and parts for control panels.',
    title: 'Cabinet Air Conditioners and Panel Cooler Parts',
    h1: 'Cabinet air conditioners and control panel coolers',
    description: 'Work out the cooling a control panel needs, compare cooler types and request cabinet air conditioners or spare parts for sites across Australia.',
    keywords: ['cabinet air conditioner', 'enclosure air conditioner', 'control panel air conditioner', 'panel cooler'],
    intro: 'Drives, power supplies and controllers fail early in a hot cabinet. A cabinet air conditioner keeps the inside cool and keeps dust out. We quote complete coolers and spare parts.',
    image: 'controls-instrumentation',
    sections: [
      {
        h: 'Work out the cooling you need',
        p: ['Add the heat that the equipment gives off to the heat that comes in through the walls. This calculator uses 5.5 W per m² per °C, which is common for painted steel. In direct sun, add a margin or a sun shield.'],
        tool: 'enclosure',
      },
      {
        h: 'Which type of cooling',
        table: {
          head: ['Type', 'Use it when'],
          rows: [
            ['Fan and filter', 'The air outside is clean and always cooler than the limit inside'],
            ['Air to air heat exchanger', 'The air is dirty but cooler than the limit inside'],
            ['Cabinet air conditioner', 'The air outside is hotter than the limit inside, or dusty'],
            ['Vortex cooler', 'The cabinet is small and there is clean compressed air'],
          ],
        },
      },
      {
        h: 'Details that decide the model',
        list: [
          'Side or top mounting, and the cut-out size',
          'Highest air temperature on site. Many standard coolers stop at 50 or 55 °C.',
          'IP rating of the cabinet, for example IP55 or IP66',
          'Supply voltage and frequency',
          'Coated coils near the coast',
        ],
      },
      {
        h: 'Cabinets in hazardous areas',
        p: ['A standard cooler must not be fitted to a cabinet in a hazardous area. The options are a certified Ex cooler, or a purged and pressurised cabinet that is designed as one system. Send the area classification with your request.'],
      },
    ],
    send: ['Cabinet width, height and depth', 'Heat given off by the equipment in watts', 'Highest temperature outside and the limit inside', 'Supply voltage and IP rating', 'Model and serial number of the old cooler, for spare parts'],
    faq: [
      { q: 'What temperature should a control cabinet stay at?', a: 'Many drives and controllers are rated to 40 °C, and 35 °C is a common target. Use the lowest rating of the equipment inside.' },
      { q: 'Why is there water in the cabinet?', a: 'Humid air is getting in. Check the door seal and the cable entries, and check that the drain is clear. A set point that is too low makes it worse.' },
      { q: 'Which spare parts wear first?', a: 'Filters, fans and the condensate drain. In dusty sites, a clean condenser coil does more than a new part.' },
    ],
    part: 'Cabinet air conditioner',
    related: [
      { label: 'Controls and instrumentation', href: '/products/controls-instrumentation/' },
      { label: 'Hazardous-area supply', href: '/services/hazardous-area-supply/' },
      { label: 'CRAC unit parts', href: '/equipment/crac-unit-parts/' },
    ],
  },
];
