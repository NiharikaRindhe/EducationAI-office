import { useState } from 'react';
import { str, R } from '../wnMath.js';
import { PresetPills } from '../../shared/Class9Shell.jsx';

const btn =
  'rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40';

function FractionInput({ label, value, onCommit }) {
  const [draft, setDraft] = useState(String(value));
  return (
    <label className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
      {label}
      <input
        aria-label={label}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => {
          if (draft !== String(value)) onCommit(draft);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.currentTarget.blur();
        }}
        className="w-full min-w-0 rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-800 focus:border-teal-700 focus:outline-none"
      />
    </label>
  );
}

export function WnDock({ sim, preset, v, m, onPatch, onPreset, error, setError, playing, onPlay, stepMax }) {
  const controls = sim.controls.filter((c) => !(sim.kind === 'distance' && v.mode === 'zero' && c.key === 'b'));
  const gridCols =
    controls.length <= 1
      ? 'grid-cols-1'
      : controls.length === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4';

  function act(p) {
    onPlay(false);
    onPatch(p);
  }

  function wallet(type) {
    const q = v.amount;
    if (type === 'cancel' && q > v.debt) {
      setError('Cannot cancel more debt than exists.');
      return;
    }
    if (type === 'withdraw' && q > v.assets) {
      setError('Withdrawal exceeds current wealth.');
      return;
    }
    act(
      type === 'add'
        ? { assets: v.assets + q }
        : type === 'debt'
          ? { debt: v.debt + q }
          : type === 'withdraw'
            ? { assets: v.assets - q }
            : { debt: v.debt - q },
    );
  }

  function equivalence(type) {
    const a = R(v.p, v.q);
    const k = v.factor;
    if (type === 'scale') act({ u: v.p * k, w: v.q * k });
    else act({ u: Number(a.n), w: Number(a.d) });
  }

  function zoom(side) {
    if (v.depth >= 80) {
      setError('Interactive zoom limit: 80 exact midpoint steps.');
      return;
    }
    const mid = str(m.mid);
    act(side === 'left' ? { b: mid, depth: v.depth + 1 } : { a: mid, depth: v.depth + 1 });
  }

  const hasActions =
    ['wallet', 'equivalence', 'density', 'sets', 'spiral'].includes(sim.kind) || stepMax > 0;

  return (
    <div className="flex flex-col gap-2.5">
      <PresetPills presets={sim.presets} activeId={preset.id} onSelect={onPreset} />

      {controls.length > 0 && (
        <div className={`grid gap-3 ${gridCols}`}>
          {controls.map((c) =>
            c.type === 'fraction' ? (
              <FractionInput key={`${c.key}/${v[c.key]}`} label={c.label} value={v[c.key]} onCommit={(val) => act({ [c.key]: val })} />
            ) : c.type === 'number' ? (
              <label key={c.key} className="flex flex-col gap-1.5 text-xs font-semibold text-slate-600">
                <div className="flex justify-between gap-2">
                  <span>{c.label}</span>
                  <span className="font-mono text-teal-700">{v[c.key]}</span>
                </div>
                <input
                  type="range"
                  aria-label={c.label}
                  min={Math.min(c.min, v[c.key])}
                  max={Math.max(c.max, v[c.key])}
                  step={c.step}
                  value={v[c.key]}
                  onChange={(e) => act({ [c.key]: Number(e.target.value) })}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-teal-700"
                />
              </label>
            ) : c.type === 'select' ? (
              <label key={c.key} className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
                {c.label}
                <select
                  value={v[c.key]}
                  onChange={(e) => act({ [c.key]: e.target.value })}
                  className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs"
                >
                  {c.options.map(([a, b]) => (
                    <option key={a} value={a}>
                      {b}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <label key={c.key} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <input type="checkbox" className="accent-teal-700" checked={v[c.key]} onChange={(e) => act({ [c.key]: e.target.checked })} />
                {c.label}
              </label>
            ),
          )}
        </div>
      )}

      {hasActions && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {sim.kind === 'wallet' &&
            [
              ['Add wealth', 'add'],
              ['Incur debt', 'debt'],
              ['Cancel debt', 'cancel'],
              ['Spend wealth', 'withdraw'],
            ].map(([l, t]) => (
              <button type="button" className={btn} key={t} onClick={() => wallet(t)}>
                {l}
              </button>
            ))}
          {sim.kind === 'equivalence' && (
            <>
              <button type="button" className={btn} onClick={() => equivalence('scale')}>
                Multiply both terms
              </button>
              <button type="button" className={btn} onClick={() => equivalence('simplify')}>
                Simplify fraction
              </button>
            </>
          )}
          {sim.kind === 'density' && (
            <>
              <button type="button" className={btn} onClick={() => zoom('left')}>
                Zoom left midpoint
              </button>
              <button type="button" className={btn} onClick={() => zoom('right')}>
                Zoom right midpoint
              </button>
            </>
          )}
          {sim.kind === 'sets' &&
            ['Natural', ...(v.whole ? ['Whole'] : []), 'Integer', 'Rational', 'Irrational', 'Not real'].map((name) => (
              <button type="button" className={btn} key={name} onClick={() => act({ placement: name })}>
                {name}
              </button>
            ))}
          {sim.kind === 'spiral' && (
            <button type="button" className={btn} disabled={v.n >= 40} onClick={() => act({ n: v.n + 1 })}>
              Add unit triangle
            </button>
          )}
          {stepMax > 0 && (
            <>
              <button type="button" className={btn} onClick={() => act({ step: 0 })}>
                Replay
              </button>
              <button type="button" className={btn} disabled={v.step >= stepMax} onClick={() => act({ step: Math.min(stepMax, v.step + 1) })}>
                Step ({v.step}/{stepMax})
              </button>
              <button type="button" className={btn} disabled={v.step >= stepMax && !playing} onClick={() => onPlay(!playing)}>
                {playing ? 'Pause' : 'Play'}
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
