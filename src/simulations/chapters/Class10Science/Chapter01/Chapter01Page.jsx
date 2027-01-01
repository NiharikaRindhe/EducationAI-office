import { startAt } from '../../../host/startAt.js';
import {
  useState } from 'react';
import { useProcessPlayback } from '../shared/useProcessPlayback';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  RotateCcw } from 'lucide-react';
import { CH01_SIMS,
  getInitialSimState } from './ch01Configs';
import {
  Sim01PhysicalChemical,
  Sim02Magnesium,
  Sim03YellowPrecipitate,
  Sim04ZincAcid,
} from './sims/FoundationsSims';
import {
  Sim06Balancing,
  Sim07ConservationMass,
} from './sims/EquationsMassSims';
import {
  Sim08Quicklime,
  Sim09ExoEndo,
  Sim10FerrousSulphate,
  Sim11LeadNitrate,
  Sim12Electrolysis,
  Sim13SilverChloride,
} from './sims/EnergyDecompSims';
import {
  Sim14Displacement,
  Sim15BariumSulphate,
  Sim16Redox,
} from './sims/RedoxEverydaySims';

const SIM_COMPONENTS = {
  'CH01-SIM-01': Sim01PhysicalChemical,
  'CH01-SIM-02': Sim02Magnesium,
  'CH01-SIM-03': Sim03YellowPrecipitate,
  'CH01-SIM-04': Sim04ZincAcid,
  'CH01-SIM-06': Sim06Balancing,
  'CH01-SIM-07': Sim07ConservationMass,
  'CH01-SIM-08': Sim08Quicklime,
  'CH01-SIM-09': Sim09ExoEndo,
  'CH01-SIM-10': Sim10FerrousSulphate,
  'CH01-SIM-11': Sim11LeadNitrate,
  'CH01-SIM-12': Sim12Electrolysis,
  'CH01-SIM-13': Sim13SilverChloride,
  'CH01-SIM-14': Sim14Displacement,
  'CH01-SIM-15': Sim15BariumSulphate,
  'CH01-SIM-16': Sim16Redox,
};

export default function Chapter01Page({ simId } = {}) {
  const [simIndex, setSimIndex] = useState(() => startAt(CH01_SIMS, simId));
  const activeSim = CH01_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH01_SIMS[startAt(CH01_SIMS, simId)]));
  const playback = useProcessPlayback(activeSim, setSimState);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH01_SIMS.length) % CH01_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH01_SIMS[clamped]));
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
    setSimState(getInitialSimState(activeSim));
    playback.restart();
  }

  const SimVisual = SIM_COMPONENTS[activeSim.id];
  const visibleSliders =
    activeSim.id === 'CH01-SIM-06' && (simState.preset === 'mg_o2' || simState.preset === 'h2_o2')
      ? activeSim.sliders.slice(0, 3)
      : activeSim.sliders;
  const headerEquation =
    activeSim.id === 'CH01-SIM-06'
      ? activeSim.presets?.find((p) => p.id === simState.preset)?.label || activeSim.equation
      : activeSim.equation;
  const sliderGridClass =
    visibleSliders.length === 1
      ? 'grid-cols-1'
      : visibleSliders.length === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : visibleSliders.length === 3
          ? 'grid-cols-1 sm:grid-cols-3'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <div className="flex h-screen w-screen flex-col bg-[#f5f7f6] text-slate-900 select-none">
      {/* Slim Top Bar */}
      <header className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <Link
            to="/games"
            aria-label="Back to subjects"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => selectSim(simIndex - 1)}
            aria-label="Previous simulation"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <select
            aria-label="Select Chapter 1 simulation"
            value={simIndex}
            onChange={(e) => selectSim(Number(e.target.value))}
            className="max-w-[260px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-800 outline-none focus:border-teal-700"
          >
            {CH01_SIMS.map((sim, idx) => (
              <option key={sim.id} value={idx}>
                {sim.num}. {sim.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => selectSim(simIndex + 1)}
            aria-label="Next simulation"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-semibold text-teal-700">
          {headerEquation}
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/class10/science/book/ch01"
            className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100"
          >
            <BookOpen className="h-3.5 w-3.5" />
            PDF Book
          </Link>
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </header>

      {/* Center Stage: Only Simulation Visual */}
      <main className="flex flex-1 items-center justify-center overflow-hidden p-4">
        <div className="flex h-full w-full max-w-4xl items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          {SimVisual && <SimVisual preset={simState.preset} values={simState.values} />}
        </div>
      </main>

      {/* Minimal Bottom Parameter Dock */}
      <footer className="border-t border-slate-200 bg-white px-4 py-3">
        <div className="mx-auto flex max-w-4xl flex-col gap-3">
          {activeSim.presets && (
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {activeSim.presets.map((p) => {
                const active = simState.preset === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handlePresetChange(p.id)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      active
                        ? 'bg-teal-700 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          )}

          <div className={`grid gap-4 ${sliderGridClass}`}>
            {visibleSliders.map((slider) => {
              const val = simState.values[slider.key] ?? slider.defaultValue;
              return (
                <label key={slider.key} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                    <span>{slider.label}</span>
                    <span className="font-mono text-teal-700">
                      {val}
                      {slider.unit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={slider.min}
                    max={slider.max}
                    step={slider.step}
                    value={val}
                    onPointerDown={playback.hold}
                    onPointerUp={playback.release}
                    onPointerCancel={playback.release}
                    onChange={(e) => handleSliderChange(slider.key, Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-teal-700"
                  />
                </label>
              );
            })}
          </div>
        </div>
      </footer>
    </div>
  );
}
