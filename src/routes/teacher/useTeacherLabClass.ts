import { useEffect, useState } from 'react';
import { api } from '../../lib/api';
import { LAB_CLASS_NUMS, TEACHER_LAB_CLASS_KEY } from '../../lib/labAccess';

interface MySections {
  sections: { classNum: number }[];
}

function readStoredClass(): number | null {
  try {
    const n = Number(localStorage.getItem(TEACHER_LAB_CLASS_KEY));
    return (LAB_CLASS_NUMS as readonly number[]).includes(n) ? n : null;
  } catch {
    return null;
  }
}

function storeClass(n: number) {
  try {
    localStorage.setItem(TEACHER_LAB_CLASS_KEY, String(n));
  } catch {
    /* storage blocked: the choice just won't survive a reload */
  }
}

/**
 * The class a teacher is viewing the Science Labs as. Teachers see every
 * class's labs (they plan ahead, cover for others, project a lab for any
 * class), each exactly as its students see it.
 *
 * It opens on the teacher's last choice, else the first class they teach
 * that has labs, else Class 6. The choice is written to localStorage as it
 * is made, not in an effect: the Chemistry lab reads it when it mounts, and a
 * child's effects run before its parent's, so an effect would be one class
 * behind.
 */
export function useTeacherLabClass(enabled: boolean) {
  const [storedAtStart] = useState(readStoredClass);
  const [labClass, setLabClassState] = useState<number>(() => {
    const initial = storedAtStart ?? LAB_CLASS_NUMS[0];
    storeClass(initial);
    return initial;
  });
  const [taught, setTaught] = useState<number[]>([]);

  const setLabClass = (n: number) => {
    storeClass(n);
    setLabClassState(n);
  };

  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    api.get<MySections>('/teacher/my-sections')
      .then((res) => {
        if (!alive) return;
        const withLabs = [...new Set(res.sections.map((s) => s.classNum))]
          .filter((n) => (LAB_CLASS_NUMS as readonly number[]).includes(n))
          .sort((a, b) => a - b);
        setTaught(withLabs);
        if (storedAtStart === null && withLabs.length > 0) {
          storeClass(withLabs[0]);
          setLabClassState(withLabs[0]);
        }
      })
      // Without the list the picker still works; it just can't mark classes.
      .catch(() => {});
    return () => { alive = false; };
  }, [enabled, storedAtStart]);

  return { labClass, setLabClass, taught };
}
