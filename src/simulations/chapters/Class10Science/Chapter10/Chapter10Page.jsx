import { startAt } from '../../../host/startAt.js';
import {
  useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  RotateCcw } from 'lucide-react';
import { CH10_SIMS,
  getInitialCh10State } from './ch10Configs';
import {
  Sim01EyeAnatomyPupil,
  Sim02AccommodationMuscles,
  Sim03NearFarPointLimits,
  Sim04MyopiaCorrection,
  Sim05HypermetropiaCorrection,
  Sim06PresbyopiaBifocal,
} from './sims/EyeDefectsSims';
import {
  Sim08FourPinPrismLab,
  Sim09PrismDeviationVsSlab,
  Sim10WhiteLightDispersion,
  Sim11TwoPrismRecombination,
  Sim12RaindropRayPath,
  Sim13RainbowObserver,
  Sim15ApparentStarPosition,
  Sim16TwinklingStarVsPlanet,
  Sim17SunriseSunsetFlattened,
  Sim18TyndallEffectLab,
  Sim19ParticleSizeSignals,
  Sim20AtmosphericScattering,
} from './sims/PrismDispersionAtmosSims';

const SIM_COMPONENTS = {
  'CH10-SIM-01': Sim01EyeAnatomyPupil,
  'CH10-SIM-02': Sim02AccommodationMuscles,
  'CH10-SIM-03': Sim03NearFarPointLimits,
  'CH10-SIM-04': Sim04MyopiaCorrection,
  'CH10-SIM-05': Sim05HypermetropiaCorrection,
  'CH10-SIM-06': Sim06PresbyopiaBifocal,
  'CH10-SIM-08': Sim08FourPinPrismLab,
  'CH10-SIM-09': Sim09PrismDeviationVsSlab,
  'CH10-SIM-10': Sim10WhiteLightDispersion,
  'CH10-SIM-11': Sim11TwoPrismRecombination,
  'CH10-SIM-12': Sim12RaindropRayPath,
  'CH10-SIM-13': Sim13RainbowObserver,
  'CH10-SIM-15': Sim15ApparentStarPosition,
  'CH10-SIM-16': Sim16TwinklingStarVsPlanet,
  'CH10-SIM-17': Sim17SunriseSunsetFlattened,
  'CH10-SIM-18': Sim18TyndallEffectLab,
  'CH10-SIM-19': Sim19ParticleSizeSignals,
  'CH10-SIM-20': Sim20AtmosphericScattering,
};

export default function Chapter10Page({ simId } = {}) {
  const [simIndex, setSimIndex] = useState(() => startAt(CH10_SIMS, simId));
  const activeSim = CH10_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialCh10State(CH10_SIMS[startAt(CH10_SIMS, simId)]));

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH10_SIMS.length) % CH10_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialCh10State(CH10_SIMS[clamped]));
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
    setSimState(getInitialCh10State(activeSim));
  }

  const SimVisual = SIM_COMPONENTS[activeSim.id];
  const hidePresetSlider =
    (activeSim.id === 'CH10-SIM-01' && simState.preset !== 'pupil') ||
    (activeSim.id === 'CH10-SIM-02' && simState.preset !== 'sandbox') ||
    (activeSim.id === 'CH10-SIM-03' && simState.preset !== 'bench') ||
    (activeSim.id === 'CH10-SIM-04' && simState.preset !== 'corrected_sandbox') ||
    (activeSim.id === 'CH10-SIM-05' && simState.preset !== 'corrected_sandbox') ||
    (activeSim.id === 'CH10-SIM-06' && (simState.preset === 'bifocal_far' || simState.preset === 'bifocal_near')) ||
    (activeSim.id === 'CH10-SIM-08' && simState.preset === 'anatomy') ||
    (activeSim.id === 'CH10-SIM-09' && simState.preset === 'tir_limit') ||
    (activeSim.id === 'CH10-SIM-11' && simState.preset === 'single_prism') ||
    (activeSim.id === 'CH10-SIM-13' && (simState.preset === 'facing_sun' || simState.preset === 'no_droplets')) ||
    (activeSim.id === 'CH10-SIM-17' && simState.preset === 'flattened') ||
    (activeSim.id === 'CH10-SIM-19' && (simState.preset === 'signal_fine' || simState.preset === 'signal_fog')) ||
    (activeSim.id === 'CH10-SIM-20' && simState.preset !== 'sunset_ext');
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
            aria-label="Select Chapter 10 simulation"
            value={simIndex}
            onChange={(e) => selectSim(Number(e.target.value))}
            className="max-w-[260px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-800 outline-none focus:border-teal-700"
          >
            {CH10_SIMS.map((sim, idx) => (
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
            to="/class10/science/book/ch10"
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
