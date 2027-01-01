import { CLASS_5_ACTIVITIES } from './class5';
import { CLASS_6_ACTIVITIES } from './class6';
import { CLASS_7_ACTIVITIES } from './class7';
import { CLASS_8_ACTIVITIES } from './class8';
import { CHAPTERS } from './books/chapters';
import { NEW_CLASS_5 } from './books/class5';
import { NEW_CLASS_6 } from './books/class6';
import { NEW_CLASS_7 } from './books/class7';
import { NEW_CLASS_8 } from './books/class8';
import { KEPT } from './books/kept';
import { parseQuestions } from './books/parse';
import type { ChapterActivity } from './types';

export type { ChapterActivity, PracticeQuestion } from './types';
export { Q, activity } from './types';

/**
 * Every chapter of the current NCERT books, in book order. Activities that
 * were written for the older books keep their ids and sit under the chapter
 * they teach now; the rest are in ./books.
 */
const OLDER = [...CLASS_5_ACTIVITIES, ...CLASS_6_ACTIVITIES, ...CLASS_7_ACTIVITIES, ...CLASS_8_ACTIVITIES];
const NEW = { ...NEW_CLASS_5, ...NEW_CLASS_6, ...NEW_CLASS_7, ...NEW_CLASS_8 };

export const CLASS_5_TO_8_ACTIVITIES: ChapterActivity[] = CHAPTERS.flatMap((c) => {
  const place = {
    classNum: c.classNum, subject: c.subject, chapterNum: c.num, chapterRef: c.ref,
    chapterTitle: c.title, chapterLabel: c.label, group: c.group, book: c.book,
  };
  const added = NEW[c.ref];
  return [
    ...(added ? [{ gameId: c.ref, name: added.name, icon: added.icon, description: added.description, questions: parseQuestions(added.qs), ...place }] : []),
    ...OLDER.filter((a) => KEPT[a.chapterRef] === c.ref).map((a) => ({ ...a, ...place })),
  ];
});

export function activitiesForClass(classNum: number): ChapterActivity[] {
  return CLASS_5_TO_8_ACTIVITIES.filter((a) => a.classNum === classNum);
}

export function activityByGameId(gameId: string): ChapterActivity | undefined {
  return CLASS_5_TO_8_ACTIVITIES.find((a) => a.gameId === gameId);
}

/** Subject order on the Class 5–8 practice screen. */
export const SUBJECT_ORDER = ['Mathematics', 'World Around Us', 'Science', 'Social Science', 'English'] as const;

/** Map syllabus / book labels onto the practice catalog subjects. */
export function normalizePracticeSubject(raw: string): string {
  const s = raw.trim().toLowerCase();
  if (s.includes('math')) return 'Mathematics';
  if (s.includes('english')) return 'English';
  if (s.includes('science') && !s.includes('social') && !s.includes('environ')) return 'Science';
  if (s.includes('social') || s.includes('history') || s.includes('civics') || s.includes('geography')) {
    return 'Social Science';
  }
  if (s.includes('world around') || s.includes('environ') || s === 'evs' || s.includes('looking around')) {
    return 'World Around Us';
  }
  return raw;
}

export function practicePath(baseHref: string, subject: string, chapterNum?: number): string {
  const params = new URLSearchParams({ subject: normalizePracticeSubject(subject) });
  if (chapterNum != null) params.set('chapter', String(chapterNum));
  return `${baseHref}?${params.toString()}`;
}
