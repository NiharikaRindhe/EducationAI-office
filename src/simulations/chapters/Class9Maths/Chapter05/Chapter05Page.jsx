import { useState, useEffect, useRef } from 'react';
import { CIRCLE_SIMS, initial, patchValues } from './ch05Configs.js';
import { solve } from './circleModel.js';
import { CIRCLE_BOOK_ROUTE } from './bookReferences.js';
import { ConstructionSims } from './sims/ConstructionSims.jsx';
import { ChordSims } from './sims/ChordSims.jsx';
import { ArcCyclicSims } from './sims/ArcCyclicSims.jsx';
import { CircleDock } from './sims/CircleDock.jsx';
import Class9Shell from '../shared/Class9Shell.jsx';

function findIndex(simId) {
  const i = simId ? CIRCLE_SIMS.findIndex((s) => s.id === simId) : 0;
  return i >= 0 ? i : 0;
}

export default function Chapter05Page({ embedded = false, simId, onSimChange }) {
  const [index, setIndex] = useState(() => findIndex(simId));
  const sim = CIRCLE_SIMS[index];
  const [state, setState] = useState(() => initial(CIRCLE_SIMS[findIndex(simId)]));
  const [error, setError] = useState('');
  const [playing, setPlaying] = useState(false);
  const dragging = useRef(false);

  const preset = sim.presets.find((p) => p.id === state.preset) || sim.presets[0];
  const v = state.values;
  const m = solve(sim.kind, v);
  const Visual = index < 6 ? ConstructionSims : index < 11 ? ChordSims : ArcCyclicSims;

  function select(i, id) {
    const n = (i + CIRCLE_SIMS.length) % CIRCLE_SIMS.length;
    setIndex(n);
    setState(initial(CIRCLE_SIMS[n], id));
    setError('');
    setPlaying(false);
    dragging.current = false;
    if (n !== index) onSimChange?.(CIRCLE_SIMS[n].id);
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
    if (!playing) return;
    const k = sim.kind === 'discovery' ? 'a' : 'step';
    const max = sim.kind === 'discovery' ? 360 : sim.maxStep;
    if (max === undefined || v[k] >= max) {
      const t = setTimeout(() => setPlaying(false), 0);
      return () => clearTimeout(t);
    }
    const timer = setTimeout(() => {
      setState((s) => ({
        ...s,
        values: {
          ...s.values,
          [k]: Math.min(max, v[k] + (k === 'a' ? 15 : 1)),
          ...(k === 'a' ? { trace: true, lock: true } : {}),
        },
      }));
    }, k === 'a' ? 100 : 600);
    return () => clearTimeout(timer);
  }, [playing, sim.kind, sim.maxStep, v]);

  const eqLabel = m.rows?.[0] ? `${m.rows[0][0]}: ${m.rows[0][1]}` : sim.title;

  return (
    <Class9Shell
      sims={CIRCLE_SIMS}
      index={index}
      onSelect={select}
      ariaLabel="Select Class 9 Chapter 5 simulation"
      equation={eqLabel}
      bookRoute={CIRCLE_BOOK_ROUTE}
      onReset={() => select(index, preset.id)}
      embedded={embedded}
      dock={
        <CircleDock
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
      <Visual
        sim={sim}
        v={v}
        m={m}
        hidden={false}
        onPatch={patch}
        onDragStart={() => {
          dragging.current = true;
          setPlaying(false);
        }}
        onDragEnd={() => {
          dragging.current = false;
        }}
      />
    </Class9Shell>
  );
}
