import { useState, useEffect } from 'react';
import { AI_SIMS, initial, patchValues, solve, placeTile } from './ch04Configs.js';
import { AI_BOOK_ROUTE } from './bookReferences.js';
import { Stage } from './sims/aiKit.jsx';
import { AiDock } from './sims/AiDock.jsx';
import { Sum, Difference, Mosaic, Rearrange } from './sims/AreaSims.jsx';
import { Multiply, Factor, Cube, Design } from './sims/TileVolumeSims.jsx';
import Class9Shell from '../shared/Class9Shell.jsx';

const visuals = {
  sum: Sum,
  difference: Difference,
  mosaic: Mosaic,
  rearrange: Rearrange,
  multiply: Multiply,
  factor: Factor,
  cube: Cube,
  design: Design,
};

function findIndex(simId) {
  const i = simId ? AI_SIMS.findIndex((s) => s.id === simId) : 0;
  return i >= 0 ? i : 0;
}

export default function Chapter04Page({ embedded = false, simId, onSimChange }) {
  const [index, setIndex] = useState(() => findIndex(simId));
  const sim = AI_SIMS[index];
  const [state, setState] = useState(() => initial(AI_SIMS[findIndex(simId)]));
  const [error, setError] = useState('');
  const [playing, setPlaying] = useState(false);

  const preset = sim.presets.find((p) => p.id === state.preset) || sim.presets[0];
  const v = state.values;
  const m = solve(sim.kind, v);
  const Visual = visuals[sim.kind];

  function select(i, id) {
    const n = (i + AI_SIMS.length) % AI_SIMS.length;
    setIndex(n);
    setState(initial(AI_SIMS[n], id));
    setError('');
    setPlaying(false);
    if (n !== index) onSimChange?.(AI_SIMS[n].id);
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

  function place(id, type) {
    try {
      patch({ placed: placeTile(v, sim.kind, id, type) });
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (v.step >= sim.maxStep) {
        setPlaying(false);
        return;
      }
      setState((s) => ({ ...s, values: { ...s.values, step: s.values.step + 1 } }));
    }, 650);
    return () => clearTimeout(timer);
  }, [playing, v, sim.maxStep]);

  return (
    <Class9Shell
      sims={AI_SIMS}
      index={index}
      onSelect={select}
      ariaLabel="Select Class 9 Algebraic Identities simulation"
      equation={m.formula}
      bookRoute={AI_BOOK_ROUTE}
      onReset={() => select(index, preset.id)}
      embedded={embedded}
      dock={
        <AiDock
          sim={sim}
          preset={preset}
          v={v}
          m={m}
          onPatch={patch}
          onPreset={(id) => select(index, id)}
          playing={playing}
          onPlay={setPlaying}
          error={error}
        />
      }
    >
      <Stage sim={sim} preset={preset} m={m} hidden={false}>
        <Visual v={v} m={m} hidden={false} onPatch={patch} onPlace={place} />
      </Stage>
    </Class9Shell>
  );
}
