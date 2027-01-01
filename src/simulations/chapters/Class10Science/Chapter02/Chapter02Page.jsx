import { startAt } from '../../../host/startAt.js';
import { useState } from 'react';
import { useProcessPlayback } from '../shared/useProcessPlayback';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CH02_SIMS, getInitialCh02State } from './ch02Configs';
import {
  Sim02Indicators,
  Sim04ZincAcidBase,
  Sim05CarbonateLimewater,
  Sim06Neutralisation,
} from './sims/IndicatorsPropsSims';
import {
  Sim07CuOAcid,
  Sim08Conductivity,
  Sim09DryMoistLitmus,
  Sim10IonsNeutralisation,
  Sim11Dilution,
} from './sims/OxidesIonsSims';
import {
  Sim12PhScale,
  Sim13StrongWeak,
  Sim15SoilPh,
  Sim16SaltBuilder,
} from './sims/PhEverydaySims';
import {
  Sim17SaltPh,
  Sim18ChlorAlkali,
  Sim19SaltChemicals,
  Sim21Crystallisation,
  Sim22GypsumPop,
} from './sims/SaltsCrystalsSims';

const SIM_COMPONENTS = {
  'CH02-SIM-02': Sim02Indicators,
  'CH02-SIM-04': Sim04ZincAcidBase,
  'CH02-SIM-05': Sim05CarbonateLimewater,
  'CH02-SIM-06': Sim06Neutralisation,
  'CH02-SIM-07': Sim07CuOAcid,
  'CH02-SIM-08': Sim08Conductivity,
  'CH02-SIM-09': Sim09DryMoistLitmus,
  'CH02-SIM-10': Sim10IonsNeutralisation,
  'CH02-SIM-11': Sim11Dilution,
  'CH02-SIM-12': Sim12PhScale,
  'CH02-SIM-13': Sim13StrongWeak,
  'CH02-SIM-15': Sim15SoilPh,
  'CH02-SIM-16': Sim16SaltBuilder,
  'CH02-SIM-17': Sim17SaltPh,
  'CH02-SIM-18': Sim18ChlorAlkali,
  'CH02-SIM-19': Sim19SaltChemicals,
  'CH02-SIM-21': Sim21Crystallisation,
  'CH02-SIM-22': Sim22GypsumPop,
};

const SAMPLE_PH_MAP = { hcl1m: 0.5, lemon: 2.2, coffee: 5.0, tap: 7.0, naoh1m: 13.5 };

export default function Chapter02Page({ simId } = {}) {
  const [simIndex, setSimIndex] = useState(() => startAt(CH02_SIMS, simId));
  const activeSim = CH02_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialCh02State(CH02_SIMS[startAt(CH02_SIMS, simId)]));
  const playback = useProcessPlayback(activeSim, setSimState);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH02_SIMS.length) % CH02_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialCh02State(CH02_SIMS[clamped]));
  }

  function handleSliderChange(key, nextValue) {
    setSimState((prev) => ({
      ...prev,
      preset: activeSim.id === 'CH02-SIM-12' ? 'custom' : prev.preset,
      values: { ...prev.values, [key]: nextValue },
    }));
  }

  function handlePresetChange(presetId) {
    setSimState((prev) => {
      if (activeSim.id === 'CH02-SIM-12' && SAMPLE_PH_MAP[presetId] !== undefined) {
        return { ...prev, preset: presetId, values: { ...prev.values, ph: SAMPLE_PH_MAP[presetId] } };
      }
      return { ...prev, preset: presetId };
    });
  }

  function handleReset() {
    setSimState(getInitialCh02State(activeSim));
    playback.restart();
  }

  const SimVisual = SIM_COMPONENTS[activeSim.id];
  const visibleSliders =
    activeSim.id === 'CH02-SIM-21' && simState.preset === 'na2co3' ? [] : activeSim.sliders;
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
            aria-label="Select Chapter 2 simulation"
            value={simIndex}
            onChange={(e) => selectSim(Number(e.target.value))}
            className="max-w-[260px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-800 outline-none focus:border-teal-700"
          >
            {CH02_SIMS.map((sim, idx) => (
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
            to="/class10/science/book/ch02"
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
