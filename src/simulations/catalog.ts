import type React from 'react';
import rows from './catalog.json';

export type SimSubject = 'maths' | 'science';

export interface SimChapter {
  /** As it appears in the address, for example c7-maths-9. */
  key: string;
  classNum: number;
  subject: SimSubject;
  /** Counted through the whole book. */
  num: number;
  /** As printed in the book: Part 2 starts at 1 again. */
  label: number;
  part?: string;
  title: string;
  page: string;
  sims: { id: string; title: string }[];
}

export const CHAPTERS: SimChapter[] = (rows as unknown as (Omit<SimChapter, 'key' | 'sims'> & { sims: [string, string][] })[])
  .map((row) => ({
    ...row,
    key: `c${row.classNum}-${row.subject}-${row.num}`,
    sims: row.sims.map(([id, title]) => ({ id, title })),
  }));

export const SUBJECT_NAME: Record<SimSubject, string> = { maths: 'Mathematics', science: 'Science' };

export function chapterByKey(key: string | undefined): SimChapter | undefined {
  return CHAPTERS.find((chapter) => chapter.key === key);
}

type ChapterPage = React.ComponentType<{ simId?: string }>;

const PAGES = import.meta.glob<{ default: ChapterPage }>('./chapters/*/Chapter*/Chapter*Page.jsx');

/** Each chapter is its own download, fetched when it is opened. */
export function loadChapter(chapter: SimChapter): Promise<{ default: ChapterPage }> {
  return PAGES[`./chapters/${chapter.page}`]!();
}
