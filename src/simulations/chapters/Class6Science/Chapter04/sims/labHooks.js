import { useEffect, useRef, useState } from 'react';
import { shortestAngleDelta } from './magnetPhysics';

// Continuous time tick hook using requestAnimationFrame (ESLint-clean)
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

// Smooth damped angular spring hook for compass needles
export function useSpringAngle(targetDeg, stiffness = 0.085, damping = 0.88) {
  const [angle, setAngle] = useState(targetDeg);
  const stateRef = useRef({ angle: targetDeg, velocity: 0, target: targetDeg });

  useEffect(() => {
    stateRef.current.target = targetDeg;
  }, [targetDeg]);

  useEffect(() => {
    let rafId;
    const step = () => {
      const s = stateRef.current;
      const diff = shortestAngleDelta(s.angle, s.target);
      s.velocity = (s.velocity + diff * stiffness) * damping;
      s.angle += s.velocity;
      setAngle(s.angle);
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [stiffness, damping]);

  return angle;
}

// Spring motion hook with kick support and swing-to-rest tracking (ESLint-clean)
export function useSpringMotion(targetDeg, stiffness = 0.06, damping = 0.91, kick = null) {
  const [motion, setMotion] = useState({ angle: targetDeg, settled: true, settledAfterSwing: false });
  const physRef = useRef({
    angle: targetDeg,
    velocity: 0,
    target: targetDeg,
    lastKickId: null,
    hasSwung: false,
  });

  useEffect(() => {
    physRef.current.target = targetDeg;
  }, [targetDeg]);

  useEffect(() => {
    if (kick && kick.id !== physRef.current.lastKickId) {
      physRef.current.lastKickId = kick.id;
      physRef.current.angle = targetDeg + (kick.offsetDeg ?? 135);
      physRef.current.velocity = kick.velocity ?? 7.5;
      physRef.current.hasSwung = true;
    }
  }, [kick, targetDeg]);

  useEffect(() => {
    let rafId;
    const step = () => {
      const s = physRef.current;
      const diff = shortestAngleDelta(s.angle, s.target);
      if (Math.abs(diff) > 12) s.hasSwung = true;
      s.velocity = (s.velocity + diff * stiffness) * damping;
      s.angle += s.velocity;
      const settled = Math.abs(diff) < 1.8 && Math.abs(s.velocity) < 0.14;
      setMotion({
        angle: s.angle,
        settled,
        settledAfterSwing: s.hasSwung && settled,
      });
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [stiffness, damping]);

  return motion;
}
