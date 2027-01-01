import { useState, useRef, useEffect } from 'react';
import { PR_SIMS, getPreset } from './ch07Configs.js';
import { fracText, model, validate, seeded, trial, append, emptyRecord, sampleSchool } from './prMath.js';
import { PR_BOOK_ROUTE } from './bookReferences.js';
import { Stage } from './sims/prKit.jsx';
import { PrDock } from './sims/PrDock.jsx';
import { ExperimentSims } from './sims/ExperimentSims.jsx';
import { OutcomeSims } from './sims/OutcomeSims.jsx';
import Class9Shell from '../shared/Class9Shell.jsx';

const visuals = { ...ExperimentSims, ...OutcomeSims };

function findIndex(simId) {
  const i = simId ? PR_SIMS.findIndex((s) => s.id === simId) : 0;
  return i >= 0 ? i : 0;
}

export default function Chapter07Page({ embedded = false, simId, onSimChange }) {
  const [index, setIndex] = useState(() => findIndex(simId));
  const sim = PR_SIMS[index];
  const [pid, setPid] = useState('explore');
  const [v, setV] = useState(() => ({ ...PR_SIMS[findIndex(simId)].presets[0].values }));
  const [r, setR] = useState(emptyRecord);
  const [pending, setPending] = useState(0);
  const [anim, setAnim] = useState(0);
  const [show, setShow] = useState(true);
  const [error, setError] = useState('');
  const rng = useRef(seeded(7));

  const preset = getPreset(sim, pid);
  const m = model(sim.kind, v);
  const Visual = visuals[sim.kind];

  function clear() {
    setPending(0);
    setAnim(0);
    setR(emptyRecord());
    rng.current = seeded(7);
  }

  function select(i, id = 'explore') {
    const j = (i + PR_SIMS.length) % PR_SIMS.length;
    const p = getPreset(PR_SIMS[j], id);
    setIndex(j);
    setPid(p.id);
    setV({ ...p.values });
    setShow(true);
    setError('');
    clear();
    if (j !== index) onSimChange?.(PR_SIMS[j].id);
  }

  function patch(delta) {
    if (pending) return;
    const next = { ...v, ...delta };
    if (sim.kind === 'tree' && delta.coins !== undefined) next.depth = Math.min(next.depth, next.coins);
    if (sim.kind === 'balls' && delta.numbered !== undefined) next.event = delta.numbered ? 'all' : 'RB';
    const e = validate(sim.kind, next);
    if (e) {
      setError(e);
      return;
    }
    setV(next);
    clear();
    setError('');
  }

  function run(n) {
    if (pending || !Number.isInteger(n) || n < 1 || n > 10000) return;
    if (sim.kind === 'survey') {
      setR(append(emptyRecord(), sampleSchool(v, m, rng.current), sim.kind));
      return;
    }
    if (r.n + n > 100000) {
      setError('100,000 trial limit per run. Clear trials to continue.');
      return;
    }
    setError('');
    if (n === 1) {
      const o = trial(sim.kind, v, m, rng.current);
      if (o) {
        setR((old) => append(old, [o], sim.kind));
        setAnim(1);
      }
    } else {
      setPending(n);
    }
  }

  useEffect(() => {
    if (!pending) return;
    const id = setTimeout(() => {
      const n = Math.min(pending, 250);
      const current = model(sim.kind, v);
      const results = Array.from({ length: n }, () => trial(sim.kind, v, current, rng.current));
      setR((old) => append(old, results, sim.kind));
      setPending((q) => Math.max(0, q - n));
    }, 18);
    return () => clearTimeout(id);
  }, [pending, sim.kind, v]);

  useEffect(() => {
    if (!anim) return;
    const t = setTimeout(() => setAnim((a) => Math.max(0, a - 0.1)), 40);
    return () => clearTimeout(t);
  }, [anim]);

  function onSelect(id) {
    if (sim.kind !== 'subset') return;
    const current = v.event === 'custom' ? v.custom || [] : m.hit.map((o) => o.id);
    patch({
      event: 'custom',
      complement: false,
      custom: current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    });
  }

  const props = { sim, preset, v, m, r, previous: null, hidden: false, anim, show, onSelect };
  const eqLabel = m.p === null ? sim.title : `P = ${m.exact ? fracText(m.exact) : Number(m.p.toFixed(4))}`;

  return (
    <Class9Shell
      sims={PR_SIMS}
      index={index}
      onSelect={(i) => select(i)}
      ariaLabel="Select Class 9 Chapter 7 simulation"
      equation={eqLabel}
      bookRoute={PR_BOOK_ROUTE}
      onReset={() => select(index, pid)}
      embedded={embedded}
      dock={
        <PrDock
          sim={sim}
          preset={preset}
          v={v}
          m={m}
          r={r}
          show={show}
          error={error}
          busy={pending > 0}
          onPatch={patch}
          onPreset={(id) => select(index, id)}
          onRun={run}
          onPause={() => setPending(0)}
          onResetRun={clear}
          onShow={setShow}
        />
      }
    >
      <Stage {...props}>
        <Visual {...props} />
      </Stage>
    </Class9Shell>
  );
}
