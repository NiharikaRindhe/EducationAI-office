import { useState } from 'react';
import { Link } from '../../../host/Link.jsx';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { CH07_SIMS, getInitialSimState } from './ch07Configs';
import {
  Sim01SimpleScales,
  Sim02SackScales,
  Sim03Matchsticks,
  Sim04ScaleTranslator,
  Sim05TrialSlider,
  Sim06InverseStrip,
  Sim07DualSolver,
  Sim08Degenerate,
  Sim09Transpose,
  Sim10TilePattern,
} from './sims/ScalesSolvingSims';
import {
  Sim11SnackParty,
  Sim12SavingsGraph,
  Sim13ThreePaths,
  Sim14RiyazPipeline,
  Sim15BarModel,
  Sim16EqChain,
  Sim17StoryBuilder,
  Sim18ClassicPuzzles,
  Sim19Mistakes15,
  Sim20Mistakes69,
} from './sims/ModelsErrorsSims';
import {
  Sim21Bijaganita,
  Sim22Horses,
  Sim23Brahmagupta,
  Sim24NotesBlobs,
  Sim25Machines,
  Sim26WindowGrill,
  Sim27JuiceBakhshali,
  Sim28TriangleAngles,
  Sim29StickSeq,
  Sim30Maze,
  Sim31BeachPuzzle,
  Sim32MagicTrick,
} from './sims/HistoryPuzzlesSims';

const SIM_COMPONENTS = {
  'CH07-S01': Sim01SimpleScales,
  'CH07-S02': Sim02SackScales,
  'CH07-S03': Sim03Matchsticks,
  'CH07-S04': Sim04ScaleTranslator,
  'CH07-S05': Sim05TrialSlider,
  'CH07-S06': Sim06InverseStrip,
  'CH07-S07': Sim07DualSolver,
  'CH07-S08': Sim08Degenerate,
  'CH07-S09': Sim09Transpose,
  'CH07-S10': Sim10TilePattern,
  'CH07-S11': Sim11SnackParty,
  'CH07-S12': Sim12SavingsGraph,
  'CH07-S13': Sim13ThreePaths,
  'CH07-S14': Sim14RiyazPipeline,
  'CH07-S15': Sim15BarModel,
  'CH07-S16': Sim16EqChain,
  'CH07-S17': Sim17StoryBuilder,
  'CH07-S18': Sim18ClassicPuzzles,
  'CH07-S19': Sim19Mistakes15,
  'CH07-S20': Sim20Mistakes69,
  'CH07-S21': Sim21Bijaganita,
  'CH07-S22': Sim22Horses,
  'CH07-S23': Sim23Brahmagupta,
  'CH07-S24': Sim24NotesBlobs,
  'CH07-S25': Sim25Machines,
  'CH07-S26': Sim26WindowGrill,
  'CH07-S27': Sim27JuiceBakhshali,
  'CH07-S28': Sim28TriangleAngles,
  'CH07-S29': Sim29StickSeq,
  'CH07-S30': Sim30Maze,
  'CH07-S31': Sim31BeachPuzzle,
  'CH07-S32': Sim32MagicTrick,
};

const PRESET_SLIDER_SYNC = {
  'CH07-S03': { n5: { n: 5 }, n49: { n: 49 } },
  'CH07-S05': { miss: { x: 2 }, hit: { x: 2.2 }, over: { x: 3 } },
  'CH07-S12': { m0: { m: 0 }, m7: { m: 7 }, m12: { m: 12 } },
  'CH07-S23': {
    p1: { A: 5, B: 4, C: 3, D: 8 },
    p2: { A: 3, B: -6, C: 2, D: 4 },
    p3: { A: 4, B: 4, C: 4, D: 8 },
  },
  'CH07-S26': { g3: { g: 3 }, g4: { g: 4 } },
  'CH07-S31': { d0: { d: 0 }, d12: { d: 12 } },
};

export default function Chapter07Page({ embedded = false, simId, onSimChange }) {
  const initialIdx = simId ? Math.max(0, CH07_SIMS.findIndex((s) => s.id === simId)) : 0;
  const [simIndex, setSimIndex] = useState(initialIdx);
  const activeSim = CH07_SIMS[simIndex];
  const [simState, setSimState] = useState(() => getInitialSimState(CH07_SIMS[initialIdx]));
  const [resetToken, setResetToken] = useState(0);

  function selectSim(nextIndex) {
    const clamped = (nextIndex + CH07_SIMS.length) % CH07_SIMS.length;
    setSimIndex(clamped);
    setSimState(getInitialSimState(CH07_SIMS[clamped]));
    onSimChange?.(CH07_SIMS[clamped].id);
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
  const sliderGridClass = visibleSliders.length <= 1 ? 'grid-cols-1' : visibleSliders.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2 sm:grid-cols-4';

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
          <select aria-label="Select Chapter 7 simulation" value={simIndex} onChange={(e) => selectSim(Number(e.target.value))} className="max-w-[210px] truncate rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 outline-none focus:border-teal-700 sm:max-w-[300px] sm:text-sm">
            {CH07_SIMS.map((sim, idx) => <option key={sim.id} value={idx}>{sim.num}. {sim.title}</option>)}
          </select>
          <button type="button" onClick={() => selectSim(simIndex + 1)} aria-label="Next simulation" className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className={`hidden min-w-0 items-center gap-2 ${embedded ? 'xl:flex' : 'lg:flex'}`}>
          <span className="shrink-0 rounded-full bg-teal-700 px-2.5 py-1 text-[11px] font-bold text-white">Ch 7</span>
          <span className="max-w-[220px] truncate text-xs font-semibold text-slate-600">Finding the Unknown</span>
          {!embedded && (
            <>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800">{activeSim.badge}</span>
              <span className="font-mono text-[11px] text-slate-500">{activeSim.pages}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!embedded && (
            <Link to="/class7/maths/part2/book/ch07" className="flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100">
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
