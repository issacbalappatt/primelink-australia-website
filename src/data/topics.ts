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
    slug: 'conveyor-rollers',
    parent: 'conveyor-parts',
    name: 'Conveyor rollers',
    short: 'Which five sizes to measure, and which roller type goes where.',
    title: 'Conveyor Rollers and Idlers: Sizes, Types, Quotes',
    h1: 'Conveyor rollers and idlers: measure, match and order',
    description: 'Match a conveyor roller with five measurements: shell diameter, face length, shaft length, shaft diameter and flats. See roller types and ask for a quote.',
    keywords: ['conveyor rollers', 'conveyor idlers', 'impact rollers', 'return rollers'],
    intro: 'Most conveyor rollers can be matched without the name of the maker. Five sizes decide if the new roller fits the frame. This page shows what to measure, which type belongs in which place, and how to spot a roller that is close to failure.',
    image: 'conveyor-parts',
    sections: [
      {
        h: 'Measure these five sizes',
        p: ['Isolate and lock the conveyor before you go near a roller. Then measure one that is not badly worn, or one from the store.'],
        table: {
          head: ['Size', 'How to measure', 'Example'],
          rows: [
            ['Shell diameter', 'Across the outside of the tube', '102, 114, 127 or 152 mm'],
            ['Face length', 'Length of the tube, without the shaft', '380 mm'],
            ['Shaft length', 'From end to end', '406 mm'],
            ['Shaft diameter', 'At the round part, next to the end cap', '20, 25 or 30 mm'],
            ['Flats', 'Distance across the flats, and how deep they are cut', '14 mm across, 10 mm deep'],
          ],
        },
      },
      {
        h: 'Which roller goes where',
        table: {
          head: ['Type', 'Place', 'What it does'],
          rows: [
            ['Carry roller', 'Under the loaded belt, in sets of three or five', 'Forms the trough. Common angles are 20, 35 and 45 degrees.'],
            ['Impact roller', 'Under the loading point', 'Rubber discs take the blow of falling rock.'],
            ['Return roller', 'Under the empty belt', 'Flat or V-shaped. Rubber discs help to shed sticky material.'],
            ['Self-aligning set', 'At intervals, and where the belt drifts', 'Turns and steers the belt back to the middle.'],
            ['Wing roller', 'At the sides of a trough set', 'Often the same roller as the centre one. Check the length.'],
          ],
        },
      },
      {
        h: 'Signs that a roller has to go',
        list: [
          'It squeals or rumbles: the bearing is dry or damaged.',
          'It does not turn: the belt grinds through the shell, and the sharp edge can cut the belt.',
          'It is hot: a seized roller can light coal dust or grain dust.',
          'The shell is thin, has flat spots or is built up with material.',
        ],
      },
      {
        h: 'Steel, HDPE or composite',
        p: [
          'Steel is the usual choice for heavy loads. HDPE and composite shells weigh less, make less noise and do not rust, so they suit wet and salty places. A light roller is also safer to lift into a frame.',
          'For underground coal, the rollers and the belt have to meet the fire and antistatic rules of the mine. Tell us, and we quote only parts that come with those test reports.',
        ],
      },
    ],
    send: ['The five sizes above, or a photo next to a tape measure', 'Belt width and trough angle', 'Place: carry, impact, return or self-aligning', 'Quantity, conveyor number and the date of the next stop'],
    faq: [
      { q: 'What is the difference between an idler and a roller?', a: 'The roller is the part that turns. The idler, or idler set, is the frame with its rollers. Many people use both words for the roller.' },
      { q: 'Which bearings are in a conveyor roller?', a: 'Often deep groove ball bearings such as 6204, 6205, 6206 or 6308, with seals made for dust. The shaft size usually shows which one: 20 mm goes with 6204 and 25 mm with 6205.' },
      { q: 'Can I replace one roller in a set?', a: 'Yes, if the diameter is the same as the others. A roller with a larger diameter takes more load, and a smaller one takes none.' },
    ],
    part: 'Conveyor roller',
    related: [
      { label: 'Conveyor parts', href: '/products/conveyor-parts/' },
      { label: 'Pillow blocks and plummer blocks', href: '/products/bearings-drives/pillow-block-bearings/' },
      { label: 'Mining and minerals', href: '/industries/mining-minerals/' },
      { label: 'Bearing number decoder', href: '/guides/bearing-number-decoder/' },
    ],
  },
  {
    slug: 'bucket-teeth',
    parent: 'crusher-screen-earthmoving-parts',
    name: 'Bucket teeth and cutting edges',
    short: 'Find the tooth system, the size and the pin.',
    title: 'Bucket Teeth, Adapters and Cutting Edges',
    h1: 'Bucket teeth, adapters and cutting edges',
    description: 'Identify excavator bucket teeth by the cast number, the pocket and the pin. Compare tooth shapes, measure cutting edges and request a quote in Australia.',
    keywords: ['bucket teeth', 'excavator bucket teeth', 'ground engaging tools', 'cutting edges'],
    intro: 'A tooth has to match the adapter on the bucket, and the pin has to match both. The number cast into the tooth usually gives the system and the size. If it is worn away, three measurements are enough to start.',
    image: 'crusher-screen-earthmoving-parts',
    sections: [
      {
        h: 'Find the right tooth',
        list: [
          'Look for a cast number on the top or on the side of the tooth. On the common J system, for example, J250 and J350 are two sizes.',
          'If there is no number, measure the pocket at the back of the tooth: width, height and depth.',
          'Check where the pin goes in: from the side or from the top.',
          'Look at the adapter nose. If it is worn, a new tooth will be loose and break the pin.',
        ],
      },
      {
        h: 'Choose the shape for the ground',
        table: {
          head: ['Shape', 'Good for', 'Weak point'],
          rows: [
            ['Standard or long', 'Soil, sand and general digging', 'Wears quickly in rock'],
            ['Rock chisel', 'Mixed ground with rock', 'Digs with a little more force'],
            ['Penetration or tiger', 'Hard clay, frost and tight rock', 'Less metal to wear away'],
            ['Abrasion or heavy duty', 'Loading blasted rock and sand', 'Does not cut into hard ground well'],
          ],
        },
      },
      {
        h: 'Cutting edges',
        p: ['For a bolt-on or weld-on edge, send the length, the width, the thickness, the bevel and the bolt pattern. Many bolt-on edges can be turned round when one side is worn, which gives a second life before you buy again.'],
      },
      {
        h: 'Order these together',
        p: ['Pins and retainers wear with the tooth. A tooth that falls off can end up in the crusher, so a new pin is cheap insurance. For a planned change, order teeth, pins, retainers and side cutters as one kit for each bucket.'],
      },
    ],
    send: ['Machine model and bucket width', 'Number cast on the tooth, or the pocket sizes', 'Photo of the pin and of the adapter nose', 'Type of ground', 'Quantity for each bucket and the number of buckets'],
    faq: [
      { q: 'Can I fit teeth of another brand?', a: 'Often yes, if the tooth is made for the same system and size. The quote names the maker, so you can decide.' },
      { q: 'When should I change a bucket tooth?', a: 'Before the tip wears through to the adapter. After that, the nose of the adapter wears, and changing an adapter means cutting and welding.' },
      { q: 'What are ground engaging tools?', a: 'All the wear parts that touch the ground: teeth, adapters, cutting edges, side cutters, shrouds and ripper tips. The short name is GET.' },
    ],
    part: 'Bucket teeth',
    related: [
      { label: 'Crusher, screen and earthmoving parts', href: '/products/crusher-screen-earthmoving-parts/' },
      { label: 'Hydraulic cylinders and seal kits', href: '/products/hydraulics-pneumatics/hydraulic-cylinders/' },
      { label: 'Shutdown and turnaround spares', href: '/services/shutdown-support/' },
    ],
  },
  {
    slug: 'pillow-block-bearings',
    parent: 'bearings-drives',
    name: 'Pillow blocks and plummer blocks',
    short: 'Read codes such as UCP 210 and SNL 516-613.',
    title: 'Pillow Block and Plummer Block Bearings',
    h1: 'Pillow block and plummer block bearings',
    description: 'Read pillow block codes such as UCP 210 and SNL 516-613. Find the shaft size, bearing, sleeve and seals, and request a quote for delivery in Australia.',
    keywords: ['pillow block bearing', 'plummer block', 'bearing housing', 'plummer block bearing'],
    intro: 'Two different products share this name. One is a cast unit with a ball bearing inside, for lighter work. The other is a split housing for a large roller bearing, for conveyors, fans and mills. The code tells you which one you have.',
    image: 'bearings-drives',
    sections: [
      {
        h: 'Ball bearing units: the UC codes',
        p: ['The letters show the shape of the housing. From size 04 up, the last two digits, multiplied by five, give the shaft in millimetres: UCP 210 fits a 50 mm shaft. A dash and another number, for example UCP 205-16, shows an inch shaft in sixteenths of an inch.'],
        table: {
          head: ['Code', 'Housing', 'Fixing'],
          rows: [
            ['UCP', 'Pillow block', 'Two bolts in the base'],
            ['UCF', 'Square flange', 'Four bolts'],
            ['UCFL', 'Oval flange', 'Two bolts'],
            ['UCT', 'Take-up unit', 'Slides in a frame, to tension a belt'],
          ],
        },
      },
      {
        h: 'Split plummer blocks: housing, bearing, sleeve and seals',
        p: ['A split housing opens at the shaft line, so you can change the bearing without taking everything off the shaft. It is sold as separate parts. This is one common set for a 70 mm shaft:'],
        table: {
          head: ['Part', 'Example', 'Note'],
          rows: [
            ['Housing', 'SNL 516-613', 'Number cast on the cap or the base'],
            ['Bearing', '22216 K', 'K means a tapered bore for a sleeve'],
            ['Adapter sleeve', 'H 316', 'For a 70 mm shaft'],
            ['Seals', 'Labyrinth, V-ring, four-lip or taconite', 'Two for each housing, or one and an end cover'],
            ['Locating rings', 'Two', 'Only for the fixed bearing'],
          ],
        },
      },
      {
        h: 'Fixed end and free end',
        p: ['A shaft gets longer when it gets warm. So one bearing is fixed with locating rings and the other can move in its housing. If both ends are fixed, the bearings push against each other and fail early. Tell us which end you are ordering for.'],
      },
      {
        h: 'For dusty sites',
        p: ['In a mine or a quarry, the seal decides the life of the bearing. Taconite seals keep dust out with a labyrinth that is filled with grease. Fill the housing as the maker says, because too much grease makes the bearing hot.'],
      },
    ],
    send: ['Complete code on the housing and on the bearing', 'Shaft diameter at the bearing', 'Fixed end or free end', 'Seal type, or a photo of both sides', 'Speed and machine, for example conveyor head pulley'],
    faq: [
      { q: 'Is a pillow block the same as a plummer block?', a: 'Mostly, yes. In Australia, plummer block often means the split type for roller bearings, and pillow block often means the smaller unit with a ball bearing.' },
      { q: 'Can I change only the insert bearing in a UCP unit?', a: 'Yes, if the cast housing is not worn. Order the insert with the same number, for example UC 210. For small sizes, a complete unit often costs about the same as the work.' },
      { q: 'How do I find the shaft size if the code is gone?', a: 'Measure the shaft next to the bearing with a calliper. Then measure the distance between the bolt holes and the height from the base to the middle of the shaft.' },
    ],
    part: 'Plummer block bearing',
    related: [
      { label: 'Bearings and drive parts', href: '/products/bearings-drives/' },
      { label: 'Conveyor rollers', href: '/products/conveyor-parts/conveyor-rollers/' },
      { label: 'Fans, motors and drives', href: '/products/fans-motors/' },
      { label: 'Bearing number decoder', href: '/guides/bearing-number-decoder/' },
    ],
  },
  {
    slug: 'hydraulic-cylinders',
    parent: 'hydraulics-pneumatics',
    name: 'Hydraulic cylinders and seal kits',
    short: 'Measure bore, rod, stroke and pins. Work out the force.',
    title: 'Hydraulic Cylinders and Seal Kits: Measure and Order',
    h1: 'Hydraulic cylinders and seal kits',
    description: 'Measure a hydraulic cylinder in five steps, work out its force and find the right seal kit. For mobile plant, presses and conveyors in Australia.',
    keywords: ['hydraulic cylinder', 'hydraulic cylinder seals', 'hydraulic cylinder repair kit', 'hydraulic rams'],
    intro: 'You can order a replacement cylinder from its sizes, even when the plate is gone. For a leak, a seal kit may be enough, if the rod and the barrel are still smooth.',
    image: 'hydraulics-pneumatics',
    sections: [
      {
        h: 'Five sizes that describe a cylinder',
        p: ['Lower the load and release the pressure before you loosen anything. Never feel for a leak with your hand: oil under pressure can go through the skin.'],
        table: {
          head: ['Size', 'How to measure'],
          rows: [
            ['Bore', 'Inside diameter of the barrel. From outside, take the barrel diameter and tell us the wall thickness if you know it.'],
            ['Rod', 'Diameter of the chrome rod'],
            ['Stroke', 'Distance that the rod travels from closed to open'],
            ['Closed length', 'Centre of one pin to the centre of the other, fully closed'],
            ['Pins', 'Pin diameter and the width between the ears, at both ends'],
          ],
        },
      },
      {
        h: 'How strong is it?',
        p: ['Push force in kilonewtons is the pressure in megapascals, multiplied by the piston area in square millimetres, divided by 1,000. Pulling is weaker, because the rod takes away part of the area. At 21 MPa (3,000 psi):'],
        table: {
          head: ['Bore', 'Piston area', 'Push force at 21 MPa'],
          rows: [
            ['63 mm', '3,117 mm²', '65 kN'],
            ['80 mm', '5,027 mm²', '106 kN'],
            ['100 mm', '7,854 mm²', '165 kN'],
            ['125 mm', '12,272 mm²', '258 kN'],
          ],
        },
      },
      {
        h: 'Seal kit or new cylinder?',
        table: {
          head: ['What you see', 'Likely cause', 'Order'],
          rows: [
            ['A film of oil on the rod', 'Worn rod seal or wiper', 'Seal kit'],
            ['Scratches or rust pits in the chrome', 'Dirt, stones or a failed wiper', 'New rod and seal kit'],
            ['The load sinks slowly', 'Worn piston seal, or a valve that leaks', 'Test first, then a seal kit or a valve'],
            ['The rod is bent', 'Side load or too much pressure', 'New rod or a complete cylinder'],
            ['The barrel is scored inside', 'Metal or dirt in the oil', 'New barrel, and a check of the oil filters'],
          ],
        },
      },
      {
        h: 'Ports and threads',
        p: ['Common ports are BSPP, JIC, ORFS, metric and SAE flange. Many of them look alike. Send the outside diameter, the number of threads in a measured length and a photo of the sealing face.'],
      },
    ],
    send: ['Maker and part number, if the plate can be read', 'The five sizes above', 'Working pressure and fluid', 'Port size and position', 'Photos of both ends'],
    faq: [
      { q: 'How do I order seals if the cylinder has no number?', a: 'Send the bore, the rod diameter, and the width and depth of each seal groove. Photos of the old seals in the order that they came out help a lot.' },
      { q: 'What do DA and SA mean on a cylinder?', a: 'DA means double acting: oil can push the piston both ways. SA means single acting: oil pushes one way, and a spring or the load brings the piston back.' },
      { q: 'Can a cylinder be longer than the old one?', a: 'Not without a check of the machine. A longer stroke or a longer closed length can hit a stop or bend the rod.' },
    ],
    part: 'Hydraulic cylinder',
    related: [
      { label: 'Hydraulic and pneumatic parts', href: '/products/hydraulics-pneumatics/' },
      { label: 'Bucket teeth and cutting edges', href: '/products/crusher-screen-earthmoving-parts/bucket-teeth/' },
      { label: 'Obsolete and discontinued parts', href: '/services/obsolete-parts/' },
      { label: 'Thread finder: BSP, NPT, JIC or metric', href: '/guides/thread-chart/' },
    ],
  },
  {
    slug: 'mechanical-seals',
    parent: 'pumps',
    name: 'Mechanical seals',
    short: 'Types, face materials and rubbers, and what a leak tells you.',
    title: 'Mechanical Seals for Pumps: Types, Sizes and Materials',
    h1: 'Mechanical seals for pumps',
    description: 'Choose a pump seal by shaft size, liquid, temperature and pressure. Compare seal types, face materials and elastomers, and read why a seal has failed.',
    keywords: ['mechanical seal', 'pump seals', 'cartridge seal', 'mechanical seals for pumps'],
    intro: 'A mechanical seal keeps the liquid in where the shaft goes through the pump casing. It has two very flat rings: one turns with the shaft and one stands still. The size, the face material and the rubber all have to suit the job.',
    image: 'pumps',
    sections: [
      {
        h: 'Seal types',
        table: {
          head: ['Type', 'What it is', 'Use'],
          rows: [
            ['Component seal', 'Separate rings, spring and O-rings', 'Small and standard pumps. Low price, needs careful fitting.'],
            ['Cartridge seal', 'Complete and preset on a sleeve', 'Process pumps. Quick to fit, with less risk of a mistake.'],
            ['Double seal', 'Two seals with a clean liquid between them', 'Toxic, flammable or hot liquids'],
            ['Split seal', 'Rings in two halves', 'Large pumps that are hard to take apart'],
            ['Bellows seal', 'A bellows instead of springs and a sliding O-ring', 'Hot or sticky liquids'],
          ],
        },
      },
      {
        h: 'Rubber parts: match them to the liquid',
        table: {
          head: ['Elastomer', 'Good with', 'Do not use with'],
          rows: [
            ['NBR (nitrile)', 'Water, mineral oil', 'Ozone, ketones, strong acids'],
            ['EPDM', 'Hot water, glycol, many alkalis', 'Mineral oil and fuel'],
            ['FKM (Viton and others)', 'Oil, fuel, many acids', 'Steam, amines, ketones'],
            ['FFKM', 'Most chemicals at high temperature', 'Costs much more, so use it only where it is needed'],
          ],
        },
      },
      {
        h: 'What the failed seal tells you',
        table: {
          head: ['Sign', 'Usual cause'],
          rows: [
            ['It leaks from the first start', 'Damaged O-ring, dirt on the faces, or wrong setting length'],
            ['Fine cracks across a hard face', 'It ran dry and got too hot'],
            ['Swollen or soft O-rings', 'Wrong elastomer for the liquid'],
            ['Uneven wear on one side', 'Shaft or casing not straight, or worn bearings'],
            ['Grooves in the faces', 'Solids between the faces: check the flush and the face material'],
          ],
        },
      },
      {
        h: 'Face materials in one line each',
        list: [
          'Carbon against ceramic: clean water and light duty.',
          'Carbon against silicon carbide: most process liquids.',
          'Silicon carbide against silicon carbide: abrasive liquids, but it must not run dry.',
          'Tungsten carbide: high pressure and rough handling.',
        ],
      },
    ],
    send: ['Pump maker, model and serial number', 'Shaft or sleeve diameter, and the bore and depth of the seal chamber', 'Liquid, temperature, pressure and speed', 'Code on the old seal and photos of both faces', 'API 682 plan number, if your pump has one'],
    faq: [
      { q: 'Can I replace gland packing with a mechanical seal?', a: 'Often yes. Many makers offer a conversion for common pumps. We need the sizes of the stuffing box and the condition of the shaft sleeve.' },
      { q: 'Should a mechanical seal leak a little?', a: 'A very small amount passes as vapour, and you do not see it. Drops that you can see mean that the seal is worn or damaged.' },
      { q: 'Can I touch the seal faces?', a: 'Better not. Skin leaves oil and grit on a surface that is flat to a fraction of a thousandth of a millimetre. Use clean gloves and a lint-free cloth.' },
    ],
    part: 'Mechanical seal',
    related: [
      { label: 'Pumps and pump parts', href: '/products/pumps/' },
      { label: 'Slurry pump parts', href: '/products/pumps/slurry-pump-parts/' },
      { label: 'Spiral wound gaskets', href: '/products/valves-flanges-gaskets/spiral-wound-gaskets/' },
    ],
  },
  {
    slug: 'slurry-pump-parts',
    parent: 'pumps',
    name: 'Slurry pump parts',
    short: 'Impellers, liners and throatbushes: read the pump code.',
    title: 'Slurry Pump Parts: Impellers, Liners and Seals',
    h1: 'Slurry pump parts: impellers, liners and shaft seals',
    description: 'Read a slurry pump code such as 6/4 D-AH, choose chrome or rubber wet end parts and order a complete wear set. Quotes for mines and plants in Australia.',
    keywords: ['slurry pump parts', 'slurry pump', 'pump impeller', 'Warman pump parts'],
    intro: 'A slurry pump is built to wear out in the right places. The liners, the impeller and the throatbush are changed again and again on the same frame. The pump code and the material decide what you order.',
    image: 'pumps',
    sections: [
      {
        h: 'Read the pump code',
        p: ['Many slurry pumps use a code like 6/4 D-AH. Copy it from the nameplate exactly, because the same pump size can sit on different frames.'],
        table: {
          head: ['Part of the code', 'Meaning'],
          rows: [
            ['6', 'Suction size in inches'],
            ['4', 'Discharge size in inches'],
            ['D', 'Frame: size of the bearing assembly and the base'],
            ['AH', 'Pump type, here a heavy-duty type with liners that can be changed'],
          ],
        },
      },
      {
        h: 'The parts that wear',
        table: {
          head: ['Part', 'Place', 'Tip'],
          rows: [
            ['Impeller', 'On the end of the shaft', 'Thin vanes and a larger gap lower the flow.'],
            ['Volute liner', 'Around the impeller', 'Look for holes near the outlet.'],
            ['Throatbush', 'On the suction side', 'Wears fast when the gap to the impeller is large.'],
            ['Frame plate liner insert', 'Behind the impeller', 'Change it in the same stop as the throatbush.'],
            ['Shaft sleeve, packing and lantern ring', 'In the stuffing box', 'Order as a set.'],
            ['Expeller and expeller ring', 'In pumps with a centrifugal seal', 'No water at the shaft, but only for some suction pressures.'],
          ],
        },
      },
      {
        h: 'High-chrome iron or rubber?',
        list: [
          'Rubber lasts longer with fine, round particles at a moderate speed.',
          'High-chrome iron suits coarse or sharp particles and a high head.',
          'Do not use natural rubber with oil, solvents or hot slurry.',
          'You can mix them: for example, a metal impeller with rubber liners.',
        ],
      },
      {
        h: 'Order a complete wet end',
        p: ['Most of the cost of a rebuild is the stop, not the parts. Many sites keep one full wet end set for each pump size: impeller, volute liner, throatbush, insert, sleeve, packing and all seals. Send your pump list and we quote one set for each size.'],
      },
    ],
    send: ['Pump code and serial number from the nameplate', 'Part numbers from the old parts, with the material code at the end', 'Slurry: solids, size, density, pH and temperature', 'Pump speed and motor output', 'Original or equivalent parts, as your site allows'],
    faq: [
      { q: 'Are the parts from the original maker?', a: 'We can quote original parts and equivalents. The quote names the maker of every part, so you always know which one you get. Warman is a trademark of its owner, and we are independent of it.' },
      { q: 'Why does my pump lose flow?', a: 'The usual cause is a large gap between the impeller and the throatbush. On many pumps you can move the bearing assembly forward to close it. If that does not help, the impeller is worn.' },
      { q: 'What does the end of the part number mean?', a: 'It is the material. On Warman pumps, for example, A05 is a high-chrome iron. Always copy the complete number.' },
    ],
    part: 'Slurry pump wet end set',
    related: [
      { label: 'Pumps and pump parts', href: '/products/pumps/' },
      { label: 'Mechanical seals', href: '/products/pumps/mechanical-seals/' },
      { label: 'Mining and minerals', href: '/industries/mining-minerals/' },
      { label: 'Flange table and flange finder', href: '/guides/flange-table/' },
    ],
  },
  {
    slug: 'spiral-wound-gaskets',
    parent: 'valves-flanges-gaskets',
    name: 'Spiral wound gaskets',
    short: 'Colour codes for the winding and the filler, sizes and rings.',
    title: 'Spiral Wound Gasket Colour Code and Sizes',
    h1: 'Spiral wound gaskets: colour code, sizes and rings',
    description: 'Read the colour code of a spiral wound gasket: the ring shows the metal, the stripe shows the filler. See which rings you need and what to send for a quote.',
    keywords: ['spiral wound gasket', 'spiral wound gasket colour code', 'flange gasket', 'ASME B16.20'],
    intro: 'The colour on the outer ring shows the metal of the winding. Short stripes on the edge show the filler. With the size and the pressure class, that is all you need to order the same gasket again.',
    image: 'valves-flanges-gaskets',
    sections: [
      {
        h: 'Edge colour: metal of the winding',
        p: ['These colours come from ASME B16.20. The marking on the ring also gives the size, the class and the materials, so check both.'],
        table: {
          head: ['Colour', 'Winding metal'],
          rows: [
            ['Yellow', 'Stainless steel 304'],
            ['Green', 'Stainless steel 316L'],
            ['Maroon', 'Stainless steel 317L'],
            ['Turquoise', 'Stainless steel 321'],
            ['Blue', 'Stainless steel 347'],
            ['Orange', 'Alloy 400 (Monel)'],
            ['Gold', 'Alloy 600 and 625 (Inconel)'],
            ['White', 'Alloy 800 and 825 (Incoloy)'],
            ['Beige', 'Alloy C-276 (Hastelloy)'],
            ['Purple', 'Titanium'],
            ['Black', 'Alloy 20'],
            ['Silver', 'Carbon steel'],
          ],
        },
      },
      {
        h: 'Stripes: filler',
        table: {
          head: ['Stripe', 'Filler', 'Note'],
          rows: [
            ['Grey', 'Flexible graphite', 'The usual choice for steam and hydrocarbons'],
            ['White', 'PTFE', 'For strong chemicals at moderate temperature'],
            ['Pink', 'Mica graphite', 'For higher temperatures'],
            ['Light green', 'Ceramic', 'For higher temperatures'],
          ],
        },
      },
      {
        h: 'Which rings do you need?',
        list: [
          'Winding only: for tongue and groove flanges.',
          'Outer ring: centres the gasket on a raised-face flange and stops it from being crushed.',
          'Outer and inner ring: protects the winding from the flow and stops it from bending inwards. ASME B16.20 asks for an inner ring with a PTFE filler and in many large or high-pressure sizes.',
        ],
      },
      {
        h: 'Check the flange standard',
        p: ['ASME B16.5 covers flanges up to 24 inch. Larger flanges follow ASME B16.47, and there the gaskets for series A and series B are different, even for the same size and class. Many Australian water and low-pressure flanges follow AS 2129 or AS 4087, and they usually take a sheet gasket.'],
      },
    ],
    send: ['Pipe size and pressure class', 'Flange standard and face: raised face, tongue and groove, or other', 'Metal and filler, or a photo of the edge', 'With or without an inner ring', 'Quantity, and certificates that you need'],
    faq: [
      { q: 'Can I use a spiral wound gasket again?', a: 'No. The winding is pressed together when you tighten the bolts and it does not spring back. Use a new gasket each time you open the joint.' },
      { q: 'Do I need stud bolts as well?', a: 'If the old ones are rusty, stretched or not marked, yes. Send the flange size and class, and we quote the studs and nuts with the gaskets.' },
      { q: 'What does 304 INNER and CS OUTER mean on a gasket?', a: 'The inner ring is stainless steel 304 and the outer ring is carbon steel. The winding metal and the filler are marked separately.' },
    ],
    part: 'Spiral wound gasket',
    related: [
      { label: 'Valves, flanges and gaskets', href: '/products/valves-flanges-gaskets/' },
      { label: 'Mechanical seals', href: '/products/pumps/mechanical-seals/' },
      { label: 'LNG and gas processing', href: '/industries/lng-gas-processing/' },
      { label: 'Flange table and flange finder', href: '/guides/flange-table/' },
    ],
  },
  {
    slug: 'cable-glands',
    parent: 'electrical-ex-equipment',
    name: 'Cable glands',
    short: 'Thread, cable diameters, armour and the Ex type.',
    title: 'Cable Glands: Ex d, Ex e, Barrier and Industrial',
    h1: 'Cable glands for hazardous areas and industry',
    description: 'Choose a cable gland by thread, cable diameters, armour and Ex type. See when you need a barrier gland, and request a quote for delivery in Australia.',
    keywords: ['cable glands', 'Ex cable glands', 'barrier gland', 'armoured cable gland'],
    intro: 'A gland does three jobs: it holds the cable, it seals the box and it keeps the protection of the enclosure. In a hazardous area, the wrong gland cancels the certificate of the box.',
    image: 'electrical-ex-equipment',
    sections: [
      {
        h: 'Four details that decide',
        table: {
          head: ['Detail', 'Examples', 'Where to find it'],
          rows: [
            ['Entry thread', 'M20 x 1.5, M25 x 1.5, 1/2 in NPT', 'Marked at the entry or on the certificate of the box'],
            ['Cable type', 'Unarmoured, steel wire armour, braid', 'Text on the cable'],
            ['Cable diameters', 'Over the outer sheath and, for armoured cable, over the inner sheath', 'Measure with a calliper'],
            ['Ex type', 'Ex d, Ex e, Ex t for dust, or none', 'Marking on the equipment'],
          ],
        },
      },
      {
        h: 'When do you need a barrier gland?',
        p: [
          'A flameproof (Ex d) box has to stop an explosion inside it. The flame must not travel along the inside of the cable. A normal Ex d gland seals around the inner sheath. A barrier gland also seals around every core with a compound.',
          'Short cables, and cables with gaps between the cores, often need a barrier gland. The rules are in AS/NZS 60079.14, and they look at the length, the shape and the filling of the cable. Your hazardous area electrician decides. We quote the type that you name, with its certificate.',
        ],
      },
      {
        h: 'Material and accessories',
        list: [
          'Brass or nickel-plated brass: the usual choice.',
          'Stainless steel: for salt, washdown and chemical plants.',
          'Aluminium: for aluminium armour and boxes.',
          'Sealing washer, locknut, earth tag, serrated washer and shroud: order them with the gland, in the same size.',
        ],
      },
      {
        h: 'Common mistakes',
        list: [
          'A metric gland in an NPT entry. It turns in for a few threads and feels tight.',
          'A gland that is one size too large, with tape around the cable.',
          'An unused entry with a plastic plug. In a hazardous area, it needs a certified stopping plug.',
        ],
      },
    ],
    send: ['Gland part number, or the four details above', 'Cable maker and code, or both diameters', 'Zone, gas or dust group and temperature class', 'Material and accessories', 'Quantity for each size'],
    faq: [
      { q: 'Can I use an Ex d gland in an Ex e box?', a: 'Many glands are certified for both. The marking on the gland shows it, for example Ex db eb IIC Gb. If it names only one type, use it only for that type.' },
      { q: 'What does the size of a gland mean?', a: 'The first number is usually the entry thread, for example M20. Makers add letters for cable ranges, because one thread size can hold several cable diameters.' },
      { q: 'Do I need an IECEx certificate for a gland?', a: 'In a hazardous area in Australia, ask for one. We give you the certificate number with the quote, and you can look it up on the public IECEx website.' },
    ],
    part: 'Cable gland',
    related: [
      { label: 'Electrical and Ex equipment', href: '/products/electrical-ex-equipment/' },
      { label: 'Ex marking decoder', href: '/guides/ex-marking-decoder/' },
      { label: 'Zones, gas groups and temperature classes', href: '/guides/hazardous-area-zones/' },
      { label: 'Thread finder: BSP, NPT, JIC or metric', href: '/guides/thread-chart/' },
      { label: 'IP ratings: what the two digits mean', href: '/guides/ip-ratings/' },
    ],
  },
  {
    slug: 'gas-detectors',
    parent: 'process-instruments',
    name: 'Gas detectors and sensors',
    short: 'Which sensor sees which gas, and which spares to keep.',
    title: 'Gas Detectors and Replacement Sensors',
    h1: 'Gas detectors, sensors and calibration parts',
    description: 'Compare catalytic, infrared, electrochemical and PID gas sensors. See which gas each one detects, what damages it and what to send for a quote.',
    keywords: ['gas detector', 'fixed gas detector', 'gas detector sensor replacement', 'LEL detector'],
    intro: 'The housing can last for many years, but the sensor inside is a wear part. This page shows which sensor type sees which gas, what can damage it, and which details we need for a replacement.',
    image: 'process-instruments',
    sections: [
      {
        h: 'Which sensor for which gas',
        table: {
          head: ['Sensor', 'Detects', 'Watch out for'],
          rows: [
            ['Catalytic (pellistor)', 'Most flammable gases, hydrogen included', 'Needs oxygen. Silicone, lead and sulphur can damage it without a warning.'],
            ['Infrared', 'Methane and other hydrocarbons, carbon dioxide', 'Does not see hydrogen'],
            ['Electrochemical', 'Oxygen, hydrogen sulphide, carbon monoxide, ammonia and others', 'The cell runs out, often after two to three years. Very dry air makes it shorter.'],
            ['PID', 'Many solvents and other organic vapours', 'Does not see methane. The lamp needs cleaning.'],
          ],
        },
      },
      {
        h: 'Spares to keep for each detector type',
        list: [
          'One spare sensor for each gas. Check the expiry date, because some cells age on the shelf.',
          'Calibration cap, tubing and flow regulator.',
          'Calibration gas in the right mixture. Check the expiry date.',
          'Splash guard, filter and mounting parts.',
          'Batteries and chargers for portable detectors.',
        ],
      },
      {
        h: 'After you change a sensor',
        p: ['A new sensor has to be calibrated with test gas before the detector goes back into service. Tell the control room first, because the test can start an alarm or stop the plant. Follow the interval in the manual and in your site rules. AS/NZS 60079.29.2 covers the selection, installation, use and maintenance of detectors for flammable gases and oxygen.'],
      },
    ],
    send: ['Detector maker, model and complete code', 'Gas and range, for example methane 0 to 100% LEL', 'Output: 4 to 20 mA, HART, relay or bus', 'Ex marking and cable entry', 'Sensor part number and serial number'],
    faq: [
      { q: 'What does LEL mean?', a: 'Lower explosive limit: the smallest amount of gas in air that can burn. A detector shows it as a percentage. 20% LEL of methane is about 1% of methane in the air.' },
      { q: 'Can one detector measure several gases?', a: 'Portable detectors often measure four: oxygen, flammable gas, carbon monoxide and hydrogen sulphide. Fixed detectors usually measure one gas each.' },
      { q: 'Can I put another gas sensor into the same detector?', a: 'Sometimes. The transmitter, the range and the certificate must allow it. Send the complete code of the detector and the gas that you need.' },
    ],
    part: 'Gas detector sensor',
    related: [
      { label: 'Process instruments and gas detection', href: '/products/process-instruments/' },
      { label: 'Pressure transmitters', href: '/products/process-instruments/pressure-transmitters/' },
      { label: 'Zones, gas groups and temperature classes', href: '/guides/hazardous-area-zones/' },
    ],
  },
  {
    slug: 'pressure-transmitters',
    parent: 'process-instruments',
    name: 'Pressure transmitters',
    short: 'Match type, range, output, connection and certificate.',
    title: 'Pressure Transmitters: Match, Replace, Order',
    h1: 'Pressure transmitters: gauge, absolute and differential',
    description: 'Replace a pressure transmitter without surprises: match the type, range, output, process connection and Ex certificate. Request a quote in Australia.',
    keywords: ['pressure transmitter', 'differential pressure transmitter', 'Rosemount 3051', '4-20 mA pressure transmitter'],
    intro: 'The long model code on the tag plate describes the complete instrument. If you copy it in full, we can quote the same one. If the model is discontinued, six details are enough to find a replacement.',
    image: 'process-instruments',
    sections: [
      {
        h: 'Six details that must match',
        table: {
          head: ['Detail', 'Examples', 'Why it matters'],
          rows: [
            ['Type', 'Gauge, absolute or differential', 'The same reading means something different for each one.'],
            ['Range', '0 to 10 bar, set inside a sensor range of 0 to 20 bar', 'A sensor that is far too large loses accuracy.'],
            ['Output', '4 to 20 mA with HART, fieldbus', 'It has to suit the control system.'],
            ['Process connection', '1/2 in NPT, flange, manifold', 'It decides if the new one bolts on.'],
            ['Wetted material', '316L, alloy C-276', 'It has to suit the medium.'],
            ['Certificate', 'Ex ia, Ex db, SIL', 'It has to suit the zone and the loop.'],
          ],
        },
      },
      {
        h: 'When you replace one',
        list: [
          'Save the settings of the old transmitter: lower and upper range, unit, damping and square root for flow.',
          'Close the manifold valves in the right order, and release the pressure.',
          'Use new O-rings or flange seals. Order them with the transmitter.',
          'Set the zero after you mount it, because the position changes the reading of a differential transmitter.',
        ],
      },
      {
        h: 'Order at the same time',
        p: ['A two-valve manifold for gauge pressure or a five-valve manifold for differential pressure, tube fittings, a mounting bracket, a tag plate and a cable gland. If your quality system needs it, ask for a calibration certificate with the as-left values.'],
      },
    ],
    send: ['Complete model code from the tag plate', 'Range and unit', 'Medium, temperature and maximum pressure', 'Ex marking and cable entry thread', 'Tag number and calibration certificate, if you need them'],
    faq: [
      { q: 'Can I use another brand as a replacement?', a: 'Often yes. Many differential transmitters have the same bolt pattern for the manifold. The configuration tool and the spare parts of your site may decide for one brand.' },
      { q: 'What is the difference between a transmitter and a transducer?', a: 'In a process plant, a transmitter sends a standard signal such as 4 to 20 mA. A transducer often gives a small voltage that needs another device.' },
      { q: 'How often should it be calibrated?', a: 'Your site rules decide. The interval depends on the accuracy that the loop needs and on the history of the instrument.' },
    ],
    part: 'Pressure transmitter',
    related: [
      { label: 'Process instruments and gas detection', href: '/products/process-instruments/' },
      { label: 'Gas detectors and sensors', href: '/products/process-instruments/gas-detectors/' },
      { label: 'Cable glands', href: '/products/electrical-ex-equipment/cable-glands/' },
      { label: 'Thread finder: BSP, NPT, JIC or metric', href: '/guides/thread-chart/' },
    ],
  },
  {
    slug: 'ups-batteries',
    parent: 'data-centre-equipment',
    name: 'UPS batteries',
    short: 'Read the block code, and change a complete string.',
    title: 'UPS Batteries: Replacement by Block Code',
    h1: 'UPS batteries for data centres, switchrooms and plants',
    description: 'Replace UPS batteries by block code: voltage, capacity, size and terminal. See when to change them, why to change a full string, and request a quote.',
    keywords: ['UPS batteries', 'UPS battery replacement', 'VRLA battery', 'data centre batteries'],
    intro: 'A UPS is only as good as its weakest battery block. The code on the block gives the voltage and the capacity. With the size, the terminal and the number of blocks, we can quote a complete set.',
    image: 'data-centre-equipment',
    sections: [
      {
        h: 'Read the battery block',
        table: {
          head: ['Detail', 'Example', 'Note'],
          rows: [
            ['Voltage', '12 V', 'Six cells of 2 V in one block'],
            ['Capacity', '9 Ah, or watts for each cell', 'UPS blocks are often sold by the power that they give for 10 or 15 minutes.'],
            ['Terminal', 'Tab, M6 or M8', 'It decides if the old links fit.'],
            ['Size', 'Length, width and height in millimetres', 'It has to fit the drawer or the rack.'],
            ['Date code', 'On the lid or the side', 'It shows the age of the block, not the day of installation.'],
          ],
        },
      },
      {
        h: 'When to change them',
        list: [
          'The UPS gives a battery alarm or fails its self-test.',
          'A block is swollen, leaks or is warmer than the others.',
          'The design life is close to its end. Heat makes it shorter: as a rule of thumb, about 10 degrees above 25 °C halves the life of a sealed lead-acid battery.',
          'The run time in a load test is well below the time that you need.',
        ],
      },
      {
        h: 'Change the complete string',
        p: ['Blocks in one string carry the same current. An old block next to new ones is charged wrongly and pulls the others down. So change the whole string at the same time, with blocks of the same type and a similar date.'],
      },
      {
        h: 'Lead-acid or lithium-ion',
        p: ['Lithium-ion batteries are lighter, take less space and usually last longer, but the UPS, the charger, the battery management and the fire design all have to allow them. Ask the UPS maker before you change the type. For a like-for-like change, sealed lead-acid blocks are the simple way.'],
      },
      {
        h: 'Safety and old batteries',
        p: ['A battery string has a dangerous voltage, even when the UPS is off. A qualified person has to do the work. Old lead-acid batteries are recycled, so tell us if you want the collection in the quote.'],
      },
    ],
    send: ['UPS maker, model and rating', 'Code on the battery block and its size', 'Number of blocks in a string, and number of strings', 'Terminal type, and a photo of the links', 'Site access times, and collection of the old batteries'],
    faq: [
      { q: 'Can I use another battery brand?', a: 'Often yes, if the voltage, the power, the size and the terminal are the same. Some UPS makers ask for their own battery cartridges. We show both options where they exist.' },
      { q: 'How long do UPS batteries last?', a: 'Sealed lead-acid blocks are usually sold with a design life of 5 or 10 to 12 years at 20 to 25 °C. In real rooms, many are changed earlier.' },
      { q: 'Is a battery with more Ah better?', a: 'Not always. The charger has to be able to charge it, and the block has to fit. Ask first if you want more run time.' },
    ],
    part: 'UPS battery',
    related: [
      { label: 'Data centre cooling and power', href: '/products/data-centre-equipment/' },
      { label: 'Rack PDUs', href: '/products/data-centre-equipment/rack-pdus/' },
      { label: 'CRAC unit parts', href: '/equipment/crac-unit-parts/' },
    ],
  },
  {
    slug: 'rack-pdus',
    parent: 'data-centre-equipment',
    name: 'Rack PDUs',
    short: 'Input, outlets, kilowatts and monitoring.',
    title: 'Rack PDUs: Input, Outlets, kW and Monitoring',
    h1: 'Rack PDUs: choose the input, the outlets and the monitoring',
    description: 'Choose a rack PDU by input plug, phases, current, outlets and monitoring. See how many kilowatts each input gives and request a quote in Australia.',
    keywords: ['rack PDU', 'server rack PDU', 'power distribution unit', 'metered PDU'],
    intro: 'A rack PDU brings the power from the floor or the busway to every server in the rack. The input decides how much power the rack can use, and the outlets decide what you can plug in.',
    image: 'data-centre-equipment',
    sections: [
      {
        h: 'How much power each input gives',
        p: ['These are the largest values for Australian voltages, 230 V between phase and neutral and 400 V between phases. Your designer may use less, so check the design rules of your site.'],
        table: {
          head: ['Input', 'Largest power'],
          rows: [
            ['Single phase, 16 A', '3.7 kVA'],
            ['Single phase, 32 A', '7.4 kVA'],
            ['Three phase, 16 A', '11 kVA'],
            ['Three phase, 32 A', '22 kVA'],
            ['Three phase, 63 A', '43.6 kVA'],
          ],
        },
      },
      {
        h: 'Outlets',
        table: {
          head: ['Outlet', 'Current', 'Used for'],
          rows: [
            ['IEC C13', '10 A', 'Most servers and switches'],
            ['IEC C19', '16 A', 'Blade systems and large power supplies'],
            ['AS/NZS 3112', '10 A', 'Tools and equipment with an Australian plug'],
          ],
        },
      },
      {
        h: 'Basic, metered or switched',
        list: [
          'Basic: outlets only.',
          'Metered: shows the current of the whole PDU, on a display or over the network.',
          'Metered by outlet: shows the current of every device.',
          'Switched: you can also turn an outlet off and on from another place.',
        ],
      },
      {
        h: 'Two feeds: keep each PDU below half',
        p: ['Most racks have two PDUs, one on each feed. If one feed stops, the other has to carry everything. So the normal load on each PDU has to stay below half of what it can give. A metered PDU shows you when a rack gets too close.'],
      },
    ],
    send: ['Input: plug, phases, current and cable length', 'Number and type of outlets', 'Vertical or horizontal, and the height of the rack', 'Basic, metered or switched, and the network system that you use', 'Temperature at the back of the rack', 'Quantity and delivery window'],
    faq: [
      { q: 'What does 0U mean?', a: 'The PDU is mounted upright at the side or the back of the rack, so it takes no height units from the servers.' },
      { q: 'Which plug do I need in Australia?', a: 'Many data centres use IEC 60309 plugs, blue for single phase and red for three phase. Others use the Australian industrial round plug. Send a photo of the socket.' },
      { q: 'Can a device with one power supply use both feeds?', a: 'Yes, with a rack transfer switch. It takes both feeds and changes over when one stops.' },
    ],
    part: 'Rack PDU',
    related: [
      { label: 'Data centre cooling and power', href: '/products/data-centre-equipment/' },
      { label: 'UPS batteries', href: '/products/data-centre-equipment/ups-batteries/' },
      { label: 'Data centres and telecom', href: '/industries/data-centres/' },
    ],
  },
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
      { label: 'Data centre cooling', href: '/industries/data-centres/' },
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
