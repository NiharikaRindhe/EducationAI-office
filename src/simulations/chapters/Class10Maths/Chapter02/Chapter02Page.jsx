import { startAt } from '../../../host/startAt.js';
import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import MathsGuide from '../../shared/MathsGuide';
import { useProcessPlayback } from '../../Class10Science/shared/useProcessPlayback';
import { PL_SIMS, getInitialPlState, getVisiblePlSliders } from './plConfigs';
import { Sim03Zero, Sim04Linear } from './sims/SortValueSims';
import { Sim05Shape, Sim06Cases, Sim07Cubic, Sim08Detective } from './sims/GraphSims';
import { Sim11Special, Sim12Build, Sim14Mission } from './sims/AlgebraSims';

const SIM_COMPONENTS = {
  'PL-03': Sim03Zero,
  'PL-04': Sim04Linear,
  'PL-05': Sim05Shape,
  'PL-06': Sim06Cases,
  'PL-07': Sim07Cubic,
  'PL-08': Sim08Detective,
  'PL-11': Sim11Special,
  'PL-12': Sim12Build,
  'PL-14': Sim14Mission,
};

export default function Chapter02Page({ simId } = {}) {
  const [simIndex, setSimIndex] = useState(() => startAt(PL_SIMS, simId));
  const activeSim = PL_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialPlState(PL_SIMS[startAt(PL_SIMS, simId)]));
  const playback = useProcessPlayback(activeSim, setSimState);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + PL_SIMS.length) % PL_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialPlState(PL_SIMS[clamped]));
  }

  function handleSliderChange(key, nextValue) {
    setSimState((prev) => {
      let value = nextValue;
      if (key === 'lead' && value === 0) value = (prev.values.lead ?? 1) > 0 ? -1 : 1;
      return { ...prev, values: { ...prev.values, [key]: value } };
    });
  }

  function handlePresetChange(presetId) {
    setSimState((prev) => ({
      ...prev,
      preset: presetId,
      values: { ...prev.values, ...(activeSim.presetValues?.[presetId] || {}) },
    }));
    playback.restart();
  }

  function handleReset() {
    setSimState(getInitialPlState(activeSim));
    playback.restart();
  }

  const SimVisual = SIM_COMPONENTS[activeSim.id];
  const visibleSliders = getVisiblePlSliders(activeSim, simState);
  const headerEquation = activeSim.presetEquations?.[simState.preset] || activeSim.equation;
  const sliderGridClass = visibleSliders.length <= 1 ? 'grid-cols-1' : visibleSliders.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3';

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
          <select aria-label="Select Polynomials simulation" value={simIndex} onChange={(event) => selectSim(Number(event.target.value))} className="max-w-[260px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-800 outline-none focus:border-teal-700">
            {PL_SIMS.map((sim, index) => (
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
          <Link to="/class10/maths/book/ch02" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100">
            <BookOpen className="h-3.5 w-3.5" />
            PDF Book
          </Link>
          <button type="button" onClick={handleReset} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50">
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </header>
      <div className="border-b border-teal-100 bg-white px-4 py-2">
        <MathsGuide classLevel={10} question={activeSim.equation} compact />
      </div>
      <main className="flex flex-1 items-center justify-center overflow-hidden p-4">
        <div className="flex h-full w-full max-w-4xl items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          {SimVisual && <SimVisual preset={simState.preset} values={simState.values} />}
        </div>
      </main>
      <footer className="border-t border-slate-200 bg-white px-4 py-3">
        <div className="mx-auto flex max-w-4xl flex-col gap-3">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {activeSim.presets.map((preset) => {
              const active = simState.preset === preset.id;
              return (
                <button key={preset.id} type="button" onClick={() => handlePresetChange(preset.id)} className={`rounded-full px-3 py-1 text-xs font-semibold transition ${active ? 'bg-teal-700 text-white' : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'}`}>
                  {preset.label}
                </button>
              );
            })}
          </div>
          {visibleSliders.length > 0 && (
            <div className={`grid gap-4 ${sliderGridClass}`}>
              {visibleSliders.map((slider) => {
                const value = simState.values[slider.key] ?? slider.defaultValue;
                return (
                  <label key={slider.key} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                      <span>{slider.label}</span>
                      <span className="font-mono text-teal-700">{value}{slider.unit}</span>
                    </div>
                    <input type="range" min={slider.min} max={slider.max} step={slider.step} value={value} onPointerDown={playback.hold} onPointerUp={playback.release} onPointerCancel={playback.release} onChange={(event) => handleSliderChange(slider.key, Number(event.target.value))} className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-teal-700" />
                  </label>
                );
              })}
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
