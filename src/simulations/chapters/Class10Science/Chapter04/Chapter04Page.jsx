import { startAt } from '../../../host/startAt.js';
import { useState } from 'react';
import { useProcessPlayback } from '../shared/useProcessPlayback';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CH04_SIMS, getInitialCh04State } from './ch04Configs';
import {
  Sim02TetravalencyMethane,
  Sim03CovalentDotBuilder,
  Sim05Allotropes,
} from './sims/BondingAllotropesSims';
import {
  Sim06CatenationBuilder,
  Sim07StructuralIsomers,
  Sim08CyclicRings,
  Sim10FunctionalGroups,
  Sim11HomologousSeries,
  Sim12NamingWorkshop,
} from './sims/HydrocarbonsNamingSims';
import {
  Sim13CombustionLab,
  Sim14FlameSootLab,
  Sim15BunsenAirSupply,
  Sim16EthanolOxidation,
  Sim17AdditionHydrogenation,
  Sim18SubstitutionChlorine,
} from './sims/CombustionReactionsSims';
import {
  Sim19EthanolSodium,
  Sim20DehydrationEthanol,
  Sim21EthanoicStrength,
  Sim22EsterSaponification,
  Sim23EthanoicReactions,
} from './sims/EthanolEthanoicSims';
import {
  Sim25MicelleCleaning,
  Sim26HardSoftWater,
} from './sims/SoapsDetergentsMasterSims';

const SIM_COMPONENTS = {
  'CH04-SIM-02': Sim02TetravalencyMethane,
  'CH04-SIM-03': Sim03CovalentDotBuilder,
  'CH04-SIM-05': Sim05Allotropes,
  'CH04-SIM-06': Sim06CatenationBuilder,
  'CH04-SIM-07': Sim07StructuralIsomers,
  'CH04-SIM-08': Sim08CyclicRings,
  'CH04-SIM-10': Sim10FunctionalGroups,
  'CH04-SIM-11': Sim11HomologousSeries,
  'CH04-SIM-12': Sim12NamingWorkshop,
  'CH04-SIM-13': Sim13CombustionLab,
  'CH04-SIM-14': Sim14FlameSootLab,
  'CH04-SIM-15': Sim15BunsenAirSupply,
  'CH04-SIM-16': Sim16EthanolOxidation,
  'CH04-SIM-17': Sim17AdditionHydrogenation,
  'CH04-SIM-18': Sim18SubstitutionChlorine,
  'CH04-SIM-19': Sim19EthanolSodium,
  'CH04-SIM-20': Sim20DehydrationEthanol,
  'CH04-SIM-21': Sim21EthanoicStrength,
  'CH04-SIM-22': Sim22EsterSaponification,
  'CH04-SIM-23': Sim23EthanoicReactions,
  'CH04-SIM-25': Sim25MicelleCleaning,
  'CH04-SIM-26': Sim26HardSoftWater,
};

export default function Chapter04Page({ simId } = {}) {
  const [simIndex, setSimIndex] = useState(() => startAt(CH04_SIMS, simId));
  const activeSim = CH04_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialCh04State(CH04_SIMS[startAt(CH04_SIMS, simId)]));
  const playback = useProcessPlayback(activeSim, setSimState);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH04_SIMS.length) % CH04_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialCh04State(CH04_SIMS[clamped]));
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
    setSimState(getInitialCh04State(activeSim));
    playback.restart();
  }

  const SimVisual = SIM_COMPONENTS[activeSim.id];
  const hidePresetSlider =
    (activeSim.id === 'CH04-SIM-02' && simState.preset === 'shells') ||
    (activeSim.id === 'CH04-SIM-05' && simState.preset === 'diamond') ||
    (activeSim.id === 'CH04-SIM-07' && simState.preset === 'compare') ||
    (activeSim.id === 'CH04-SIM-19' && simState.preset === 'props') ||
    (activeSim.id === 'CH04-SIM-25' && simState.preset === 'nonpolar_rev');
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
            aria-label="Select Chapter 4 simulation"
            value={simIndex}
            onChange={(e) => selectSim(Number(e.target.value))}
            className="max-w-[260px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm font-semibold text-slate-800 outline-none focus:border-teal-700"
          >
            {CH04_SIMS.map((sim, idx) => (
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
            to="/class10/science/book/ch04"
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
