import { useState } from 'react';
import { snapPatch } from '../ch05Configs.js';
import { PresetPills } from '../../shared/Class9Shell.jsx';

const btn =
  'rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40';

function PointControl({ c, v, onPatch }) {
  const [draft, setDraft] = useState(v[c.key].join(','));
  return (
    <form
      className="flex items-end gap-1"
      onSubmit={(e) => {
        e.preventDefault();
        const t = draft.split(',');
        onPatch({
          [c.key]: t.length === 2 && t.every((x) => x.trim() !== '') ? t.map(Number) : [NaN, NaN],
        });
      }}
    >
      <label className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
        {c.label} (x,y)
        <input
          className="w-24 rounded-md border border-slate-200 px-2 py-1 text-xs"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={40}
        />
      </label>
      <button type="submit" className={btn}>
        Set
      </button>
    </form>
  );
}

function Control({ c, v, onPatch, sim }) {
  if (c.type === 'point') return <PointControl key={`${c.key}:${v[c.key].join(',')}`} c={c} v={v} onPatch={onPatch} />;
  if (c.type === 'check') {
    return (
      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
        <input
          type="checkbox"
          className="accent-teal-700"
          checked={v[c.key]}
          onChange={(e) => onPatch({ [c.key]: e.target.checked })}
        />
        {c.label}
      </label>
    );
  }
  let min = c.min;
  let max = c.max;
  if (['d', 'd2'].includes(c.key)) {
    const limit = sim.kind === 'equal' ? v.r - 0.25 : v.r;
    min = Math.max(min, -limit);
    max = Math.min(max, limit);
  }
  if (sim.kind === 'cyclic' && ['g1', 'g2', 'g3'].includes(c.key)) {
    max = 355 - ['g1', 'g2', 'g3'].filter((k) => k !== c.key).reduce((s, k) => s + v[k], 0);
  }
  return (
    <label className="flex min-w-[130px] max-w-[210px] flex-1 flex-col gap-1.5 text-xs font-semibold text-slate-600">
      <div className="flex justify-between gap-2">
        <span>{c.label}</span>
        <span className="font-mono text-teal-700">{Number(v[c.key].toFixed(3))}</span>
      </div>
      <input
        type="range"
        className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-teal-700"
        aria-label={c.label}
        min={min}
        max={max}
        step={c.step}
        value={v[c.key]}
        onChange={(e) => onPatch({ [c.key]: Number(e.target.value) })}
      />
    </label>
  );
}

export function CircleDock({ sim, preset, v, error, playing, onPatch, onPreset, onPlay }) {
  const [localError, setLocalError] = useState('');
  const controls = sim.controls.filter(
    (c) =>
      !(
        (sim.kind === 'discovery' && ((c.key === 'p' && v.lock) || (c.key === 'a' && !v.lock))) ||
        (sim.kind === 'locus' && ((c.key === 'P' && v.lock) || (c.key === 't' && !v.lock))) ||
        (sim.kind === 'components' && c.key === 'b' && v.diameter) ||
        (sim.kind === 'compare' && c.key === 'theta2' && v.lock) ||
        (sim.kind === 'equal' && c.key === 'd2' && v.lock)
      ),
  );

  function snap() {
    try {
      setLocalError('');
      onPatch(snapPatch(sim, v));
    } catch (e) {
      setLocalError(e.message);
    }
  }

  const stepMax = sim.maxStep ?? (sim.kind === 'discovery' ? 360 : null);
  const stepKey = sim.kind === 'discovery' ? 'a' : 'step';
  const stepSize = sim.kind === 'discovery' ? 15 : 1;
  const hasActions =
    (sim.examples && sim.examples.length > 0) ||
    ['two', 'detective', 'converse', 'three'].includes(sim.kind) ||
    stepMax !== null;

  return (
    <div className="flex flex-col gap-2.5">
      <PresetPills presets={sim.presets} activeId={preset.id} onSelect={onPreset} />

      {controls.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          {controls.map((c) => (
            <Control key={c.key} c={c} v={v} onPatch={onPatch} sim={sim} />
          ))}
        </div>
      )}

      {hasActions && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {(sim.examples || []).map(([label, p]) => (
            <button type="button" key={label} className={btn} onClick={() => onPatch(p)}>
              {label}
            </button>
          ))}
          {['two', 'detective', 'converse'].includes(sim.kind) && (
            <button type="button" className={btn} onClick={snap}>
              {sim.kind === 'two' ? 'Minimum radius' : 'Snap onto circle'}
            </button>
          )}
          {sim.kind === 'three' && (
            <button type="button" className={btn} onClick={() => onPatch({ C: [3, 0] })}>
              Collinear case
            </button>
          )}
          {sim.kind === 'converse' &&
            [2, 3, 4].map((x) => (
              <button type="button" key={x} className={btn} onClick={() => onPatch({ C: [x, 0] })}>
                {x === 2 ? 'Inside' : x === 3 ? 'On circle' : 'Outside'}
              </button>
            ))}
          {stepMax !== null && (
            <>
              <button
                type="button"
                className={btn}
                onClick={() => onPatch({ [stepKey]: Math.max(0, v[stepKey] - stepSize) })}
              >
                Prev step
              </button>
              <button
                type="button"
                className={btn}
                onClick={() =>
                  onPatch({
                    [stepKey]: Math.min(stepMax, v[stepKey] + stepSize),
                    ...(sim.kind === 'discovery' ? { trace: true, lock: true } : {}),
                  })
                }
              >
                Next step
              </button>
              <button type="button" className={btn} onClick={() => onPatch({ [stepKey]: 0 })}>
                Replay
              </button>
              <button
                type="button"
                className={btn}
                disabled={v[stepKey] >= stepMax && !playing}
                onClick={() => onPlay(!playing)}
              >
                {playing ? 'Pause' : 'Play'}
              </button>
            </>
          )}
        </div>
      )}

      {(error || localError) && (
        <p role="alert" className="text-center text-xs font-semibold text-rose-700">
          {error || localError}
        </p>
      )}
    </div>
  );
}
