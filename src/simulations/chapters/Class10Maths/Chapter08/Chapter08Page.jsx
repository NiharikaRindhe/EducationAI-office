import { startAt } from '../../../host/startAt.js';
import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import ParamDock from '../../Class10Science/shared/ParamDock';
import {
  TG_SIMS,
  applyTgPreset,
  clampTgValue,
  getInitialTgState,
  getVisibleTgSliders,
  getVisibleTgStory,
} from './tgConfigs';
import {
  Sim01RightTriangle,
  Sim02SixRatios,
  Sim03Scaling,
  Sim05OneRatio,
} from './sims/TriangleSims';
import {
  Sim06Matching,
  Sim07FortyFive,
  Sim08ThirtySixty,
  Sim09Journey,
} from './sims/StandardAngleSims';
import {
  Sim11MissingSide,
  Sim14PythagoreanIdentity,
  Sim15Identities,
  Sim18MythBuster,
} from './sims/IdentitySims';

const SIM_COMPONENTS = {
  'TG-01': Sim01RightTriangle,
  'TG-02': Sim02SixRatios,
  'TG-03': Sim03Scaling,
  'TG-05': Sim05OneRatio,
  'TG-06': Sim06Matching,
  'TG-07': Sim07FortyFive,
  'TG-08': Sim08ThirtySixty,
  'TG-09': Sim09Journey,
  'TG-11': Sim11MissingSide,
  'TG-14': Sim14PythagoreanIdentity,
  'TG-15': Sim15Identities,
  'TG-18': Sim18MythBuster,
};

export default function Chapter08Page({ simId } = {}) {
  const [simIndex, setSimIndex] = useState(() => startAt(TG_SIMS, simId));
  const activeSim = TG_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialTgState(TG_SIMS[startAt(TG_SIMS, simId)]));

  function selectSim(nextIndex) {
    const clamped = (nextIndex + TG_SIMS.length) % TG_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialTgState(TG_SIMS[clamped]));
  }

  function writeValue(key, nextValue) {
    setSimState((prev) => {
      const control = (activeSim.sliders || []).find((item) => item.key === key);
      const value = control ? clampTgValue(control, nextValue) : nextValue;
      return { ...prev, values: { ...prev.values, [key]: value } };
    });
  }

  function handleReset() {
    setSimState(getInitialTgState(activeSim));
  }

  const SimVisual = SIM_COMPONENTS[activeSim.id];
  const headerEquation = activeSim.presetEquations?.[simState.preset] || activeSim.equation;

  return (
    <div className="flex h-screen w-screen flex-col bg-[#f5f7f6] text-slate-900 select-none">
      <header className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <Link to="/games" aria-label="Back to subjects" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <button type="button" onClick={() => selectSim(simIndex - 1)} aria-label="Previous simulation" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <select aria-label="Select Introduction to Trigonometry simulation" value={simIndex} onChange={(event) => selectSim(Number(event.target.value))} className="max-w-[260px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-800 outline-none focus:border-teal-700">
            {TG_SIMS.map((sim, index) => (
              <option key={sim.id} value={index}>{sim.num}. {sim.title}</option>
            ))}
          </select>
          <button type="button" onClick={() => selectSim(simIndex + 1)} aria-label="Next simulation" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <div className="hidden max-w-[42vw] truncate sm:flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-semibold text-teal-700">
          {headerEquation}
        </div>
        <div className="flex items-center gap-2">
          <Link to="/class10/maths/book/ch08" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100">
            <BookOpen className="h-3.5 w-3.5" />
            PDF Book
          </Link>
          <button type="button" onClick={handleReset} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50">
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center overflow-hidden p-3 sm:p-4">
        <div className="flex h-full w-full max-w-4xl items-center justify-center rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
          {SimVisual && <SimVisual preset={simState.preset} values={simState.values} />}
        </div>
      </main>
      <footer className="max-h-[42vh] overflow-y-auto border-t border-slate-200 bg-white px-4 py-3">
        <div className="mx-auto max-w-4xl">
          <ParamDock
            idea={activeSim.idea || activeSim.equation}
            presets={activeSim.presets}
            activePreset={simState.preset}
            onPreset={(presetId) => setSimState((prev) => applyTgPreset(activeSim, prev, presetId))}
            story={getVisibleTgStory(activeSim, simState)}
            progress={simState.values.progress ?? 0}
            onProgress={(at) => writeValue('progress', at)}
            values={simState.values}
            controls={getVisibleTgSliders(activeSim, simState)}
            onControl={writeValue}
          />
        </div>
      </footer>
    </div>
  );
}
