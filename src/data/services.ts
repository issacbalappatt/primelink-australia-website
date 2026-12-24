export interface Service {
  slug: string;
  name: string;
  short: string;
  icon: string;
  intro: string;
  enquiryTopic?: string;
  steps?: { title: string; text: string }[];
  points: { title: string; text: string }[];
}

export const services: Service[] = [
  {
    slug: 'global-sourcing',
    name: 'Global sourcing',
    short: 'One supplier for HVAC parts from many makers and many countries.',
    icon: 'tabler:world-search',
    intro:
      'Your maintenance team should not need twenty supplier accounts to keep one HVAC system running. Send us a mixed list of parts. We source each item from the original maker, an authorised distributor or a qualified alternative, and we return one consolidated quote.',
    steps: [
      { title: 'Send your list', text: 'Part numbers, nameplate photos, drawings or a spares list in any format.' },
      { title: 'We identify each item', text: 'We check every line against maker data and ask questions where data is missing.' },
      { title: 'We source and compare', text: 'We approach the maker and authorised channels first, then qualified alternatives if you approve them.' },
      { title: 'You get one quote', text: 'One document with price, lead time, origin and documents for each line.' },
    ],
    points: [
      { title: 'Mixed-maker lists', text: 'Compressors, valves, motors and filters on one purchase order.' },
      { title: 'Authorised channels first', text: 'We tell you the source of every part before you order.' },
      { title: 'Clear lead times', text: 'We quote real lead times, and we tell you quickly when they change.' },
    ],
  },
  {
    slug: 'obsolete-parts',
    name: 'Obsolete HVAC spare parts',
    short: 'Request an original part or a comparison of replacement options for a discontinued HVAC or refrigeration component.',
    icon: 'tabler:arrows-exchange',
    intro:
      'Send the full part number, including any suffix, and a photo of the equipment nameplate. For a mine switchroom fan motor or an analyser shelter controller, include the unit model as well as the component label. Tell us if your site accepts alternatives for engineering review or requires the original part.',
    steps: [
      { title: 'Collect the data', text: 'Nameplates, drawings, datasheets and photos of the installed part.' },
      { title: 'Search for remaining stock', text: 'We check makers, distributors and surplus stock worldwide.' },
      { title: 'Propose an equivalent', text: 'If alternatives are permitted, we compare candidate parts against the original specification.' },
      { title: 'Document the change', text: 'We give you a comparison sheet to support your management of change.' },
    ],
    points: [
      { title: 'Form, fit and function', text: 'Dimensions, connections, ratings and certifications compared line by line.' },
      { title: 'Support for change approval', text: 'Clear comparison records for your engineering authority.' },
      { title: 'Upgrade options', text: 'Where it makes sense, we propose a modern part with better efficiency or support.' },
    ],
  },
  {
    slug: 'hazardous-area-supply',
    name: 'Hazardous-area (Ex) supply',
    short: 'ATEX and IECEx certified motors, compressors, heaters, actuators and instruments for Zone 1 and Zone 2.',
    icon: 'tabler:alert-triangle',
    intro:
      'An Ex part is only safe if it matches the area classification and its certificate matches the item. We check zone, gas group, temperature class and equipment protection level on every hazardous-area line before we quote.',
    points: [
      { title: 'Certification check', text: 'We confirm IECEx or ATEX certificates match the exact model supplied.' },
      { title: 'Marking review', text: 'We review the Ex marking against your area classification before dispatch.' },
      { title: 'Complete records', text: 'Certificates of conformity and instructions travel with the part.' },
      { title: 'Australian requirements', text: 'We understand AS/NZS 60079 requirements for equipment used in Australia.' },
      { title: 'Hydrogen and IIC areas', text: 'We source equipment rated for gas group IIC and IIB+H2 for hydrogen sites.' },
      { title: 'Zone 1 and Zone 2', text: 'Parts for gas and dust hazardous areas, matched to the equipment protection level.' },
    ],
  },
  {
    slug: 'testing-and-certification',
    name: 'Product testing and certification support',
    short: 'Plan IECEx and ATEX assessments, product testing, inspections and training with an Australian point of contact.',
    icon: 'tabler:clipboard-check',
    enquiryTopic: 'Testing and certification',
    intro:
      'Bring us a new design, a change to certified equipment or a site inspection requirement. Primelink helps define the work and coordinates the laboratory, assessor or training provider. Your proposal identifies who will do the work, where it will take place and who can issue each report or certificate.',
    points: [
      { title: 'IECEx and ATEX equipment', text: 'Scope design reviews, sample testing and certificate variations for electrical equipment and assemblies. For mechanical equipment, scope ignition hazard assessments and non-electrical protection testing.' },
      { title: 'High-voltage motors', text: 'Arrange specialist gas testing for applicable motor designs. Send the protection concept, voltage rating, machine drawings and intended gas group for a scope review.' },
      { title: 'Indian market approvals', text: 'Identify the BIS, PESO or DGMS route relevant to the product and end use. We coordinate the application evidence with the responsible laboratory or authority.' },
      { title: 'Electrical safety and EMC', text: 'Arrange safe-area electrical safety, electromagnetic emissions and immunity testing. For CE marking, we help scope the evidence needed for the intended European market.' },
      { title: 'Enclosure and environmental testing', text: 'Specify dust and water ingress tests against the target IP rating. Select temperature, humidity and salt mist tests to match the operating environment.' },
      { title: 'Inspection and audit support', text: 'Scope area classification, initial and periodic Ex inspections, and visual, close or detailed inspection work. Manufacturers can also request preparation for a factory quality assessment.' },
      { title: 'Training and personnel competency', text: 'Arrange training for equipment designers, manufacturers and site personnel. For IECEx CoPC or CompEx enquiries, we identify the relevant units and assessment provider.' },
      { title: 'Calibration and validation', text: 'Arrange electrical, temperature and pressure instrument calibration. For cold rooms, ovens and storage areas, request temperature mapping or equipment qualification documentation.' },
    ],
    steps: [
      { title: 'Describe the job', text: 'Send the product or site location, intended market, target date and any existing certificate number.' },
      { title: 'Agree the scope', text: 'We identify applicable tests, drawings, samples and deliverables with the provider.' },
      { title: 'Review the proposal', text: 'Check the provider, assessment location, scope of accreditation, price and lead time before committing.' },
      { title: 'Receive the records', text: 'The laboratory provides its results. The responsible certification body makes the certification decision and issues the certificate when requirements are met.' },
    ],
  },
  {
    slug: 'shutdown-support',
    name: 'Shutdown and turnaround HVAC spares',
    short: 'Request a quote for a mixed list of HVAC and refrigeration parts for a mine shutdown, LNG turnaround or planned outage.',
    icon: 'tabler:calendar-event',
    intro:
      'Attach your existing work pack or use the spreadsheet on the quote form. Put each item on its own row with the equipment tag, part number and quantity. For remote sites, distinguish the freight depot cut-off from the date the maintenance crew needs the parts. Flag any item that could delay the shutdown.',
    steps: [
      { title: 'Review the scope', text: 'We review the HVAC work packs and spares lists with your planners.' },
      { title: 'Order early', text: 'We place long-lead items first and track them weekly.' },
      { title: 'Kit and label', text: 'We pack parts by work order, so each crew gets what it needs.' },
      { title: 'Deliver to site', text: 'Specify the receiving point, access hours and freight cut-off so we can check the proposed delivery schedule.' },
    ],
    points: [
      { title: 'Order tracking', text: 'Agree on progress updates for critical items and flag changes to expected dispatch dates.' },
      { title: 'Kits by work order', text: 'Each bag or crate has the work order and the equipment tag on its label.' },
      { title: 'Contingency spares', text: 'Advice on extra items to hold in case of findings during inspection.' },
    ],
  },
  {
    slug: 'logistics-export',
    name: 'Logistics and export',
    short: 'Door-to-site delivery worldwide, with export documents and dangerous goods handling.',
    icon: 'tabler:truck-delivery',
    intro:
      'We deliver to offshore supply bases, remote plants and vessel agents around the world. We prepare the export documents, packing and labels so your parts clear customs and reach site without delay.',
    points: [
      { title: 'Air, sea and road freight', text: 'Urgent air freight or consolidated sea freight, as the job needs.' },
      { title: 'Export documents', text: 'Commercial invoices, packing lists and certificates of origin.' },
      { title: 'Dangerous goods', text: 'Correct packing and declarations for refrigerants and other dangerous goods.' },
      { title: 'Offshore-ready packing', text: 'Packing and labelling to your supply base requirements.' },
    ],
  },
  {
    slug: 'spares-programmes',
    name: 'Spares programmes',
    short: 'Critical spares lists, stock holding and repeat-order agreements.',
    icon: 'tabler:list-check',
    intro:
      'For parts you cannot afford to wait for, we help you write a critical spares list and keep it up to date. We review your installed equipment, agree the list with you and, if you want, hold the stock until you call for it.',
    points: [
      { title: 'Critical spares review', text: 'We help identify the parts whose failure would stop a system.' },
      { title: 'Stock holding', text: 'Agreed items held for your site and released on call-off.' },
      { title: 'Fixed-price agreements', text: 'Agreed prices and lead times for repeat items.' },
      { title: 'Obsolescence watch', text: 'We tell you when a part on your list is about to be discontinued.' },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
