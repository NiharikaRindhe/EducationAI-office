import { useState, useEffect } from 'react';
import { CG_SIMS, getInitialCgState, patchValues } from './ch01Configs.js';
import { solve, move, within, same } from './cgMath.js';
import { CG_BOOK_ROUTE } from './bookReferences.js';
import { Stage } from './sims/cgKit.jsx';
import { NumberLine, PlotPoint, Quadrants, AxisDistance, DistanceFormula } from './sims/FoundationSims.jsx';
import { Navigation, Room, Reflection, Midpoint } from './sims/ApplicationSims.jsx';
import { Collinear, Shape } from './sims/ConstructionSims.jsx';
import { CgDock } from './sims/CgDock.jsx';
import Class9Shell from '../shared/Class9Shell.jsx';

const visuals = {
  'SIM-01-01': Navigation,
  'SIM-01-02': NumberLine,
  'SIM-01-03': PlotPoint,
  'SIM-01-04': Quadrants,
  'SIM-01-06': Navigation,
  'SIM-01-07': Room,
  'SIM-01-09': AxisDistance,
  'SIM-01-10': DistanceFormula,
  'SIM-01-12': Reflection,
  'SIM-01-13': Midpoint,
  'SIM-01-15': Collinear,
  'SIM-01-16': Shape,
};

function findIndex(simId) {
  const i = simId ? CG_SIMS.findIndex((s) => s.id === simId) : 0;
  return i >= 0 ? i : 0;
}

export default function Chapter01Page({ embedded = false, simId, onSimChange }) {
  const [index, setIndex] = useState(() => findIndex(simId));
  const sim = CG_SIMS[index];
  const [state, setState] = useState(() => getInitialCgState(CG_SIMS[findIndex(simId)]));
  const [error, setError] = useState('');
  const [queue, setQueue] = useState([]);
  const [playing, setPlaying] = useState(false);

  const preset = sim.presets.find((p) => p.id === state.preset) || sim.presets[0];
  const v = state.values;
  const model = solve(sim.kind, v);
  const Visual = visuals[sim.id];
  const nav = sim.kind === 'city' || sim.kind === 'robot';

  function select(i, presetId, resetOrigin = false) {
    const j = (i + CG_SIMS.length) % CG_SIMS.length;
    setIndex(j);
    const initial = getInitialCgState(CG_SIMS[j], presetId);
    if (resetOrigin && CG_SIMS[j].kind === 'line') initial.values.a = [0, 0];
    setState(initial);
    setError('');
    setQueue([]);
    setPlaying(false);
    if (j !== index) onSimChange?.(CG_SIMS[j].id);
  }

  function patch(p) {
    if (playing) return false;
    const res = patchValues(sim.kind, v, p);
    if (res.error) {
      setError(res.error);
      return false;
    }
    if (nav && ('path' in p || 'goal' in p || 'blocked' in p)) {
      if (
        res.values.path.some((a) => a.some((n) => !Number.isInteger(n))) ||
        res.values.goal.some((n) => !Number.isInteger(n)) ||
        !within(res.values.goal, [-5, 5, -5, 5]) ||
        res.values.blocked.some((b) => same(b, res.values.path.at(-1)))
      ) {
        setError('Use whole-block coordinates and an unblocked starting point.');
        return false;
      }
      setQueue([]);
    }
    if (JSON.stringify(res.values) === JSON.stringify(v)) return true;
    setState((s) => ({ ...s, values: res.values }));
    setError('');
    return true;
  }

  function run(dx, dy, animate) {
    if (playing) return;
    const res = move(v.path, dx, dy, [-5, 5, -5, 5], v.blocked);
    if (res.error) {
      setError(res.error);
      return;
    }
    const steps = res.path.slice(v.path.length);
    if (!steps.length) return;
    setError('');
    if (animate) {
      setQueue(steps);
      setPlaying(true);
    } else {
      setState((s) => ({ ...s, values: { ...s.values, path: res.path } }));
    }
  }

  useEffect(() => {
    if (!playing || !queue.length) return;
    const timer = setTimeout(() => {
      setState((s) => ({ ...s, values: { ...s.values, path: [...s.values.path, queue[0]] } }));
      setQueue((q) => q.slice(1));
      if (queue.length === 1) setPlaying(false);
    }, 170);
    return () => clearTimeout(timer);
  }, [playing, queue]);

  function restartRoute() {
    setPlaying(false);
    setQueue([]);
    setState((s) => ({ ...s, values: { ...s.values, path: [s.values.path[0]] } }));
    setError('');
  }

  return (
    <Class9Shell
      sims={CG_SIMS}
      index={index}
      onSelect={select}
      ariaLabel="Select Grade 9 simulation"
      equation={sim.equation}
      bookRoute={CG_BOOK_ROUTE}
      onReset={() => select(index, preset.id, true)}
      embedded={embedded}
      onKeyDown={(e) => {
        if (!nav || playing || queue.length || !['DIV', 'SVG'].includes(e.target.tagName.toUpperCase())) return;
        const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
        if (d) {
          e.preventDefault();
          run(d[0], d[1], false);
        }
      }}
      dock={
        <CgDock
          sim={sim}
          preset={preset}
          v={v}
          onPatch={patch}
          onPreset={(p) => select(index, p)}
          run={run}
          playing={playing}
          queueLength={queue.length}
          onRestartRoute={restartRoute}
          error={error}
        />
      }
    >
      <Stage sim={sim} preset={preset} reduced={false} v={v} model={model} hidden={false} onPatch={patch}>
        {(g) => <Visual g={g} preset={preset} city={sim.kind === 'city'} />}
      </Stage>
    </Class9Shell>
  );
}
