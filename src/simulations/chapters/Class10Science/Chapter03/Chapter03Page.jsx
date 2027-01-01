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
import { CH03_SIMS,
  getInitialCh03State } from './ch03Configs';
import {
  Sim01PhysicalProps,
  Sim02ThermalConductivity,
  Sim03ElectricalConductivity,
} from './sims/PhysicalPropsSims';
import {
  Sim05OxidesLitmus,
  Sim06OxygenAnodising,
  Sim07AmphotericOxides,
  Sim08WaterSteam,
} from './sims/ReactionsSeriesSims';
import {
  Sim09MetalsAcids,
  Sim10Displacement,
  Sim11ReactivitySeries,
} from './sims/AcidsDisplacementSims';
import {
  Sim12ElectronConfig,
  Sim13IonicTransfer,
  Sim14IonicBrittleness,
  Sim15MeltingSolubility,
  Sim16SolidMoltenConductivity,
} from './sims/IonicBondingSims';
import {
  Sim18ExtractionTree,
  Sim19LowReactivity,
  Sim20MiddleReactivity,
  Sim21MoltenElectrolysis,
  Sim22CopperRefining,
} from './sims/ExtractionRefiningSims';
import {
  Sim24RustConditions,
  Sim25GalvanisingScratch,
  Sim26AlloysCarat,
} from './sims/CorrosionAlloysSims';

const SIM_COMPONENTS = {
  'CH03-SIM-01': Sim01PhysicalProps,
  'CH03-SIM-02': Sim02ThermalConductivity,
  'CH03-SIM-03': Sim03ElectricalConductivity,
  'CH03-SIM-05': Sim05OxidesLitmus,
  'CH03-SIM-06': Sim06OxygenAnodising,
  'CH03-SIM-07': Sim07AmphotericOxides,
  'CH03-SIM-08': Sim08WaterSteam,
  'CH03-SIM-09': Sim09MetalsAcids,
  'CH03-SIM-10': Sim10Displacement,
  'CH03-SIM-11': Sim11ReactivitySeries,
  'CH03-SIM-12': Sim12ElectronConfig,
  'CH03-SIM-13': Sim13IonicTransfer,
  'CH03-SIM-14': Sim14IonicBrittleness,
  'CH03-SIM-15': Sim15MeltingSolubility,
  'CH03-SIM-16': Sim16SolidMoltenConductivity,
  'CH03-SIM-18': Sim18ExtractionTree,
  'CH03-SIM-19': Sim19LowReactivity,
  'CH03-SIM-20': Sim20MiddleReactivity,
  'CH03-SIM-21': Sim21MoltenElectrolysis,
  'CH03-SIM-22': Sim22CopperRefining,
  'CH03-SIM-24': Sim24RustConditions,
  'CH03-SIM-25': Sim25GalvanisingScratch,
  'CH03-SIM-26': Sim26AlloysCarat,
};

export default function Chapter03Page({ simId } = {}) {
  const [simIndex, setSimIndex] = useState(() => startAt(CH03_SIMS, simId));
  const activeSim = CH03_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialCh03State(CH03_SIMS[startAt(CH03_SIMS, simId)]));
  const playback = useProcessPlayback(activeSim, setSimState);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH03_SIMS.length) % CH03_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialCh03State(CH03_SIMS[clamped]));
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
    setSimState(getInitialCh03State(activeSim));
    playback.restart();
  }

  const SimVisual = SIM_COMPONENTS[activeSim.id];
  const hidePresetSlider =
    (activeSim.id === 'CH03-SIM-21' && simState.preset === 'compare_c') ||
    (activeSim.id === 'CH03-SIM-25' && simState.preset === 'barrier') ||
    (activeSim.id === 'CH03-SIM-26' && simState.preset !== 'gold_carat');
  const visibleSliders = hidePresetSlider ? [] : activeSim.sliders;
  const headerEquation = activeSim.presetEquations?.[simState.preset] || activeSim.equation;
  const sliderGridClass =
    visibleSliders.length <= 1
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
            aria-label="Select Chapter 3 simulation"
            value={simIndex}
            onChange={(e) => selectSim(Number(e.target.value))}
            className="max-w-[260px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-800 outline-none focus:border-teal-700"
          >
            {CH03_SIMS.map((sim, idx) => (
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
            to="/class10/science/book/ch03"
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

      {/* Center Stage: Only 2D Simulation Visual */}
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

          {visibleSliders.length > 0 && (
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
          )}
        </div>
      </footer>
    </div>
  );
}
