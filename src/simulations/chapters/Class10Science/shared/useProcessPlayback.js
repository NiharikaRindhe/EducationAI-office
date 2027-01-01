import { useEffect, useRef, useState } from 'react';

const PROCESS_KEYS = new Set(['progress', 'phase', 'time', 'flow', 'cycle', 'stage']);
const LOOP_KEYS = new Set(['phase', 'cycle', 'flow']);

function snapToStep(value, slider) {
  const step = slider.step || 1;
  const steps = Math.round((value - slider.min) / step);
  const snapped = slider.min + steps * step;
  const decimals = (String(step).split('.')[1] || '').length;
  const clamped = Math.min(slider.max, Math.max(slider.min, snapped));
  return Number(clamped.toFixed(decimals));
}

export function useProcessPlayback(sim, setSimState) {
  const holdRef = useRef(false);
  const [restartToken, setRestartToken] = useState(0);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return undefined;

    const sliders = (sim?.sliders || []).filter((slider) => PROCESS_KEYS.has(slider.key));
    if (sliders.length === 0) return undefined;

    setSimState((prev) => {
      const values = { ...prev.values };
      sliders.forEach((slider) => {
        values[slider.key] = slider.min;
      });
      return { ...prev, values };
    });

    let frame = 0;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!holdRef.current) {
        setSimState((prev) => {
          let changed = false;
          const values = { ...prev.values };
          sliders.forEach((slider) => {
            const span = slider.max - slider.min;
            if (span <= 0) return;
            const current = values[slider.key] ?? slider.min;
            const looping = LOOP_KEYS.has(slider.key);
            if (!looping && current >= slider.max) return;
            let next = current + (span / 8) * dt;
            if (looping && next > slider.max) next = slider.min + (next - slider.max);
            const snapped = snapToStep(Math.min(slider.max, next), slider);
            if (snapped !== current) {
              values[slider.key] = snapped;
              changed = true;
            }
          });
          return changed ? { ...prev, values } : prev;
        });
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [sim, restartToken, setSimState]);

  function hold() {
    holdRef.current = true;
    const release = () => {
      holdRef.current = false;
    };
    window.addEventListener('pointerup', release, { once: true });
    window.addEventListener('pointercancel', release, { once: true });
  }

  return {
    hold,
    release: () => {
      holdRef.current = false;
    },
    restart: () => setRestartToken((token) => token + 1),
  };
}
