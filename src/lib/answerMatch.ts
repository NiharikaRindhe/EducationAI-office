/** Marking for typed practice answers (Classes 5–8). */

function norm(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[−–]/g, '-')
    .replace(/(\d)[,\s](?=\d{2,3}(?!\d)|\d{2},)/g, '$1') // 4,57,000 and 77 887
    .replace(/[.!?]+$/, '')
    .replace(/\s+/g, ' ');
}

/** `phrase` appears in `text` as whole words. A hyphen joins words, so
 *  "renewable" is not found in "non-renewable". */
function hasPhrase(text: string, phrase: string): boolean {
  const i = text.indexOf(phrase);
  if (i < 0) return false;
  const edge = (c: string | undefined) => c === undefined || !/[\p{L}\p{N}_-]/u.test(c);
  return edge(text[i - 1]) && edge(text[i + phrase.length]);
}

const NEGATION = /\b(?:not|no|non|never|cannot)\b|n't\b/;

function matches(given: string, expected: string): boolean {
  if (given === expected) return true;

  // Numbers, fractions and expressions: the value must be right. Only words
  // around it ("10 jugs", "x = 4") are forgiven, never other digits.
  if (/\d/.test(expected)) {
    const compact = (s: string) => s.replace(/\s+/g, '');
    if (compact(given) === compact(expected)) return true;
    if (!hasPhrase(given, expected)) return false;
    const around = given.replace(expected, ' ');
    return !/[\d+*/^=-]/.test(around.replace(/^\s*[a-z]\s*=/, '')) && !NEGATION.test(around);
  }

  if (expected.length < 3) return false;
  // "the small intestine" for "small intestine" — but not "not acidic".
  if (hasPhrase(given, expected)) return NEGATION.test(given) === NEGATION.test(expected);
  // A shorter form of the same word: "conductor" for "conductors". It has to be
  // most of the answer; a first letter used to be enough.
  return given.length >= 4 && expected.startsWith(given) && given.length >= expected.length * 0.7;
}

export function acceptedMatch(given: string, answer: string, extra: string[] = []): boolean {
  const g = norm(given);
  return g !== '' && [answer, ...extra].some((e) => matches(g, norm(e)));
}
