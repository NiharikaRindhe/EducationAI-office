/** Kept apart from the catalogue so that a page with only a link does not download it. */
export const SIM_CLASS_NUMS = [5, 6, 7, 8, 9, 10] as const;

/** Simulations for a chapter in Activities. Class 5 has Mathematics only. */
export function simulationsPath(classNum: number, subject: string, chapterNum: number): string | null {
  if (subject === 'Mathematics') return `/batch2/simulations/c${classNum}-maths-${chapterNum}`;
  if (subject === 'Science' && classNum >= 6) return `/batch2/simulations/c${classNum}-science-${chapterNum}`;
  return null;
}
