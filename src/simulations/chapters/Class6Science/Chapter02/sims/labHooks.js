import { useEffect, useRef, useState } from 'react';

export function useTick(active = true) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!active) return undefined;
    let id;
    const start = performance.now();
    const loop = (now) => {
      setT((now - start) / 1000);
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [active]);
  return t;
}

export function useTween(value, ms = 700) {
  const [shown, setShown] = useState(value);
  const shownRef = useRef(value);
  useEffect(() => {
    const from = shownRef.current;
    const start = performance.now();
    let id;
    const loop = (now) => {
      const p = Math.min(1, (now - start) / ms);
      const eased = 1 - (1 - p) * (1 - p);
      const next = from + (value - from) * eased;
      shownRef.current = next;
      setShown(next);
      if (p < 1) id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [value, ms]);
  return shown;
}
