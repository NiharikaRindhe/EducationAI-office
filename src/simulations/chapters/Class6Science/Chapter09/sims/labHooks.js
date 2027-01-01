import { useEffect, useState } from 'react';

export function useTick(active = true) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!active) return undefined;
    let rafId;
    const start = performance.now();
    const loop = (now) => {
      setT((now - start) / 1000);
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [active]);
  return t;
}

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export function easeOutCubic(x) {
  const u = clamp(x, 0, 1);
  return 1 - (1 - u) ** 3;
}

export function easeInOut(x) {
  const u = clamp(x, 0, 1);
  return u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2;
}
