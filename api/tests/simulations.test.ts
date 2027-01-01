import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { CHAPTERS as BOOK_CHAPTERS } from '../../src/data/activities/books/chapters.js';

/** The list the Simulations page is built from must match what is on disk. */
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../../src/simulations');
interface Row { classNum: number; subject: 'maths' | 'science'; num: number; title: string; page: string; sims: [string, string][] }
const rows = JSON.parse(readFileSync(join(ROOT, 'catalog.json'), 'utf8')) as Row[];
const plain = (s: string) => s.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g, '');

describe('chapter simulations', () => {
  it('has a page on disk for every chapter, and no chapter twice', () => {
    for (const row of rows) expect(existsSync(join(ROOT, 'chapters', row.page)), row.page).toBe(true);
    const keys = rows.map((r) => `c${r.classNum}-${r.subject}-${r.num}`);
    expect(new Set(keys).size).toBe(rows.length);
  });

  it('names exactly the simulations each chapter has', async () => {
    for (const row of rows) {
      const dir = join(ROOT, 'chapters', dirname(row.page));
      const known = new Set<string>();
      for (const file of readdirSync(dir).filter((f) => /onfigs?\.js$/.test(f))) {
        const config = (await import(join(dir, file))) as Record<string, unknown>;
        for (const list of Object.values(config)) if (Array.isArray(list)) for (const item of list) if (item?.id) known.add(item.id);
      }
      expect(row.sims.filter(([id]) => !known.has(id)), row.page).toEqual([]);
    }
  });

  it('numbers chapters as Activities does, so the link on a chapter opens that chapter', () => {
    const book = BOOK_CHAPTERS.filter((c) => c.subject === 'Mathematics' || c.subject === 'Science');
    expect(book.length).toBeGreaterThan(70);
    for (const c of book) {
      const subject = c.subject === 'Mathematics' ? 'maths' : 'science';
      const row = rows.find((r) => r.classNum === c.classNum && r.subject === subject && r.num === c.num);
      expect(plain(row?.title ?? ''), `Class ${c.classNum} ${subject} ${c.num}`).toBe(plain(c.title));
    }
  });

  it('keeps each account’s notes apart: no chapter uses browser storage directly', () => {
    const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(join(d, e.name)) : /\.jsx?$/.test(e.name) ? [join(d, e.name)] : []);
    const direct = walk(join(ROOT, 'chapters')).filter((f) => /localStorage|from ['"]react-router-dom/.test(readFileSync(f, 'utf8')));
    expect(direct).toEqual([]);
  });
});
