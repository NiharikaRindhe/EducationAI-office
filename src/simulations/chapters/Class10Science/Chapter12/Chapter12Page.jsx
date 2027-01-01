import { startAt } from '../../../host/startAt.js';
import {
  useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  RotateCcw } from 'lucide-react';
import { CH12_SIMS,
  getInitialCh12State,
  getVisibleCh12Sliders } from './ch12Configs';
import {
  Sim01Oersted,
  Sim02Poles,
  Sim04Trace,
  Sim05Properties,
  Sim06Reverse,
  Sim07StraightFilings,
  Sim08Strength,
} from './sims/FieldMagnetSims';
import {
  Sim09Thumb,
  Sim10Loop,
  Sim12Solenoid,
  Sim13Electromagnet,
} from './sims/WireCoilSims';
import {
  Sim14Rod,
  Sim15Factors,
  Sim16Fleming,
  Sim17Beam,
  Sim18Supply,
  Sim19Domestic,
  Sim20Ratings,
  Sim21Earth,
  Sim22Fuse,
} from './sims/ForceSafetySims';

const SIM_COMPONENTS = {
  'CH12-SIM-01': Sim01Oersted,
  'CH12-SIM-02': Sim02Poles,
  'CH12-SIM-04': Sim04Trace,
  'CH12-SIM-05': Sim05Properties,
  'CH12-SIM-06': Sim06Reverse,
  'CH12-SIM-07': Sim07StraightFilings,
  'CH12-SIM-08': Sim08Strength,
  'CH12-SIM-09': Sim09Thumb,
  'CH12-SIM-10': Sim10Loop,
  'CH12-SIM-12': Sim12Solenoid,
  'CH12-SIM-13': Sim13Electromagnet,
  'CH12-SIM-14': Sim14Rod,
  'CH12-SIM-15': Sim15Factors,
  'CH12-SIM-16': Sim16Fleming,
  'CH12-SIM-17': Sim17Beam,
  'CH12-SIM-18': Sim18Supply,
  'CH12-SIM-19': Sim19Domestic,
  'CH12-SIM-20': Sim20Ratings,
  'CH12-SIM-21': Sim21Earth,
  'CH12-SIM-22': Sim22Fuse,
};

export default function Chapter12Page({ simId } = {}) {
  const [simIndex, setSimIndex] = useState(() => startAt(CH12_SIMS, simId));
  const activeSim = CH12_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialCh12State(CH12_SIMS[startAt(CH12_SIMS, simId)]));

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH12_SIMS.length) % CH12_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialCh12State(CH12_SIMS[clamped]));
  }

  function handleSliderChange(key, nextValue) {
    setSimState((prev) => ({
      ...prev,
      values: { ...prev.values, [key]: nextValue },
    }));
  }

  function handlePresetChange(presetId) {
    setSimState((prev) => ({ ...prev, preset: presetId }));
  }

  function handleReset() {
    setSimState(getInitialCh12State(activeSim));
  }

  const SimVisual = SIM_COMPONENTS[activeSim.id];
  const visibleSliders = getVisibleCh12Sliders(activeSim, simState);
  const headerEquation = activeSim.presetEquations?.[simState.preset] || activeSim.equation;
  const sliderGridClass = visibleSliders.length <= 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2';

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
          <select aria-label="Select Chapter 12 simulation" value={simIndex} onChange={(event) => selectSim(Number(event.target.value))} className="max-w-[260px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-800 outline-none focus:border-teal-700">
            {CH12_SIMS.map((sim, index) => (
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
          <Link to="/class10/science/book/ch12" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100">
            <BookOpen className="h-3.5 w-3.5" />
            PDF Book
          </Link>
          <button type="button" onClick={handleReset} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50">
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </header>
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
                    <input type="range" min={slider.min} max={slider.max} step={slider.step} value={value} onChange={(event) => handleSliderChange(slider.key, Number(event.target.value))} className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-teal-700" />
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
