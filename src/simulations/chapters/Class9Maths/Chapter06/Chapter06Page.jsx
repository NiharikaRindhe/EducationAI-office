import { useState, useEffect } from 'react';
import { PA_SIMS, initial, patchValues } from './ch06Configs.js';
import { solve } from './paMath.js';
import { PA_BOOK_ROUTE } from './bookReferences.js';
import { BoundarySims } from './sims/BoundarySims.jsx';
import { AreaSims } from './sims/AreaSims.jsx';
import { ConstructionSims } from './sims/ConstructionSims.jsx';
import { PaDock } from './sims/PaDock.jsx';
import Class9Shell from '../shared/Class9Shell.jsx';

function findIndex(simId) {
  const i = simId ? PA_SIMS.findIndex((s) => s.id === simId) : 0;
  return i >= 0 ? i : 0;
}

export default function Chapter06Page({ embedded = false, simId, onSimChange }) {
  const [index, setIndex] = useState(() => findIndex(simId));
  const sim = PA_SIMS[index];
  const [state, setState] = useState(() => initial(PA_SIMS[findIndex(simId)]));
  const [error, setError] = useState('');
  const [playing, setPlaying] = useState(false);

  const preset = sim.presets.find((p) => p.id === state.preset) || sim.presets[0];
  const v = state.values;
  const m = solve(sim.kind, v);
  const Visual = index < 8 ? BoundarySims : index < 16 ? AreaSims : ConstructionSims;

  function select(i, id) {
    const j = (i + PA_SIMS.length) % PA_SIMS.length;
    setIndex(j);
    setState(initial(PA_SIMS[j], id));
    setPlaying(false);
    setError('');
    if (j !== index) onSimChange?.(PA_SIMS[j].id);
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
    const key = sim.animation;
    if (!playing || !key) return;
    const max = key === 'step' ? 3 : 1;
    if (v[key] >= max) {
      const t = setTimeout(() => setPlaying(false), 0);
      return () => clearTimeout(t);
    }
    const increment = key === 'step' ? 1 : sim.kind === 'track' ? (v.speed * 0.1) / m.base : sim.kind === 'walk' ? v.speed * 0.0125 : 0.025;
    const delay = key === 'step' ? 650 : sim.kind === 'track' ? 25 : 50;
    const timer = setTimeout(() => {
      setState((s) => ({ ...s, values: { ...s.values, [key]: Math.min(max, s.values[key] + increment) } }));
    }, delay);
    return () => clearTimeout(timer);
  }, [playing, sim.animation, sim.kind, v, m.base]);

  return (
    <Class9Shell
      sims={PA_SIMS}
      index={index}
      onSelect={select}
      ariaLabel="Select Class 9 Chapter 6 simulation"
      equation={m.formula}
      bookRoute={PA_BOOK_ROUTE}
      onReset={() => select(index, preset.id)}
      embedded={embedded}
      dock={
        <PaDock
          sim={sim}
          preset={preset}
          v={v}
          error={error}
          playing={playing}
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
