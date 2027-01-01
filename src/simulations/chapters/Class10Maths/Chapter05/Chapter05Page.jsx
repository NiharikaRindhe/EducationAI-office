import { startAt } from '../../../host/startAt.js';
import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import ParamDock from '../../Class10Science/shared/ParamDock';
import {
  AP_SIMS,
  applyApPreset,
  clampApValue,
  getInitialApState,
  getVisibleApSliders,
  getVisibleApStory,
} from './apConfigs';
import {
  Sim01Pattern,
  Sim02NumberLine,
  Sim04NthTerm,
  Sim06Reconstruct,
  Sim09Race,
} from './sims/NumberLinePlotSims';
import {
  Sim10Timeline,
  Sim12RunningSum,
  Sim14TargetSum,
  Sim15SavingsPrizes,
} from './sims/SumTimelineSims';
import {
  Sim16LogStack,
  Sim17PotatoRace,
  Sim18Spiral,
  Sim19OptionalApps,
} from './sims/GeometrySceneSims';

const SIM_COMPONENTS = {
  'AP-01': Sim01Pattern,
  'AP-02': Sim02NumberLine,
  'AP-04': Sim04NthTerm,
  'AP-06': Sim06Reconstruct,
  'AP-09': Sim09Race,
  'AP-10': Sim10Timeline,
  'AP-12': Sim12RunningSum,
  'AP-14': Sim14TargetSum,
  'AP-15': Sim15SavingsPrizes,
  'AP-16': Sim16LogStack,
  'AP-17': Sim17PotatoRace,
  'AP-18': Sim18Spiral,
  'AP-19': Sim19OptionalApps,
};

export default function Chapter05Page({ simId } = {}) {
  const [simIndex, setSimIndex] = useState(() => startAt(AP_SIMS, simId));
  const activeSim = AP_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialApState(AP_SIMS[startAt(AP_SIMS, simId)]));

  function selectSim(nextIndex) {
    const clamped = (nextIndex + AP_SIMS.length) % AP_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialApState(AP_SIMS[clamped]));
  }

  function writeValue(key, nextValue) {
    setSimState((prev) => {
      const control = (activeSim.sliders || []).find((item) => item.key === key);
      const value = control ? clampApValue(control, nextValue) : nextValue;
      return { ...prev, values: { ...prev.values, [key]: value } };
    });
  }

  function handleReset() {
    setSimState(getInitialApState(activeSim));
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
          <select aria-label="Select Arithmetic Progressions simulation" value={simIndex} onChange={(event) => selectSim(Number(event.target.value))} className="max-w-[260px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-800 outline-none focus:border-teal-700">
            {AP_SIMS.map((sim, index) => (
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
          <Link to="/class10/maths/book/ch05" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100">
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
            onPreset={(presetId) => setSimState((prev) => applyApPreset(activeSim, prev, presetId))}
            story={getVisibleApStory(activeSim, simState)}
            progress={simState.values.progress ?? 0}
            onProgress={(at) => writeValue('progress', at)}
            values={simState.values}
            controls={getVisibleApSliders(activeSim, simState)}
            onControl={writeValue}
          />
        </div>
      </footer>
    </div>
  );
}
