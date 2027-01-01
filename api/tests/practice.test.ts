import { describe, it, expect } from 'vitest';
import { CLASS_5_TO_8_ACTIVITIES, type PracticeQuestion } from '../../src/data/activities/index';
import { acceptedMatch } from '../../src/lib/answerMatch';
import { mixOptions, varyRound } from '../../src/lib/practiceRound';
import { CHAPTERS } from '../../src/data/activities/books/chapters';

/** Class 5–8 practice: marking, and the "play again" round. No database. */

const all = CLASS_5_TO_8_ACTIVITIES.flatMap((a) => a.questions);
const typed = all.filter((q): q is Extract<PracticeQuestion, { type: 'short_answer' }> => q.type === 'short_answer');

describe('marking typed answers', () => {
  it('accepts every answer the questions list as correct', () => {
    const refused = typed.flatMap((q) => [q.answer, ...(q.accepted ?? [])].filter((a) => !acceptedMatch(a, q.answer, q.accepted)));
    expect(refused).toEqual([]);
  });

  it('does not accept just the first letter or digit', () => {
    const passed = typed.filter(
      (q) => q.answer.length > 1 && acceptedMatch(q.answer[0]!, q.answer, q.accepted)
        && !(q.accepted ?? []).some((a) => a.toLowerCase() === q.answer[0]!.toLowerCase()),
    );
    expect(passed.map((q) => q.answer)).toEqual([]);
  });

  it.each([
    ['4,57,000', '457000', true], ['10 jugs', '10', true], ['x = 4', '4', true], ['3 / 4', '3/4', true],
    ['the small intestine', 'small intestine', true], ['conductor', 'conductors', true], ['Photosynthesis.', 'photosynthesis', true],
    ['4', '457000', false], ['110', '10', false], ['-4', '4', false], ['13/4', '3/4', false], ['4x+70', '4x+7', false],
    ['non-renewable', 'renewable', false], ['not acidic', 'acidic', false], ['in', 'insulator', false], ['', 'water', false],
  ])('%s for %s → %s', (given, answer, ok) => expect(acceptedMatch(given, answer)).toBe(ok));
});

describe('the "play again" round', () => {
  const value = (s: string) => {
    const t = s.replace(/−/g, '-').replace(/\s/g, '');
    const f = t.match(/^([+-]?\d+)\/(\d+)$/);
    return f ? Number(f[1]) / Number(f[2]) : Number(t);
  };
  const rounds = Array.from({ length: 25 }, () => CLASS_5_TO_8_ACTIVITIES.flatMap((a) => varyRound(a.questions))).flat();

  it('always has one right option among different options', () => {
    for (const q of rounds) {
      if (q.type !== 'mcq') continue;
      expect(q.options[q.correctIdx], q.prompt).toBeTruthy();
      expect(new Set(q.options).size, q.prompt).toBe(q.options.length);
    }
  });

  it('gives sums their real answer', () => {
    let checked = 0;
    for (const q of rounds) {
      const m = q.prompt.match(/^(?:Compute|Add|Subtract|What is)?:?\s*([−-]?[\d./]+)\s*([+−×÷-]|of)\s*([−-]?[\d./]+?)\s*(?:=|equals|\.|\?)?\s*$/i);
      if (!m) continue;
      const [a, b] = [value(m[1]!), value(m[3]!)];
      const want = m[2] === '+' ? a + b : m[2] === '÷' ? a / b : /[−-]/.test(m[2]!) ? a - b : a * b;
      const got = value((q.type === 'mcq' ? q.options[q.correctIdx]! : q.answer).replace(/,/g, ''));
      expect(got, q.prompt).toBeCloseTo(want, 5);
      checked += 1;
    }
    expect(checked).toBeGreaterThan(100);
  });

  it('"multiply by a, add b" puzzles come out right', () => {
    let checked = 0;
    for (const q of Array.from({ length: 200 }, () => CLASS_5_TO_8_ACTIVITIES.filter((a) => a.classNum === 7 && a.subject === 'Mathematics').flatMap((a) => varyRound(a.questions))).flat()) {
      const m = q.prompt.match(/multiply it by (\d+) and add (\d+)\. The result is (\d+)/);
      if (!m || q.type !== 'short_answer') continue;
      expect(Number(q.answer) * +m[1]! + +m[2]!, q.prompt).toBe(+m[3]!);
      checked += 1;
    }
    expect(checked).toBeGreaterThan(100);
  });

  it('never explains new numbers with the old sum', () => {
    const reasons = new Map<string, Set<string>>();
    for (const q of all) {
      const why = q.type === 'mcq' ? q.explanation : q.rubric;
      if (why) reasons.set(why, (reasons.get(why) ?? new Set()).add(q.prompt));
    }
    for (const q of rounds) {
      const why = q.type === 'mcq' ? q.explanation : q.rubric;
      if (why && /\d/.test(why) && reasons.has(why)) expect(reasons.get(why)!.has(q.prompt), `${q.prompt} // ${why}`).toBe(true);
    }
  });

  it('never puts new numbers in a question while its story keeps the old ones', () => {
    const scenes = new Map(all.filter((q) => /\d/.test(q.scene ?? '')).map((q) => [q.scene, q.prompt]));
    const originals = new Set(all.map((q) => q.prompt));
    for (const q of rounds) if (q.scene && scenes.has(q.scene)) expect(originals.has(q.prompt), q.prompt).toBe(true);
  });
});

describe('the chapters', () => {
  it('follow the current NCERT books, each with something to practise', () => {
    expect(CHAPTERS).toHaveLength(205);
    for (const c of CHAPTERS) expect(CLASS_5_TO_8_ACTIVITIES.some((a) => a.chapterRef === c.ref), `${c.ref} ${c.title}`).toBe(true);
    expect(new Set(CLASS_5_TO_8_ACTIVITIES.map((a) => a.gameId)).size).toBe(CLASS_5_TO_8_ACTIVITIES.length);
  });

  it('every question has four different choices, or an answer that is accepted', () => {
    for (const a of CLASS_5_TO_8_ACTIVITIES) {
      expect(a.questions.length, a.gameId).toBeGreaterThanOrEqual(8);
      for (const q of a.questions) {
        const say = `${a.gameId}: ${q.prompt}`;
        expect(q.prompt, say).not.toMatch(/=>| \| /);
        if (q.type !== 'mcq') { expect(q.answer, say).toBeTruthy(); continue; }
        expect(q.options, say).toHaveLength(4);
        expect(new Set(q.options.map((o) => o.toLowerCase())).size, say).toBe(4);
        expect(q.options[q.correctIdx], say).toBeTruthy();
      }
    }
  });

  it('the first round mixes the choices, so no letter wins', () => {
    const counts = [0, 0, 0, 0];
    for (let i = 0; i < 10; i++) for (const a of CLASS_5_TO_8_ACTIVITIES) for (const q of mixOptions(a.questions)) if (q.type === 'mcq') counts[q.correctIdx]! += 1;
    const total = counts.reduce((x, y) => x + y, 0);
    for (const n of counts) expect(n / total).toBeGreaterThan(0.2);
  });
});
