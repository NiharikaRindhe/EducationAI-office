import { useState, useEffect } from 'react';
import { LP_SIMS, initial, patchValues } from './ch02Configs.js';
import { solve, parse, div, num, str, add, R, sub } from './lpMath.js';
import { Stage } from './sims/lpKit.jsx';
import { LpDock } from './sims/LpDock.jsx';
import { Shop, Rectangle, Machine, Balance, Tiles } from './sims/FoundationSims.jsx';
import { Fare, Growth, Decay, Billing, Temperature } from './sims/AppliedSims.jsx';
import { TableGraph, Slope, Intercept, Detective } from './sims/GraphSims.jsx';
import { LP_BOOK_ROUTE } from './bookReferences.js';
import Class9Shell from '../shared/Class9Shell.jsx';

const visuals = {
  shop: Shop,
  rectangle: Rectangle,
  machine: Machine,
  balance: Balance,
  tiles: Tiles,
  fare: Fare,
  growth: Growth,
  decay: Decay,
  billing: Billing,
  temperature: Temperature,
  table: TableGraph,
  slope: Slope,
  intercept: Intercept,
  detective: Detective,
};

function findIndex(simId) {
  const i = simId ? LP_SIMS.findIndex((s) => s.id === simId) : 0;
  return i >= 0 ? i : 0;
}

export default function Chapter02Page({ embedded = false, simId, onSimChange }) {
  const [index, setIndex] = useState(() => findIndex(simId));
  const sim = LP_SIMS[index];
  const [state, setState] = useState(() => initial(LP_SIMS[findIndex(simId)]));
  const [error, setError] = useState('');
  const [playing, setPlaying] = useState(false);

  const preset = sim.presets.find((p) => p.id === state.preset) || sim.presets[0];
  const v = state.values;
  const m = solve(sim.kind, v);
  const Visual = visuals[sim.kind];

  function select(i, id) {
    const n = (i + LP_SIMS.length) % LP_SIMS.length;
    setIndex(n);
    setState(initial(LP_SIMS[n], id));
    setError('');
    setPlaying(false);
    if (n !== index) onSimChange?.(LP_SIMS[n].id);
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
    if (!playing || !['growth', 'decay', 'fare'].includes(sim.kind)) return;
    const timer = setTimeout(() => {
      if (sim.kind === 'fare') {
        if (!v.hired || num(parse(v.d)) >= 20) {
          setPlaying(false);
          return;
        }
        const result = patchValues(sim, v, { d: Math.min(20, num(parse(v.d)) + 0.5) });
        if (result.error) {
          setPlaying(false);
          setError(result.error);
          return;
        }
        setState((s) => ({ ...s, values: result.values }));
        return;
      }
      const old = parse(v.t);
      const step = add(old, R(1));
      const end =
        sim.kind === 'decay' && num(div(parse(v.initial), parse(v.rate))) <= 60
          ? div(parse(v.initial), parse(v.rate))
          : R(sim.kind === 'decay' ? 60 : 20);
      const next = sub(step, end).n > 0n ? end : step;
      if (sub(next, old).n <= 0n) {
        setPlaying(false);
        return;
      }
      const result = patchValues(sim, v, { t: str(next) });
      if (result.error) {
        setPlaying(false);
        setError(result.error);
        return;
      }
      setState((s) => ({ ...s, values: result.values }));
    }, 550);
    return () => clearTimeout(timer);
  }, [playing, sim, v]);

  return (
    <Class9Shell
      sims={LP_SIMS}
      index={index}
      onSelect={select}
      ariaLabel="Select Class 9 linear polynomials simulation"
      equation={m.formula || sim.kind}
      bookRoute={LP_BOOK_ROUTE}
      onReset={() => select(index, preset.id)}
      embedded={embedded}
      dock={
        <LpDock
          sim={sim}
          preset={preset}
          v={v}
          m={m}
          onPatch={patch}
          onPreset={(id) => select(index, id)}
          playing={playing}
          onPlay={setPlaying}
          error={error}
          setError={setError}
        />
      }
    >
      <Stage sim={sim} preset={preset} v={v} m={m} hidden={false}>
        <Visual v={v} m={m} hidden={false} onPatch={patch} />
      </Stage>
    </Class9Shell>
  );
}
