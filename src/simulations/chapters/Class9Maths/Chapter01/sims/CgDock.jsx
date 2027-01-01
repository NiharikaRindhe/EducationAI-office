import { useState } from 'react';
import { pair, reflect } from '../cgMath.js';
import { PresetPills } from '../../shared/Class9Shell.jsx';

const btn =
  'rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40';
const numInput =
  'w-16 rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-800 focus:border-teal-700 focus:outline-none';

function Num({ label, value, onValue, min = -25, max = 25 }) {
  const [draft, setDraft] = useState(String(value));
  function commit() {
    const n = Number(draft);
    if (draft.trim() && Number.isFinite(n) && n >= min && n <= max) {
      const ok = onValue(n);
      setDraft(String(ok === false ? value : n));
    } else {
      setDraft(String(value));
    }
  }
  return (
    <label className="flex items-center gap-1 text-xs font-semibold text-slate-600">
      <span>{label}</span>
      <input
        type="number"
        step="any"
        min={min}
        max={max}
        className={numInput}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            e.currentTarget.blur();
          }
        }}
      />
    </label>
  );
}

function Numeric(props) {
  return <Num key={`${props.label}:${props.value}`} {...props} />;
}

export function CgDock({ sim, preset, v, onPatch, onPreset, run, playing, queueLength, onRestartRoute, error }) {
  const k = sim.kind;
  const nav = k === 'city' || k === 'robot';
  const keys =
    k === 'line' || k === 'plot' || k === 'quadrant'
      ? ['a']
      : k === 'axis' || k === 'distance'
        ? ['a', 'b']
        : k === 'midpoint'
          ? v.reverse
            ? ['a', 'm']
            : ['a', 'b', 'm']
          : k === 'reflection' || k === 'collinear'
            ? ['a', 'b', 'c']
            : k === 'shape'
              ? v.shape === 'triangle'
                ? ['a', 'b', 'c']
                : ['a', 'b', 'c', 'd']
              : [];

  return (
    <div className="flex flex-col gap-2.5">
      <PresetPills presets={sim.presets} activeId={preset.id} onSelect={onPreset} />

      {nav && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <div className="flex gap-1" role="group" aria-label="Navigation directions">
            {[
              ['←', -1, 0, 'West'],
              ['→', 1, 0, 'East'],
              ['↑', 0, 1, 'North'],
              ['↓', 0, -1, 'South'],
            ].map(([label, x, y, name]) => (
              <button
                key={name}
                type="button"
                className={btn}
                aria-label={name}
                disabled={playing || queueLength > 0}
                onClick={() => run(x, y, false)}
              >
                {label}
              </button>
            ))}
          </div>
          <button type="button" className={btn} onClick={onRestartRoute}>
            Clear route
          </button>
          {k === 'city' ? (
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              Goal
              <select
                className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs"
                value={pair(v.goal)}
                onChange={(e) => onPatch({ goal: e.target.value.replace(/[()]/g, '').split(',').map(Number) })}
              >
                <option value={pair([-4, 3])}>School (-4, 3)</option>
                <option value={pair([3, -2])}>Market (3, -2)</option>
                <option value={pair([2, 2])}>Library (2, 2)</option>
              </select>
            </label>
          ) : (
            <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <input
                type="checkbox"
                className="accent-teal-700"
                checked={v.blocked.length > 0}
                onChange={(e) => onPatch({ blocked: e.target.checked ? [[1, 1], [0, 0]] : [] })}
              />
              Obstacles
            </label>
          )}
          <span className="font-mono text-xs font-semibold text-teal-700">Pos {pair(v.path.at(-1))}</span>
        </div>
      )}

      {!nav && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          {k === 'line' && (
            <select
              aria-label="Dimension mode"
              className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-semibold"
              value={v.dimension}
              onChange={(e) => onPatch({ dimension: e.target.value })}
            >
              <option value="1D">1-D Number Line</option>
              <option value="2D">2-D Plane</option>
            </select>
          )}
          {k === 'axis' && (
            <select
              aria-label="Axis alignment"
              className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-semibold"
              value={v.axis}
              onChange={(e) => onPatch({ axis: e.target.value })}
            >
              <option value="x">Horizontal</option>
              <option value="y">Vertical</option>
            </select>
          )}
          {k === 'reflection' && (
            <>
              <select
                aria-label="Mirror axis"
                className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-semibold"
                value={v.axis}
                onChange={(e) => onPatch({ axis: e.target.value })}
              >
                <option value="x">Mirror: x-axis</option>
                <option value="y">Mirror: y-axis</option>
              </select>
              <button
                type="button"
                className={btn}
                onClick={() => onPatch({ a: reflect(v.a, v.axis), b: reflect(v.b, v.axis), c: reflect(v.c, v.axis) })}
              >
                Reflect
              </button>
            </>
          )}
          {k === 'shape' && (
            <select
              aria-label="Polygon shape"
              className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-semibold"
              value={v.shape}
              onChange={(e) => onPatch({ shape: e.target.value })}
            >
              <option value="triangle">Triangle</option>
              <option value="square">Quadrilateral</option>
            </select>
          )}
          {k === 'distance' && (
            <select
              aria-label="Derivation stage"
              className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-semibold"
              value={String(v.stage)}
              onChange={(e) => onPatch({ stage: Number(e.target.value) })}
            >
              <option value="0">Diagonal</option>
              <option value="1">Right triangle</option>
              <option value="2">Distance formula</option>
              <option value="3">Squares on sides</option>
            </select>
          )}

          {k === 'line'
            ? [0, 1]
                .filter((i) => v.dimension === '2D' || i === 0)
                .map((i) => (
                  <label key={i} className="flex min-w-[140px] flex-col gap-1 text-xs font-semibold text-slate-600">
                    <div className="flex justify-between">
                      <span>{i ? 'y' : 'x'}</span>
                      <span className="font-mono text-teal-700">{v.a[i]}</span>
                    </div>
                    <input
                      aria-label={i ? 'Vertical coordinate' : 'Horizontal coordinate'}
                      type="range"
                      min={-10}
                      max={10}
                      step={0.5}
                      value={v.a[i]}
                      className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-teal-700"
                      onChange={(e) => onPatch({ a: v.a.map((n, j) => (i === j ? Number(e.target.value) : n)) })}
                    />
                  </label>
                ))
            : keys.map((key) => (
                <div key={key} className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1">
                  <span className="text-xs font-bold text-teal-800">{key.toUpperCase()}</span>
                  {[0, 1].map((i) => (
                    <Numeric
                      key={i}
                      label={i ? 'y' : 'x'}
                      value={v[key][i]}
                      min={-25}
                      max={25}
                      onValue={(x) => onPatch({ [key]: v[key].map((n, j) => (i === j ? x : n)) })}
                    />
                  ))}
                </div>
              ))}

          {k === 'room' &&
            [
              ['x', 'Left x'],
              ['y', 'Bottom y'],
              ['w', 'Width'],
              ['h', 'Depth'],
            ].map(([key, label]) => (
              <Numeric
                key={key}
                label={label}
                value={v.rect[key]}
                min={key === 'w' || key === 'h' ? 0.5 : 0}
                max={25}
                onValue={(x) => onPatch({ rect: { ...v.rect, [key]: x } })}
              />
            ))}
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
