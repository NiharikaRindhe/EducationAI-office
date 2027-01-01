import { useEffect, useRef, useState } from 'react';

export const TAU = Math.PI * 2;

export function polarMath(cx, cy, r, turns) {
  const a = turns * TAU;
  return { x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) };
}

export function polarUpCW(cx, cy, r, turnsCW) {
  return polarMath(cx, cy, r, 0.25 - turnsCW);
}

export function wedgePath(cx, cy, r, startTurns, sweepTurns) {
  if (Math.abs(sweepTurns) < 0.0008) return '';
  if (Math.abs(sweepTurns) >= 0.999) {
    return `M ${cx} ${cy} m ${-r} 0 a ${r} ${r} 0 1 0 ${r * 2} 0 a ${r} ${r} 0 1 0 ${-r * 2} 0`;
  }
  const p0 = polarMath(cx, cy, r, startTurns);
  const p1 = polarMath(cx, cy, r, startTurns + sweepTurns);
  const large = Math.abs(sweepTurns) > 0.5 ? 1 : 0;
  const sweepFlag = sweepTurns >= 0 ? 0 : 1;
  return `M ${cx} ${cy} L ${p0.x} ${p0.y} A ${r} ${r} 0 ${large} ${sweepFlag} ${p1.x} ${p1.y} Z`;
}

export function svgPoint(svg, clientX, clientY) {
  const pt = svg.createSVGPoint();
  pt.x = clientX;
  pt.y = clientY;
  const ctm = svg.getScreenCTM();
  if (!ctm) return { x: 0, y: 0 };
  const p = pt.matrixTransform(ctm.inverse());
  return { x: p.x, y: p.y };
}

export function turnsFromPointer(svg, clientX, clientY, cx, cy) {
  const p = svgPoint(svg, clientX, clientY);
  const dx = p.x - cx;
  const dy = cy - p.y;
  let turns = Math.atan2(dy, dx) / TAU;
  if (turns < 0) turns += 1;
  return turns;
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return reduced;
}

export function useAnimatedNumber(target, duration = 520) {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(target);
  const valueRef = useRef(target);

  useEffect(() => {
    if (reduced) {
      valueRef.current = target;
      return undefined;
    }
    const from = valueRef.current;
    if (Math.abs(from - target) < 0.0004) {
      valueRef.current = target;
      return undefined;
    }
    const start = performance.now();
    let raf = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      const next = from + (target - from) * eased;
      valueRef.current = next;
      setValue(next);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, reduced]);

  return reduced ? target : value;
}
