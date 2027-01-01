import { useState } from 'react';
import { N } from './lpKit.jsx';
import { str, transformEquation, parse, div, num } from '../lpMath.js';
import { addPoint, controlsFor } from '../ch02Configs.js';
import { PresetPills } from '../../shared/Class9Shell.jsx';

const btn =
  'rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40';
const input =
  'w-full min-w-0 rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-800 focus:border-teal-700 focus:outline-none';

function NumberEntry({ control: c, value, onPatch }) {
  const [draft, setDraft] = useState(String(value));
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onPatch({ [c.key]: draft });
      }}
      className="flex min-w-0 items-end gap-1"
    >
      <label className="flex flex-1 flex-col gap-1 text-xs font-semibold text-slate-600">
        {c.label}
        <input
          className={input}
          aria-label={c.label}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={80}
        />
      </label>
      <button className={btn} type="submit">
        Apply
      </button>
    </form>
  );
}

function Control({ c, v, onPatch }) {
  if (c.options) {
    return (
      <label className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
        {c.label}
        <select
          className={input}
          value={String(v[c.key])}
          onChange={(e) => onPatch({ [c.key]: c.options.find((o) => String(o[0]) === e.target.value)[0] })}
        >
          {c.options.map(([val, label]) => (
            <option key={String(val)} value={String(val)}>
              {label}
            </option>
          ))}
        </select>
      </label>
    );
  }
  if (c.text) {
    return <NumberEntry key={`${c.key}:${v[c.key]}`} control={c} value={v[c.key]} onPatch={onPatch} />;
  }
  const value = N(v[c.key]);
  const locked = v.lock === c.key;
  return (
    <label className="flex min-w-0 flex-col gap-1.5 text-xs font-semibold text-slate-600">
      <div className="flex justify-between gap-2">
        <span>{c.label}</span>
        <span className="font-mono text-teal-700">{v[c.key]}</span>
      </div>
      <input
        type="range"
        className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-teal-700"
        aria-label={c.label}
        min={c.min}
        max={c.max}
        step={c.step}
        value={value}
        disabled={locked}
        onChange={(e) => onPatch({ [c.key]: Number(e.target.value) })}
      />
    </label>
  );
}

export function LpDock({ sim, preset, v, m, onPatch, onPreset, playing, onPlay, error, setError }) {
  const [amount, setAmount] = useState('5');
  const [operation, setOperation] = useState('subtract');
  const [x, setX] = useState('0');
  const [y, setY] = useState('1');
  const controls = controlsFor(sim, v);
  const gridCols =
    controls.length <= 1
      ? 'grid-cols-1'
      : controls.length === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4';

  function applyOp() {
    try {
      const next = transformEquation(v, operation, amount);
      onPatch({ ...next, steps: [...v.steps, { operation, amount }].slice(-20) });
    } catch (e) {
      setError(e.message);
    }
  }

  function plot() {
    try {
      onPatch({ points: addPoint(v, x, y) });
    } catch (e) {
      setError(e.message);
    }
  }

  function machineStep() {
    const next = Math.min(3, v.stage + 1);
    onPatch({
      stage: next,
      ...(next === 3 && v.stage !== 3 ? { history: [...v.history, [v.x, str(m.output)]].slice(-20) } : {}),
    });
  }

  return (
    <div className="flex flex-col gap-2.5">
      <PresetPills presets={sim.presets} activeId={preset.id} onSelect={onPreset} />

      {controls.length > 0 && (
        <div className={`grid gap-3 ${gridCols}`}>
          {controls.map((c, i) => (
            <Control key={`${c.key}:${i}`} c={c} v={v} onPatch={onPatch} />
          ))}
        </div>
      )}

      {(sim.kind === 'machine' ||
        sim.kind === 'balance' ||
        sim.kind === 'tiles' ||
        sim.kind === 'table' ||
        ['growth', 'decay', 'fare'].includes(sim.kind)) && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {sim.kind === 'machine' && (
            <>
              <button type="button" className={btn} onClick={() => onPatch({ stage: 0 })}>
                Reset steps
              </button>
              <button type="button" className={btn} onClick={machineStep} disabled={v.stage >= 3}>
                Next stage
              </button>
              <button
                type="button"
                className={btn}
                onClick={() => onPatch({ stage: 3, history: [...v.history, [v.x, str(m.output)]].slice(-20) })}
              >
                Run input
              </button>
            </>
          )}
          {sim.kind === 'balance' && (
            <>
              <select className={btn} value={operation} onChange={(e) => setOperation(e.target.value)}>
                <option value="add">Add</option>
                <option value="subtract">Subtract</option>
                <option value="addx">Add x terms</option>
                <option value="subtractx">Subtract x terms</option>
                <option value="multiply">Multiply</option>
                <option value="divide">Divide</option>
              </select>
              <input className="w-16 rounded border border-slate-200 px-2 py-1 text-xs" value={amount} onChange={(e) => setAmount(e.target.value)} />
              <button type="button" className={btn} onClick={applyOp}>
                Apply to both sides
              </button>
            </>
          )}
          {sim.kind === 'tiles' && (
            <>
              <button type="button" className={btn} disabled={N(v.n) <= 1} onClick={() => onPatch({ n: N(v.n) - 1 })}>
                Prev stage
              </button>
              <button type="button" className={btn} disabled={N(v.n) >= 50} onClick={() => onPatch({ n: N(v.n) + 1 })}>
                Next stage
              </button>
            </>
          )}
          {['growth', 'decay', 'fare'].includes(sim.kind) && (
            <>
              <button
                type="button"
                className={btn}
                disabled={sim.kind === 'fare' && !v.hired}
                onClick={() => onPlay(!playing)}
              >
                {playing ? 'Pause' : sim.kind === 'fare' ? 'Drive' : 'Play'}
              </button>
              <button
                type="button"
                className={btn}
                disabled={sim.kind === 'fare' && !v.hired}
                onClick={() => onPatch(sim.kind === 'fare' ? { d: Math.min(20, N(v.d) + 0.5) } : { t: N(v.t) + 1 })}
              >
                {sim.kind === 'fare' ? '+0.5 km' : 'Next step'}
              </button>
              {sim.kind === 'decay' && (
                <button
                  type="button"
                  className={btn}
                  disabled={num(div(parse(v.initial), parse(v.rate))) > 60}
                  onClick={() => onPatch({ t: str(div(parse(v.initial), parse(v.rate))) })}
                >
                  Go to zero
                </button>
              )}
            </>
          )}
          {sim.kind === 'table' && (
            <>
              <label className="flex items-center gap-1 text-xs">
                x <input className="w-14 rounded border border-slate-200 px-1.5 py-1" value={x} onChange={(e) => setX(e.target.value)} />
              </label>
              <label className="flex items-center gap-1 text-xs">
                y <input className="w-14 rounded border border-slate-200 px-1.5 py-1" value={y} onChange={(e) => setY(e.target.value)} />
              </label>
              <button type="button" className={btn} onClick={plot}>
                Plot
              </button>
              <button type="button" className={btn} onClick={() => onPatch({ points: [] })}>
                Clear
              </button>
            </>
          )}
        </div>
      )}

      {error && (
        <p role="alert" className="text-center text-xs font-semibold text-rose-700">
          {error}
        </p>
      )}
    </div>
  );
}
