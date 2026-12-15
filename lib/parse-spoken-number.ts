const SMALL: Record<string, number> = {
  zero: 0, oh: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8,
  nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
  sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40,
  fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
};

// Words speech engines commonly return when someone says a single digit.
const HOMOPHONES: Record<string, number> = { to: 2, too: 2, for: 4, fore: 4, won: 1, ate: 8 };

const NEGATIVE = new Set(['minus', 'negative']);

/**
 * Turns a speech transcript into a number. Handles digits ("42", "-7", "1,200"),
 * number words ("forty two", "minus seven", "three hundred and five") and a few
 * single-word homophones ("to" → 2). Returns null when no number is found.
 */
export function parseSpokenNumber(input: string): number | null {
  const text = input.toLowerCase().replace(/(\d),(?=\d{3}\b)/g, '$1').trim();
  if (!text) return null;

  const digits = text.match(/(minus\s+|negative\s+|-)?\d+/);
  if (digits) {
    const value = parseInt(digits[0].replace(/minus\s+|negative\s+/, '-').replace(/\s+/g, ''), 10);
    return Number.isFinite(value) ? value : null;
  }

  const words = text.replace(/-/g, ' ').split(/[^a-z]+/).filter(Boolean);
  if (words.length === 1 && words[0] in HOMOPHONES) return HOMOPHONES[words[0]];

  let total = 0;
  let current = 0;
  let found = false;
  let negative = false;

  for (const word of words) {
    if (!found && NEGATIVE.has(word)) {
      negative = true;
      continue;
    }
    if (word in SMALL) {
      current += SMALL[word];
      found = true;
    } else if (word === 'hundred' && found) {
      current = (current || 1) * 100;
    } else if (word === 'thousand' && found) {
      total += (current || 1) * 1000;
      current = 0;
    } else if (word === 'and' && found) {
      continue;
    } else if (found) {
      break; // stop at the first non-number word after a number
    }
  }

  if (!found) return null;
  const value = total + current;
  return negative ? -value : value;
}

/** Returns the first alternative that contains a number. */
export function parseFirstNumber(alternatives: string[]): number | null {
  for (const alt of alternatives) {
    const value = parseSpokenNumber(alt);
    if (value !== null) return value;
  }
  return null;
}
