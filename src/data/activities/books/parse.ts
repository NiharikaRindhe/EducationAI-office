import type { PracticeQuestion } from '../types';

/**
 * Chapter questions, one per line:
 *
 *   question | right | wrong | wrong | wrong // why
 *   ? question => answer ; another accepted answer // why
 *
 * The right choice is written first. The screen mixes the order every time.
 * api/tests/practice.test.ts checks every line.
 */
export interface NewActivity {
  name: string;
  icon: string;
  description: string;
  qs: string;
}

export function parseQuestions(text: string): PracticeQuestion[] {
  return text.trim().split('\n').map((line) => {
    const [body, why] = line.trim().split(' // ');
    if (body.startsWith('? ')) {
      const [prompt, answers] = body.slice(2).split(' => ');
      const [answer, ...accepted] = answers.split(' ; ').map((a) => a.trim());
      return { type: 'short_answer', prompt: prompt.trim(), answer, accepted, rubric: why };
    }
    const [prompt, ...options] = body.split(' | ').map((s) => s.trim());
    return { type: 'mcq', prompt, options, correctIdx: 0, explanation: why };
  });
}
