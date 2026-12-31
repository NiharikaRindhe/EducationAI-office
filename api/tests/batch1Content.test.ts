import { describe, expect, it } from 'vitest';
import { admin } from './fixtures.js';
import { buildDeck } from '../../src/routes/batch1/questRounds';
import type { QuestParams, QuizQuestion } from '../../src/routes/batch1/questTypes';

/**
 * Checks what is really in the database for Classes 1–4, not the content files:
 * a chapter with nothing to play, or a question with no right answer, is what a
 * child would meet.
 */
const CHAPTERS: Record<string, number> = {
  '1 English': 9, '1 Mathematics': 13, '2 English': 13, '2 Mathematics': 11,
  '3 English': 12, '3 Mathematics': 14, '3 World Around Us': 12,
  '4 English': 12, '4 Mathematics': 14, '4 World Around Us': 10,
};

async function load() {
  const sb = admin();
  const { data: chapters } = await sb.from('curriculum_chapters').select('class_num, subject, chapter_num, chapter_ref, title, book').lte('class_num', 4);
  const { data: games } = await sb.from('games_catalog').select('game_id, engine, class_num, chapter_ref, params').lte('class_num', 4).eq('is_active', true);
  return { chapters: chapters!, games: games! };
}

describe('Classes 1–4 content', () => {
  it('has every chapter of the current NCERT books, numbered with no gaps', async () => {
    const { chapters } = await load();
    for (const [key, count] of Object.entries(CHAPTERS)) {
      const nums = chapters.filter((c) => `${c.class_num} ${c.subject}` === key && c.chapter_num > 0).map((c) => c.chapter_num).sort((a, b) => a - b);
      expect(nums, key).toEqual(Array.from({ length: count }, (_, i) => i + 1));
    }
    expect(chapters.filter((c) => !c.book)).toEqual([]);
  });

  it('has something to play in every chapter, and no game without a chapter', async () => {
    const { chapters, games } = await load();
    const played = new Set(games.map((g) => g.chapter_ref));
    expect(chapters.filter((c) => !played.has(c.chapter_ref)).map((c) => c.title)).toEqual([]);
    expect(games.filter((g) => g.engine !== 'story' && !g.chapter_ref).map((g) => g.game_id)).toEqual([]);
  });

  it('every written question has one right answer, different choices and enough of them', async () => {
    const { games } = await load();
    let count = 0;
    for (const g of games) {
      if (g.engine !== 'quest' && g.engine !== 'story') continue;
      const p = g.params as QuestParams;
      const all: QuizQuestion[] = [...(p.questions ?? []), ...(p.of ?? []).flatMap((o) => o.questions ?? [])];
      for (const q of all) {
        const say = `${g.game_id}: ${q.q}`;
        expect(q.o[q.a], say).toBeTruthy();
        expect(new Set(q.o).size, say).toBe(q.o.length);
        expect(q.o.length, say).toBeGreaterThanOrEqual(3);
        count++;
      }
    }
    expect(count).toBeGreaterThan(800);
  });

  it('every quiz game deals a full game without repeating a question', async () => {
    const { games } = await load();
    for (const g of games.filter((x) => x.engine === 'quest')) {
      const p = g.params as QuestParams;
      const wanted = p.rounds ?? 5;
      for (let i = 0; i < 5; i++) {
        const deck = buildDeck(p.generator ?? 'counting', p, g.class_num <= 2 ? 3 : 4, wanted);
        expect(deck.length, g.game_id).toBe(wanted);
        const keys = deck.map((r) => `${r.prompt}|${r.options[r.answer]}|${JSON.stringify(r.visual)}`);
        expect(new Set(keys).size, `${g.game_id} repeats a question`).toBe(wanted);
      }
    }
  });

  it('has six stories for each class', async () => {
    const { games } = await load();
    for (const cls of [1, 2, 3, 4]) expect(games.filter((g) => g.engine === 'story' && g.class_num === cls)).toHaveLength(6);
  });
});
