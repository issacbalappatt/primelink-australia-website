// A spreadsheet copies adjacent cells with tabs. Never guess where a spaced code ends.
export function pastedParts(text: string, available: number) {
  const rows: { code: string; qty: string }[] = [];
  const limit = 'This list is too long for the remaining rows. Attach the spreadsheet instead.';
  if (text.length > 20000) return { error: limit };
  const withQty = text.includes('\t');
  for (const [index, line] of text.split(/\r\n?|\n/).entries()) {
    if (!line.trim()) continue;
    if (rows.length >= available) return { error: limit };
    const cells = line.split('\t').map(cell => cell.trim());
    const [code, qty = '1'] = cells;
    const row = 'row ' + (index + 1);
    if (!code || code.length > 200 || /[";,]/.test(code) || cells.length !== (withQty ? 2 : 1)) {
      return { error: 'Check ' + row + '. Copy only the codes and optional quantities, or attach the spreadsheet.' };
    }
    if (!rows.length && /^(part( number| no\.?| code)?|sku)$/i.test(code)) {
      return { error: 'Copy the cells below the headings.' };
    }
    if (!/^[1-9]\d{0,5}$/.test(qty)) {
      return { error: 'Enter a whole quantity from 1 to 999,999 in ' + row + '.' };
    }
    rows.push({ code, qty });
  }
  return rows.length ? { rows, withQty } : { error: 'Copy at least one part number.' };
}
