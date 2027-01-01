import { useState } from 'react';
import { visibleControls } from '../ch08Configs.js';
import { PresetPills } from '../../shared/Class9Shell.jsx';

const btn =
  'rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40';

function RationalInput({ c, value, onCommit }) {
  const [draft, setDraft] = useState(String(value));
  function commit() {
    if (draft !== String(value)) onCommit(draft);
  }
  return (
    <label className="flex min-w-0 flex-col gap-1 text-xs font-semibold text-slate-600">
      {c.label}
      <input
        className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-800 focus:border-teal-700 focus:outline-none"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            commit();
          }
        }}
        aria-label={c.label}
        maxLength={180}
      />
    </label>
  );
}

export function SeqDock({ sim, preset, v, error, playing, anim, onPatch, onPreset, onPlay }) {
  const controls = visibleControls(sim, v);
  const gridCols =
    controls.length <= 1
      ? 'grid-cols-1'
      : controls.length === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4';

  function change(p) {
    onPlay(false);
    return onPatch(p);
  }

  function step(direction) {
    if (!anim) return;
    const value = Math.max(anim.min, Math.min(anim.max, v[anim.key] + direction * anim.step));
    change({ [anim.key]: value, ...(sim.kind === 'bounce' ? { motion: 1 } : {}) });
  }

  return (
    <div className="flex flex-col gap-2.5">
      <PresetPills presets={sim.presets} activeId={preset.id} onSelect={onPreset} />

      {controls.length > 0 && (
        <div className={`grid gap-3 ${gridCols}`}>
          {controls.map((c) =>
            c.type === 'rational' ? (
              <RationalInput key={`${c.key}:${String(v[c.key])}`} c={c} value={v[c.key]} onCommit={(value) => change({ [c.key]: value })} />
            ) : c.type === 'range' ? (
              <label key={c.key} className="flex min-w-0 flex-col gap-1.5 text-xs font-semibold text-slate-600">
                <div className="flex justify-between gap-2">
                  <span>{c.label}</span>
                  <span className="font-mono text-teal-700">{v[c.key]}</span>
                </div>
                <input
                  aria-label={c.label}
                  type="range"
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-teal-700"
                  min={c.min}
                  max={c.max}
                  step={c.step}
                  value={v[c.key]}
                  onChange={(e) => change({ [c.key]: Number(e.target.value) })}
                />
              </label>
            ) : c.type === 'select' ? (
              <label key={c.key} className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
                {c.label}
                <select
                  aria-label={c.label}
                  className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs"
                  value={v[c.key]}
                  onChange={(e) => change({ [c.key]: e.target.value })}
                >
                  {c.options.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <label key={c.key} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <input
                  type="checkbox"
                  className="accent-teal-700"
                  checked={v[c.key]}
                  onChange={(e) => change({ [c.key]: e.target.checked })}
                />
                {c.label}
              </label>
            ),
          )}
        </div>
      )}

      {anim && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <button type="button" className={btn} disabled={v[anim.key] <= anim.min} onClick={() => step(-1)}>
            Prev step
          </button>
          <button
            type="button"
            className={btn}
            onClick={() => {
              if (!playing && v[anim.key] >= anim.max) {
                if (!onPatch({ [anim.key]: anim.min, ...(sim.kind === 'bounce' ? { motion: 1 } : {}) })) return;
              }
              onPlay(!playing);
            }}
          >
            {playing ? 'Pause' : 'Play'}
          </button>
          <button type="button" className={btn} disabled={v[anim.key] >= anim.max} onClick={() => step(1)}>
            Next step
          </button>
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
