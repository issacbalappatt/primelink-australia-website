// Only infer a maker from a free-text lookup ending in one code.
// Catalogue and application links already supply their own structured fields.
export function quotePart(params: URLSearchParams, makers: string[]) {
  const maker = (params.get('make') ?? '').trim().slice(0, 100);
  const part = (params.get('part') ?? '').trim();
  if (!part || maker || params.has('category') || params.has('line')) return { maker, part };

  const split = part.match(/^(.+?)\s+(\S*\d\S*)$/);
  if (!split) return { maker, part };
  const prefix = split[1].replace(/\s+/g, ' ').toLowerCase();
  const match = makers.find(name => name.toLowerCase() === prefix);
  return match ? { maker: match, part: split[2] } : { maker, part };
}
