import { describe, expect, it } from 'vitest';
import { inWords, makeMathsRound } from '../../src/routes/batch1/questMaths';
import { buildDeck, makeRound } from '../../src/routes/batch1/questRounds';
import type { QuestParams, Round } from '../../src/routes/batch1/questTypes';
import { toSpeech } from '../../src/routes/batch1/voice';

/** Every way the catalog may ask for a round. A new generator belongs here. */
const KNOBS: [string, QuestParams][] = [
  ['counting', { max: 9 }], ['counting', { max: 20 }], ['place-value', { max: 99 }], ['place-value', { max: 999 }], ['place-value', { max: 9999 }],
  ['skip-count', { steps: [2, 5, 10] }], ['times-table', { tables: [2, 3, 4, 5] }], ['equal-share', { maxItems: 45, divisorMax: 9 }],
  ['patterns', { level: 1 }], ['patterns', { level: 4 }], ['measure', { mode: 'length' }], ['measure', { mode: 'capacity' }], ['measure', { mode: 'metric' }], ['measure', { mode: 'metric-big' }],
  ['clock', { level: 'hours' }], ['clock', { level: 'minutes' }], ['calendar', {}], ['daytime', {}], ['money', { maxAmount: 10 }], ['money', { maxAmount: 100 }], ['money', { maxAmount: 500 }],
  ['fractions', { parts: [2, 4] }], ['fractions', { parts: [2, 3, 4] }], ['tally', { max: 8 }],
  ['neighbours', { min: 21, max: 99 }], ['neighbours', { min: 1, max: 10 }], ['neighbours', { min: 1000, max: 9999 }],
  ['compare', { max: 9 }], ['compare', { max: 99 }], ['compare', { min: 101, max: 999 }], ['compare', { min: 1000, max: 9999 }],
  ['digit-value', { max: 200 }], ['digit-value', { max: 999 }], ['digit-value', { max: 9999 }], ['expanded', { max: 999 }], ['expanded', { max: 9999 }],
  ['number-names', { min: 11, max: 99 }], ['number-names', { min: 101, max: 999 }], ['odd-even', { max: 50 }], ['make-ten', {}],
  ['add-sub', { max: 9, ops: ['+', '-'], mode: 'pictures' }], ['add-sub', { max: 20, ops: ['+', '-'] }], ['add-sub', { min: 21, max: 99, ops: ['+', '-'] }],
  ['add-sub', { min: 200, max: 999, ops: ['+', '-'] }], ['add-sub', { min: 2000, max: 9999, ops: ['+', '-'] }], ['add-sub', { max: 99, ops: ['+', '-'], mode: 'missing' }],
  ['word-problem', { max: 20, ops: ['+', '-'] }], ['word-problem', { max: 999, ops: ['+', '-'] }], ['word-problem', { max: 90, ops: ['×', '÷'] }],
  ['groups', { max: 5 }], ['double-half', { max: 10 }], ['big-multiply', { max: 49 }], ['big-multiply', { mode: 'tens' }],
  ['shape-name', { level: 1 }], ['shape-name', {}], ['shape-name', { mode: 'solid' }], ['shape-parts', {}], ['shape-parts', { mode: 'solid' }],
  ['position', {}], ['shadow', {}], ['lines', {}], ['symmetry', {}], ['convert', {}], ['convert', { level: 2 }], ['perimeter', {}],
  ['duration', {}], ['duration', { level: 2 }], ['months', {}], ['months', { level: 2 }], ['bar-chart', {}], ['bar-chart', { level: 2 }], ['letter-case', {}],
  ['rounding', { max: 99 }], ['rounding', { max: 999 }], ['day-clock', {}], ['convert', { mode: 'weight' }], ['expanded', { max: 99 }], ['number-names', { min: 1001, max: 9999 }],
];

const n = (s: string) => Number(s.replace(/[^\d]/g, ''));
const right = (r: Round) => r.options[r.answer];

/** Works the sum out again from what the child is shown. */
function solve(r: Round): number | null {
  const plain = r.prompt.replace(/,(?=\d{3})/g, '');
  const sum = plain.match(/^(\d+) ([+−×]) (\d+) = \?$/);
  if (sum) return sum[2] === '+' ? +sum[1] + +sum[3] : sum[2] === '−' ? +sum[1] - +sum[3] : +sum[1] * +sum[3];
  if (r.prompt === 'Which number is missing?' && r.visual.kind === 'text') {
    const t = r.visual.text.replace(/,(?=\d{3})/g, '');
    const add = t.match(/^(\d+) \+ \? = (\d+)$/);
    if (add) return +add[2] - +add[1];
    const take = t.match(/^(\d+) − \? = (\d+)$/);
    if (take) return +take[1] - +take[2];
  }
  const nums = (plain.match(/\d+/g) ?? []).map(Number);
  if (/gives|in all\?$/.test(plain) && /box|more/.test(plain)) return nums[0] + nums[1];
  if (/gave away|How many more does/.test(plain)) return nums[0] - nums[1];
  if (/bags have|groups of/.test(plain)) return nums[0] * nums[1];
  if (/shared equally/.test(plain)) return nums[0] / nums[1];
  return null;
}

describe('every kind of question, a few hundred times each', () => {
  it.each(KNOBS.flatMap(([g, p]) => [3, 4].map((c) => [g, JSON.stringify(p), c, p] as const)))('%s %s with %i choices', (gen, _label, choices, params) => {
    for (let i = 0; i < 300; i++) {
      const r = makeRound(gen, params, choices);
      const say = `${gen}: ${r.prompt} [${r.options.join(' | ')}]`;
      expect(r.answer, say).toBeGreaterThanOrEqual(0);
      expect(new Set(r.options).size, `repeated choice — ${say}`).toBe(r.options.length);
      expect(r.options.length, say).toBeGreaterThanOrEqual(2);
      expect(r.options.length, say).toBeLessThanOrEqual(choices + 1);
      expect(r.options.join(), say).not.toMatch(/NaN|undefined|-\d|−\d/);
      expect(r.why, `no reason given — ${say}`).toBeTruthy();
      expect(r.why, say).not.toMatch(/NaN|undefined/);
      const answer = solve(r);
      if (answer !== null) expect(n(right(r)), say).toBe(answer);
    }
  });
});

describe('a game', () => {
  it('never asks the same question twice, and has as many as it promises', () => {
    for (let i = 0; i < 40; i++) {
      const deck = buildDeck('add-sub', { max: 99, ops: ['+', '-'] }, 4, 8);
      expect(deck).toHaveLength(8);
      expect(new Set(deck.map((r) => r.prompt)).size).toBe(8);
    }
  });

  it('a mix asks about every skill in it', () => {
    const deck = buildDeck('mix', { of: [{ generator: 'symmetry' }, { generator: 'months' }, { generator: 'make-ten' }] }, 4, 6);
    expect(deck.filter((r) => /Fold/.test(r.prompt))).toHaveLength(2);
    expect(deck.filter((r) => /month/.test(r.prompt))).toHaveLength(2);
    expect(deck.filter((r) => /make 10/.test(r.prompt))).toHaveLength(2);
  });
});

describe('the reading voice', () => {
  it.each([
    ['Which is LONGER? 📏', 'Which is longer?'],
    ['7 × 6 = ?', '7 times 6 equals what?'],
    ['₹1,250 for a school bag', '1250 rupees for a school bag'],
    ['The hen laid ______ eggs.', 'The hen laid blank eggs.'],
    ['It starts at 4:00', "It starts at 4 o'clock"],
    ['456 − 123 = 333.', '456 minus 123 equals 333.'],
  ])('%s', (shown, said) => { expect(toSpeech(shown)).toBe(said); });
});

it('number names', () => {
  expect([15, 40, 99, 215, 700, 4306].map(inWords)).toEqual(['fifteen', 'forty', 'ninety-nine', 'two hundred fifteen', 'seven hundred', 'four thousand three hundred six']);
  expect(makeMathsRound('no-such-generator', {}, 3)).toBeNull();
});
