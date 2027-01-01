import { startAt } from '../../../host/startAt.js';
import { useState } from 'react';
import { useProcessPlayback } from '../shared/useProcessPlayback';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CH05_SIMS, getInitialCh05State } from './ch05Configs';
import {
  Sim04PhotosynthesisFactory,
  Sim05ChlorophyllStarch,
  Sim07StomatalPore,
} from './sims/NutritionPlantSims';
import {
  Sim09AlimentaryPeristalsis,
  Sim11StomachDigestion,
  Sim12SmallIntestine,
  Sim17GlucosePathways,
  Sim20RespiratoryTract,
  Sim21AlveolarHaemoglobin,
} from './sims/DigestionRespirationSims';
import {
  Sim24HeartCyclePressure,
  Sim25DoubleCirculation,
  Sim30TranspirationPull,
  Sim31PhloemTransport,
} from './sims/TransportHeartPlantSims';
import {
  Sim33NephronBalance,
} from './sims/ExcretionMasterSims';

const SIM_COMPONENTS = {
  'CH05-SIM-04': Sim04PhotosynthesisFactory,
  'CH05-SIM-05': Sim05ChlorophyllStarch,
  'CH05-SIM-07': Sim07StomatalPore,
  'CH05-SIM-09': Sim09AlimentaryPeristalsis,
  'CH05-SIM-11': Sim11StomachDigestion,
  'CH05-SIM-12': Sim12SmallIntestine,
  'CH05-SIM-17': Sim17GlucosePathways,
  'CH05-SIM-20': Sim20RespiratoryTract,
  'CH05-SIM-21': Sim21AlveolarHaemoglobin,
  'CH05-SIM-24': Sim24HeartCyclePressure,
  'CH05-SIM-25': Sim25DoubleCirculation,
  'CH05-SIM-30': Sim30TranspirationPull,
  'CH05-SIM-31': Sim31PhloemTransport,
  'CH05-SIM-33': Sim33NephronBalance,
};

export default function Chapter05Page({ simId } = {}) {
  const [simIndex, setSimIndex] = useState(() => startAt(CH05_SIMS, simId));
  const activeSim = CH05_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialCh05State(CH05_SIMS[startAt(CH05_SIMS, simId)]));
  const playback = useProcessPlayback(activeSim, setSimState);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH05_SIMS.length) % CH05_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialCh05State(CH05_SIMS[clamped]));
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
    setSimState(getInitialCh05State(activeSim));
    playback.restart();
  }

  const SimVisual = SIM_COMPONENTS[activeSim.id];
  const hidePresetSlider =
    (activeSim.id === 'CH05-SIM-04' && simState.preset === 'leaf_micro') ||
    (activeSim.id === 'CH05-SIM-12' && simState.preset === 'enzymes') ||
    (activeSim.id === 'CH05-SIM-17' && simState.preset !== 'muscle') ||
    (activeSim.id === 'CH05-SIM-20' && simState.preset === 'tract') ||
    (activeSim.id === 'CH05-SIM-30' && simState.preset !== 'day');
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
            aria-label="Select Chapter 5 simulation"
            value={simIndex}
            onChange={(e) => selectSim(Number(e.target.value))}
            className="max-w-[260px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-800 outline-none focus:border-teal-700"
          >
            {CH05_SIMS.map((sim, idx) => (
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
            to="/class10/science/book/ch05"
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
      {(activeSim.presets || visibleSliders.length > 0) && (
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
      )}
    </div>
  );
}
