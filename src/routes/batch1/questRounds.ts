import type { QuestParams, QuizQuestion, Round, Visual } from './questTypes';
import { makeMathsRound, shuffled } from './questMaths';

/** Questions in one game unless its catalog row says otherwise. */
export const DEFAULT_ROUNDS = 5;
const ri = (n: number) => Math.floor(Math.random() * n);
const pick = <T,>(arr: T[]): T => arr[ri(arr.length)];
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

function shuffleWithAnswer(options: (string | number)[], answerValue: string | number): { options: string[]; answer: number } {
  const strs = options.map(String);
  const mixed = shuffled(strs);
  return { options: mixed, answer: mixed.indexOf(String(answerValue)) };
}

function numberDistractors(correct: number, count: number, min = 0): number[] {
  const set = new Set<number>([correct]);
  let guard = 0;
  while (set.size < count && guard++ < 60) {
    const offset = ri(7) - 3 || 1;
    const cand = correct + offset;
    if (cand >= min) set.add(cand);
  }
  let extra = 1;
  while (set.size < count) set.add(correct + count + extra++);
  return Array.from(set);
}

/* ── Round generators ─────────────────────────────────────── */

const FRUIT = ['🍎', '🍌', '⭐', '🐟', '🐥', '🌸', '🧁', '⚽'];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const METRIC_QS = [
  { q: '1 metre = ? centimetres', o: ['100', '10', '1000'], a: 0 },
  { q: '1 kilogram = ? grams', o: ['1000', '100', '10'], a: 0 },
  { q: 'Which is used to measure milk?', o: ['\u{1F95B} litres', '\u{1F4CF} metres', '\u{2696}\u{FE0F} kilograms'], a: 0 },
  { q: 'Which is heavier?', o: ['\u{1F418} elephant', '\u{1F431} cat', '\u{1F41C} ant'], a: 0 },
  { q: 'Which unit measures your height?', o: ['\u{1F4CF} cm', '\u{1F95B} litres', '\u{1F550} hours'], a: 0 },
  { q: 'Which is used to measure rice?', o: ['\u{2696}\u{FE0F} kilograms', '\u{1F4CF} metres', '\u{1F550} hours'], a: 0 },
  { q: '100 centimetres = ? metre', o: ['1', '10', '100'], a: 0 },
  { q: 'Which is lighter?', o: ['\u{1FAB6} feather', '\u{1F9F1} brick', '\u{1FAB5} log'], a: 0 },
  { q: 'Half a kilogram = ? grams', o: ['500', '50', '5'], a: 0 },
  { q: 'We weigh vegetables using a\u2026', o: ['\u{2696}\u{FE0F} balance', '\u{1F4CF} ruler', '\u{1F550} clock'], a: 0 },
];
const METRIC_BIG_QS = [
  { q: '1 kilometre = ? metres', o: ['1000', '100', '10'], a: 0 },
  { q: '1 litre = ? millilitres', o: ['1000', '100', '10'], a: 0 },
  { q: 'The distance between cities is measured in\u2026', o: ['\u{1F6E3}\u{FE0F} kilometres', '\u{1F4CF} centimetres', '\u{1F944} millilitres'], a: 0 },
  { q: 'A fence around a field measures its\u2026', o: ['\u{1F532} perimeter', '\u{1F3A8} colour', '\u{2696}\u{FE0F} weight'], a: 0 },
  { q: 'Half of 1 litre is ? mL', o: ['500', '50', '5'], a: 0 },
  { q: '2 kilometres = ? metres', o: ['2000', '200', '20'], a: 0 },
  { q: 'A medicine spoon holds about\u2026', o: ['\u{1F944} 5 mL', '\u{1F95B} 5 litres', '\u{1FAA3} 5 buckets'], a: 0 },
  { q: 'Which would you measure in kilometres?', o: ['\u{1F68C} a bus journey', '\u{270F}\u{FE0F} a pencil', '\u{1F4D6} a book'], a: 0 },
  { q: 'The space inside a shape is its\u2026', o: ['\u{25FC}\u{FE0F} area', '\u{1F4CF} perimeter', '\u{2696}\u{FE0F} weight'], a: 0 },
  { q: '1500 metres is the same as\u2026', o: ['1 km 500 m', '15 km 0 m', '150 km 0 m'], a: 0 },
];
/** Class 1 "Time: Before & After". The right answer is written first. */
const DAYTIME_QS = [
  { e: '\u{1F31E}', q: 'When do we see the sun?', o: ['\u{1F31E} day', '\u{1F319} night'], why: 'The sun is up in the day.' },
  { e: '\u{1F319}', q: 'When do we see the moon and stars?', o: ['\u{1F319} night', '\u{1F31E} day'], why: 'The moon and stars shine at night.' },
  { e: '\u{1F634}', q: 'When do we go to sleep?', o: ['\u{1F319} night', '\u{1F31E} day'], why: 'We sleep at night.' },
  { e: '\u{1F3EB}', q: 'When do we go to school?', o: ['\u{1F31E} day', '\u{1F319} night'], why: 'School is in the day.' },
  { e: '\u{1FAA5}', q: 'What do we do BEFORE school?', o: ['\u{1FAA5} brush teeth', '\u{1F634} sleep at night'], why: 'First we brush, then we go to school.' },
  { e: '\u{1F331}', q: 'What comes AFTER the little plant?', o: ['\u{1F333} tree', '\u{1FAA8} stone'], why: 'A little plant grows into a tree.' },
  { e: '\u{1F95A}', q: 'What comes AFTER the egg?', o: ['\u{1F425} chick', '\u{1F41F} fish'], why: 'A chick comes out of the egg.' },
  { e: '\u{1F9FC}', q: 'What do we do BEFORE eating?', o: ['\u{1F9FC} wash hands', '\u{1F634} sleep'], why: 'First wash hands, then eat.' },
];
const LENGTH_PAIRS = [
  { long: '\u{1F68C} bus', short: '\u{270F}\u{FE0F} pencil' }, { long: '\u{1F682} train', short: '\u{1F6B2} cycle' },
  { long: '\u{1F40D} snake', short: '\u{1F41B} caterpillar' }, { long: '\u{1F309} bridge', short: '\u{1FA9C} ladder' },
  { long: '\u{1F992} giraffe', short: '\u{1F430} rabbit' }, { long: '\u{1F334} palm tree', short: '\u{1F33F} small plant' },
  { long: '\u{1F6E3}\u{FE0F} road', short: '\u{1F9F5} thread' }, { long: '\u{1F3E2} tall building', short: '\u{1F3E0} hut' },
  { long: '\u{1F40B} whale', short: '\u{1F41F} fish' },
];
const CAPACITY_SETS = [
  { most: '\u{1FAA3} bucket', rest: ['\u{1F95B} glass', '\u{1F944} spoon'] },
  { most: '\u{1F6C1} bathtub', rest: ['\u{1FAA3} bucket', '\u{1F95B} glass'] },
  { most: '\u{1FAD9} jug', rest: ['\u{1F964} cup', '\u{1F944} spoon'] },
  { most: '\u{1F6A2} water tanker', rest: ['\u{1FAD9} jug', '\u{1F37C} bottle'] },
  { most: '\u{1F37C} bottle', rest: ['\u{1F944} spoon', '\u{1F48A} cap'] },
  { most: '\u{1F958} big pot', rest: ['\u{1F963} bowl', '\u{1F944} spoon'] },
  { most: '\u{1F30A} lake', rest: ['\u{1FAA3} bucket', '\u{1F95B} glass'] },
];

export function makeRound(gen: string, params: QuestParams, numChoices: number): Round {
  switch (gen) {
    case 'counting': {
      const max = Math.min(params.max ?? 10, 20);
      const n = 1 + ri(max);
      const emoji = pick(FRUIT);
      const nums = numberDistractors(n, numChoices, 1);
      const { options, answer } = shuffleWithAnswer(nums, n);
      return { visual: { kind: 'grid', rows: Math.ceil(n / 5), cols: Math.min(n, 5), emoji, count: n }, prompt: `How many ${emoji}?`, options, answer, why: `Count one by one. There are ${n}.` };
    }
    case 'place-value': {
      const max = params.max ?? 99;
      if (max <= 99) {
        const v = 10 + ri(max - 9);
        const tens = Math.floor(v / 10);
        const ones = v % 10;
        const nums = numberDistractors(v, numChoices, 1);
        const { options, answer } = shuffleWithAnswer(nums, v);
        return {
          visual: { kind: 'emojis', text: '🔟'.repeat(tens) + (ones ? ' ' + '🔵'.repeat(ones) : '') },
          prompt: `${tens} tens and ${ones} ones make…`,
          options, answer,
          why: `${tens} tens is ${tens * 10}, and ${ones} more is ${v}.`,
        };
      }
      // Two numbers to choose from was a coin toss. Now the full set of
      // choices, and the digits' values as well as their size.
      return makeMathsRound(pick(['compare', 'digit-value', 'expanded']), { max, min: 101 }, numChoices)!;
    }
    case 'skip-count': {
      const step = pick<number>(params.steps ?? [2, 5, 10]);
      const start = step * (1 + ri(3));
      const seq = [start, start + step, start + step * 2];
      const next = start + step * 3;
      const nums = numberDistractors(next, numChoices, 1);
      const { options, answer } = shuffleWithAnswer(nums, next);
      return { visual: { kind: 'text', text: [...seq, '?'].join('\u2003') }, prompt: 'What comes next?', options, answer, why: `Add ${step} each time: ${seq[2]} + ${step} = ${next}.` };
    }
    case 'times-table': {
      const a = pick<number>(params.tables ?? [2, 3, 4, 5]);
      const b = 2 + ri(8);
      const prod = a * b;
      const nums = numberDistractors(prod, numChoices, 1);
      const { options, answer } = shuffleWithAnswer(nums, prod);
      const visual: Visual = a <= 5 && b <= 6 ? { kind: 'grid', rows: a, cols: b, emoji: '⭐' } : { kind: 'text', text: `${a} × ${b} = ?` };
      return { visual, prompt: `${a} × ${b} = ?`, options, answer, why: `${a} × ${b - 1} = ${a * (b - 1)}, and ${a} more makes ${prod}.` };
    }
    case 'equal-share': {
      const d = 2 + ri((params.divisorMax ?? 5) - 1);
      const each = 1 + ri(Math.max(1, Math.min(Math.floor((params.maxItems ?? 20) / d), 9)));
      const total = d * each;
      const nums = numberDistractors(each, numChoices, 1);
      const { options, answer } = shuffleWithAnswer(nums, each);
      const visual: Visual = total <= 15 ? { kind: 'emojis', text: '🍪'.repeat(total) } : { kind: 'text', text: `${total} ÷ ${d} = ?` };
      return { visual, prompt: `${total} 🍪 shared by ${d} 🧒 — each gets?`, options, answer, why: `${d} × ${each} = ${total}, so each child gets ${each}.` };
    }
    case 'patterns': {
      const pools = [['🔴', '🔵'], ['🔺', '🟨'], ['🌸', '🍀'], ['⭐', '🌙'], ['🟦', '🟧', '🟩']];
      const pool = pick(pools);
      // `level` is shared with the clock generator, which stores a string —
      // guard rather than trusting the JSONB column to hold a number here.
      const level: number = typeof params.level === 'number' ? params.level : 1;
      const unit = level >= 3 && pool.length > 2 ? pool : pool.slice(0, 2);
      const patternTypes = level === 1 ? ['AB'] : level === 2 ? ['AB', 'AAB'] : ['AB', 'AAB', 'ABB', 'ABC'];
      const type = pick(patternTypes);
      const seqUnit = type === 'AB' ? [unit[0], unit[1]]
        : type === 'AAB' ? [unit[0], unit[0], unit[1]]
        : type === 'ABB' ? [unit[0], unit[1], unit[1]]
        : [unit[0], unit[1], unit[2] ?? unit[0]];
      const seq: string[] = [];
      while (seq.length < 6) seq.push(seqUnit[seq.length % seqUnit.length]);
      const next = seqUnit[seq.length % seqUnit.length];
      const distinct = Array.from(new Set([...unit, ...pick(pools)])).slice(0, Math.max(numChoices, 2));
      if (!distinct.includes(next)) distinct[0] = next;
      const { options, answer } = shuffleWithAnswer(distinct, next);
      return { visual: { kind: 'text', text: seq.join(' ') + '  ?' }, prompt: 'What comes next?', options, answer, why: 'Say the pattern aloud. The same part repeats.' };
    }
    case 'measure': {
      const mode = params.mode ?? 'length';
      if (mode === 'metric') { const q = pick(METRIC_QS); return { visual: { kind: 'none' }, prompt: q.q, ...shuffleWithAnswer(q.o, q.o[q.a]), why: `The answer is ${q.o[q.a]}.` }; }
      if (mode === 'metric-big') { const q = pick(METRIC_BIG_QS); return { visual: { kind: 'none' }, prompt: q.q, ...shuffleWithAnswer(q.o, q.o[q.a]), why: `The answer is ${q.o[q.a]}.` }; }
      if (mode === 'capacity') {
        const s = pick(CAPACITY_SETS);
        const { options, answer } = shuffleWithAnswer([s.most, ...s.rest], s.most);
        return { visual: { kind: 'none' }, prompt: 'Which holds the MOST water? 💧', options, answer, readOptions: true, why: 'The biggest container holds the most.' };
      }
      const p = pick(LENGTH_PAIRS);
      const askLong = Math.random() < 0.5;
      const { options, answer } = shuffleWithAnswer([p.long, p.short], askLong ? p.long : p.short);
      return { visual: { kind: 'none' }, prompt: askLong ? 'Which is LONGER? 📏' : 'Which is SHORTER? 📏', options, answer, readOptions: true, why: 'Think of them side by side.' };
    }
    case 'clock': {
      const h = 1 + ri(12);
      const m = params.level === 'minutes' ? pick([0, 15, 30, 45]) : 0;
      const label = `${h}:${m.toString().padStart(2, '0')}`;
      const wrongs = new Set<string>([label]);
      let guard = 0;
      while (wrongs.size < numChoices && guard++ < 40) {
        const wh = 1 + ri(12);
        const wm = params.level === 'minutes' ? pick([0, 15, 30, 45]) : 0;
        wrongs.add(`${wh}:${wm.toString().padStart(2, '0')}`);
      }
      const { options, answer } = shuffleWithAnswer(Array.from(wrongs), label);
      return { visual: { kind: 'clock', h, m }, prompt: 'What time is it? 🕐', options, answer, why: m === 0 ? `The short hand is at ${h} and the long hand is at 12.` : `The short hand is past ${h}, and the long hand shows ${m} minutes.` };
    }
    case 'calendar': {
      const i = ri(7);
      const next = DAYS[(i + 1) % 7];
      const wrongSet = new Set<string>([next]);
      while (wrongSet.size < Math.min(numChoices, 4)) wrongSet.add(DAYS[ri(7)]);
      const { options, answer } = shuffleWithAnswer(Array.from(wrongSet), next);
      return { visual: { kind: 'big', e: '📅' }, prompt: `Which day comes after ${DAYS[i]}?`, options, answer, readOptions: true, why: `${DAYS[i]}, then ${next}.` };
    }
    case 'daytime': {
      const q = pick(DAYTIME_QS);
      return { visual: { kind: 'big', e: q.e }, prompt: q.q, ...shuffleWithAnswer(q.o, q.o[0]), readOptions: true, why: q.why };
    }
    case 'money': {
      const maxAmount = params.maxAmount ?? 10;
      const coinSet = maxAmount <= 10 ? [1, 2, 5] : maxAmount <= 100 ? [2, 5, 10, 20] : [10, 20, 50, 100];
      const count = 2 + ri(2);
      const values: number[] = [];
      for (let i = 0; i < count; i++) values.push(pick(coinSet));
      const total = values.reduce((a, b) => a + b, 0);
      const nums = numberDistractors(total, numChoices, 1);
      const { options, answer } = shuffleWithAnswer(nums.map((n) => `₹${n}`), `₹${total}`);
      return { visual: { kind: 'coins', values }, prompt: 'How many rupees in all? 💰', options, answer, why: `${values.map((v) => `₹${v}`).join(' + ')} = ₹${total}.` };
    }
    case 'fractions': {
      const den = pick<number>(params.parts ?? [2, 4]);
      const num = 1 + ri(den - 1);
      const value = num / den;
      // The pie still shows the slices it was built from (2 of 4 quarters), but
      // the answer is always in lowest terms. Accepting "2/4" as the answer for
      // a half-shaded pie is unteachable when "1/2" is sitting in the options.
      const g = gcd(num, den);
      const label = `${num / g}/${den / g}`;
      // Options are chosen by VALUE, not by label. Half a pie shaded is exactly
      // what 2/4 looks like, so 1/2 and 2/4 must never appear together: as
      // answer + distractor that asks a child to choose between two correct
      // answers, and as two distractors it shows the same amount twice.
      const taken = new Set<number>([value]);
      const all = ['1/2', '1/4', '3/4', '1/3', '2/3', '2/4', '1/6', '5/6', '2/6', '3/6', '3/8', '5/8']
        .sort(() => Math.random() - 0.5)
        .filter((f) => {
          const [n, d] = f.split('/').map(Number);
          if (taken.has(n / d)) return false;
          taken.add(n / d);
          return true;
        });
      const opts = [label, ...all.slice(0, numChoices - 1)];
      const { options, answer } = shuffleWithAnswer(opts, label);
      return { visual: { kind: 'fraction', num, den }, prompt: 'How much is coloured? 🎨', options, answer, why: g > 1 ? `${num} of ${den} equal parts is the same as ${label}.` : `${num} of ${den} equal parts ${num === 1 ? 'is' : 'are'} coloured: ${label}.` };
    }
    case 'tally': {
      const max = params.max ?? 6;
      const first = pick(FRUIT);
      // Never the same picture twice, or "How many 🐟?" has two rows to count.
      const kinds = [first, pick(['🐟', '🐦', '🐰'].filter((k) => k !== first))];
      const counts = kinds.map(() => 1 + ri(max));
      const askIdx = ri(kinds.length);
      const rows = kinds.map((k, i) => k.repeat(counts[i])).join('\n');
      const nums = numberDistractors(counts[askIdx], numChoices, 0);
      const { options, answer } = shuffleWithAnswer(nums, counts[askIdx]);
      return { visual: { kind: 'emojis', text: rows }, prompt: `How many ${kinds[askIdx]}?`, options, answer, why: `Count only the ${kinds[askIdx]}. There are ${counts[askIdx]}.` };
    }
    case 'word-match': {
      const words: { w: string; e: string }[] = params.words ?? [{ w: 'sun', e: '☀️' }];
      const target = pick(words);
      // By word, because a chapter's list may name the same word twice.
      const others = Array.from(new Map(words.map((x) => [x.w, x])).values()).filter((x) => x.w !== target.w);
      const wrongs = others.sort(() => Math.random() - 0.5).slice(0, numChoices - 1);
      const { options, answer } = shuffleWithAnswer([target.w, ...wrongs.map((x) => x.w)], target.w);
      return { visual: { kind: 'big', e: target.e }, prompt: 'Which word is this?', options, answer, why: `This is ${target.w}.` };
    }
    /* A chapter's own questions, and its own words, mixed. Four fifths of the
       game are questions when there are any. */
    case 'chapter-quiz': {
      const hasWords = (params.words?.length ?? 0) >= numChoices;
      if (hasWords && (!params.questions?.length || Math.random() < 0.3)) return makeRound('word-match', params, numChoices);
      return makeRound('picture-quiz', params, numChoices);
    }
    case 'picture-quiz': {
      const qs: QuizQuestion[] = params.questions ?? [];
      const q = qs.length > 0 ? pick(qs) : { q: 'Which one is a star?', o: ['⭐', '🐟', '🍎'], a: 0 };
      const right = q.o[q.a];
      const wrong = shuffled(q.o.filter((_, i) => i !== q.a)).slice(0, numChoices - 1);
      return {
        visual: q.e ? { kind: 'big', e: q.e } : { kind: 'none' },
        prompt: q.q, ...shuffleWithAnswer([right, ...wrong], right), why: q.why, readOptions: true,
      };
    }
    default: {
      const maths = makeMathsRound(gen, params, numChoices);
      if (maths) return maths;
      const n = 1 + ri(9);
      const { options, answer } = shuffleWithAnswer(numberDistractors(n, numChoices, 1), n);
      return { visual: { kind: 'emojis', text: '⭐'.repeat(n) }, prompt: 'How many ⭐?', options, answer };
    }
  }
}

/* -- Session deck: five DIFFERENT questions ---------------------------- */

/* Every generator used to be called fresh each round with no memory of what
   it had already asked, and `pick()` samples with replacement — so a game
   drawing 5 rounds from a 4-question pool repeated itself every single time,
   and even the 5-question pools repeated in 96% of sessions.

   A round is "the same question" when the child sees the same picture, is
   asked the same thing, and the same option is correct. buildDeck generates
   with rejection on that signature, so a session never asks twice. */

function visualKey(v: Visual): string {
  switch (v.kind) {
    case 'emojis': return 'e:' + v.text;
    case 'grid': return `g:${v.rows}x${v.cols}:${v.count ?? ''}:${v.emoji}`;
    case 'clock': return `c:${v.h}:${v.m}`;
    case 'coins': return 'o:' + v.values.join(',');
    // By value, not by label: 1/2 and 2/4 draw the same pie, so a deck that
    // told them apart would show a child the same picture twice.
    case 'fraction': return `f:${v.num / v.den}`;
    case 'big': return 'b:' + v.e;
    case 'text': return 't:' + v.text;
    default: return JSON.stringify(v);
  }
}

const roundKey = (r: Round) => `${r.prompt}|${r.options[r.answer]}|${visualKey(r.visual)}`;

/** Never fewer than this many rounds — a one-question game reads as broken
 *  even when the pool honestly holds only one question. */
const MIN_ROUNDS = 3;

export function buildDeck(gen: string, params: QuestParams, numChoices: number, wanted: number): Round[] {
  const deck: Round[] = [];
  const seen = new Set<string>();

  // Rejection sampling. The budget is generous because a rejected round costs
  // only a few object allocations, and small pools need many tries to finish.
  for (let attempt = 0; deck.length < wanted && attempt < wanted * 60; attempt++) {
    // A mix takes turns, so every skill in the chapter is asked about.
    const turn = gen === 'mix' ? (params.of ?? [])[(deck.length + Math.floor(attempt / (wanted * 6))) % Math.max(1, params.of?.length ?? 0)] : undefined;
    const r = turn ? makeRound(turn.generator ?? 'counting', turn, numChoices) : makeRound(gen, params, numChoices);
    const key = roundKey(r);
    if (seen.has(key)) continue;
    seen.add(key);
    deck.push(r);
  }

  // The pool is genuinely smaller than a full game. Play a SHORTER game rather
  // than asking the same question twice — stars scale to the deck, so a
  // 4-round game is still winnable at 3 stars.
  if (deck.length >= MIN_ROUNDS || deck.length === 0) return deck;
  while (deck.length < MIN_ROUNDS) deck.push(deck[deck.length % seen.size]);
  return deck;
}
