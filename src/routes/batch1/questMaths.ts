import type { LineKind, QuestParams, Round, ScenePlace, ShapeName, Visual } from './questTypes';

/**
 * Maths rounds for the current NCERT books (Joyful Mathematics 1–2, Maths
 * Mela 3–4). Every generator returns a finished round: a picture, a question,
 * choices that contain the right answer exactly once, and a `why`.
 *
 * Wrong choices are the mistakes children really make — forgetting to carry,
 * reading a digit without its place — not random numbers, because a wrong
 * choice nobody would pick makes the question a giveaway.
 */

const ri = (n: number) => Math.floor(Math.random() * n);
const between = (lo: number, hi: number) => lo + ri(hi - lo + 1);
const pick = <T,>(arr: readonly T[]): T => arr[ri(arr.length)];
export const shuffled = <T,>(arr: readonly T[]): T[] => {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = ri(i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
/** Indian grouping: 1,234 and 12,345. */
export const num = (n: number) => n.toLocaleString('en-IN');

/** Choices built from likely mistakes first, near numbers after. Never
 *  negative, never a repeat, always exactly `count`. */
export function nearMisses(correct: number, count: number, likely: number[] = [], min = 0): number[] {
  const out = new Set<number>([correct]);
  for (const n of shuffled(likely)) {
    if (out.size >= count) break;
    if (Number.isInteger(n) && n >= min) out.add(n);
  }
  for (const d of shuffled([1, -1, 2, -2, 3])) {
    if (out.size >= count) break;
    if (correct + d >= min) out.add(correct + d);
  }
  for (let d = 4; out.size < count; d++) out.add(correct + d);
  return [...out];
}

function round(visual: Visual, prompt: string, choices: (string | number)[], right: string | number, why: string, extra: Partial<Round> = {}): Round {
  const options = shuffled(choices.map(String));
  return { visual, prompt, options, answer: options.indexOf(String(right)), why, ...extra };
}

const NAMES = ['Asha', 'Ravi', 'Meena', 'Kabir', 'Zoya', 'Arjun', 'Simran', 'John', 'Fatima', 'Dev'];
const THINGS = ['mangoes', 'marbles', 'kites', 'bangles', 'laddoos', 'books', 'flowers', 'stickers'];
const TREATS = ['🍎', '🥭', '🌸', '🎈', '🐥', '🧁'];

const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
  'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
export function inWords(n: number): string {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? `-${ONES[n % 10]}` : '');
  if (n < 1000) return `${ONES[Math.floor(n / 100)]} hundred${n % 100 ? ` ${inWords(n % 100)}` : ''}`;
  return `${inWords(Math.floor(n / 1000))} thousand${n % 1000 ? ` ${inWords(n % 1000)}` : ''}`;
}

/* ── Shapes ───────────────────────────────────────────────── */

const FLAT: { s: ShapeName; sides: number; like: string }[] = [
  { s: 'circle', sides: 0, like: 'a bangle' }, { s: 'square', sides: 4, like: 'a carrom board' },
  { s: 'triangle', sides: 3, like: 'a samosa' }, { s: 'rectangle', sides: 4, like: 'a door' },
  { s: 'pentagon', sides: 5, like: 'a small house' }, { s: 'hexagon', sides: 6, like: 'a honeycomb' },
];
const SOLID: { s: ShapeName; faces: number; edges: number; corners: number; like: string; rolls: boolean }[] = [
  { s: 'cube', faces: 6, edges: 12, corners: 8, like: 'a ludo dice', rolls: false },
  { s: 'cuboid', faces: 6, edges: 12, corners: 8, like: 'a brick', rolls: false },
  { s: 'cone', faces: 2, edges: 1, corners: 1, like: 'an ice-cream cone', rolls: true },
  { s: 'cylinder', faces: 3, edges: 2, corners: 0, like: 'a tin can', rolls: true },
  { s: 'sphere', faces: 1, edges: 0, corners: 0, like: 'a ball', rolls: true },
];

/* ── Mirror lines. Letters only: every one is unambiguous. ── */
const MIRROR = ['A', 'H', 'I', 'M', 'O', 'T', 'U', 'V', 'W', 'X', 'Y'];
const NO_MIRROR = ['F', 'G', 'J', 'L', 'P', 'Q', 'R', 'N', 'S', 'Z'];

/* ── Charts ───────────────────────────────────────────────── */
const CHARTS = [
  { title: 'Our favourite fruit', labels: ['mango', 'apple', 'banana', 'grapes'], unit: 'children' },
  { title: 'How we come to school', labels: ['bus', 'cycle', 'walk', 'auto'], unit: 'children' },
  { title: 'Our favourite game', labels: ['cricket', 'kabaddi', 'football', 'kho-kho'], unit: 'children' },
  { title: 'Trees in our village', labels: ['neem', 'peepal', 'mango', 'coconut'], unit: 'trees' },
  { title: 'Books we read', labels: ['stories', 'poems', 'comics', 'science'], unit: 'books' },
];

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

const time = (mins: number) => {
  const t = ((mins % 720) + 720) % 720;
  const h = Math.floor(t / 60) || 12;
  return `${h}:${String(t % 60).padStart(2, '0')}`;
};

/** Word sums. One entry per kind of story, so the operation is never the
 *  same as the previous sentence shape. */
function wordProblem(params: QuestParams, n: number): Round {
  const max = params.max ?? 20;
  const op = pick(params.ops ?? ['+', '-']);
  const who = pick(NAMES);
  const other = pick(NAMES.filter((x) => x !== who));
  const thing = pick(THINGS);
  if (op === '+') {
    const total = between(Math.max(4, Math.ceil(max / 3)), max);
    const a = between(2, total - 2);
    const b = total - a;
    const q = pick([
      `${who} has ${num(a)} ${thing}. ${other} gives ${num(b)} more. How many now?`,
      `${num(a)} ${thing} are in one box and ${num(b)} in another. How many in all?`,
    ]);
    return round({ kind: 'none' }, q, nearMisses(total, n, [Math.abs(a - b), total + 10, total - 10]), total, `Put together: ${num(a)} + ${num(b)} = ${num(total)}.`);
  }
  if (op === '-') {
    const a = between(Math.max(4, Math.ceil(max / 3)), max);
    const b = between(2, a - 2);
    const q = pick([
      `${who} had ${num(a)} ${thing} and gave away ${num(b)}. How many are left?`,
      `${who} has ${num(a)} ${thing}. ${other} has ${num(b)}. How many more does ${who} have?`,
    ]);
    return round({ kind: 'none' }, q, nearMisses(a - b, n, [a + b, a - b + 10, a - b - 10]), a - b, `Take away: ${num(a)} − ${num(b)} = ${num(a - b)}.`);
  }
  if (op === '×') {
    const a = between(2, Math.min(9, params.divisorMax ?? 9));
    const b = between(2, Math.max(2, Math.min(params.maxItems ?? 10, Math.floor(max / a))));
    return round({ kind: 'none' }, `${a} bags have ${b} ${thing} each. How many in all?`, nearMisses(a * b, n, [a + b, a * b + a, a * b - b]), a * b, `${a} groups of ${b}: ${a} × ${b} = ${a * b}.`);
  }
  const d = between(2, Math.min(9, params.divisorMax ?? 9));
  const each = between(2, Math.max(2, Math.min(10, Math.floor(max / d))));
  return round({ kind: 'none' }, `${d * each} ${thing} are shared equally by ${d} children. How many does each child get?`, nearMisses(each, n, [each + d, d, d * each - d], 1), each, `${d * each} ÷ ${d} = ${each}, because ${d} × ${each} = ${d * each}.`);
}

/** Returns null for a generator this file does not know. */
export function makeMathsRound(gen: string, params: QuestParams, n: number): Round | null {
  switch (gen) {
    /* ── Numbers ── */
    case 'neighbours': {
      const lo = params.min ?? 1;
      const hi = params.max ?? 99;
      const v = between(lo + 1, hi - 1);
      const mode = pick(['after', 'before', 'between'] as const);
      const right = mode === 'after' ? v + 1 : mode === 'before' ? v - 1 : v;
      // Wide gaps, not commas: 6,464 already has one.
      const gap = '\u2003';
      const text = mode === 'after' ? `${num(v)}${gap}?` : mode === 'before' ? `?${gap}${num(v)}` : `${num(v - 1)}${gap}?${gap}${num(v + 1)}`;
      const prompt = mode === 'after' ? `What comes just after ${num(v)}?` : mode === 'before' ? `What comes just before ${num(v)}?` : 'Which number is missing?';
      const wrong = [mode === 'after' ? v - 1 : v + 2, right + 10, right - 10];
      return round({ kind: 'text', text }, prompt, nearMisses(right, n, wrong).map(num), num(right), `Count on: ${num(right - 1)}, ${num(right)}, ${num(right + 1)}.`);
    }
    case 'compare': {
      const hi = params.max ?? 99;
      const lo = params.min ?? Math.max(1, Math.ceil((hi + 1) / 10));
      const base = between(lo, hi);
      const set = new Set<number>([base]);
      // Digits swapped around, or close by: numbers worth looking at twice.
      const swap = Number(String(base).split('').reverse().join(''));
      if (swap >= lo && swap <= hi) set.add(swap);
      const step = 10 ** Math.max(0, String(hi).length - 2);
      for (let i = 0; set.size < n && i < 80; i++) {
        const c = base + pick([1, -1]) * (step * ri(4) + ri(10));
        if (c >= lo && c <= hi) set.add(c);
      }
      const nums = [...set].slice(0, n);
      const big = Math.random() < 0.5;
      const right = big ? Math.max(...nums) : Math.min(...nums);
      const order = [...nums].sort((a, b) => a - b).map(num).join(' < ');
      return round({ kind: 'none' }, big ? 'Which number is the BIGGEST?' : 'Which number is the SMALLEST?', nums.map(num), num(right), `In order: ${order}.`);
    }
    case 'digit-value': {
      const hi = params.max ?? 999;
      const len = String(hi).length;
      // Every digit different and none of them zero, so one digit has one value.
      let v = between(10 ** (len - 1), hi);
      while (new Set(String(v)).size < len || String(v).includes('0')) v = between(10 ** (len - 1), hi);
      const at = ri(len);
      const d = Number(String(v)[at]);
      const value = d * 10 ** (len - 1 - at);
      const place = ['ones', 'tens', 'hundreds', 'thousands'][len - 1 - at];
      return round({ kind: 'text', text: num(v) }, `What is the value of ${d} in ${num(v)}?`,
        nearMisses(value, n, [d, d * 10, d * 100, d * 1000].filter((x) => x !== value && x < 10 ** len), 1).map(num), num(value), `${d} is in the ${place} place, so it is worth ${num(value)}.`);
    }
    case 'expanded': {
      const hi = params.max ?? 999;
      const len = String(hi).length;
      const v = between(10 ** (len - 1), hi);
      const parts = String(v).split('').map((c, i) => Number(c) * 10 ** (len - 1 - i)).filter((x) => x > 0);
      const digits = String(v).split('');
      const swap = (i: number, j: number) => { const c = [...digits]; [c[i], c[j]] = [c[j], c[i]]; return Number(c.join('')); };
      const wrong = [swap(len - 1, len - 2), swap(0, 1), v + 10, v - 10].filter((x) => x !== v && x >= 10 ** (len - 1));
      return round({ kind: 'text', text: parts.map(num).join(' + ') }, 'Which number is this?', nearMisses(v, n, wrong).map(num), num(v), `${parts.map(num).join(' + ')} = ${num(v)}.`);
    }
    case 'number-names': {
      const hi = params.max ?? 99;
      const lo = params.min ?? 11;
      const v = between(lo, hi);
      const swap = v >= 10 ? Number(String(v).split('').reverse().join('')) : v + 1;
      const wrong = [swap, v + 10, v - 10, v % 10 ? v - (v % 10) : v + 5].filter((x) => x >= lo && x <= hi && x !== v);
      const asWord = Math.random() < 0.5;
      const opts = nearMisses(v, n, wrong, 1);
      return asWord
        ? round({ kind: 'text', text: num(v) }, 'Which is the number name?', opts.map(inWords), inWords(v), `${num(v)} is read as ${inWords(v)}.`)
        : round({ kind: 'text', text: inWords(v) }, 'Which number is this?', opts.map(num), num(v), `${inWords(v)} is written ${num(v)}.`);
    }
    case 'odd-even': {
      const hi = params.max ?? 50;
      const even = Math.random() < 0.5;
      const right = even ? 2 * between(1, Math.floor(hi / 2)) : 2 * between(1, Math.floor((hi - 1) / 2)) + 1;
      const set = new Set<number>();
      while (set.size < n - 1) set.add(even ? 2 * between(0, Math.floor((hi - 1) / 2)) + 1 : 2 * between(1, Math.floor(hi / 2)));
      return round({ kind: 'none' }, `Which number is ${even ? 'EVEN' : 'ODD'}?`, [right, ...set], right,
        even ? `${right} makes pairs with none left over.` : `${right} makes pairs with one left over.`);
    }
    case 'make-ten': {
      const v = between(1, 9);
      return round({ kind: 'ten-frame', filled: v }, `${v} and how many more make 10?`, nearMisses(10 - v, n, [v, 10], 1), 10 - v, `${v} + ${10 - v} = 10.`);
    }

    case 'rounding': {
      const to = pick((params.max ?? 99) > 99 ? [10, 100] : [10]);
      const lo = to === 100 ? 101 : 11;
      // Numbers exactly half-way (45, 350) are left out: books disagree on them.
      let v = between(lo, params.max ?? 99);
      while (v % to === 0 || v % to === to / 2) v = between(lo, params.max ?? 99);
      const down = Math.floor(v / to) * to;
      const right = v - down < to / 2 ? down : down + to;
      const other = right === down ? down + to : down;
      return round({ kind: 'text', text: num(v) }, `Round ${num(v)} to the nearest ${to === 10 ? 'ten' : 'hundred'}.`, [right, other, right + 2 * to, ...(right >= 3 * to ? [right - 2 * to] : [right + 3 * to])].slice(0, n).map(num), num(right), `${num(v)} is between ${num(down)} and ${num(down + to)}. It is closer to ${num(right)}.`);
    }

    /* ── Adding and taking away ── */
    case 'add-sub': {
      const hi = params.max ?? 20;
      const lo = params.min ?? 2;
      const op = pick(params.ops ?? ['+', '-']);
      const pictures = params.mode === 'pictures';
      if (params.mode === 'missing') {
        const total = between(Math.max(lo, 3), hi);
        const a = between(1, total - 1);
        return op === '+'
          ? round({ kind: 'text', text: `${num(a)} + ? = ${num(total)}` }, 'Which number is missing?', nearMisses(total - a, n, [total + a, total - a + 10, total - a - 10], 0).map(num), num(total - a), `${num(total)} − ${num(a)} = ${num(total - a)}.`)
          : round({ kind: 'text', text: `${num(total)} − ? = ${num(a)}` }, 'Which number is missing?', nearMisses(total - a, n, [total + a, total - a + 10, total - a - 10], 0).map(num), num(total - a), `${num(total)} − ${num(total - a)} = ${num(a)}.`);
      }
      if (op === '+') {
        const total = between(Math.max(lo, 2), hi);
        const a = between(Math.max(1, Math.floor(total / 4)), total - 1);
        const b = total - a;
        const e = pick(TREATS);
        const visual: Visual = pictures && total <= 20
          ? { kind: 'emojis', text: `${e.repeat(a)}\n${e.repeat(b)}` }
          : hi > 20 ? { kind: 'column', a, b, op: '+' } : { kind: 'text', text: `${a} + ${b} = ?` };
        const carried = (a % 10) + (b % 10) >= 10;
        const wrong = hi > 200 ? [carried ? total - 10 : total + 10, total + 1, total - 100, total + 100] : hi > 20 ? [carried ? total - 10 : total + 10, total + 1, total - 1] : [Math.abs(a - b), total + 1, total - 1];
        return round(visual, `${num(a)} + ${num(b)} = ?`, nearMisses(total, n, wrong, 1).map(num), num(total),
          hi > 20 && carried ? `Ones: ${a % 10} + ${b % 10} = ${(a % 10) + (b % 10)}. Carry 1 ten. The total is ${num(total)}.` : `${num(a)} and ${num(b)} more make ${num(total)}.`);
      }
      const a = between(Math.max(lo, 2), hi);
      const b = between(1, Math.max(1, a - 1));
      const visual: Visual = pictures && a <= 20
        ? { kind: 'take-away', total: a, gone: b, emoji: pick(TREATS) }
        : hi > 20 ? { kind: 'column', a, b, op: '−' } : { kind: 'text', text: `${a} − ${b} = ?` };
      const borrow = a % 10 < b % 10;
      const wrong = hi > 20 ? [borrow ? a - b + 10 : a - b - 10, a - b + 1, hi > 200 ? a - b + 100 : a - b - 1, a + b] : [a - b + 1, a - b - 1, a];
      return round(visual, `${num(a)} − ${num(b)} = ?`, nearMisses(a - b, n, wrong, 0).map(num), num(a - b), `Check by adding: ${num(a - b)} + ${num(b)} = ${num(a)}.`);
    }
    case 'word-problem':
      return wordProblem(params, n);

    /* ── Groups ── */
    case 'groups': {
      const g = between(2, params.level === 2 ? 6 : 4);
      const s = between(2, params.max ?? 5);
      return round({ kind: 'groups', groups: g, size: s, emoji: pick(TREATS) }, `${g} groups of ${s}. How many in all?`, nearMisses(g * s, n, [g + s, g * s + s, g * s - s], 1), g * s, `${Array(g).fill(s).join(' + ')} = ${g * s}.`);
    }
    case 'double-half': {
      const v = between(1, params.max ?? 10);
      return Math.random() < 0.5
        ? round({ kind: 'text', text: `${v} and ${v}` }, `What is double of ${v}?`, nearMisses(2 * v, n, [v, v + 2], 1), 2 * v, `${v} + ${v} = ${2 * v}.`)
        : round({ kind: 'text', text: String(2 * v) }, `What is half of ${2 * v}?`, nearMisses(v, n, [2 * v, v + 2], 1), v, `${v} + ${v} = ${2 * v}, so half is ${v}.`);
    }
    case 'big-multiply': {
      const a = params.mode === 'tens' ? between(2, 9) * 10 : between(11, params.max ?? 49);
      const b = between(2, 9);
      const t = Math.floor(a / 10) * 10;
      const o = a % 10;
      return round({ kind: 'text', text: `${a} × ${b}` }, `${a} × ${b} = ?`, nearMisses(a * b, n, [a * b + 10, a * b - 10, a + b, t * b + o], 1).map(num), num(a * b),
        o ? `${t} × ${b} = ${t * b} and ${o} × ${b} = ${o * b}. Together ${num(a * b)}.` : `${a / 10} × ${b} = ${(a / 10) * b}, so ${a} × ${b} = ${num(a * b)}.`);
    }

    /* ── Shapes and space ── */
    case 'shape-name': {
      const solid = params.mode === 'solid';
      const list: { s: ShapeName; like: string }[] = solid ? SOLID : params.level === 1 ? FLAT.slice(0, 4) : FLAT;
      const s = pick(list);
      const wrong = shuffled(list.filter((x) => x.s !== s.s)).slice(0, n - 1).map((x) => x.s);
      return Math.random() < 0.6
        ? round({ kind: 'shape', shape: s.s }, 'What is this shape called?', [s.s, ...wrong], s.s, `This is a ${s.s}, like ${s.like}.`, { readOptions: true })
        : round({ kind: 'none' }, `Which shape is ${s.like} like?`, [s.s, ...wrong], s.s, `${s.like[0].toUpperCase()}${s.like.slice(1)} has the shape of a ${s.s}.`, { readOptions: true });
    }
    case 'shape-parts': {
      if (params.mode === 'solid') {
        const flat = SOLID.filter((x) => !x.rolls);
        const s = pick(flat);
        const what = pick(['faces', 'edges', 'corners'] as const);
        return round({ kind: 'shape', shape: s.s }, `How many ${what} does a ${s.s} have?`, nearMisses(s[what], n, [6, 8, 12, 4].filter((x) => x !== s[what]), 1), s[what], `A ${s.s} has ${s.faces} faces, ${s.edges} edges and ${s.corners} corners.`);
      }
      const s = pick(FLAT.filter((x) => x.sides > 0));
      const what = pick(['sides', 'corners']);
      return round({ kind: 'shape', shape: s.s }, `How many ${what} does a ${s.s} have?`, nearMisses(s.sides, n, [3, 4, 5, 6].filter((x) => x !== s.sides), 1), s.sides, `A ${s.s} has ${s.sides} sides and ${s.sides} corners.`);
    }
    case 'position': {
      const place = pick<ScenePlace>(['inside', 'on', 'under', 'near', 'far']);
      const label: Record<ScenePlace, string> = { inside: 'inside the box', on: 'on the box', under: 'under the table', near: 'near the box', far: 'far from the box' };
      // "Near" and "far" only ever compete with places that are clearly
      // different, so two choices can never both look right.
      const rivals: Record<ScenePlace, ScenePlace[]> = { inside: ['on', 'far', 'under'], on: ['inside', 'far', 'under'], under: ['on', 'inside', 'far'], near: ['far', 'inside', 'on'], far: ['near', 'inside', 'on'] };
      return round({ kind: 'scene', place }, 'Where is the cat?', [label[place], ...rivals[place].slice(0, n - 1).map((p) => label[p])], label[place], `The cat is ${label[place]}.`, { readOptions: true });
    }
    case 'shadow': {
      const all = [['🐘', 'elephant'], ['🦒', 'giraffe'], ['🐇', 'rabbit'], ['🐟', 'fish'], ['🚲', 'cycle'], ['☂️', 'umbrella'], ['✂️', 'scissors'], ['🔑', 'key'], ['🌴', 'palm tree'], ['🦋', 'butterfly'], ['🐓', 'rooster'], ['🪑', 'chair']];
      const [e, w] = pick(all);
      const wrong = shuffled(all.filter((x) => x[1] !== w)).slice(0, n - 1).map((x) => x.join(' '));
      return round({ kind: 'shadow', emoji: e }, 'Whose shadow is this?', [`${e} ${w}`, ...wrong], `${e} ${w}`, `Look at the outline. It is the ${w}.`, { readOptions: true });
    }
    case 'lines': {
      const line = pick<LineKind>(['standing', 'sleeping', 'slanting', 'curved']);
      const wrong = shuffled((['standing', 'sleeping', 'slanting', 'curved'] as const).filter((l) => l !== line)).slice(0, n - 1);
      const why = { standing: 'It goes straight up and down.', sleeping: 'It lies flat from side to side.', slanting: 'It leans to one side.', curved: 'It bends. It is not straight.' }[line];
      return round({ kind: 'line', line }, 'What kind of line is this?', [`${line} line`, ...wrong.map((l) => `${l} line`)], `${line} line`, why, { readOptions: true });
    }
    case 'symmetry': {
      const yes = Math.random() < 0.5;
      const right = pick(yes ? MIRROR : NO_MIRROR);
      const wrong = shuffled(yes ? NO_MIRROR : MIRROR).slice(0, n - 1);
      return round({ kind: 'none' }, yes ? 'Fold it down the middle. Which letter has two matching halves?' : 'Fold it down the middle. Which letter does NOT match?', [right, ...wrong], right,
        yes ? `The left and right sides of ${right} match.` : `The left and right sides of ${right} are different.`);
    }

    /* ── Measuring ── */
    case 'convert': {
      const [big, small, k] = pick([['m', 'cm', 100], ['kg', 'g', 1000], ['L', 'mL', 1000], ['km', 'm', 1000]].slice(params.mode === 'weight' ? 1 : 0, params.mode === 'weight' ? 3 : params.level === 2 ? 4 : 1) as [string, string, number][]);
      const v = between(2, params.max ?? 9);
      const extra = Math.random() < 0.5 ? k / 2 : 0;
      const total = v * k + extra;
      const q = extra ? `${v} ${big} ${extra} ${small} = ? ${small}` : `${v} ${big} = ? ${small}`;
      return round({ kind: 'text', text: q }, `How many ${small}?`, nearMisses(total, n, [v * 10 + extra, (v * k) / 10 + extra, v * k * 10 + extra, v + extra]).map(num), num(total), `1 ${big} = ${num(k)} ${small}, so ${v} ${big} = ${num(v * k)} ${small}${extra ? `, and ${extra} more` : ''}.`);
    }
    case 'perimeter': {
      const w = between(3, params.max ?? 12);
      const h = between(2, w);
      const p = 2 * (w + h);
      return round({ kind: 'field', w, h, unit: 'm' }, 'How long is the fence all the way around?', nearMisses(p, n, [w + h, w * h, p - w].filter((x) => x !== p)).map((x) => `${x} m`), `${p} m`, `Add all four sides: ${w} + ${h} + ${w} + ${h} = ${p} m.`);
    }

    /* ── Time ── */
    case 'duration': {
      const start = between(1, 11) * 60 + pick(params.level === 2 ? [0, 15, 30, 45] : [0]);
      const long = params.level === 2 ? pick([15, 30, 45, 60, 90]) : 60 * between(1, 4);
      const say = long % 60 === 0 ? plural(long / 60, 'hour') : long > 60 ? '1 hour 30 minutes' : `${long} minutes`;
      const what = pick(['A match', 'The bus ride', 'A puppet show', 'The class']);
      const end = time(start + long);
      const wrong = [time(start + long + 60), time(start + long - 60), time(start + long + 30), time(start)].filter((t) => t !== end);
      return round({ kind: 'clock', h: Math.floor(start / 60), m: start % 60 }, `${what} starts at ${time(start)} and takes ${say}. When does it end?`, [end, ...new Set(shuffled(wrong))].slice(0, n), end, `${say} after ${time(start)} is ${end}.`);
    }
    case 'day-clock': {
      const h = between(1, 11);
      const clock = `${h + 12}:00`;
      return Math.random() < 0.5
        ? round({ kind: 'text', text: `${h}:00 p.m.` }, 'What is this on a 24-hour clock?', [clock, `${h}:00`, `${h + 10}:00`, `${h + 2}:00`].slice(0, n), clock, `After noon, add 12: ${h} + 12 = ${h + 12}.`)
        : round({ kind: 'text', text: clock }, 'What time is this?', [`${h}:00 p.m.`, `${h}:00 a.m.`, `${h + 1}:00 p.m.`, `${h === 1 ? 5 : h - 1}:00 p.m.`].slice(0, n), `${h}:00 p.m.`, `Take away 12: ${h + 12} − 12 = ${h}. It is after noon, so p.m.`);
    }
    case 'months': {
      const i = ri(12);
      const kind = pick(params.level === 2 ? ['after', 'before', 'days'] : ['after', 'before']);
      if (kind === 'days') {
        // February changes in leap years, so it is never asked this way.
        const m = pick([0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
        return round({ kind: 'none' }, `How many days are in ${MONTHS[m]}?`, [28, 29, 30, 31].slice(4 - Math.max(n, 2)), MONTH_DAYS[m], `${MONTHS[m]} has ${MONTH_DAYS[m]} days.`);
      }
      const right = MONTHS[(i + (kind === 'after' ? 1 : 11)) % 12];
      const wrong = shuffled(MONTHS.filter((m) => m !== right && m !== MONTHS[i])).slice(0, n - 1);
      return round({ kind: 'text', text: MONTHS[i] }, `Which month comes just ${kind} ${MONTHS[i]}?`, [right, ...wrong], right, kind === 'after' ? `${MONTHS[i]}, then ${right}.` : `${right}, then ${MONTHS[i]}.`, { readOptions: true });
    }

    /* ── Data ── */
    case 'bar-chart': {
      const c = pick(CHARTS);
      const count = params.level === 2 ? 4 : 3;
      const labels = shuffled(c.labels).slice(0, count);
      const step = params.level === 2 ? pick([2, 5, 10]) : 1;
      // Different heights, so "most" and "fewest" have exactly one answer.
      const values = shuffled([1, 2, 3, 4, 5, 6, 7, 8]).slice(0, count).map((v) => v * step);
      const visual: Visual = { kind: 'bars', title: c.title, labels, values, step };
      const kind = pick(['read', 'most', 'least', 'more', 'total']);
      if (kind === 'most' || kind === 'least') {
        const v = kind === 'most' ? Math.max(...values) : Math.min(...values);
        const right = labels[values.indexOf(v)];
        const rest = c.labels.filter((l) => l !== right);
        return round(visual, `Which one has the ${kind === 'most' ? 'MOST' : 'FEWEST'}?`, [right, ...[...labels.filter((l) => l !== right), ...rest.filter((l) => !labels.includes(l))].slice(0, n - 1)], right, `The ${kind === 'most' ? 'tallest' : 'shortest'} bar is ${right}, with ${v}.`);
      }
      if (kind === 'more') {
        const [i, j] = shuffled(labels.map((_, k) => k)).slice(0, 2).sort((x, y) => values[y] - values[x]);
        const d = values[i] - values[j];
        return round(visual, `How many more for ${labels[i]} than ${labels[j]}?`, nearMisses(d, n, [d + step, d - step, values[i]], 1), d, `${values[i]} − ${values[j]} = ${d}.`);
      }
      if (kind === 'total') {
        const t = values.reduce((x, y) => x + y, 0);
        return round(visual, `How many ${c.unit} in all?`, nearMisses(t, n, [t + step, t - step, Math.max(...values)], 1), t, `${values.join(' + ')} = ${t}.`);
      }
      const i = ri(labels.length);
      return round(visual, `How many ${c.unit} for ${labels[i]}?`, nearMisses(values[i], n, [values[i] + step, values[i] - step, ...values.filter((v) => v !== values[i])], 1), values[i], `The top of the ${labels[i]} bar is at ${values[i]}.`);
    }

    /* ── Letters ── */
    case 'letter-case': {
      const c = String.fromCharCode(65 + ri(26));
      const looks: Record<string, string[]> = { B: ['d', 'p'], D: ['b', 'q'], P: ['q', 'b'], Q: ['p', 'g'], M: ['n', 'w'], N: ['m', 'h'], U: ['n', 'v'], I: ['j', 't'], E: ['c', 'a'], G: ['q', 'j'] };
      const small = c.toLowerCase();
      const out = new Set<string>([small, ...(looks[c] ?? [])].slice(0, n));
      while (out.size < n) out.add(String.fromCharCode(97 + ri(26)));
      return round({ kind: 'text', text: c }, `Find the small letter for ${c}`, [...out], small, `Big ${c}, small ${small}.`);
    }
    default:
      return null;
  }
}
