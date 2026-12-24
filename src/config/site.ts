/**
 * Company details and global settings.
 *
 * IMPORTANT: Values marked CONFIRM are placeholders. Replace them with the
 * correct company information before the site goes live.
 */
export const site = {
  name: 'Primelink Australia',
  shortName: 'Primelink',
  /** The registered company behind the trading name (ASIC certificate of 21 December 2026). */
  legalName: 'PL Australia Pty Ltd',
  abn: '29 705 169 339',
  acn: '705 169 339',
  tagline: 'Spare parts and equipment for mining, oil and gas, data centres and industry',
  description:
    'Primelink Australia sources spare parts and equipment for Australian mines, oil and gas plants, data centres and industry. Mechanical, hydraulic, electrical, Ex-certified and HVAC parts, checked and delivered to site with their documents.',
  url: 'https://www.primelinkaustralia.com.au', // CONFIRM domain

  contact: {
    salesEmail: 'sales@primelinkaustralia.com.au', // CONFIRM
    generalEmail: 'info@primelinkaustralia.com.au', // CONFIRM
    careersEmail: 'careers@primelinkaustralia.com.au', // CONFIRM
    phone: '', // CONFIRM, for example '+61 3 0000 0000'. Hidden when empty.
    whatsapp: '', // CONFIRM optional, digits only, for example '61400000000'
    // Suburb only. Add the street line here if the owner wants it on the website.
    addressLines: ['Brunswick VIC 3056', 'Australia'],
    locality: 'Brunswick',
    region: 'VIC',
    postcode: '3056',
    hours: 'Monday to Friday, 8:00 to 17:30 Melbourne time', // CONFIRM
    linkedin: '', // CONFIRM company LinkedIn URL. Hidden when empty.
  },

  /**
   * People shown on the About page. Real names and photos do more for trust than
   * anything else on this site. The section stays hidden until this list has entries.
   * Example: { name: 'Full name', role: 'Sales and sourcing', photo: '/img/people/name.jpg', email: '' }
   */
  people: [] as { name: string; role: string; photo?: string; email?: string }[],

  /** Target time to send a quote. CONFIRM this is a promise you can keep. */
  quoteResponse: 'one business day',

  /**
   * Certifications the company holds (for example 'ISO 9001:2015').
   * Leave empty until each certificate is confirmed. Badges show only when set.
   */
  certifications: [] as string[],

  /**
   * Codes from Google Search Console and Bing Webmaster Tools (the "HTML tag" method).
   * Paste only the code, not the whole tag. Nothing is added to the page when empty.
   */
  // Keep the Google code. Without it, Search Console stops working for this website.
  verification: { google: 'wI5zUJlsjkgP7eV2zUwQ9gB3XGISlcUntwrxDemlyyA', bing: '' },

  /**
   * Form handling. Set PUBLIC_FORM_ENDPOINT in the hosting environment
   * (Formspree, Web3Forms, Basin, a Cloudflare Worker, etc.). When it is not
   * set, the forms open the visitor's email app with the request filled in.
   */
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || '/api/enquiry',
};

/** Equipment makes we source parts for. Text only, no logos. CONFIRM list. */
export const platforms = [
  'Caterpillar',
  'Komatsu',
  'Metso',
  'Warman',
  'SKF',
  'Bosch Rexroth',
  'Parker',
  'ABB',
  'Siemens',
  'WEG',
  'Rosemount',
  'Fisher',
  'Vertiv',
  'Schneider Electric',
  'Bitzer',
  'Danfoss',
];

export const nav = {
  main: [
    { label: 'Products', href: '/products/', menu: 'products' },
    { label: 'Industries', href: '/industries/', menu: 'industries' },
    { label: 'Services', href: '/services/', menu: 'services' },
    { label: 'Guides', href: '/guides/' },
    { label: 'Company', href: '/about/', menu: 'company' },
  ],
  company: [
    { label: 'About Primelink', href: '/about/', text: 'Who we are and how we work' },
    { label: 'Quality and compliance', href: '/quality/', text: 'Sources, checks and documents' },
    { label: 'Delivery in Australia', href: '/australia/', text: 'Every state and territory' },
    { label: 'Global reach', href: '/global-reach/', text: 'Where we ship outside Australia' },
    { label: 'Careers', href: '/careers/', text: 'Work with us' },
    { label: 'Contact', href: '/contact/', text: 'Talk to the sales team' },
  ],
};
