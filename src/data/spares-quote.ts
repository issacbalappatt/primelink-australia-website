interface Spare { part: string; keep: number }

// Match the enquiry form's 50 rows. Use a file for long encoded names too.
export function spareQuote(items: Spare[]) {
  const wanted = items.filter(item => item.keep > 0);
  // A list with no suggested stock can still be priced for one of each.
  const lines = (wanted.length ? wanted : items).map(({ part, keep }) => ({
    part, quantity: Math.max(1, keep),
  }));
  let href: string | null = null;
  if (lines.length && lines.length <= 50) {
    const params = new URLSearchParams({ category: 'mixed' });
    for (const line of lines) {
      params.append('line', line.part);
      params.append('qty', String(line.quantity));
    }
    const url = '/request-a-quote/?' + params;
    if (url.length <= 7000) href = url;
  }
  return { lines, href, omitted: items.length - lines.length, priceOneEach: items.length > 0 && !wanted.length };
}

// Quote exports deliberately exclude costs and machine data from the planning sheet.
export function sparesCsv(rows: (string | number)[][]) {
  const cell = (value: string | number) => {
    const text = String(value).replace(/^(?=\s*[=+@-])/, "'").replace(/"/g, '""');
    return '"' + text + '"';
  };
  return '\ufeff' + rows.map(row => row.map(cell).join(',')).join('\r\n');
}

export function quoteCsv(items: Spare[]) {
  const { lines } = spareQuote(items);
  return sparesCsv([['Part', 'Quantity'], ...lines.map(({ part, quantity }) => [part, quantity])]);
}

// Use the same descriptions as the online quote. Quantities and site decisions belong to the buyer.
export function shutdownCsv(guide: { context: string; lines: { part: string; details: string }[] }) {
  const rows = guide.lines.map(line => ({
    'Description': guide.context + ' / ' + line.part,
    'Equipment tag': '',
    'Equipment model': '',
    'Manufacturer': '',
    'Part number': '',
    'Quantity': '',
    'Unit': '',
    'Planned or contingency': '',
    'Work order': '',
    'Required on site YYYY-MM-DD': '',
    'Delivery postcode and country': '',
    'Alternatives permitted': '',
    'Certificates or documents required': '',
    'Notes': '',
    'Identification checklist': line.details,
  }));
  return sparesCsv([Object.keys(rows[0]), ...rows.map(row => Object.values(row))]);
}
