import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CH05_SIMS, getInitialSimState } from './ch05Configs';
import {
  Sim01StatSort,
  Sim02CricketS1,
  Sim03CricketS2,
  Sim04FairShare,
  Sim05RaceSchool,
  Sim06OnionsDot,
  Sim07FamilyHeights,
  Sim08Bookworm,
  Sim09NewspaperSkew,
} from './sims/MeanDotSims';
import {
  Sim10Grade5Subgroups,
  Sim11BlindMinute,
  Sim12ZeroVsDnp,
  Sim13MeanFoot,
  Sim14DatePalms,
  Sim15NewbornsSplit,
  Sim16PocketsSumo,
} from './sims/SubgroupsBuildersSims';
import {
  Sim17OnionsClustered,
  Sim18Rockets,
  Sim19Daylight,
  Sim20CricketOvers,
  Sim21AnimalSpeeds,
  Sim22Superpowers,
  Sim23Jodhpur,
  Sim24EvClustered,
} from './sims/ClusteredChartsSims';
import {
  Sim25SchoolAB,
  Sim26IndiaHeights,
  Sim27ZoomDoor,
  Sim28SudokuEst,
  Sim29DigitLock,
} from './sims/DetectivePuzzleSims';

const SIM_COMPONENTS = {
  'CH05-S01': Sim01StatSort,
  'CH05-S02': Sim02CricketS1,
  'CH05-S03': Sim03CricketS2,
  'CH05-S04': Sim04FairShare,
  'CH05-S05': Sim05RaceSchool,
  'CH05-S06': Sim06OnionsDot,
  'CH05-S07': Sim07FamilyHeights,
  'CH05-S08': Sim08Bookworm,
  'CH05-S09': Sim09NewspaperSkew,
  'CH05-S10': Sim10Grade5Subgroups,
  'CH05-S11': Sim11BlindMinute,
  'CH05-S12': Sim12ZeroVsDnp,
  'CH05-S13': Sim13MeanFoot,
  'CH05-S14': Sim14DatePalms,
  'CH05-S15': Sim15NewbornsSplit,
  'CH05-S16': Sim16PocketsSumo,
  'CH05-S17': Sim17OnionsClustered,
  'CH05-S18': Sim18Rockets,
  'CH05-S19': Sim19Daylight,
  'CH05-S20': Sim20CricketOvers,
  'CH05-S21': Sim21AnimalSpeeds,
  'CH05-S22': Sim22Superpowers,
  'CH05-S23': Sim23Jodhpur,
  'CH05-S24': Sim24EvClustered,
  'CH05-S25': Sim25SchoolAB,
  'CH05-S26': Sim26IndiaHeights,
  'CH05-S27': Sim27ZoomDoor,
  'CH05-S28': Sim28SudokuEst,
  'CH05-S29': Sim29DigitLock,
};

const PRESET_SLIDER_SYNC = {
  'CH05-S07': { with: { child: 118 }, without: { child: 118 } },
  'CH05-S15': { split: { cut: 115 } },
  'CH05-S29': {
    try: { d1: 2, d2: 6, d3: 5 },
    hint: { d1: 4, d2: 7, d3: 5 },
    solve: { d1: 4, d2: 1, d3: 5 },
  },
};

export default function Chapter05Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH05_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH05_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH05_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH05_SIMS.length) % CH05_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH05_SIMS[clamped]));
    onSimChange?.(CH05_SIMS[clamped].id);
  }

  function handlePreset(presetId) {
    const synced = PRESET_SLIDER_SYNC[activeSim.id]?.[presetId];
    setSimState((prev) => ({
      preset: presetId,
      values: synced ? { ...prev.values, ...synced } : prev.values,
    }));
  }

  function handleSlider(key, value) {
    setSimState((prev) => ({ ...prev, values: { ...prev.values, [key]: value } }));
  }

  function handleReset() {
    setSimState(getInitialSimState(activeSim));
    setResetToken((t) => t + 1);
  }

  const SimVisual = SIM_COMPONENTS[activeSim.id];
  const visibleSliders = activeSim.sliders || [];
  const sliderGridClass = visibleSliders.length <= 1 ? 'grid-cols-1' : visibleSliders.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3';

  return (
    <div className={`flex ${embedded ? 'h-full w-full' : 'h-screen w-screen'} flex-col bg-[#eef4f2] text-slate-900 select-none`}>
      <header className="flex items-center justify-between gap-2 border-b border-teal-100 bg-white px-3 py-2 shadow-sm">
        <div className="flex min-w-0 items-center gap-1.5">
          {!embedded && (
            <Link to="/games" aria-label="Back to subjects" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          )}
          <button type="button" onClick={() => selectSim(simIndex - 1)} aria-label="Previous simulation" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <select aria-label="Select Chapter 5 simulation" value={simIndex} onChange={(e) => selectSim(Number(e.target.value))} className="max-w-[210px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-teal-700 sm:max-w-[300px] sm:text-sm">
            {CH05_SIMS.map((sim, idx) => <option key={sim.id} value={idx}>{sim.num}. {sim.title}</option>)}
          </select>
          <button type="button" onClick={() => selectSim(simIndex + 1)} aria-label="Next simulation" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className={`hidden min-w-0 items-center gap-2 ${embedded ? 'xl:flex' : 'lg:flex'}`}>
          <span className="shrink-0 rounded-full bg-teal-700 px-2.5 py-1 text-[11px] font-bold text-white">Ch 5</span>
          <span className="max-w-[220px] truncate text-xs font-semibold text-slate-600">Connecting the Dots...</span>
          {!embedded && (
            <>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800">{activeSim.badge}</span>
              <span className="font-mono text-[11px] text-slate-500">{activeSim.pages}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!embedded && (
            <Link to="/class7/maths/part2/book/ch05" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100">
              <BookOpen className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">PDF Book</span>
            </Link>
          )}
          <button type="button" onClick={handleReset} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50">
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </header>

      <main className={`flex min-h-0 flex-1 flex-col items-center overflow-hidden ${embedded ? 'p-2' : 'p-3'}`}>
        <div className="mb-2 w-full max-w-4xl text-center">
          <div className="text-[11px] font-bold uppercase tracking-wide text-teal-800">{activeSim.num}. {activeSim.title}</div>
          <div className="mt-0.5 text-sm font-semibold text-slate-700">{activeSim.question}</div>
        </div>
        <div className={`flex h-full min-h-0 w-full max-w-4xl items-center justify-center overflow-hidden rounded-2xl border border-teal-100 bg-white p-3 shadow-sm ${embedded ? '[&_svg]:max-h-[34vh]' : '[&_svg]:max-h-[46vh]'}`}>
          {SimVisual && <SimVisual key={`${activeSim.id}:${resetToken}`} preset={simState.preset} values={simState.values} />}
        </div>
        <div className="mt-2 grid w-full max-w-4xl gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-sky-100 bg-sky-50 px-3 py-2">
            <div className="text-[10px] font-bold uppercase tracking-wide text-sky-800">Try this</div>
            <p className="mt-0.5 text-xs leading-5 text-slate-700">{activeSim.tryThis}</p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50 px-3 py-2">
            <div className="text-[10px] font-bold uppercase tracking-wide text-amber-800">What to notice</div>
            <p className="mt-0.5 text-xs leading-5 text-slate-700">{activeSim.notice}</p>
          </div>
        </div>
      </main>

      {(activeSim.presets || visibleSliders.length > 0) && (
        <footer className="border-t border-teal-100 bg-white px-4 py-2.5">
          <div className="mx-auto flex max-w-4xl flex-col gap-2.5">
            {activeSim.presets && (
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {activeSim.presets.map((p) => {
                  const active = simState.preset === p.id;
                  return (
                    <button key={p.id} type="button" onClick={() => handlePreset(p.id)} className={`rounded-full px-3 py-1 text-xs font-semibold transition ${active ? 'bg-teal-700 text-white' : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'}`}>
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
                    <label key={slider.key} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                        <span>{slider.label}</span>
                        <span className="font-mono text-teal-700">{val}{slider.unit}</span>
                      </div>
                      <input type="range" min={slider.min} max={slider.max} step={slider.step} value={val} onChange={(e) => handleSlider(slider.key, Number(e.target.value))} className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-teal-700" />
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
