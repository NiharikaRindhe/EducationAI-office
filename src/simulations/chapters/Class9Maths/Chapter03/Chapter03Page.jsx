import { useState, useEffect } from 'react';
import { WN_SIMS, initial, patchValues } from './ch03Configs.js';
import { solve } from './wnMath.js';
import { Stage } from './sims/wnKit.jsx';
import { WnDock } from './sims/WnDock.jsx';
import { Wallet, IntegerOps, Equivalence, Addition, Product } from './sims/SignedFractionSims.jsx';
import { RationalLine, Distance, Density, Square, Compass } from './sims/NumberGeometrySims.jsx';
import { Spiral, Pi, Decimal, Sets } from './sims/ExplorationSims.jsx';
import { WN_BOOK_ROUTE } from './bookReferences.js';
import Class9Shell from '../shared/Class9Shell.jsx';

const visuals = {
  wallet: Wallet,
  integer: IntegerOps,
  equivalence: Equivalence,
  addition: Addition,
  product: Product,
  line: RationalLine,
  distance: Distance,
  density: Density,
  square: Square,
  compass: Compass,
  spiral: Spiral,
  pi: Pi,
  decimal: Decimal,
  sets: Sets,
};

function findIndex(simId) {
  const i = simId ? WN_SIMS.findIndex((s) => s.id === simId) : 0;
  return i >= 0 ? i : 0;
}

export default function Chapter03Page({ embedded = false, simId, onSimChange }) {
  const [index, setIndex] = useState(() => findIndex(simId));
  const sim = WN_SIMS[index];
  const [state, setState] = useState(() => initial(WN_SIMS[findIndex(simId)]));
  const [error, setError] = useState('');
  const [playing, setPlaying] = useState(false);

  const preset = sim.presets.find((p) => p.id === state.preset) || sim.presets[0];
  const v = state.values;
  const m = solve(sim.kind, v);
  const Visual = visuals[sim.kind];
  const max =
    sim.kind === 'decimal'
      ? m.decimal.steps.length
      : sim.kind === 'compass'
        ? 3
        : sim.kind === 'line'
          ? Math.abs(v.p)
          : ['integer', 'addition', 'product'].includes(sim.kind)
            ? 2
            : 0;

  function select(i, id) {
    const n = (i + WN_SIMS.length) % WN_SIMS.length;
    setIndex(n);
    setState(initial(WN_SIMS[n], id));
    setError('');
    setPlaying(false);
    if (n !== index) onSimChange?.(WN_SIMS[n].id);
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
    const timer = setTimeout(() => {
      if ((v.step ?? 0) >= max) {
        setPlaying(false);
        return;
      }
      setState((s) => ({ ...s, values: { ...s.values, step: (s.values.step ?? 0) + 1 } }));
    }, 550);
    return () => clearTimeout(timer);
  }, [playing, v, max]);

  return (
    <Class9Shell
      sims={WN_SIMS}
      index={index}
      onSelect={select}
      ariaLabel="Select Class 9 World of Numbers simulation"
      equation={m.formula}
      bookRoute={WN_BOOK_ROUTE}
      onReset={() => select(index, preset.id)}
      embedded={embedded}
      dock={
        <WnDock
          sim={sim}
          preset={preset}
          v={v}
          m={m}
          onPatch={patch}
          onPreset={(id) => select(index, id)}
          error={error}
          setError={setError}
          playing={playing}
          onPlay={setPlaying}
          stepMax={max}
        />
      }
    >
      <Stage sim={sim} preset={preset} m={m} v={v} hidden={false}>
        <Visual v={v} m={m} hidden={false} onPatch={patch} />
      </Stage>
    </Class9Shell>
  );
}
