// Accept common ways to type separators in a listed name. Never normalise the code.
function makerKey(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/\s*[-+]\s*/g, ' ').replace(/\s+/g, ' ');
}

export function makerLookup(makers: string[]) {
  const names = new Map<string, string>();
  for (const maker of makers) {
    const key = makerKey(maker);
    names.set(key, maker);
    names.set(key.replaceAll(' ', ''), maker);
  }
  return (query: string) => {
    const text = query.trim();
    let maker = '';
    let part = text;
    // Up to three tokens for names like "Endress + Hauser".
    let count = 0;
    for (const token of text.matchAll(/\S+/g)) {
      if (++count > 3) break;
      const end = token.index + token[0].length;
      const match = names.get(makerKey(text.slice(0, end)));
      if (match) {
        maker = match;
        part = text.slice(end).trimStart();
      }
    }
    return { maker, part };
  };
}

// Only infer a maker from a free-text lookup ending in one code.
// Catalogue and application links already supply their own structured fields.
export function quotePart(params: URLSearchParams, makers: string[]) {
  const maker = (params.get('make') ?? '').trim().slice(0, 100);
  const part = (params.get('part') ?? '').trim();
  if (!part || maker || params.has('category') || params.has('line')) return { maker, part };

  const match = makerLookup(makers)(part);
  return match.maker && /\d/.test(match.part) && !/\s/.test(match.part) ? match : { maker, part };
}
