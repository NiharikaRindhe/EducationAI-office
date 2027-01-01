function activeStoryStep(story, progress) {
  return story.reduce((best, step) => {
    if (step.at <= progress + 0.001 && (!best || step.at >= best.at)) return step;
    return best;
  }, null);
}

export default function ParamDock({
  idea,
  presets = [],
  activePreset,
  onPreset,
  story = [],
  progress = 0,
  onProgress,
  values = {},
  controls = [],
  onControl,
}) {
  const currentStep = activeStoryStep(story, progress);
  const controlCols = controls.length <= 1 ? 'grid-cols-1' : controls.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3';

  return (
    <div className="flex flex-col gap-3">
      {idea ? (
        <div className="rounded-xl border border-teal-100 bg-teal-50/80 px-3 py-2 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-wide text-teal-800">Goal</div>
          <p className="mt-0.5 text-sm font-semibold text-slate-800">{idea}</p>
          <p className="mt-1 text-xs font-medium text-slate-600">
            Choose an example, change one input, and connect the picture to the equation.
          </p>
        </div>
      ) : null}
      {presets.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {presets.map((preset) => {
            const active = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onPreset?.(preset.id)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${active ? 'bg-teal-700 text-white' : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      )}

      {story.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {story.map((step) => {
            const active = currentStep?.id === step.id;
            return (
              <button
                key={step.id}
                type="button"
                aria-pressed={active}
                onClick={() => onProgress?.(step.at)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${active ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`}
              >
                {step.label}
              </button>
            );
          })}
        </div>
      )}

      {controls.length > 0 && (
        <div className={`grid gap-4 ${controlCols}`}>
          {controls.map((control) => {
            const val = values?.[control.key] ?? control.defaultValue;
            return (
              <label key={control.key} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                  <span>{control.label}</span>
                  <span className="font-mono text-teal-700">{val}{control.unit || ''}</span>
                </div>
                <input
                  type="range"
                  min={control.min}
                  max={control.max}
                  step={control.step}
                  value={val}
                  onChange={(event) => onControl?.(control.key, Number(event.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-teal-700"
                />
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}
