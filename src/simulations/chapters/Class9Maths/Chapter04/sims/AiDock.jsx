import { useState } from 'react';
import { PresetPills } from '../../shared/Class9Shell.jsx';

const btn =
  'rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40';

function Control({ c, v, onPatch }) {
  const [draft, setDraft] = useState(String(v[c.key]));
  if (c.type === 'check') {
    return (
      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
        <input type="checkbox" className="accent-teal-700" checked={v[c.key]} onChange={(e) => onPatch({ [c.key]: e.target.checked })} />
        {c.label}
      </label>
    );
  }
  if (c.type === 'select') {
    return (
      <label className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
        {c.label}
        <select
          className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs"
          value={v[c.key]}
          onChange={(e) => onPatch({ [c.key]: e.target.value })}
        >
          {c.options.map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
        </select>
      </label>
    );
  }
  if (c.type === 'text') {
    return (
      <form
        className="flex items-end gap-1"
        onSubmit={(e) => {
          e.preventDefault();
          onPatch({ [c.key]: draft });
        }}
      >
        <label className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
          {c.label}
          <input
            className="w-28 rounded-md border border-slate-200 px-2 py-1 text-xs"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={120}
          />
        </label>
        <button type="submit" className={btn}>
          Apply
        </button>
      </form>
    );
  }
  const min = v.symbolic && ['a', 'b', 'c'].includes(c.key) ? -12 : c.min;
  return (
    <label className="flex min-w-[130px] flex-1 max-w-[190px] flex-col gap-1.5 text-xs font-semibold text-slate-600">
      <div className="flex justify-between gap-2">
        <span>{c.label}</span>
        <span className="font-mono text-teal-700">{v[c.key]}</span>
      </div>
      <input
        aria-label={c.label}
        type="range"
        className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-teal-700"
        min={min}
        max={c.max}
        step={c.step}
        value={v[c.key]}
        onChange={(e) => onPatch({ [c.key]: Number(e.target.value) })}
      />
    </label>
  );
}

export function AiDock({ sim, preset, v, m, onPatch, onPreset, playing, onPlay, error }) {
  const tiles = ['multiply', 'factor'].includes(sim.kind);
  const controls = sim.controls.filter(
    (c) => !(sim.kind === 'design' && (v.design === 'rectangle' ? ['dp', 'ds', 'f3', 'angle'].includes(c.key) : c.key === 'x')),
  );

  return (
    <div className="flex flex-col gap-2.5">
      <PresetPills presets={sim.presets} activeId={preset.id} onSelect={onPreset} />

      {controls.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          {controls.map((c) => (
            <Control key={`${v.design}/${c.key}/${c.type === 'text' ? v[c.key] : ''}`} c={c} v={v} onPatch={onPatch} />
          ))}
        </div>
      )}

      {(sim.maxStep > 0 && !v.symbolic) || tiles ? (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {sim.maxStep > 0 && !v.symbolic && (
            <>
              <button type="button" className={btn} onClick={() => onPatch({ step: Math.max(0, v.step - 1) })}>
                Prev step
              </button>
              <button type="button" className={btn} disabled={v.step >= sim.maxStep} onClick={() => onPatch({ step: v.step + 1 })}>
                Next step
              </button>
              <button type="button" className={btn} disabled={v.step >= sim.maxStep} onClick={() => onPlay(!playing)}>
                {playing ? 'Pause' : 'Play'}
              </button>
              <button type="button" className={btn} onClick={() => onPatch({ step: 0 })}>
                Replay
              </button>
            </>
          )}
          {tiles && (
            <>
              <button type="button" className={btn} onClick={() => onPatch({ placed: [] })}>
                Clear tiles
              </button>
              <button
                type="button"
                className={btn}
                onClick={() => {
                  if (
                    sim.kind === 'multiply' ||
                    Object.keys(m.inventory).every((k) => m.inventory[k] === m.cells.filter((c) => c.type === k).length)
                  ) {
                    onPatch({ placed: m.cells.map((c) => c.id) });
                  }
                }}
              >
                Fill layout
              </button>
            </>
          )}
        </div>
      ) : null}

      {error && (
        <p role="alert" className="text-center text-xs font-semibold text-rose-700">
          {error}
        </p>
      )}
    </div>
  );
}
