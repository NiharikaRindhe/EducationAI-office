import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

function minimalPresets(presets = []) {
  const clean = presets.filter((p) => p.mode !== 'challenge');
  return clean.length > 0 ? clean : presets.slice(0, 1);
}

function formatPresetLabel(label = '') {
  if (/^guided (example|experiment)$/i.test(label.trim())) return 'Example';
  const stripped = label.replace(/^guided:\s*/i, '').trim();
  if (!stripped) return label;
  return stripped.charAt(0).toUpperCase() + stripped.slice(1);
}

export function PresetPills({ presets = [], activeId, onSelect }) {
  const items = minimalPresets(presets);
  if (items.length <= 1) return null;
  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5">
      {items.map((preset) => {
        const active = preset.id === activeId;
        return (
          <button
            key={preset.id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(preset.id)}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              active
                ? 'bg-teal-700 text-white'
                : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
          >
            {formatPresetLabel(preset.label)}
          </button>
        );
      })}
    </div>
  );
}

export default function Class9Shell({
  sims,
  index,
  onSelect,
  ariaLabel,
  equation,
  idea,
  bookRoute,
  onReset,
  embedded = false,
  onKeyDown,
  children,
  dock,
}) {
  const active = sims[index] || {};
  const guide = idea || active.idea || active.objective || active.guide?.question || active.title;
  if (embedded) {
    return (
      <div
        className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm select-none"
        tabIndex={onKeyDown ? 0 : undefined}
        onKeyDown={onKeyDown}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/70 px-3 py-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="truncate text-xs font-bold text-slate-800">
              {sims[index]?.num || sims[index]?.id?.slice(-2)}. {sims[index]?.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {equation && (
              <div
                className="hidden xl:flex max-w-[260px] truncate rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-teal-700"
                title={equation}
              >
                {equation}
              </div>
            )}
            <button
              type="button"
              onClick={onReset}
              className="flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-100"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
        </div>

        {equation && (
          <div className="xl:hidden border-b border-slate-100 bg-slate-50 px-3 py-1 text-center font-mono text-[11px] font-semibold text-teal-700 truncate">
            {equation}
          </div>
        )}

        {guide && (
          <div className="border-b border-teal-100 bg-teal-50/80 px-3 py-2 text-center">
            <div className="text-[11px] font-extrabold uppercase tracking-wide text-teal-800">Goal</div>
            <p className="mt-0.5 text-sm font-semibold text-slate-800">{guide}</p>
            <p className="mt-0.5 text-xs font-medium text-slate-600">
              Start with the worked example, then change the inputs and check the observations.
            </p>
          </div>
        )}

        <div className="flex flex-1 min-h-0 items-center justify-center overflow-hidden p-3">
          <div className="flex h-full w-full items-center justify-center">{children}</div>
        </div>

        {dock && (
          <div className="max-h-[40%] overflow-y-auto border-t border-slate-200 bg-white px-3 py-2.5">
            {dock}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className="flex h-screen h-[100dvh] w-full flex-col bg-[#f5f7f6] text-slate-900 select-none"
      tabIndex={onKeyDown ? 0 : undefined}
      onKeyDown={onKeyDown}
    >
      <header className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <Link
            to="/games"
            aria-label="Back to subjects"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => onSelect(index - 1)}
            aria-label="Previous simulation"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <select
            aria-label={ariaLabel}
            value={index}
            onChange={(e) => onSelect(Number(e.target.value))}
            className="max-w-[260px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-800 outline-none focus:border-teal-700"
          >
            {sims.map((sim, i) => (
              <option key={sim.id} value={i}>
                {sim.num || sim.id.slice(-2)}. {sim.title}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => onSelect(index + 1)}
            aria-label="Next simulation"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {equation && (
          <div className="hidden max-w-[40vw] truncate sm:flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-semibold text-teal-700">
            {equation}
          </div>
        )}

        <div className="flex items-center gap-2">
          <Link
            to={bookRoute}
            className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100"
          >
            <BookOpen className="h-3.5 w-3.5" />
            PDF Book
          </Link>
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </header>

      {guide && (
        <div className="border-b border-teal-100 bg-teal-50/80 px-4 py-2 text-center">
          <div className="text-[11px] font-extrabold uppercase tracking-wide text-teal-800">Goal</div>
          <p className="mt-0.5 text-sm font-semibold text-slate-800">{guide}</p>
          <p className="mt-0.5 text-xs font-medium text-slate-600">
            Start with the worked example, then change the inputs and check the observations.
          </p>
        </div>
      )}

      <main className="flex min-h-0 flex-1 items-center justify-center overflow-hidden p-3 sm:p-4">
        <div className="flex h-full w-full max-w-4xl items-center justify-center rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
          {children}
        </div>
      </main>

      {dock && (
        <footer className="max-h-[38vh] overflow-y-auto border-t border-slate-200 bg-white px-4 py-3">
          <div className="mx-auto max-w-4xl">{dock}</div>
        </footer>
      )}
    </div>
  );
}
