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

export function tempToScaleY(temp, minT, maxT, height) {
  const frac = (maxT - clamp(temp, minT, maxT)) / Math.max(1, maxT - minT);
  return frac * height;
}
