import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CH08_SIMS } from './ch08Configs';
import { S01ThreeStatesSim } from './sims/S01ThreeStatesSim';
import { S02ChangesOfStateSim } from './sims/S02ChangesOfStateSim';
import { S03EvapCondenseSim } from './sims/S03EvapCondenseSim';
import { S04EvaporationFactorsSim } from './sims/S04EvaporationFactorsSim';
import { S05EvaporativeCoolingSim } from './sims/S05EvaporativeCoolingSim';
import { S06WaterCycleSim } from './sims/S06WaterCycleSim';

const SIM_COMPONENTS = {
  'CH08-S01': S01ThreeStatesSim,
  'CH08-S02': S02ChangesOfStateSim,
  'CH08-S03': S03EvapCondenseSim,
  'CH08-S04': S04EvaporationFactorsSim,
  'CH08-S05': S05EvaporativeCoolingSim,
  'CH08-S06': S06WaterCycleSim,
};

export default function Chapter08Page({
  embedded = false,
  simId,
  onSimChange,
  bookUrl = '/class6/science/book/ch08',
}) {
  const propIndex = simId ? CH08_SIMS.findIndex((s) => s.id === simId) : -1;
  const [localIndex, setLocalIndex] = useState(() => Math.max(0, propIndex));
  const [resetKey, setResetKey] = useState(0);
  const index = propIndex >= 0 ? propIndex : localIndex;

  const sim = CH08_SIMS[index];
  const Visual = SIM_COMPONENTS[sim.id];

  function select(nextIdx) {
    const wrapped = (nextIdx + CH08_SIMS.length) % CH08_SIMS.length;
    setLocalIndex(wrapped);
    setResetKey((v) => v + 1);
    onSimChange?.(CH08_SIMS[wrapped].id);
  }

  return (
    <div
      className="flex flex-col bg-slate-50 text-slate-900"
      style={{ height: embedded ? '100%' : '100dvh', width: '100%', minHeight: 0 }}
    >
      <header className="flex flex-wrap items-center gap-1.5 border-b border-slate-200/70 bg-white px-3 py-2">
        {!embedded && (
          <Link
            to="/games"
            aria-label="Back to subjects"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
        )}

        <button
          type="button"
          onClick={() => select(index - 1)}
          aria-label="Previous simulation"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <select
          className="max-w-[56vw] rounded-lg bg-slate-100/80 px-2.5 py-1.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
          aria-label="Select simulation"
          value={index}
          onChange={(e) => select(Number(e.target.value))}
        >
          {CH08_SIMS.map((s, i) => (
            <option key={s.id} value={i}>
              {s.num}. {s.title}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => select(index + 1)}
          aria-label="Next simulation"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <span className="flex-1" />

        {!embedded && (
          <Link
            to={bookUrl}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <BookOpen className="h-3.5 w-3.5" /> Book
          </Link>
        )}

        <button
          type="button"
          onClick={() => setResetKey((v) => v + 1)}
          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </header>

      <main className="flex flex-1 min-h-0 flex-col overflow-y-auto p-3 sm:p-4" style={{ scrollbarGutter: 'stable' }}>
        <div className="w-full">
          <Visual key={`${sim.id}:${resetKey}`} />
        </div>
      </main>
    </div>
  );
}
