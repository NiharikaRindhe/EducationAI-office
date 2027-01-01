import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import MathsGuide from '../../shared/MathsGuide';
import { CH11_SIMS } from './ch11Configs';
import S01QuiltLaceWrapperSim from './S01QuiltLaceWrapperSim';
import S02TilingQuiltCounterSim from './S02TilingQuiltCounterSim';
import S03PalmLeafAreaSim from './S03PalmLeafAreaSim';
import S04TrishaMythBusterSim from './S04TrishaMythBusterSim';
import S05FieldClassroomCutsSim from './S05FieldClassroomCutsSim';
import S06RaceTo24TilesSim from './S06RaceTo24TilesSim';

const SIM_COMPONENTS = {
  'CH11-S01': S01QuiltLaceWrapperSim,
  'CH11-S02': S02TilingQuiltCounterSim,
  'CH11-S03': S03PalmLeafAreaSim,
  'CH11-S04': S04TrishaMythBusterSim,
  'CH11-S05': S05FieldClassroomCutsSim,
  'CH11-S06': S06RaceTo24TilesSim,
};

export default function Chapter11Page({
  embedded = false,
  simId,
  onSimChange,
  bookUrl = '/class5/maths/book/ch11',
}) {
  const propIndex = simId ? CH11_SIMS.findIndex((s) => s.id === simId) : -1;
  const [localIndex, setLocalIndex] = useState(() => Math.max(0, propIndex));
  const [resetKey, setResetKey] = useState(0);
  const index = propIndex >= 0 ? propIndex : localIndex;

  const sim = CH11_SIMS[index];
  const Visual = SIM_COMPONENTS[sim.id] || S01QuiltLaceWrapperSim;

  function select(nextIdx) {
    const wrapped = (nextIdx + CH11_SIMS.length) % CH11_SIMS.length;
    setLocalIndex(wrapped);
    setResetKey((v) => v + 1);
    onSimChange?.(CH11_SIMS[wrapped].id);
  }

  return (
    <div
      className="flex flex-col bg-gradient-to-b from-amber-50/50 via-slate-50 to-emerald-50/40 text-slate-900"
      style={{ height: embedded ? '100%' : '100dvh', width: '100%', minHeight: 0 }}
    >
      <header className="flex flex-wrap items-center gap-2 border-b border-slate-200/90 bg-white/95 px-3 py-2 backdrop-blur-xs">
        {!embedded && (
          <Link
            to="/games"
            aria-label="Back to subjects"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
        )}

        <button
          type="button"
          onClick={() => select(index - 1)}
          aria-label="Previous simulation"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <select
          className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-800 focus:border-teal-600 focus:outline-none sm:flex-none sm:max-w-[44vw]"
          aria-label="Select simulation"
          value={index}
          onChange={(e) => select(Number(e.target.value))}
        >
          {CH11_SIMS.map((s, i) => (
            <option key={s.id} value={i}>
              {i + 1}. {s.title}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => select(index + 1)}
          aria-label="Next simulation"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <span className="flex-1" />

        {!embedded && (
          <Link
            to={bookUrl}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <BookOpen className="h-3.5 w-3.5" /> Book
          </Link>
        )}

        <button
          type="button"
          onClick={() => setResetKey((v) => v + 1)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </header>

      <main className="flex min-h-0 flex-1 flex-col overflow-y-auto p-3 sm:p-4" style={{ scrollbarGutter: 'stable' }}>
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-3">
          <MathsGuide classLevel={5} title={sim.title} topic={sim.topic} />
          <Visual key={`${sim.id}:${resetKey}`} />
        </div>
      </main>
    </div>
  );
}
