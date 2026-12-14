import { createContext, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TABS as PHYSICS_TABS } from '../routes/batch3/labs/Physics/PhysicsHub/constants/hubConstants';

/*
 * Which science labs each class gets. Taken from the lab drop
 * (Virtual-LAB-master) itself, not decided here:
 *   - README: the labs cover Grades 6-10, so Class 5 has none.
 *   - ScienceHub.jsx subject cards: Chemistry "CLASS 9-10", Physics
 *     "CLASS 9-10", Biology "CLASS 6-10".
 *   - Physics/PhysicsHub/constants/hubConstants.js: each Physics tab is tagged
 *     "9th" or "10th".
 *   - data/biologyRegistry.js: each Biology diagram unit carries its class.
 *
 * A student only ever sees their own class: a Class 9 student gets no
 * Class 10 Physics tab or diagram, and Classes 6-8 get Biology only.
 */

export type LabSubject = 'chemistry' | 'physics' | 'biology';

const SUBJECT_CLASSES: Record<LabSubject, readonly number[]> = {
  chemistry: [9, 10],
  physics: [9, 10],
  biology: [6, 7, 8, 9, 10],
};

export function subjectOpenFor(subject: LabSubject, classNum: number): boolean {
  return SUBJECT_CLASSES[subject].includes(classNum);
}

/** Whether a class has any lab at all (Class 5 does not). */
export function hasLabs(classNum: number): boolean {
  return (Object.keys(SUBJECT_CLASSES) as LabSubject[]).some((s) => subjectOpenFor(s, classNum));
}

/** The drop tags tools "9th", "10th" or "9th & 10th". */
export function gradeTagIncludes(tag: unknown, classNum: number): boolean {
  return new RegExp(`(^|\\D)${classNum}th\\b`).test(String(tag ?? ''));
}

type PhysicsTab = (typeof PHYSICS_TABS)[number];

/** The Physics Hub tabs for one class, in the drop's order. */
export function physicsTabsFor(classNum: number): PhysicsTab[] {
  if (!subjectOpenFor('physics', classNum)) return [];
  return PHYSICS_TABS.filter((tab) => gradeTagIncludes(tab.grade, classNum));
}

/** Every class that has labs, lowest first. */
export const LAB_CLASS_NUMS = [6, 7, 8, 9, 10] as const;

/**
 * Set by the Teacher portal's class picker. Teachers have no class of their
 * own; the picker chooses which class's labs they are looking at, and every
 * lab then shows exactly what a student of that class sees.
 */
export const LabClassContext = createContext<number | null>(null);

/** Where the Teacher portal keeps the picked class between visits. The
 *  chemistry question store reads it too (it is not a React component). */
export const TEACHER_LAB_CLASS_KEY = 'eduai_teacher_lab_class';

/** The class whose labs are showing: the teacher's picked class, otherwise
 *  the signed-in student's own class. */
export function useLabClass(): number {
  const picked = useContext(LabClassContext);
  const own = useApp().currentClass;
  return picked ?? own;
}

/** Where the labs live in the current portal: /batch2/labs or /batch3/labs. */
export function useLabsBase(): string {
  const { pathname } = useLocation();
  return `/${pathname.split('/')[1]}/labs`;
}
