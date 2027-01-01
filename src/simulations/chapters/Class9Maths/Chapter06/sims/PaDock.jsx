import { visibleControls } from '../ch06Configs.js';
import { PresetPills } from '../../shared/Class9Shell.jsx';

const btn =
  'rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40';

export function PaDock({ sim, preset, v, error, playing, onPatch, onPreset, onPlay }) {
  const controls = visibleControls(sim, v);
  const gridCols =
    controls.length <= 1
      ? 'grid-cols-1'
      : controls.length === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4';

  return (
    <div className="flex flex-col gap-2.5">
      <PresetPills presets={sim.presets} activeId={preset.id} onSelect={onPreset} />

      {controls.length > 0 && (
        <div className={`grid gap-3 ${gridCols}`}>
          {controls.map((c) => {
            if (c.type === 'range') {
              return (
                <label key={c.key} className="flex min-w-0 flex-col gap-1.5 text-xs font-semibold text-slate-600">
                  <div className="flex justify-between gap-2">
                    <span>{c.label}</span>
                    <span className="font-mono text-teal-700">{Number(v[c.key].toFixed(4))}</span>
                  </div>
                  <input
                    aria-label={c.label}
                    type="range"
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-teal-700"
                    min={c.min}
                    max={c.max}
                    step={c.step}
                    value={v[c.key]}
                    onChange={(e) => {
                      onPlay(false);
                      onPatch({ [c.key]: Number(e.target.value) });
                    }}
                  />
                </label>
              );
            }
            if (c.type === 'select') {
              return (
                <label key={c.key} className="flex flex-col gap-1 text-xs font-semibold text-slate-600">
                  {c.label}
                  <select
                    aria-label={c.label}
                    className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs"
                    value={v[c.key]}
                    onChange={(e) =>
                      onPatch({
                        [c.key]: typeof c.options[0] === 'number' ? Number(e.target.value) : e.target.value,
                      })
                    }
                  >
                    {c.options.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </label>
              );
            }
            return (
              <label key={c.key} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <input
                  type="checkbox"
                  className="accent-teal-700"
                  checked={v[c.key]}
                  onChange={(e) => onPatch({ [c.key]: e.target.checked })}
                />
                {c.label}
              </label>
            );
          })}
        </div>
      )}

      {sim.animation && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            className={btn}
            onClick={() => {
              if (v[sim.animation] >= (sim.animation === 'step' ? 3 : 1)) {
                onPatch({ [sim.animation]: 0 });
              }
              onPlay(!playing);
            }}
          >
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            className={btn}
            onClick={() => {
              onPlay(false);
              const key = sim.animation;
              onPatch({ [key]: Math.min(key === 'step' ? 3 : 1, v[key] + (key === 'step' ? 1 : 0.1)) });
            }}
          >
            Step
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
