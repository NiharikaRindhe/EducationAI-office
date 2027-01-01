import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import MathsGuide from '../../shared/MathsGuide';
import { CH05_SIMS } from './ch05Configs';
import S01CommonMultiplesVennSim from './S01CommonMultiplesVennSim';
import S02FactorJumpArraySim from './S02FactorJumpArraySim';
import S03SieveEratosthenesSim from './S03SieveEratosthenesSim';
import S04CoprimeThreadArtSim from './S04CoprimeThreadArtSim';
import S05FactorTreePrimeBagsSim from './S05FactorTreePrimeBagsSim';
import S06PlaceValueDivisibilitySim from './S06PlaceValueDivisibilitySim';
import S07PrimeProductMatrixSim from './S07PrimeProductMatrixSim';

const SIM_COMPONENTS = {
  'CH05-S01': S01CommonMultiplesVennSim,
  'CH05-S02': S02FactorJumpArraySim,
  'CH05-S03': S03SieveEratosthenesSim,
  'CH05-S04': S04CoprimeThreadArtSim,
  'CH05-S05': S05FactorTreePrimeBagsSim,
  'CH05-S06': S06PlaceValueDivisibilitySim,
  'CH05-S07': S07PrimeProductMatrixSim,
};

export default function Chapter05Page({
  embedded = false,
  simId,
  onSimChange,
  bookUrl = '/class6/maths/book/ch05',
}) {
  const propIndex = simId ? CH05_SIMS.findIndex((s) => s.id === simId) : -1;
  const [localIndex, setLocalIndex] = useState(() => Math.max(0, propIndex));
  const [resetKey, setResetKey] = useState(0);
  const index = propIndex >= 0 ? propIndex : localIndex;

  const sim = CH05_SIMS[index];
  const Visual = SIM_COMPONENTS[sim.id] || S01CommonMultiplesVennSim;

  function select(nextIdx) {
    const wrapped = (nextIdx + CH05_SIMS.length) % CH05_SIMS.length;
    setLocalIndex(wrapped);
    setResetKey((v) => v + 1);
    onSimChange?.(CH05_SIMS[wrapped].id);
  }

  return (
    <div
      className="flex flex-col bg-slate-50 text-slate-900"
      style={{ height: embedded ? '100%' : '100dvh', width: '100%', minHeight: 0 }}
    >
      <header className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white px-3 py-2">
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
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <select
          className="min-w-0 flex-1 sm:flex-none sm:max-w-[44vw] rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-800 focus:border-teal-600 focus:outline-none"
          aria-label="Select simulation"
          value={index}
          onChange={(e) => select(Number(e.target.value))}
        >
          {CH05_SIMS.map((s, i) => (
            <option key={s.id} value={i}>
              {i + 1}. {s.title}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => select(index + 1)}
          aria-label="Next simulation"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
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
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </header>

      <main className="flex flex-1 min-h-0 flex-col overflow-y-auto p-3 sm:p-4" style={{ scrollbarGutter: 'stable' }}>
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-3">
          <MathsGuide classLevel={6} title={sim.title} topic={sim.topic || sim.pages || sim.badge} />
          <Visual key={`${sim.id}:${resetKey}`} />
        </div>
      </main>
    </div>
  );
}
