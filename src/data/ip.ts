/** Protection codes of enclosures to IEC 60529 (AS 60529 in Australia). */
export const solids: [name: string, text: string][] = [
  ['No protection', 'Nothing is tested.'],
  ['Objects of 50 mm and larger', 'The back of a hand stays out.'],
  ['Objects of 12.5 mm and larger', 'A finger cannot touch live parts.'],
  ['Objects of 2.5 mm and larger', 'Tools and thick wires stay out.'],
  ['Objects of 1 mm and larger', 'Most wires and screws stay out.'],
  ['Dust-protected', 'Some dust gets in, but not enough to stop the equipment or make it unsafe.'],
  ['Dust-tight', 'No dust gets in during the test.'],
];
export const water: [name: string, text: string][] = [
  ['No protection', 'Nothing is tested.'],
  ['Drops that fall straight down', 'Condensation from a ceiling.'],
  ['Drops with the enclosure tilted up to 15 degrees', 'Drips on a machine that is not level.'],
  ['Spray up to 60 degrees from the vertical', 'Rain without strong wind.'],
  ['Splashes from every direction', 'Rain with wind, wet floors.'],
  ['Water jets', 'A hose with a 6.3 mm nozzle, 12.5 litres a minute.'],
  ['Powerful water jets', 'A hose with a 12.5 mm nozzle, 100 litres a minute.'],
  ['Short time under water', 'Usually 1 metre deep for 30 minutes.'],
  ['Continuous time under water', 'Deeper or longer than 7. The maker states the depth and the time.'],
  ['Hot high-pressure jets', 'Steam cleaner at close distance, 80 °C and 80 to 100 bar.'],
];
export const letters: Record<string, string> = {
  A: 'The back of a hand cannot reach dangerous parts.', B: 'A finger cannot reach dangerous parts.', C: 'A tool cannot reach dangerous parts.', D: 'A wire cannot reach dangerous parts.',
  H: 'High-voltage equipment.', M: 'The water test ran with the machine moving.', S: 'The water test ran with the machine at standstill.', W: 'For stated weather conditions. Ask the maker which.',
};

export interface IpCode { solid: number | null; water: (number | null)[]; extra: string[]; text: string }

/** Reads IP66, IP 65, IP66/67, IP66/IP68, IPX7, IP2X, IP20C and IP69K. */
export function readIp(input: string): IpCode | null {
  const s = input.toUpperCase().replace(/\s+/g, '');
  const m = s.match(/^(?:IP)?([0-6X])([0-9X])(K)?([A-D])?([HMSW]*)((?:[/,&+](?:IP)?[0-6X]?[0-9]K?)*)$/);
  if (!m) return null;
  const n = (c: string) => (c === 'X' ? null : Number(c));
  const w = [n(m[2])];
  for (const part of m[6].split(/[/,&+]/).filter(Boolean)) {
    const d = part.replace('IP', '').replace('K', '');
    w.push(Number(d.at(-1)));
  }
  return { solid: n(m[1]), water: w, extra: [...(m[4] ?? ''), ...(m[5] ?? '')], text: `IP${m[1]}${m[2]}${m[3] ?? ''}${m[4] ?? ''}${m[5] ?? ''}${m[6].replace(/IP/g, '')}` };
}

/**
 * Does a water code cover what you need? Up to 6, each number includes the lower ones.
 * 7, 8 and 9 are separate tests: they do not include the jets of 5 and 6 unless the plate shows both.
 */
export function waterCovers(have: (number | null)[], need: number): boolean {
  return have.some((h) => {
    if (h === null) return need === 0;
    if (h <= 6) return need <= h;
    if (need === h) return true;
    if (h === 8 && need === 7) return true;
    return need <= 4;
  });
}
