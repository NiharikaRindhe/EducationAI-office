import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CH04_SIMS } from './ch04Configs';
import { S01MaterialsTestSim } from './sims/S01MaterialsTestSim';
import { S02PolesFilingsSim } from './sims/S02PolesFilingsSim';
import { S03AttractionRepulsionSim } from './sims/S03AttractionRepulsionSim';
import { S04SuspendedCompassSim } from './sims/S04SuspendedCompassSim';
import { S05SimpleCompassSim } from './sims/S05SimpleCompassSim';
import { S06MagnetOrIronSim } from './sims/S06MagnetOrIronSim';
import { S07ThroughMaterialsSim } from './sims/S07ThroughMaterialsSim';
import { S08UseAndStorageSim } from './sims/S08UseAndStorageSim';

const SIM_COMPONENTS = {
  'CH04-S01': S01MaterialsTestSim,
  'CH04-S02': S02PolesFilingsSim,
  'CH04-S03': S03AttractionRepulsionSim,
  'CH04-S04': S04SuspendedCompassSim,
  'CH04-S05': S05SimpleCompassSim,
  'CH04-S06': S06MagnetOrIronSim,
  'CH04-S07': S07ThroughMaterialsSim,
  'CH04-S08': S08UseAndStorageSim,
};

export default function Chapter04Page({
  embedded = false,
  simId,
  onSimChange,
  bookUrl = '/class6/science/book/ch04',
}) {
  const propIndex = simId ? CH04_SIMS.findIndex((s) => s.id === simId) : -1;
  const [localIndex, setLocalIndex] = useState(() => Math.max(0, propIndex));
  const [resetKey, setResetKey] = useState(0);
  const index = propIndex >= 0 ? propIndex : localIndex;

  const sim = CH04_SIMS[index];
  const Visual = SIM_COMPONENTS[sim.id];

  function select(nextIdx) {
    const wrapped = (nextIdx + CH04_SIMS.length) % CH04_SIMS.length;
    setLocalIndex(wrapped);
    setResetKey((v) => v + 1);
    onSimChange?.(CH04_SIMS[wrapped].id);
  }

  return (
    <div
      className="flex flex-col bg-slate-50 text-slate-900"
      style={{ height: embedded ? '100%' : '100dvh', width: '100%', minHeight: 0 }}
    >
      <header className="flex flex-wrap items-center gap-1.5 border-b border-slate-200/80 bg-white px-3 py-2">
        {!embedded && (
          <Link
            to="/games"
            aria-label="Back to subjects"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
        )}

        <button
          type="button"
          onClick={() => select(index - 1)}
          aria-label="Previous simulation"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <select
          className="max-w-[56vw] rounded-lg bg-slate-100 px-2.5 py-1.5 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
          aria-label="Select simulation"
          value={index}
          onChange={(e) => select(Number(e.target.value))}
        >
          {CH04_SIMS.map((s, i) => (
            <option key={s.id} value={i}>
              {s.num}. {s.title}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => select(index + 1)}
          aria-label="Next simulation"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <span className="flex-1" />

        {!embedded && (
          <Link
            to={bookUrl}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-200/80"
          >
            <BookOpen className="h-3.5 w-3.5" /> Book
          </Link>
        )}

        <button
          type="button"
          onClick={() => setResetKey((v) => v + 1)}
          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-200/80"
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
