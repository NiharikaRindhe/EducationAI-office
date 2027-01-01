import { useState, useEffect } from 'react';
import { SEQ_SIMS, initial, patchValues, visibleControls } from './ch08Configs.js';
import { solve } from './seqMath.js';
import { SEQ_BOOK_ROUTE } from './bookReferences.js';
import { PatternSims } from './sims/PatternSims.jsx';
import { ProgressionSims } from './sims/ProgressionSims.jsx';
import { FractalBounceSims } from './sims/FractalBounceSims.jsx';
import { SeqDock } from './sims/SeqDock.jsx';
import Class9Shell from '../shared/Class9Shell.jsx';

const patterns = ['dots', 'odd', 'vir', 'cross', 'pair', 'double'];

function findIndex(simId) {
  const i = simId ? SEQ_SIMS.findIndex((s) => s.id === simId) : 0;
  return i >= 0 ? i : 0;
}

export default function Chapter08Page({ embedded = false, simId, onSimChange }) {
  const [index, setIndex] = useState(() => findIndex(simId));
  const sim = SEQ_SIMS[index];
  const [state, setState] = useState(() => initial(SEQ_SIMS[findIndex(simId)]));
  const [error, setError] = useState('');
  const [playing, setPlaying] = useState(false);

  const preset = sim.presets.find((p) => p.id === state.preset) || sim.presets[0];
  const v = state.values;
  const m = solve(sim.kind, v);
  const Visual = patterns.includes(sim.kind)
    ? PatternSims
    : ['triangle', 'carpet', 'bounce'].includes(sim.kind)
      ? FractalBounceSims
      : ProgressionSims;
  const anim = visibleControls(sim, v).find((c) => c.key === sim.animation);

  function select(i, id) {
    const j = (i + SEQ_SIMS.length) % SEQ_SIMS.length;
    setIndex(j);
    setState(initial(SEQ_SIMS[j], id));
    setPlaying(false);
    setError('');
    if (j !== index) onSimChange?.(SEQ_SIMS[j].id);
  }

  function patch(p) {
    const next = patchValues(sim, v, p);
    if (next.error) {
      setError(next.error);
      return false;
    }
    setState((s) => ({ ...s, values: next.values }));
    setError('');
    return true;
  }

  useEffect(() => {
    if (!playing || !anim) return;
    const key = anim.key;
    const motion = sim.kind === 'bounce';
    if (v[key] >= anim.max && (!motion || v.motion >= 1)) {
      const t = setTimeout(() => setPlaying(false), 0);
      return () => clearTimeout(t);
    }
    const delta =
      motion && v.motion < 1
        ? { motion: Math.min(1, Number((v.motion + 0.05).toFixed(2))) }
        : { [key]: Math.min(anim.max, v[key] + anim.step), ...(motion ? { motion: 0 } : {}) };
    const timer = setTimeout(() => {
      const result = patchValues(sim, v, delta);
      if (result.error) {
        setPlaying(false);
        setError(result.error);
        return;
      }
      setState((s) => ({ ...s, values: result.values }));
    }, motion ? 60 : 650);
    return () => clearTimeout(timer);
  }, [playing, anim, sim, v]);

  return (
    <Class9Shell
      sims={SEQ_SIMS}
      index={index}
      onSelect={select}
      ariaLabel="Select Class 9 Chapter 8 simulation"
      equation={m.formula}
      bookRoute={SEQ_BOOK_ROUTE}
      onReset={() => select(index, preset.id)}
      embedded={embedded}
      dock={
        <SeqDock
          sim={sim}
          preset={preset}
          v={v}
          error={error}
          playing={playing}
          anim={anim}
          onPatch={patch}
          onPreset={(id) => select(index, id)}
          onPlay={setPlaying}
        />
      }
    >
      <Visual sim={sim} v={v} m={m} hidden={false} />
    </Class9Shell>
  );
}
